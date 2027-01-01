/* Historical proposals and architectural details. The surrounding city and
 * the footprints of existing offices are supplied by the urban data layer. */
(function () {
  const T = window.THREE;
  if (!T) return;

  const boxGeometry = new T.BoxGeometry();
  const materials = {};
  const material = (color) => materials[color] ||= new T.MeshStandardMaterial({ color, roughness: 0.9 });
  const point = ([lat, lon]) => new T.Vector3((lon - 13.37) * 67700, 0, (52.51 - lat) * 111200);
  const pale = 0xe8e4da;
  const lightStone = 0xf2efe6;
  const stone = 0xdcd7ca;
  const brick = 0xa4715b;
  const plaster = 0xece8de;
  const roof = 0x86827b;
  const glass = 0x536667;

  const surfaceMaterials = new Map();
  function masonry(geometry, faceDimensions, type, color, tile) {
    const mapped=geometry.clone();
    const uv=mapped.getAttribute("uv");
    faceDimensions.forEach(([w,h],face)=>{
      for(let i=face*4;i<face*4+4;i++) uv.setXY(i,uv.getX(i)*w/tile,uv.getY(i)*h/tile);
    });
    const key=`${type}:${color}`;
    if (!surfaceMaterials.has(key)) surfaceMaterials.set(key,window.BERLIN_MATERIALS.finish(type,color));
    return new T.Mesh(mapped,surfaceMaterials.get(key));
  }

  function box(group, x, y, z, width, height, depth, color) {
    const landmarkStone=[pale,lightStone,stone,plaster,brick].includes(color) && height>3.5 && width>3.5;
    const mesh=landmarkStone
      ? masonry(boxGeometry,[[depth,height],[depth,height],[width,depth],[width,depth],[width,height],[width,height]],
        color===brick?"brick":"stone",color,color===brick?2.1:4.7)
      : new T.Mesh(boxGeometry,material(color));
    mesh.scale.set(width, height, depth);
    mesh.position.set(x, y, z);
    mesh.castShadow = height > 2;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  function cylinder(group, x, y, z, r, h, color, top = r, segments = 48) {
    const mesh = new T.Mesh(new T.CylinderGeometry(top, r, h, segments), material(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = h > 2;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  function reserve(group,x,z,w,d,height) {
    const corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([dx,dz])=>[x+dx,z+dz]);
    (group.userData.footprints ||= []).push({rings:[corners],height});
  }

  function building(group, x, z, w, d, h, color, rows, bays, hip = false) {
    reserve(group,x,z,w,d,h);
    const base = h / rows;
    box(group, x, h / 2, z, w, h, d, color);
    box(group, x, .5, z, w + .45, 1, d + .45, stone);
    box(group, x, h - .26, z, w + .55, .52, d + .55, lightStone);
    if (hip) {
      const corners = [
        [-w / 2, 0, -d / 2], [w / 2, 0, -d / 2], [w / 2, 0, d / 2], [-w / 2, 0, d / 2],
        [-w * .36, 2.8, 0], [w * .36, 2.8, 0]
      ];
      const figures = [[0, 4, 5], [0, 5, 1], [1, 5, 2], [2, 5, 4], [2, 4, 3], [3, 4, 0]];
      const geometry = new T.BufferGeometry();
      geometry.setAttribute("position", new T.Float32BufferAttribute(figures.flatMap((f) => f.flatMap((i) => corners[i])), 3));
      geometry.computeVertexNormals();
      const mesh = new T.Mesh(geometry, material(roof));
      mesh.position.set(x, h, z);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    } else {
      box(group, x, h + .13, z, w * .98, .26, d * .98, roof);
    }

    const sideBays = Math.max(2, Math.round(bays * d / w));
    const frames = new T.InstancedMesh(boxGeometry, material(lightStone), 2 * rows * (bays + sideBays));
    const panes = new T.InstancedMesh(boxGeometry, material(glass), frames.count);
    const horizontal = new T.InstancedMesh(boxGeometry, material(lightStone), frames.count);
    const unit = new T.Object3D();
    let i = 0;
    for (let row = 0; row < rows; row++) {
      const y = base * (row + .55);
      const wh = base * .51;
      for (const plane of [0, 1, 2, 3]) {
        const front = plane < 2;
        const sign = plane % 2 ? -1 : 1;
        const count = front ? bays : sideBays;
        const ww = Math.min(front ? w / count * .52 : d / count * .52, base * (color === brick ? .81 : .57));
        for (let col = 0; col < count; col++) {
          const along = ((col + .5) / count - .5) * (front ? w : d) * .96;
          unit.rotation.y = front ? 0 : Math.PI / 2;
          unit.position.set(x + (front ? along : sign * (w / 2 + .045)), y, z + (front ? sign * (d / 2 + .045) : along));
          unit.scale.set(ww + .23, wh + .2, .14);
          unit.updateMatrix();
          frames.setMatrixAt(i, unit.matrix);
          unit.position.add(front ? new T.Vector3(0, 0, sign * .085) : new T.Vector3(sign * .085, 0, 0));
          unit.scale.set(ww, wh, .05);
          unit.updateMatrix();
          panes.setMatrixAt(i, unit.matrix);
          unit.position.add(front ? new T.Vector3(0, wh * .03, sign * .036) : new T.Vector3(sign * .036, wh * .03, 0));
          unit.scale.set(ww, .075, .035);
          unit.updateMatrix();
          horizontal.setMatrixAt(i++, unit.matrix);
        }
      }
    }
    frames.receiveShadow = panes.receiveShadow = horizontal.receiveShadow = true;
    group.add(frames, panes, horizontal);
  }

  function office(group, model) {
    if (model === "13") {
      building(group, -22, 0, 52, 23, 24, pale, 6, 13);
      building(group, 23, 0, 39, 23, 23, pale, 6, 10);
      building(group, 28, -19, 28, 19, 22, stone, 6, 7);
    } else if (model === "14") {
      building(group, 0, 0, 56, 20, 20, stone, 5, 12, true);
      building(group, -18, -22, 20, 27, 20, plaster, 5, 5, true);
      building(group, 18, -20, 20, 25, 20, plaster, 5, 5, true);
      box(group, -26, 4.3, 11.6, 6, .35, 3.5, roof);
    } else if (model === "15") {
      building(group, 0, -44, 112, 23, 18, pale, 4, 22, true);
      building(group, -45, -1, 24, 64, 16, pale, 4, 5, true);
      building(group, 45, -1, 24, 64, 16, pale, 4, 5, true);
      building(group, 18, -37, 13, 13, 37, stone, 9, 3, true);
      const clock = cylinder(group, 18, 33.5, -30.4, 2.4, .15, roof, 2.4, 32);
      clock.rotation.x = Math.PI / 2;
      const face = cylinder(group, 18, 33.5, -30.3, 2.15, .12, lightStone, 2.15, 32);
      face.rotation.x = Math.PI / 2;
      box(group, 18, 34, -30.22, .15, 1.1, .10, roof);
      box(group, 18.6, 33.5, -30.22, 1.2, .15, .10, roof);
    } else if (model === "16") {
      for (let i = -2; i < 3; i++) {
        const wing = new T.Group();
        wing.position.set(i * 19, 0, -i * i * 1.65);
        wing.rotation.y = -i * .17;
        building(wing, 0, 0, 21, 21, 24, stone, 6, 5);
        group.add(wing);
      }
    } else if (model === "17") {
      building(group, 0, -3, 67, 25, 24, lightStone, 6, 15);
      building(group, -23, -22, 21, 36, 24, pale, 6, 5);
      building(group, 23, -22, 21, 36, 24, pale, 6, 5);
      box(group, 0, 2.4, 10.1, 6.2, 4.8, 1.2, roof);
    } else if (model === "19") {
      building(group, 0, 0, 96, 22, 22, pale, 5, 23, true);
      building(group, 36, -22, 24, 31, 22, stone, 5, 6, true);
      building(group, -37, -22, 22, 31, 21, stone, 5, 5, true);
    } else if (model === "20") {
      building(group, 0, 0, 77, 20, 20, lightStone, 5, 18, true);
      building(group, -28, -18, 21, 29, 20, plaster, 5, 5, true);
      box(group, -2, 2.4, 10.2, 5.2, 4.2, .5, roof);
    } else if (model === "21") {
      building(group, -27, 0, 69, 20, 40, brick, 10, 15);
      building(group, 26, -5, 39, 21, 32, brick, 8, 10);
      building(group, 44, -30, 21, 38, 21, brick, 5, 5);
      building(group, -52, -18, 20, 22, 45, brick, 11, 5);
      for (const y of [11, 21, 31]) box(group, -27, y, 10.13, 68, .14, .3, lightStone);
    }
  }

  function monument(group, id) {
    if (id === "01") {
      window.BERLIN_HISTORIC.build(group,"01-base");
      const warmStone = 0xf0ece2;
      const domeCopper = 0xd0d7d2;
      const domeRib = 0xe4e8e4;
      const goldTrim = 0xd4b263;
      cylinder(group, 0, 90, 0, 122, 42, warmStone);
      // Stepped drum ring mouldings: cylinder(group, x, y, z, r, h, color, top, segments)
      for (const [ry, rr, rh, rc] of [[71, 124.2, 2.2, 0xe1dcd0], [108, 124.4, 2.8, 0xf2eee4], [112.5, 125.6, 2.4, 0xdbd6ca]]) {
        cylinder(group, 0, ry, 0, rr, rh, rc, rr, 96);
      }
      // Pale architectural-model silver-celadon dome shell with crisp ivory ribs
      const dome = new T.Mesh(new T.SphereGeometry(123, 84, 42, 0, Math.PI * 2, 0, Math.PI / 2), material(domeCopper));
      dome.scale.y = 1.17;
      dome.position.y = 111;
      dome.castShadow = dome.receiveShadow = true;
      group.add(dome);
      const ribMaterial = material(domeRib);
      const trimMaterial = material(0xedece6);
      // 48 crisp radial meridian ribs + 5 horizontal coffer bands
      for (let i = 0; i < 48; i++) {
        const meridian = i * Math.PI / 24;
        const points = Array.from({ length: 21 }, (_, j) => {
          const theta = 0.08 + j * (Math.PI / 2 - 0.08) / 20;
          return new T.Vector3(123.5 * Math.sin(theta) * Math.cos(meridian),
            111 + 144.6 * Math.cos(theta), 123.5 * Math.sin(theta) * Math.sin(meridian));
        });
        const rib = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points), 24, i % 2 === 0 ? 0.92 : 0.48, 5, false), i % 2 === 0 ? ribMaterial : trimMaterial);
        group.add(rib);
      }
      for (let k = 1; k <= 5; k++) {
        const theta = k * (Math.PI / 2) / 6.2;
        const ringGeo = new T.TorusGeometry(123.4 * Math.sin(theta), k === 5 ? 1.15 : 0.62, 6, 96);
        ringGeo.rotateX(Math.PI / 2);
        const ringMesh = new T.Mesh(ringGeo, ribMaterial);
        ringMesh.position.y = 111 + 144.4 * Math.cos(theta);
        group.add(ringMesh);
      }
      // Tall oculus collar & gilded base band
      cylinder(group, 0, 255, 0, 26, 7, 0xd8d0be, 22, 48);
      cylinder(group, 0, 259, 0, 16, 11, warmStone, 14.5, 48);
      const oculusRing = new T.Mesh(new T.TorusGeometry(15.2, 0.75, 8, 48), material(goldTrim));
      oculusRing.rotateX(Math.PI / 2);
      oculusRing.position.y = 259.2;
      group.add(oculusRing);
    }
  }

  function telefunkenTower() {
    // At the northeast corner of the Hertlein complex, facing the former parade ground.
    const group=new T.Group();
    group.position.copy(point([52.421213,13.286987]));
    group.rotation.y=.40;
    building(group,0,0,11.8,11.8,35,pale,9,3,true);
    for (const turn of [0,Math.PI/2]) {
      const wall=new T.Group();
      wall.rotation.y=turn;
      box(wall,0,31.9,5.98,7.2,5.1,.24,stone);
      const clock=cylinder(wall,0,32.85,6.12,2.1,.12,roof,2.1,32);
      clock.rotation.x=Math.PI/2;
      const face=cylinder(wall,0,32.85,6.21,1.93,.11,lightStone,1.93,32);
      face.rotation.x=Math.PI/2;
      for (let hour=0;hour<12;hour++) {
        const angle=hour*Math.PI/6;
        const mark=box(wall,Math.sin(angle)*1.61,32.85+Math.cos(angle)*1.61,6.29,.116,.22,.025,roof);
        mark.rotation.z=-angle;
      }
      box(wall,.51,32.85,6.30,1.12,.10,.045,roof);
      box(wall,0,33.38,6.32,.11,1.13,.045,roof);
      group.add(wall);
    }
    return group;
  }

  const builtProfiles = new Map();
  function useFootprint(stop, ids, profile) {
    for (const id of ids) builtProfiles.set(id, { stop, ...profile });
  }
  useFootprint("13", [24294004, 192616922], { color:0xefe8d2, stone:0xc8c3b6, levels:7, bay:2.86 });
  useFootprint("14", [56072711], { color:0xf8f8f5, stone:0x8a8780, levels:5, bay:3.02, roof:"hipped", roofRise:3.45 });
  useFootprint("15", [437156165, 395475490, 395475103, 278466224, 278466256, 278466151, 278466164, 278466172, 278466166],
    { color:0xf2f1eb, stone:0xd6d6cf, levels:4, height:16.5, bay:3.0, roof:"flat", roofColor:0x94877e });
  useFootprint("16", [12705524], { color:0xe4e0d6, stone:0xcbc5b9, height:21.8, levels:5, bay:2.92, roofColor:0x8d8580 });
  useFootprint("17", [-3231], { color:0xe6e1d6, stone:0xd2cdc1, height:20.3, levels:5, bay:2.16, roof:"hipped", roofRise:3.7, roofColor:0x787067 });
  useFootprint("19", [1073315728, 32156333], { color:0xe6e0d3, stone:0xcac2b5, height:18.3, levels:5, bay:3.25, roof:"hipped", roofColor:0x7d746b,
    doors:[[52.509412,13.266927],[52.509444,13.267630]], doorTone:0x5d4940 });
  useFootprint("20", [36998736], { color:0xeee7da, stone:0xbcb3a5, height:18.4, levels:5, bay:3.35, roof:"hipped", roofColor:0x82776d,
    doors:[[52.509282,13.265765]], doorTone:0x594a41 });
  useFootprint("21", [344843902,344843904,344843907,344843908,344843910,344843912,344843915,344843918],
    { wall:"brick", color:0xb37258, stone:0xcfc3b2, roofColor:0x85827c, bay:3.05 });

  // One particle buffer per basin, in the same local coordinates as its water jets.
  function fountainSpray(fountains) {
    const basins=new Map();
    for(const jet of fountains) {
      if(!jet.userData.fountainJet || !jet.geometry.parameters.path)continue;
      if(!basins.has(jet.parent))basins.set(jet.parent,[]);
      basins.get(jet.parent).push(jet);
    }
    const sprite=window.BERLIN_MATERIALS.texture(32,32,c=>{
      const gradient=c.createRadialGradient(16,16,2,16,16,16);
      gradient.addColorStop(0,"#ffffff");gradient.addColorStop(.6,"#d4f5ffbf");gradient.addColorStop(1,"#d4f5ff00");
      c.fillStyle=gradient;c.fillRect(0,0,32,32);
    },false);
    const mist=new T.PointsMaterial({size:.095,map:sprite,transparent:true,opacity:.88,depthWrite:false});
    const updates=[];
    for(const [parent,jets] of basins) {
      const geo=new T.BufferGeometry(),p=new T.Vector3(),centre=new T.Vector3();
      const each=28;
      const positions=new T.BufferAttribute(new Float32Array(jets.length*each*3),3).setUsage(T.DynamicDrawUsage);
      geo.setAttribute("position",positions);
      const points=new T.Points(geo,mist);
      points.name="Fountain · spray";
      parent.add(points);
      const update=(time,camera)=>{
        if(camera && (!parent.visible || parent.getWorldPosition(centre).distanceToSquared(camera)>210**2))return;
        let k=0;
        for(const jet of jets) {
          const path=jet.geometry.parameters.path;
          const phase=jet.userData.fountainJet.phase;
          for(let i=0;i<each;i++) {
            const splash=i>=16,a=i*2.4+phase;
            const t=(time*(splash?1.32:.63)+phase+i*.381966)%1;
            path.getPoint(splash?1:t,p);
            const r=splash?.05+.38*t:.035+.084*t;
            const rise=splash?.84*t*(1-t):Math.cos(i*53)*r;
            positions.setXYZ(k++,p.x+r*Math.cos(a),p.y*jet.scale.y+rise,p.z+r*Math.sin(a));
          }
        }
        positions.needsUpdate=true;
      };
      update(0);
      geo.computeBoundingSphere();
      geo.boundingSphere.radius+=1;
      updates.push(update);
    }
    return (time,camera)=>{ for(const update of updates)update(time,camera); };
  }

  function landscape(scene, stops, walkingRoutes) {
    const terrain=new T.PlaneGeometry(72000,72000,100,100);
    const uv=terrain.getAttribute("uv");
    for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*16384,uv.getY(i)*16384);
    const ground=new T.Mesh(terrain,window.BERLIN_MATERIALS.finish("lawn",0xafb593));
    ground.rotation.x=-Math.PI/2;
    ground.position.y=-.045;
    ground.receiveShadow=true;
    scene.add(ground);

    const groups = new Map();
    const mapped = new Set((window.BERLIN_GEODATA || [])
      .flatMap(({buildings})=>buildings)
      .map(([id])=>builtProfiles.get(id)?.stop).filter(Boolean));
    for (const stop of stops) {
      if (mapped.has(stop.id)) continue;
      const group = new T.Group();
      group.position.copy(stop.position);
      group.rotation.y = stop.rotation;
      if (!window.BERLIN_HISTORIC.build(group,stop.id)) {
        if (stop.id >= "12") office(group,stop.id);
        else monument(group,stop.id);
      }
      scene.add(group);
      groups.set(stop.id,group);
    }
    if (mapped.has("15")) {
      const tower=telefunkenTower();
      scene.add(tower);
      groups.set("15",tower);
    }

    if (mapped.has("14")) {
      const cornerCanopy=new T.Group();
      cornerCanopy.position.set(-2101.6,0,2751.2);
      cornerCanopy.rotation.y=Math.PI/2-.08;
      window.BERLIN_HISTORIC.build(cornerCanopy,"brauwirtschaft");
      scene.add(cornerCanopy);
    }

    if (mapped.has("21")) {
      const approach=new T.Group();
      approach.position.set(-6462.2,0,-2845.45);
      approach.rotation.y=Math.atan2(5.3,-16.4);
      window.BERLIN_HISTORIC.build(approach,"worksEntrance");
      scene.add(approach);
      groups.set("21",approach);
    }

    scene.updateMatrixWorld(true);
    const footprints=[];
    for (const group of groups.values()) {
      group.traverse(object=>{
        for (const entry of object.userData.footprints || []) {
          const rings=entry.rings.map(ring=>ring.map(([x,z])=>{
            const p=new T.Vector3(x,0,z).applyMatrix4(object.matrixWorld);
            return [p.x,p.z];
          }));
          footprints.push({rings,height:entry.height});
        }
      });
    }
    const urban=window.BERLIN_URBAN.develop(scene,stops,builtProfiles,footprints);
    const streetFeatures = new Map();
    const decoration = {
      "15": { model:"telefunken", x:-5612.05, y:-1.25, z:9872.67, turn:1.972, focus:4.7, distance:18 },
      "16": { model:"nordstern", x:-3688.95, y:0, z:2152.55, turn:-2.63, focus:4.9, distance:22 },
      "17": { model:"karstadt", x:-3721.68, y:0, z:2084.94, turn:-1.081, focus:3.1, distance:18 }
    };
    for (const stop of stops) {
      const parcel=urban.parcels.get(stop.id);
      if (!parcel) continue;
      scene.add(parcel);
      const feature = decoration[stop.id];
      if (!feature) continue;
      const ornament = new T.Group();
      ornament.position.set(feature.x,feature.y,feature.z);
      ornament.rotation.y = feature.turn;
      ornament.userData = {focus:feature.focus,distance:feature.distance};
      window.BERLIN_HISTORIC.build(ornament,feature.model);
      scene.add(ornament);
      streetFeatures.set(stop.id,ornament);
    }

    const routePaths = {};
    for (const [name, path] of Object.entries(walkingRoutes)) {
      const line = new T.Line(
        new T.BufferGeometry().setFromPoints(path.map((stop) => stop.position.clone().setY(12))),
        new T.LineDashedMaterial({ color: 0x536e62, dashSize: 41, gapSize: 26, depthTest: false })
      );
      line.computeLineDistances();
      line.renderOrder = 1;
      line.visible = false;
      routePaths[name] = line;
      scene.add(line);
    }
    const fountains = [];
    scene.traverse(o => { if (o.userData?.fountainJet || o.userData?.fountainRipple) fountains.push(o); });
    return { groups, urban, routePaths, streetFeatures, fountains, updateSpray:fountainSpray(fountains) };
  }

  window.BERLIN_MODEL = { point, landscape };
})();
