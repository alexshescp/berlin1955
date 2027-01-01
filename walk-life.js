/* Interpretive street activity. All coordinates and speeds are in metres and seconds.
   Static scenery keeps its baked shadow map. Moving actors use separate contact shadows. */
(function () {
  const T=window.THREE, Y=window.YUKA, M=window.BERLIN_MATERIALS;
  if(!T || !Y || !M) return;
  const tau=Math.PI*2;
  const wardrobe=[
    0x4c5358,0x27394c,0x7d3a33,0x927c5e,0xcbbda0,0x2e4e44,0x6e353d,0x343130,
    0x9b7236,0x4c6270,0x5a483a,0x384d3a,0x8c5a52,0x3f3649,0x646e54,0x2b3640,
    0xae8862,0x594238,0x355c58,0x776e5e,0x682f2a,0x8f7e6a,0x424a52,0x5c3e48
  ];
  const hats=[0x2e2622,0x3e3a34,0x6b5846,0x23262e,0x5c2e2b,0x3b4942,0x8a7459];
  const shoes=0x332922;

  function crowd(group,capacity) {
    const cloth=new T.MeshStandardMaterial({roughness:.92});
    const shadow=M.texture(64,64,c=>{
      const g=c.createRadialGradient(32,32,1,32,32,32);
      g.addColorStop(0,"rgba(30,20,12,.64)");
      g.addColorStop(.45,"rgba(40,29,20,.32)");
      g.addColorStop(1,"rgba(40,29,20,0)");
      c.fillStyle=g;
      c.fillRect(0,0,64,64);
    },false);
    // Project the moving limbs along the sun direction onto their own pavement.
    // The stencil keeps overlapping silhouettes from darkening each other.
    const silhouette=new T.MeshBasicMaterial({
      transparent:true,color:0x1c2430,opacity:.37,side:T.DoubleSide,
      depthWrite:false,stencilWrite:true,stencilRef:0,stencilFunc:T.EqualStencilFunc,
      stencilZPass:T.IncrementStencilOp,
    });
    silhouette.forceSinglePass=true;
    const project=new T.Matrix4(), projected=new T.Matrix4();
    const batches=[];
    function instances(geometry,n,material=cloth) {
      const mesh=new T.InstancedMesh(geometry,material,n*capacity);
      mesh.frustumCulled=false;
      mesh.receiveShadow=material===cloth;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.count=0;
      group.add(mesh);
      if(material===cloth) {
        const cast=new T.InstancedMesh(geometry,silhouette,n*capacity);
        cast.frustumCulled=false;
        cast.instanceMatrix.setUsage(T.DynamicDrawUsage);
        mesh.userData.cast=cast;
        batches.push(cast);
        group.add(cast);
      }
      batches.push(mesh);
      return mesh;
    }
    const ball=instances(new T.SphereGeometry(1,10,7),24);
    const block=instances(new T.BoxGeometry(),18);
    const cone=instances(new T.CylinderGeometry(.76,1,1,12),17);
    const shade=instances(new T.PlaneGeometry().rotateX(-Math.PI/2),2,
      new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
    const base=new T.Object3D(),item=new T.Object3D(),mat=new T.Matrix4(),tone=new T.Color();
    function part(mesh,color,x,y,z,w,h,d,pitch=0,roll=0) {
      item.position.set(x,y,z);
      item.scale.set(w,h,d);
      item.rotation.set(pitch,0,roll);
      item.updateMatrix();
      mesh.setMatrixAt(mesh.count,mat.multiplyMatrices(base.matrix,item.matrix));
      if(mesh!==shade) {
        mesh.setColorAt(mesh.count,tone.setHex(color));
        const cast=mesh.userData.cast;
        cast.setMatrixAt(cast.count++,projected.multiplyMatrices(project,mat));
      }
      mesh.count++;
    }
    function draw(person,detailed) {
      const {vehicle,angle,phase,size,style,coat,hat,skin}=person;
      const {x,y,z}=vehicle.position;
      const swing=Math.sin(phase), stride=swing*.296;
      const skirt=style%3===0, bag=style%4===1;
      const rise=.020*Math.cos(phase*2);
      project.set(1,2/3,0,-y*2/3, 0,0,0,y+.008, 0,-.433,1,.433*y, 0,0,0,1);
      base.position.set(x,y,z);
      base.rotation.y=angle;
      base.scale.setScalar(size);
      base.updateMatrix();
      part(shade,0,0,.012,0,1.08,1,.92);
      if(detailed) {
        part(shade,0,.51,.01,-.33,1.58,1,.81);
        return;
      }
      const trousers=skirt?wardrobe[(style+3)%wardrobe.length]:hats[(style+1)%hats.length];
      for(const s of [-1,1]) {
        const px=s*.099,foot=s*stride;
        const lift=.105*Math.max(0,s*Math.cos(phase));
        const knee=foot*.48+.048+lift*.85;
        const leg=(top,bottom,a,b,w)=>{
          part(cone,trousers,px,(top+bottom)/2,(a+b)/2,w,Math.hypot(top-bottom,a-b)+.043,
            w*1.17,Math.atan2(a-b,top-bottom)+Math.PI);
        };
        leg(.86+rise,.487+rise+lift*.48,0,knee,.098);
        leg(.487+rise+lift*.48,.106+lift,knee,foot,skirt?.057:.083);
        part(ball,shoes,px,.066+lift,foot+.047,.078,.063,.149);
        part(block,shoes,px,.027+lift,foot+.038,.139,.042,.212);
      }
      const y0=.87+rise;
      part(cone,coat,0,y0-(skirt?.116:.02),0,skirt?.282:.237,skirt?.60:.38,.174);
      part(cone,coat,0,y0+.342,0,.231,.45,.153,Math.PI);
      part(ball,coat,0,y0+.51,0,.246,.105,.147);
      part(cone,skin,0,y0+.646,0,.074,.18,.074);
      if(style%5===1||style%5===3){
        part(cone,coat,0,y0-.099,0,.29,.734,.201);
        part(cone,hat,0,y0+.174,0,.229,.056,.183);
      }
      if(style%4===0){
        const scarf=wardrobe[(style+11)%wardrobe.length];
        part(ball,scarf,0,y0+.562,.036,.152,.073,.15);
        part(block,scarf,.082,y0+.33,.182,.086,.44,.037,0,.16);
      }
      part(block,0xe4d8bf,0,y0+.475,.14,.116,.16,.022);
      part(block,skirt?0xb48548:0x5b302c,0,y0+.432,.155,.037,.164,.013);
      for(const s of [-1,1]) {
        part(block,coat,.067*s,y0+.42,.15,.058,.269,.028,0,-s*.34);
        const arm=bag && s===1?.028:-s*stride*.74;
        const ax=s*.245;
        part(ball,coat,ax*.91,y0+.467,0,.082,.107,.105);
        part(cone,coat,ax,y0+.30,arm*.25,.082,.34,.094,Math.PI-arm*1.52,-s*.08);
        part(cone,coat,ax*1.04,y0+.021,arm*.75+.043,.074,.306,.082,Math.PI-arm*1.66-.29);
        part(ball,skin,ax*1.05,y0-.13,arm+.094,.045,.081,.05);
      }
      for(let i=0;i<3;i++) part(ball,hat,.025,y0+.25-i*.109,.151,.013,.013,.012);
      if(bag) {
        part(block,shoes,.31,y0-.205,.11,.041,.107,.129);
        part(block,0x613c29,.31,y0-.378,.11,.132,.276,.411);
        part(block,0x8d6743,.31,y0-.275,.11,.14,.08,.42);
      }
      part(ball,skin,0,y0+.759,.016,.105,.143,.112);
      part(ball,skin,0,y0+.742,.123,.02,.026,.025);
      part(ball,0x493729,0,y0+.803,-.026,.111,.123,.105);
      if(skirt) part(ball,0x533927,0,y0+.72,-.083,.116,.095,.073);
      for(const s of [-1,1]) {
        part(ball,skin,s*.102,y0+.744,.015,.022,.032,.019);
        part(block,0x47372f,s*.044,y0+.778,.118,.023,.009,.009);
      }
      if(style%5===1) {
        part(ball,hat,0,y0+.867,.034,.135,.064,.148);
        part(ball,hat,0,y0+.835,.123,.104,.012,.08);
      } else {
        part(ball,hat,0,y0+.838,.02,skirt?.18:.161,.015,.175,.057);
        part(cone,hat,0,y0+.889,.01,.122,.109,.13);
        part(cone,skirt?0xb78a52:0x211e1d,0,y0+.865,.012,.125,.032,.133);
      }
    }
    return {
      draw,
      clear(){for(const mesh of batches) mesh.count=0;},
      upload(){
        for(const mesh of batches) {
          mesh.instanceMatrix.needsUpdate=true;
          if(mesh.instanceColor) mesh.instanceColor.needsUpdate=true;
        }
      },
    };
  }

  function traveller(points,speed,seed) {
    const vehicle=new Y.Vehicle(), path=new Y.Path();
    path.loop=true;
    for(const [x,y,z] of points) path.add(new Y.Vector3(x,y,z));
    vehicle.position.copy(path.current());
    path.advance();
    vehicle.maxSpeed=speed;
    vehicle.mass=.16;
    vehicle.maxForce=2*speed;
    vehicle.updateOrientation=false;
    vehicle.velocity.subVectors(path.current(),vehicle.position).normalize().multiplyScalar(speed);
    vehicle.steering.add(new Y.FollowPathBehavior(path,Math.max(.44,speed*.25)));
    const style=seed%31;
    return {
      vehicle, angle:Math.atan2(vehicle.velocity.x,vehicle.velocity.z),
      phase:seed*.127, size:.9+(seed%17)*.009,style,
      coat:wardrobe[seed%wardrobe.length],hat:hats[(seed>>4)%hats.length],skin:[0xbc8966,0xc79475,0xd3a17d][(seed>>2)%3],
    };
  }

  function advance(actor,dt) {
    const v=actor.vehicle;
    for(let time=dt;time>0;time-=.04) {
      const step=Math.min(.04,time);
      v.update(step);
      actor.phase+=step*v.velocity.length()*tau/(1.32*actor.size);
      const turn=Math.atan2(v.velocity.x,v.velocity.z)-actor.angle;
      actor.angle+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,step*9);
    }
  }

  // Local routes follow the pavement geometry of the speculative sites.
  const promenades={
    "01":[[-109,198,109,198,.30],[-106,215,110,215,.30],[-92,180,89,180,.30]],
    "02":[[14,101,93,101,.25],[66,45,66,95,.25],[-89,51,-13,51,.25]],
    "06":[[-86,104,86,104,.25],[-86,71,86,71,.25],[-80,86,78,86,.25]],
    "07":[[127,-172,127,172,.335],[-128,-171,-128,172,.335],[132,-155,132,161,.335]],
    "11":[[-198,35.6,192,35.6,.325],[-194,51.6,187,51.6,.346],[-190,33.3,188,33.3,.325]],
    "18":[[-55,74,57,74,.323],[-34,94,34,94,.323],[-63,-46,-63,47,.323]],
    gate:[[-44,32,44,32,.298],[-46,48,46,48,.298],[-39,20,40,20,.298]],
    school:[[-48,38,47,38,.37],[-47,33,45,33,.37]],
  };

  // Only nearby tree crowns need the fine silhouette of individual sprays.
  function streetFoliage(group,scene) {
    const trees=[];
    scene.updateMatrixWorld(true);
    scene.traverse(node=>{
      for(const [x,z,height] of node.userData.streetTrees || []) {
        const p=new T.Vector3(x,0,z).applyMatrix4(node.matrixWorld);
        trees.push({x:p.x,z:p.z,height});
      }
    });
    const leafMap=M.texture(256,256,c=>{
      const random=M.randomFrom(1648);
      for(let i=0;i<88;i++) {
        const angle=i*2.4,r=Math.sqrt(random())*95;
        const x=128+r*Math.sin(angle),y=128+r*Math.cos(angle);
        c.strokeStyle="rgba(57,52,32,.68)";
        c.lineWidth=1.4;
        c.beginPath();c.moveTo(128,144);c.lineTo(x,y);c.stroke();
        for(let j=0;j<21;j++) {
          const px=x+(random()-.5)*47,py=y+(random()-.5)*41;
          c.fillStyle="hsl("+(68+random()*26)+", "+(24+random()*24)+"%, "+(22+random()*26+(126-py)*.055)+"%)";
          c.beginPath();
          c.ellipse(px,py,2+random()*3,4+random()*4,random()*Math.PI,0,tau);
          c.fill();
        }
      }
    },false);
    const sprays=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshLambertMaterial({
      map:leafMap,alphaTest:.47,side:T.DoubleSide,
    }),4800);
    sprays.frustumCulled=false;
    sprays.receiveShadow=true;
    sprays.name="Leaf clusters";
    group.add(sprays);
    const item=new T.Object3D(),tone=new T.Color();
    let px=Infinity,pz=Infinity;
    return function refresh(x,z) {
      if((x-px)**2+(z-pz)**2<100) return;
      px=x;pz=z;
      sprays.count=0;
      const nearby=trees.map(tree=>({...tree,d:(x-tree.x)**2+(z-tree.z)**2}))
        .filter(tree=>tree.d<112**2).sort((a,b)=>a.d-b.d);
      for(const tree of nearby) {
        const h=tree.height,random=M.randomFrom(Math.floor(tree.x*127+tree.z*47));
        const count=tree.d<50**2?42:16;
        if(sprays.count+count>4800) break;
        for(let i=0;i<count;i++) {
          const a=i*2.4+random()*.84;
          const y=.49+random()*.52;
          const r=h*(.25+random()*.10)*Math.sqrt(1-((y-.73)/.31)**2);
          const size=h*(.33+random()*.20);
          item.position.set(tree.x+r*Math.cos(a),y*h,tree.z+r*Math.sin(a));
          item.rotation.set((random()-.5)*1.6,Math.PI/2-a+(random()-.5)*1.5,random()*tau,"YXZ");
          item.scale.set(size,size*.96,1);
          item.updateMatrix();
          sprays.setMatrixAt(sprays.count,item.matrix);
          sprays.setColorAt(sprays.count++,tone.setScalar(.68+(y-.45)*.82));
        }
      }
      sprays.instanceMatrix.needsUpdate=true;
      if(sprays.instanceColor) sprays.instanceColor.needsUpdate=true;
    };
  }

  function create(scene,urban,stops) {
    const group=new T.Group();
    group.name="Berlin street life";
    scene.add(group);
    const atlas=urban.worldAtlas();
    const traffic=window.BERLIN_TRAFFIC.create(group,atlas,stops);
    const foliage=streetFoliage(group,scene);
    const walkers=window.BERLIN_ASSETS?.walkers(group);
    const capacity=64,people=crowd(group,capacity),actors=[],cars=[];
    const plaza=stops.find(stop=>stop.id==="03").position;
    const random=M.randomFrom(1935);
    function circuit(radius,y,start,sign,speed) {
      const path=Array.from({length:88},(_,i)=>{
        const a=start+sign*i*tau/88;
        return [plaza.x+Math.cos(a)*radius,y,plaza.z+Math.sin(a)*radius];
      });
      return traveller(path,speed,Math.floor(random()*65535));
    }
    for(const [r,n,dir] of [[45,10,1],[48.5,8,-1],[62,15,1],[66.5,13,-1]]) {
      for(let i=0;i<n;i++) actors.push(circuit(r,r<54?.336:.249,(i+random()*.72)*tau/n,dir,1.06+r*.004));
    }
    for(let i=0;i<7;i++) {
      const dir=i<4?1:-1;
      const actor=circuit(dir===1?80.1:83.8,.294,(i+.17)*tau/(dir===1?4:3),dir,dir===1?6.7:7.4);
      actor.mesh=window.BERLIN_VEHICLES
        ? window.BERLIN_VEHICLES.makeEliteVehicle(i,0,0,0,.294)
        : window.BERLIN_URBAN.streetCar([0x26373e,0x663b31,0x45473c,0x31343b][i%4],0,0,0);
      actor.mesh.traverse(o=>{o.castShadow=false;});
      group.add(actor.mesh);
      cars.push(actor);
    }
    function lane(a,b,y,seed) {
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      if(length<12) return;
      const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
      const point=t=>[a[0]+dx*t,y,a[1]+dz*t];
      let start=0;
      // Break a walk at water, walls and corners before assigning a path.
      for(let t=0;t<=length+1;t+=1) {
        const [x,,z]=point(t);
        if(t<length && !atlas.furnished?.(x,z,.88) && atlas.canWalk({x,z,y:1.55})) continue;
        const span=t-start-2;
        if(span>10) {
          const count=Math.ceil(span/31);
          for(let j=0;j<count;j++) {
            const from=start+1+j*span/count,to=from+span/count-.55;
            const s=(seed+j*571)>>>0;
            const at=from+(.10+.8*(s%983)/983)*(to-from);
            const ends=[point(from),point(to)];
            if(s%2) ends.reverse();
            actors.push(traveller([point(at),...ends],1.04+(s%47)*.009,s));
          }
        }
        start=t+1;
      }
    }
    for(const stop of stops) {
      const c=Math.cos(stop.rotation),s=Math.sin(stop.rotation);
      const local=(x,z)=>[stop.position.x+x*c+z*s,stop.position.z+z*c-x*s];
      for(const [x,z,u,v,y] of promenades[stop.id]||[])
        lane(local(x,z),local(u,v),y,Math.floor(random()*65535));
    }

    // Only populate visible streets. Map queries return stable road objects.
    const visited=new Set();
    let districtX=Infinity,districtZ=Infinity;
    function populate(x,z) {
      if(Math.hypot(x-districtX,z-districtZ)<45) return;
      districtX=x;
      districtZ=z;
      const {roads}=atlas.mapAt(x,z,168);
      for(const road of roads) {
        if(visited.has(road)) continue;
        visited.add(road);
        const {kind,line,width,bridge}=road;
        if(bridge || ["rail","steps","cycleway","track","service"].includes(kind)) continue;
        const path=["footway","path","pedestrian"].includes(kind);
        for(let i=1;i<line.length;i++) {
          const [a,b]=line[i-1],[u,v]=line[i];
          const len=Math.hypot(a-u,b-v);
          if(len<24) continue;
          const seed=Math.abs(Math.round(a*1049+b*1511+len*311));
          if(path && seed%4) continue;
          const dx=(u-a)/len,dz=(v-b)/len;
          const arterial=["trunk","primary","secondary","tertiary"].includes(kind);
          const sides=arterial?[-1,1]:[seed%2===0?1:-1];
          for(const side of sides) {
            const shift=path?0:side*(width*.5+(arterial?1.32:.88));
            const cut=Math.min(len*.22,7);
            const p=[a-dz*shift+cut*dx,b+dx*shift+cut*dz];
            const q=[u-dz*shift-cut*dx,v+dx*shift-cut*dz];
            const planned=kind==="proposed";
            if(planned && Math.hypot(a-plaza.x,b-plaza.z)<84 && Math.hypot(u-plaza.x,v-plaza.z)<84) continue;
            lane(p,q,planned?.245:path?.166:.181,seed+(side>0?503:0));
          }
        }
      }
    }
    return function update(camera,active,dt,future=true) {
      group.visible=active;
      if(!active) return false;
      const {x,z}=camera;
      populate(x,z);
      foliage(x,z);
      const near=[];
      for(const actor of actors) {
        const pos=actor.vehicle.position;
        const d=(pos.x-x)**2+(pos.z-z)**2;
        if(d>148**2) continue;
        if(dt) advance(actor,dt);
        if(d<112**2 && d>.72**2) near.push({actor,d});
      }
      people.clear();
      near.sort((a,b)=>a.d-b.d);
      walkers?.begin();
      for(const {actor,d} of near.slice(0,capacity)) people.draw(actor,walkers?.draw(actor,d));
      people.upload();
      const around=Math.hypot(plaza.x-x,plaza.z-z)<230;
      for(const car of cars) {
        car.mesh.visible=around;
        if(!around) continue;
        if(dt) advance(car,dt);
        car.mesh.position.copy(car.vehicle.position);
        car.mesh.rotation.y=car.angle;
      }
      const movingCars=traffic(x,z,dt,future);
      return movingCars || around || near.length>0;
    };
  }
  window.BERLIN_LIFE={create};
})();
