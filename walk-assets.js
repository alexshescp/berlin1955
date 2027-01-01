/* Local GLB and HDR payloads work from a file URL without fetch or a server. */
(function(){
  const T=window.THREE, loaders=window.BerlinLoaders;
  if(!T || !loaders) return;
  window.BERLIN_BINARY={};
  const pending=new Map(), people={}, vehicles={}, waiting=new Set();
  function payload(name) {
    if(!pending.has(name)) pending.set(name,new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.src="assets/street/"+name+".js";
      script.onerror=()=>reject(new Error("Missing "+name));
      script.onload=()=>{
        const data=window.BERLIN_BINARY[name];
        delete window.BERLIN_BINARY[name];
        script.remove();
        if(name==="portrait") return resolve("data:image/jpeg;base64,"+data);
        const raw=atob(data),bytes=new Uint8Array(raw.length);
        for(let i=0;i<raw.length;i++) bytes[i]=raw.charCodeAt(i);
        resolve(bytes.buffer);
      };
      document.head.append(script);
    }));
    return pending.get(name);
  }
  let light, started=false;
  function illuminate(material) {
    if(!material || !material.isMeshStandardMaterial) return;
    if(!light) { waiting.add(material); return; }
    material.envMap=light;
    material.envMapIntensity=material.userData?.envBoost || (material.metalness>.25?.049:.107);
    material.needsUpdate=true;
  }
  async function lighting(renderer,scene,wake) {
    const data=new loaders.RGBELoader().parse(await payload("light"));
    const env=new T.DataTexture(data.data,data.width,data.height,T.RGBAFormat,data.type);
    env.flipY=true;
    env.colorSpace=T.LinearSRGBColorSpace;
    env.minFilter=env.magFilter=T.LinearFilter;
    env.needsUpdate=true;
    const pmrem=new T.PMREMGenerator(renderer);
    light=pmrem.fromEquirectangular(env).texture;
    pmrem.dispose(); env.dispose();
    scene.traverse(o=>{
      if(o.material?.roughness<.53) illuminate(o.material);
    });
    waiting.forEach(illuminate); waiting.clear();
    wake();
  }
  function applyCar(mesh,type) {
    const model=vehicles[type];
    if(!model) return;
    mesh.geometry=model.geometry;
    mesh.material=model.material;
    mesh.userData.vehicle=type;
  }
  async function model(name,scene,wake) {
    const gltf=await new loaders.GLTFLoader().parseAsync(await payload(name),"");
    if(gltf.animations.length) {
      people[name]=gltf;
    } else {
      const obj=gltf.scene.getObjectByProperty("isMesh",true);
      const g=obj.geometry;
      g.computeBoundingBox();
      const bounds=g.boundingBox,c=bounds.getCenter(new T.Vector3()),s=bounds.getSize(new T.Vector3());
      const length=name==="sedan"?4.4:5.03;
      g.translate(-c.x,-bounds.min.y,-c.z);
      g.scale(1.84/s.x,1.71/s.y,length/s.z);
      g.computeBoundingSphere();
      obj.material.metalness=.48;
      obj.material.roughness=.46;
      obj.material.userData={envBoost:.22};
      obj.material.map.anisotropy=4;
      illuminate(obj.material);
      vehicles[name]=obj;
      scene.traverse(o=>{if(o.userData.carType===name) applyCar(o,name);});
      window.BERLIN_VEHICLES?.onTemplateLoaded?.(name,obj,scene,illuminate);
    }
    wake();
  }
  function start(renderer,scene,wake) {
    if(started) return;
    started=true;
    const fallback=e=>console.warn("Street asset fallback",e);
    lighting(renderer,scene,wake).catch(fallback);
    for(const key of ["sedan","limousine","lady","man"]) model(key,scene,wake).catch(fallback);
  }
  function dressCar(mesh,key) {
    mesh.userData.carType=key;
    applyCar(mesh,key);
  }
  function walkers(group) {
    const pool={man:[],lady:[]},next={};
    function begin(){
      for(const type of Object.keys(pool)) {
        next[type]=0;
        for(const actor of pool[type]) actor.root.visible=false;
      }
    }
    function draw(person,d) {
      const type=person.style%3===0?"lady":"man";
      const src=people[type];
      if(!src || d>34**2 || next[type]>=4 || person.style%4===1) return false;
      const i=next[type]++;
      if(!pool[type][i]) {
        const root=loaders.clone(src.scene);
        root.name="Period walker · "+type;
        root.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.receiveShadow=true;}});
        const mixer=new T.AnimationMixer(root);
        const walk=src.animations.find(a=>a.name==="Walk");
        mixer.clipAction(walk).play();
        group.add(root);
        pool[type].push({root,mixer,period:walk.duration});
      }
      const {root,mixer,period}=pool[type][i];
      root.visible=true;
      root.position.copy(person.vehicle.position);
      root.rotation.y=person.angle;
      root.scale.setScalar(person.size);
      mixer.setTime((person.phase/(Math.PI*2)%1)*period);
      return true;
    }
    return {begin,draw};
  }
  window.BERLIN_ASSETS={start,walkers,dressCar,payload,illuminate};
})();
