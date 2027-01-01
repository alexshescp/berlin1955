/* Blue hour. Actual lantern coordinates drive the light pool and nearest lights. */
(function(){
  const T=window.THREE;
  if(!T)return;
  function create(scene,sky,sun) {
    const ambient=scene.children.find(o=>o.isHemisphereLight);
    const lamps=[],glass=new Set(),uniform={value:0};
    scene.updateMatrixWorld(true);
    scene.traverse(o=>{
      for(const [x,z,angle,h=5.96] of o.userData.lamps||[]){
        const pt=new T.Vector3(x,h,z).applyMatrix4(o.matrixWorld);
        lamps.push(pt);
      }
      if(o.material?.userData.opal)glass.add(o.material);
      if(!["plasterWall","brickWall","plasterBase","brickBase"].includes(o.name))return;
      // Only a subset of glazing lights up. The facade atlas repeats in whole bays.
      o.material.onBeforeCompile=shader=>{
        shader.uniforms.streetDusk=uniform;
        shader.fragmentShader='uniform float streetDusk;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
          #include <emissivemap_fragment>
          #ifdef USE_MAP
            vec2 room = floor(vMapUv * vec2(4.,4.));
            float occupied = step(.58, fract(sin(dot(room,vec2(17.31,7.77)))*1213.53));
            vec2 q=abs(fract(vMapUv*4.)-.5);
            float glass = step(q.x,.21)*step(q.y,.295)*step(diffuseColor.r,.20);
            totalEmissiveRadiance += vec3(.54,.30,.095)*streetDusk*occupied*glass;
          #endif
        `);
      };
    });
    const map=document.createElement("canvas");
    map.width=map.height=128;
    const c=map.getContext("2d"),grad=c.createRadialGradient(64,64,0,64,64,64);
    for(const [r,a] of [[0,1],[.14,.75],[.44,.30],[.74,.07],[1,0]])grad.addColorStop(r,'rgba(255,244,215,'+a+')');
    c.fillStyle=grad;c.fillRect(0,0,128,128);
    const glow=new T.CanvasTexture(map);
    const pool=new T.InstancedMesh(new T.PlaneGeometry(13,13).rotateX(-Math.PI/2),new T.MeshBasicMaterial({
      map:glow,color:0xffbc68,blending:T.AdditiveBlending,transparent:true,opacity:.22,depthWrite:false,toneMapped:false
    }),96);
    pool.frustumCulled=false;pool.name="Lantern pools";scene.add(pool);
    const halo=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({map:glow,size:2.9,color:0xffcc85,transparent:true,opacity:.53,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));
    halo.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(96*3),3));
    halo.frustumCulled=false;halo.name="Opal glow";scene.add(halo);
    const local=Array.from({length:3},()=>new T.PointLight(0xffc47a,0,19,1.8));
    scene.add(...local);
    let enabled=null;
    const last=new T.Vector3(Infinity,0,0),matrix=new T.Matrix4();
    return (eye,night)=>{
      if(enabled!==night) {
        enabled=night;
        const u=sky.material.uniforms;
        u.horizon.value.setHex(night?0x8e99ac:0xe2e7e8);
        u.zenith.value.setHex(night?0x1d3255:0x87a9c5);
        u.highCloud.value.setHex(night?0x727c90:0xf7f7f1);
        scene.fog.color.copy(u.horizon.value);
        ambient.color.setHex(night?0xb7d2fa:0xe1ecfc);
        ambient.groundColor.setHex(night?0x8d8082:0xb1a28e);
        ambient.intensity=night?.64:1.39;
        sun.intensity=night?.44:3.04;
        sun.color.setHex(night?0xeaab8c:0xffedda);
        for(const m of glass)m.emissiveIntensity=night?2.45:.12;
        uniform.value=Number(night);
        pool.visible=halo.visible=night;
        for(const l of local)l.intensity=0;
        last.x=Infinity;
      }
      if(!night || eye.distanceToSquared(last)<1)return;
      last.copy(eye);
      const near=lamps.filter(p=>p.distanceToSquared(eye)<240**2).sort((a,b)=>a.distanceToSquared(eye)-b.distanceToSquared(eye)).slice(0,96);
      const attr=halo.geometry.attributes.position;
      pool.count=near.length;
      halo.geometry.setDrawRange(0,near.length);
      near.forEach((p,i)=>{
        pool.setMatrixAt(i,matrix.makeTranslation(p.x,.368,p.z));
        attr.setXYZ(i,p.x,p.y,p.z);
      });
      attr.needsUpdate=pool.instanceMatrix.needsUpdate=true;
      local.forEach((l,i)=>{
        if(!near[i]){l.intensity=0;return;}
        l.position.copy(near[i]);l.position.y-=.53;
        l.intensity=45*(1-T.MathUtils.smoothstep(l.position.distanceTo(eye),16,37));
      });
    };
  }
  window.BERLIN_LIGHTING={create};
})();
