// Run with Playwright Core on NODE_PATH. CHROME_PATH can select a local browser.
const assert=require("node:assert/strict");
const { chromium }=require("playwright-core");
const { pathToFileURL }=require("node:url");
const path=require("node:path");
(async()=>{
  const browser=await chromium.launch({
    executablePath:process.env.CHROME_PATH||"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    args:["--enable-webgl","--use-angle=swiftshader","--enable-unsafe-swiftshader"]
  });
  try {
    const page=await browser.newPage({viewport:{width:720,height:510},reducedMotion:"reduce"});
    const errors=[];
    page.on("pageerror",error=>{console.error(error.stack);errors.push(error.message)});
    page.on("console",entry=>{if(entry.type()==="error")errors.push(entry.text().slice(0,320))});
    await page.addInitScript(()=>{
      // Inspect the same scene objects and location data used by the public world map.
      for(const [key,wrap] of Object.entries({
        BERLIN_MODEL(module){
          const build=module.landscape;
          module.landscape=(scene,...args)=>{
            window.cityScene=scene;
            return window.model=build(scene,...args);
          };
        },
        BERLIN_WORLD(module){
          const create=module.create;
          module.create=options=>{window.cityMap=options;return create(options)};
        },
        BERLIN_LIFE(module){
          const create=module.create;
          module.create=(...args)=>window.liveScene=create(...args);
        }
      }))Object.defineProperty(window,key,{configurable:true,set(module){
        wrap(module);Object.defineProperty(window,key,{value:module});
      }});
    });
    await page.context().setOffline(true);
    const url=pathToFileURL(path.resolve(__dirname,"../walk.html"));
    await page.goto(url.href+"?lang=ru&view=world&stop=17",{waitUntil:"domcontentloaded",timeout:240000});
    await page.waitForFunction(()=>window.liveScene&&cityScene.getObjectByName("1955 · Alternative history"),null,{timeout:240000});
    await page.waitForFunction(()=>window.model?.transit&&cityMap.atlas.halts?.length);
    await page.waitForFunction(()=>{
      const textures=new Set();
      cityScene.traverse(o=>{const m=o.material;if(m?.normalMap?.image?.width&&m.map?.image?.width)textures.add(m.map.name)});
      return textures.size>=6;
    });
    const result=await page.evaluate(()=>{
      const {stops,atlas}=cityMap;
      const invalid=[],vehicles=new Set(),pickups=new Set(),traffic=[],blocked=[],roads=[];
      const served=new Set(),busTypes=new Set(),badTextures=new Set();
      const transit=model.transit;
      const moved=new Set(),pauses=new Set(),railErrors=[];
      const districts=cityScene.getObjectByName("Berlin street life");
      let lanterns=0,trees=0;
      cityScene.traverse(o=>{lanterns+=o.userData.lamps?.length||0;trees+=o.userData.streetTrees?.length||0});
      const inspected=new Set();
      cityScene.traverse(o=>{
        const mat=o.material;
        if(!mat?.map||inspected.has(o.geometry))return;
        inspected.add(o.geometry);
        // Point sprites use gl_PointCoord. Surface maps require a valid UV per vertex.
        const uv=o.geometry.attributes.uv;
        if(!mat.map.image?.width || !mat.map.image?.height ||
           (o.isMesh&&(!uv||uv.count!==o.geometry.attributes.position.count||!uv.array.every(Number.isFinite))))
          badTextures.add(o.name||mat.name||o.type);
      });
      for(const s of stops){
        const p=new THREE.Vector3(s.walkX,1.7,s.walkZ);
        if(!atlas.canWalk(p))invalid.push(s.id);
        const dirs=Array.from({length:4},(_,j)=>new THREE.Vector3(Math.cos(j*Math.PI/2),0,Math.sin(j*Math.PI/2)));
        if(!dirs.some(v=>atlas.canWalk(p.clone().add(v))))blocked.push(s.id);
        const near=atlas.mapAt(p.x,p.z,210);
        const moving=new Set();
        for(let i=0;i<42;i++){
          const before=transit.trains.map(o=>o.position.clone());
          transit.frame(p,true,.8);
          transit.trains.forEach((train,j)=>{
            const {axis,from,to}=train.userData.railMotion;
            const distance=train.position.distanceTo(before[j]);
            if(!Number.isFinite(distance)||train.position[axis]<Math.min(from,to)-.001||train.position[axis]>Math.max(from,to)+.001)railErrors.push(train.name);
            if(distance>.003)moved.add(j);
            else if(train.parent.position.distanceToSquared(p)<400**2)pauses.add(j);
          });
        }
        for(let i=0;i<5;i++){
          liveScene(p,true,i?.54:0,true);
          for(const bus of districts.children)if(bus.name==="Street · omnibus"&&bus.visible){
            busTypes.add(bus.userData.variant);
            if(bus.userData.doorOpen>.2&&bus.children.filter(c=>c.userData.leaf).length===2)served.add(bus.userData.serves);
          }
          for(const o of districts.children)if(o.name==="City traffic"&&o.visible){
            vehicles.add(o.userData.fleetIndex);
            moving.add(o.position.x.toFixed(2)+":"+o.position.z.toFixed(2));
            if(o.userData.pickup)pickups.add(s.id);
            if(!Number.isFinite(o.position.length()))invalid.push(s.id+" traffic");
          }
        }
        traffic.push([s.id,moving.size,near.roads.length]);
      }
      // Sample proposed road centrelines independently of lane paint and vehicle routes.
      for(const road of atlas.trafficRoads.filter(r=>r.kind==="proposed")){
        const line=road.line;
        for(let i=1;i<line.length;i++){
          const [x,z]=line[i-1],[u,v]=line[i],len=Math.hypot(u-x,v-z);
          for(let d=.7;d<len;d+=1.2){
            const px=x+d*(u-x)/len,pz=z+d*(v-z)/len;
            if(model.urban.blocked({x:px,y:1.55,z:pz},.28)){
              roads.push([+px.toFixed(1),+pz.toFixed(1)]);break;
            }
          }
        }
      }
      const future=cityScene.getObjectByName("1955 · Alternative history");
      const count=name=>cityScene.getObjectsByProperty("name",name).length;
      const fleet=BERLIN_VEHICLES.FLEET;
      const spray=cityScene.getObjectsByProperty("name","Fountain · spray");
      const before=spray.map(o=>o.geometry.attributes.position.array.slice());
      model.updateSpray(1.05);
      const movingSprays=spray.filter((o,i)=>{
        const values=o.geometry.attributes.position.array;
        return values.every(Number.isFinite)&&values.some((v,j)=>v!==before[i][j]);
      }).length;
      const bodyCount=new Set(fleet.map((spec,i)=>BERLIN_VEHICLES.vehicleGeometry(i).uuid)).size;
      return {stops:stops.length,subwayStations:Object.keys(BERLIN_SUBWAY.stations).length,invalid,blocked,roads,traffic,trees,lanterns,
        joins:atlas.network.stats,badTextures:[...badTextures],railErrors,tramLines:transit.routes.length,
        railVehicles:transit.trains.length,moving:moved.size,pauses:pauses.size,busTypes:[...busTypes],served:[...served],
        shopfronts:cityScene.getObjectByName("Berlin · Gründerzeit").children.length,
        boards:count("City billboard"),roofs:count("Roof sign"),paint:atlas.paintStats,
        officers:count("Street · officer"),signals:count("Street · trafficLight"),
        wide:atlas.trafficRoads.filter(r=>r.width>=18).length,parked:atlas.parked.length,
        vehicleTypes:vehicles.size,fleet:fleet.length,bodyCount,pickups:[...pickups],
        water:model.fountains.length,movingSprays,visible:future.visible};
    });
    console.log(JSON.stringify(result));
    assert.deepEqual(result.invalid,[]);
    assert.deepEqual(result.railErrors,[]);
    assert.deepEqual(result.badTextures,[]);
    assert.ok(result.subwayStations>=7,"expected at least 7 U-Bahn stations");
    assert.ok(result.tramLines>=3&&result.railVehicles>=12);
    assert.equal(result.moving,result.railVehicles);
    assert.equal(result.pauses,result.railVehicles);
    assert.ok(result.joins.joined>0&&result.served.length>0&&result.busTypes.length>=3);
    assert.deepEqual(result.blocked,[]);
    assert.deepEqual(result.roads,[]);
    assert.equal(result.stops,31);
    assert.ok(result.movingSprays>=3);
    for(const key of ["boards","roofs","signals","officers","lanterns","water","wide","parked"])
      assert.ok(result[key]>0,key);
    assert.ok(result.fleet>=20&&result.bodyCount>=20);
    assert.ok(result.pickups.length>0);
    await page.evaluate(()=>document.querySelector("#walk-time").click());
    await page.waitForFunction(()=>cityScene.getObjectByName("Lantern pools").visible);
    await page.evaluate(()=>document.querySelector("#walk-era").click());
    await page.waitForFunction(()=>!cityScene.getObjectByName("1955 · Alternative history").visible);
    await page.keyboard.press("KeyM");
    await page.waitForFunction(()=>document.querySelector("#world-map").open);
    assert.equal(await page.locator("[data-world-stop]").count(),result.stops);
    const dest=await page.evaluate(()=>{
      const row=[...document.querySelectorAll(".world-local-row")].find(r=>r.querySelector("[data-world-stop]").dataset.worldStop!=="17");
      if(!row)return null;
      const id=row.querySelector("[data-world-stop]").dataset.worldStop;
      row.querySelector(".world-jump").click();
      return id;
    });
    assert.ok(dest);
    await page.waitForFunction(id=>!document.querySelector("#world-map").open&&new URL(location.href).searchParams.get("stop")===id,dest);
    await page.keyboard.press("KeyM");
    await page.waitForFunction(()=>document.querySelector("#world-map").open);
    await page.evaluate(()=>{
      const sel=document.querySelector("#world-aerial");
      sel.value="1928";
      sel.dispatchEvent(new Event("change"));
    });
    await page.waitForTimeout(250);
    await page.locator('[data-transit="03"]').click();
    await page.waitForFunction(()=>document.body.classList.contains("in-subway")&&location.search.includes("stop=03"));
    await page.locator("#world-subway").click();
    await page.waitForFunction(()=>!document.body.classList.contains("in-subway"));
    await page.keyboard.press("KeyM");
    await page.waitForFunction(()=>document.querySelector("#world-map").open);
    await page.locator('[data-transit="stationZoo"]').first().click();
    await page.waitForFunction(()=>location.search.includes("transit=platform")&&!document.querySelector("#world-map").open);
    assert.deepEqual(errors,[]);
    console.log("OK · street poses, junctions, material maps, trams, 7 U-Bahn stations, aerial overlay, platforms, buses, fleet, lighting, archive, map");
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
