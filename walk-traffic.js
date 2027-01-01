/* Right-hand traffic on the same clipped centrelines as the street meshes.
   Join split OSM ways before assigning lanes. Do not extend through gaps. */
(function(){
  const T=window.THREE;
  if(!T) return;
  const usable=new Set(["primary","secondary","tertiary","residential","trunk","unclassified","proposed"]);
  const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const key=p=>Math.round(p[0]*10)+":"+Math.round(p[1]*10);
  function networks(roads,plaza){
    const nodes=new Map(),edges=[];
    for(const road of roads) {
      const {line,kind,width}=road;
      if(!usable.has(kind) || width<5.7 || line.length<2) continue;
      if(kind==="proposed" && line.every(p=>length(p,plaza)<85)) continue;
      const edge={road,used:false};
      edges.push(edge);
      for(const p of [line[0],line.at(-1)]) {
        const k=key(p);
        if(!nodes.has(k)) nodes.set(k,[]);
        nodes.get(k).push(edge);
      }
    }
    const routes=[];
    for(const edge of edges) {
      if(edge.used) continue;
      edge.used=true;
      const main=edge.road,points=main.line.slice();
      let width=main.width;
      for(let end=0;end<2;end++){
        points.reverse();
        for(;;){
          const a=points.at(-2),b=points.at(-1);
          let score=.78,extra=null;
          for(const other of nodes.get(key(b))||[]){
            const road=other.road;
            if(other.used || main.tram!==road.tram || (main.width>=18)!==(road.width>=18) || (main.width>=15)!==(road.width>=15) || main.bridge!==road.bridge || (main.kind==="proposed")!==(road.kind==="proposed")) continue;
            const forward=key(road.line[0])===key(b);
            const c=forward?road.line[1]:road.line.at(-2);
            const dot=((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))/(length(a,b)*length(b,c));
            if(dot>score) { score=dot; extra={other,forward}; }
          }
          if(!extra) break;
          extra.other.used=true;
          const road=extra.other.road;
          width=Math.min(width,road.width);
          points.push(...(extra.forward?road.line:road.line.slice().reverse()).slice(1));
        }
      }
      routes.push({points,width,tram:main.tram,kind:main.kind,y:main.voss?.29:main.bridge?.31:main.kind==="proposed"?.293:.21});
    }
    return routes;
  }

  function create(group,atlas,stops) {
    const plaza=stops.find(s=>s.id==="03").position;
    const officeHubs=stops.filter(s=>["11","12","13","14","15","16","17","18","19","20","21"].includes(s.id));
    const routes=networks(atlas.trafficRoads,[plaza.x,plaza.z]);
    const grid=new Map(),size=160;
    const cell=(x,z)=>Math.floor(x/size)+":"+Math.floor(z/size);
    for(const route of routes){
      for(let i=1;i<route.points.length;i++){
        const a=route.points[i-1],b=route.points[i],steps=Math.ceil(length(a,b)/80);
        for(let j=0;j<=steps;j++) {
          const k=cell(a[0]+(b[0]-a[0])*j/steps,a[1]+(b[1]-a[1])*j/steps);
          if(!grid.has(k)) grid.set(k,new Set());
          grid.get(k).add(route);
        }
      }
    }
    const pool=[],paints=new WeakMap();
    function car(i) {
      if(pool[i]) return pool[i];
      let mesh;
      if(window.BERLIN_VEHICLES) {
        mesh = window.BERLIN_VEHICLES.makeVehicle(i, 0, 0, 0, 0.293);
        mesh.userData.fadeable = true;
        const shadow = window.BERLIN_URBAN.streetCar(0x42423b+i,0,0,0).children[0];
        shadow.material=shadow.material.clone();
        mesh.add(shadow);
        mesh.material = window.BERLIN_VEHICLES.vehicleFadeMaterial(i, mesh);
      } else {
        mesh=window.BERLIN_URBAN.streetCar(0x42423b+i,0,0,0);
        window.BERLIN_ASSETS?.dressCar(mesh,i%4===2?"limousine":"sedan");
        mesh.children[0].material=mesh.children[0].material.clone();
      }
      mesh.name="City traffic";
      mesh.castShadow=false;
      group.add(mesh);
      paints.set(mesh,new Map());
      pool.push(mesh);
      return mesh;
    }
    function lanes(route) {
      const {points,width,kind,y}=route;
      const segments=[];
      let metres=0;
      for(let i=1;i<points.length;i++){
        const a=points[i-1],b=points[i],len=length(a,b);
        if(len<.1) continue;
        const dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len;
        const prev=segments.at(-1);
        const turn=prev && (dx*prev.dx+dz*prev.dz)<.83;
        segments.push({a,dx,dz,len,turn,metres});
        metres+=len;
      }
      if(metres<44) return [];
      const tracks=[];
      const fast=["trunk","primary","secondary"].includes(kind);
      const countPerSide=width>=18?3:width>=15?2:1;
      const laneWidth=(width-.8)/(countPerSide*2);
      const offsets=Array.from({length:countPerSide},(_,i)=>countPerSide===1?Math.min(width*.22,1.77):.22+(i+.5)*laneWidth);
      for(const shift of offsets)for(const side of [-1,1]){
        if(route.tram && shift===offsets[0])continue;
        let run=[];
        function complete() {
          if(run.length>=21){
            if(side<0) run.reverse();
            let dist=0;
            for(let i=0;i<run.length;i++){
              if(i) dist+=length(run[i],run[i-1]);
              run[i][2]=dist;
            }
            const seed=Math.abs(Math.sin(run[0][0]*5.41+run[0][1]*9.08));
            const count=Math.max(1,Math.round(dist/(fast?95:142)));
            // Match the near-side lane to the stop instead of comparing the
            // bus with the road centreline, which fails on divided boulevards.
            let halt,stopInfo,bestDistance=2.15;
            if(shift===offsets.at(-1)&&width>=5.9&&dist>40){
              for(const h of atlas.halts||[]){
                const x=h.x-h.nx*shift,z=h.z-h.nz*shift;
                for(let j=1;j<run.length-1;j++){
                  const p=run[j];
                  if(p[2]<12||p[2]>dist-12||Math.abs(x-p[0])>bestDistance)continue;
                  const d=Math.hypot(x-p[0],z-p[1]);
                  if(d>=bestDistance)continue;
                  if(atlas.crosswalks.some(([cx,cz])=>Math.abs((p[0]-cx)*h.nz-(p[1]-cz)*h.nx)<7.3&&Math.hypot(p[0]-cx,p[1]-cz)<width*.5+7.6))continue;
                  const a=run[j-1],b=run[j+1];
                  if((b[1]-a[1])*h.nx-(b[0]-a[0])*h.nz<2.4)continue;
                  bestDistance=d;halt=p;stopInfo=h;
                }
              }
            }
            const transit=shift===offsets.at(-1) && (halt || (width>=5.9 && dist>69 && side===1 && (fast || kind==="proposed" || seed>.57)));
            // A short, clear kerb bay in front of an office, away from bus stops.
            let pickup;
            if(width>=7.65 && width<18 && shift===offsets.at(-1) && dist>47){
              const move=Math.max(.65,width*.5-shift-1.15);
              let best=138;
              for(let j=9;j<run.length-9;j+=2){
                const p=run[j],a=run[j-1],b=run[j+1];
                const nearest=Math.min(...officeHubs.map(h=>Math.hypot(p[0]-h.position.x,p[1]-h.position.z)));
                if(nearest>=best||Math.abs((halt?.[2]??-100)-p[2])<19)continue;
                const angle=Math.atan2(b[0]-a[0],b[1]-a[1]),dx=Math.sin(angle),dz=Math.cos(angle);
                if(![-7,-4,0,4,7].every(k=>atlas.clearLane(p[0]-dz*move+dx*k,p[1]+dx*move+dz*k,dx,dz)))continue;
                if(atlas.parked?.some(([x,z])=>Math.hypot(p[0]-x,p[1]-z)<11))continue;
                pickup={at:p[2],move};best=nearest;
              }
            }
            const busType=stopInfo?.variant??Math.floor(seed*8)%3;
            tracks.push({run,dist,y,count,pickup,transit,busType,station:stopInfo?.id,halt:halt?.[2],speed:(fast?7.3:5.4)+seed*1.1,phase:seed*dist/count});
          }
          run=[];
        }
        let segment=0;
        for(let t=3;t<metres-3;t+=1.75) {
          while(segment<segments.length-1 && t>segments[segment].metres+segments[segment].len) {
            if(segments[++segment].turn) complete();
          }
          const {a,dx,dz,metres:base}=segments[segment];
          const x=a[0]+dx*(t-base),z=a[1]+dz*(t-base);
          const cx=x-dz*side*shift,cz=z+dx*side*shift;
          const valid=Math.hypot(cx-plaza.x,cz-plaza.z)>86.5 &&
            atlas.clearLane(cx,cz,dx,dz);
          if(!valid || (run.length && length(run.at(-1),[cx,cz])>3.25)) complete();
          if(valid) run.push([cx,cz]);
        }
        complete();
      }
      return tracks;
    }
    let previous="",active=[],clock=0;
    const buses=[[],[],[]];
    function busModel(variant,i){
      if(buses[variant][i])return buses[variant][i];
      const bus=window.BERLIN_STREET.model("omnibus",variant);
      bus.userData.variant=variant;
      const shade=window.BERLIN_URBAN.streetCar(0x42423b,0,0,0).children[0];
      shade.scale.set(1.34,1,2.1);
      shade.userData.contact=true;
      bus.add(shade);
      bus.traverse(o=>{
        if(!o.isMesh)return;
        o.material=o.material.clone();
        o.material.transparent=true;
        o.castShadow=false;
      });
      buses[variant].push(bus);group.add(bus);
      return bus;
    }
    function frame(x,z,dt,future=true) {
      clock+=dt;
      if(previous!==cell(x,z)) {
        previous=cell(x,z);
        const around=new Set();
        for(let i=-2;i<=2;i++) for(let j=-2;j<=2;j++)
          for(const route of grid.get(cell(x+i*size,z+j*size))||[]) around.add(route);
        active=[...around].flatMap(route=>route.tracks ||= lanes(route));
        // Phase newly entered streets so a car does not mask the building on arrival.
        for(const lane of active) {
          if(lane.initialized) continue;
          lane.initialized=true;
          const spacing=lane.dist/lane.count;
          const at=lane.run.find(p=>Math.hypot(p[0]-x,p[1]-z)<10);
          if(at) lane.phase=(at[2]+spacing*.55-clock*lane.speed%spacing+spacing)%spacing;
        }
      }
      const visible=[];
      for(const {run,dist,y,count,speed,phase,transit,halt,pickup,busType,station} of active) {
        const service=Boolean(transit);
        for(let i=service?-1:0;i<count;i++){
          const bus=i<0;
          let d=(clock*speed+phase+i*dist/count)%dist;
          const express=i===0&&pickup;
          let open=0;
          if(bus || express) {
            // A 4 s dwell, then quadratic acceleration over the first 6 m.
            const v=Math.min(7,speed);
            const ramp=12/v;
            const stop=express?pickup.at:halt;
            const start=stop??0;
            const period=dist/v+(stop?4+ramp:0);
            const t=(clock+(express?phase%4:stop?1.7:phase/v))%period;
            let travel=t*v;
            if(stop) {
              if(t<4){
                travel=0;
                if(bus)open=Math.min(1,t/.66,(4-t)/.66);
              }
              else if(t<4+ramp)travel=6*((t-4)/ramp)**2;
              else if(t>period-ramp)travel=dist-6*((period-t)/ramp)**2;
              else travel=(t-4-ramp/2)*v;
            }
            d=(start+travel)%dist;
          }
          const fade=Math.min(1,(Math.min(d,dist-d)-(bus?5.3:2.9))/6);
          if(fade<=0) continue;
          let lo=0,hi=run.length-1;
          while(hi-lo>1) {
            const mid=(lo+hi)>>1;
            if(run[mid][2]<d) lo=mid; else hi=mid;
          }
          const a=run[lo],b=run[hi],t=(d-a[2])/(b[2]-a[2]);
          let u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t;
          let turn=0;
          if(express) {
            const q=Math.min(1,Math.abs(d-pickup.at)/15);
            const easing=1-q*q*(3-2*q),move=pickup.move*easing;
            const h=Math.atan2(b[0]-a[0],b[1]-a[1]);
            u-=Math.cos(h)*move;v+=Math.sin(h)*move;
            turn=Math.sign(d-pickup.at)*Math.atan(pickup.move*6*q*(1-q)/15);
          }
          const range=Math.hypot(u-x,v-z);
          // The kerb is a valid viewing position, including while doors are open.
          if(range>196 || range<(bus?1.3:2.8) || !atlas.canWalk({x:u,z:v,y:1.55})) continue;
          const left=run[Math.max(0,lo-1)],right=run[Math.min(run.length-1,hi+1)];
          const angle=Math.atan2(right[0]-left[0],right[1]-left[1])+turn;
          if(bus){
            const dx=Math.sin(angle),dz=Math.cos(angle);
            if([-4.94,-2.5,0,2.5,4.94].some(t=>!atlas.clearLane(u+t*dx,v+t*dz,dx,dz)))continue;
          }
          visible.push({bus,open,station,busType:future?busType:2,u,v,range,angle,y,fade:Math.min(fade,(196-range)/26),express:!!express,variant:Math.abs(Math.floor(phase*17+run[0][0]*3)+i*13)});
        }
      }
      visible.sort((a,b)=>Number(b.bus)-Number(a.bus)||a.range-b.range);
      let busCount=0,carCount=0;
      const used=[0,0,0];
      const accepted=[];
      for(const obj of visible) {
        if(accepted.length>=22) break;
        if(accepted.some(a=>{
          const dx=a.u-obj.u,dz=a.v-obj.v,si=Math.sin(a.angle),co=Math.cos(a.angle);
          const turn=Math.abs(Math.sin(obj.angle-a.angle));
          return Math.abs(dx*co-dz*si)<(a.bus?2.45:2.1)+turn*(obj.bus?4:1.5) &&
            Math.abs(dx*si+dz*co)<(a.bus?5.25:2.55)+(obj.bus?5.25:2.55);
        }))continue;
        if(obj.bus) {
          if(busCount>=4 || accepted.some(a=>a.bus && Math.hypot(a.u-obj.u,a.v-obj.v)<44))continue;
          const bus=busModel(obj.busType,used[obj.busType]++);
          busCount++;
          bus.userData.serves=obj.station||null;
          bus.userData.doorOpen=obj.open;
          bus.visible=true;
          bus.position.set(obj.u,obj.y,obj.v);
          bus.rotation.y=obj.angle;
          for(const mesh of bus.children) {
            if(mesh.userData.leaf)mesh.position.z=-4.14+mesh.userData.leaf*(.292+.54*obj.open);
            if(!mesh.material)continue;
            mesh.material.opacity=obj.fade;
            const fading=!!mesh.userData.contact||obj.fade<.999;
            if(mesh.material.transparent!==fading){
              mesh.material.transparent=fading;
              mesh.material.needsUpdate=true;
            }
          }
          accepted.push(obj);
          continue;
        }
        const mesh=car(carCount++);
        if(window.BERLIN_VEHICLES) {
          const V = window.BERLIN_VEHICLES;

          const seed = obj.variant;
          const fleetIdx = obj.express
            ? V.ELITE_INDICES[seed % V.ELITE_INDICES.length]
            : seed % V.FLEET.length;
          mesh.userData.pickup=obj.express;
          mesh.userData.fleetIndex = fleetIdx;
          mesh.geometry = V.vehicleGeometry(fleetIdx);
          mesh.material = mesh.userData.paint = V.vehicleFadeMaterial(fleetIdx, mesh);
        } else {
          const type=obj.variant===2?"limousine":"sedan";
          if(mesh.userData.carType!==type) window.BERLIN_ASSETS?.dressCar(mesh,type);
        }
        if(mesh.material!==mesh.userData.paint){
          const cache=paints.get(mesh),source=mesh.material;
          if(!cache.has(source)) {
            const paint=source.clone();
            paint.transparent=true;
            cache.set(source,paint);
          }
          mesh.material=mesh.userData.paint=cache.get(source);
        }
        mesh.material.opacity=obj.fade;
        mesh.children[0].material.opacity=obj.fade;
        mesh.position.set(obj.u,obj.y,obj.v);
        mesh.rotation.y=obj.angle;
        mesh.visible=true;
        accepted.push(obj);
      }
      buses.forEach((pool,k)=>{for(let i=used[k];i<pool.length;i++)pool[i].visible=false;});
      for(let i=carCount;i<pool.length;i++) pool[i].visible=false;
      return active.length>0;
    }
    return frame;
  }
  window.BERLIN_TRAFFIC={create};
})();
