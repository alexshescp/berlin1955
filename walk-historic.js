/* Buildings and objects interpreted from the sources in walk-historic-data.js.
   All coordinates in an architectural model are local metres, with +z at the front. */
(function () {
  const T = window.THREE;
  if (!T) return;
  const M = window.BERLIN_MATERIALS;
  const mat = (color, extra = {}) => new T.MeshStandardMaterial({ color, roughness: .88, ...extra });
  const stone = M.finish("ashlar", 0xe3dfd4);
  const pale = M.finish("ashlar", 0xf0ece2);
  const darkStone = M.finish("stone", 0xc6c0b4);
  const render = M.finish("stone", 0xbf8c6d);
  const brick = M.finish("brick", 0xa2735b);
  const stucco = M.finish("plaster", 0xe8e4da);
  const ochre = M.finish("plaster", 0xe2dac8);
  const ivory = M.finish("plaster", 0xf4f1e8);
  const terracotta = M.finish("brick", 0xa6745e);
  const zinc = M.finish("roof", 0x9aa09b);
  const setts = M.finish("setts", 0xc4c0b4);
  const pavement = M.finish("paving", 0xdcd7cb);
  const turf = M.finish("grass", 0x8c9767);
  const tile = M.finish("roof", 0x9c7462);
  const roof = M.finish("roof", 0x8d8b86);
  const iron = mat(0x454947, { metalness: .55 });
  const bronze = mat(0x5c6552, { metalness: .42, roughness: .68 });
  const lightBronze = mat(0x7d7758, { metalness: .42 });
  const timber = mat(0x665648);
  const recess = mat(0x5e574c);
  const glass = mat(0x35444a, { roughness: .235 });
  const windowGlass=[glass,mat(0x27343b,{roughness:.27}),mat(0x424e50,{roughness:.21})];
  const frame = mat(0xd8d3c6);
  const basinMap = M.texture(192, 192, (c, width, height) => {
    const next = M.randomFrom(417);
    c.fillStyle = "#d1d6d3";
    c.fillRect(0,0,width,height);
    for (let i=0;i<190;i++) {
      const x=next()*width, y=next()*height, length=5+next()*24;
      const shade=i%2 ? 255 : 86;
      c.strokeStyle = `rgba(${shade},${shade},${shade},${.021+next()*.12})`;
      c.lineWidth=.35+next()*.75;
      c.beginPath();
      c.moveTo(x,y);
      c.quadraticCurveTo(x+length*.4,y+2,x+length,y-1);
      c.stroke();
    }
  });
  const water = mat(0x819d98, { map:basinMap, roughness: .35, metalness: .19 });
  const waterJet = mat(0xa6b8ad, { roughness: .21, metalness: .12 });
  const leaves = mat(0x627148,{map:M.crown});
  const unitBox = new T.BoxGeometry();
  const unitBall = new T.SphereGeometry(1, 10, 7);
  const bough = new T.IcosahedronGeometry(1,2);
  const boughPoints=bough.attributes.position;
  for(let i=0;i<boughPoints.count;i++) {
    const x=boughPoints.getX(i),y=boughPoints.getY(i),z=boughPoints.getZ(i);
    const r=1+.14*Math.sin(x*11+y*5)*Math.cos(13*z-6*y)+.075*Math.sin(16*y+7*x+11*z);
    boughPoints.setXYZ(i,x*r,y*r,z*r);
  }
  bough.computeVertexNormals();
  const up = new T.Vector3(0, 1, 0);
  const PI = Math.PI;
  const flags = new Map();
  const district = window.BERLIN_DISTRICT;

  // Bake repeated trim into a small set of static meshes per site.
  class Masonry {
    constructor(group) {
      this.group = group;
      this.batches = new Map();
      this.object = new T.Object3D();
    }

    reserve(x,z,w,d,height) {
      const corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]]
        .map(([dx,dz])=>{
          const p=new T.Vector3(x+dx,0,z+dz);
          if(this.basis) p.applyMatrix4(this.basis);
          return [p.x,p.z];
        });
      (this.group.userData.footprints ||= []).push({rings:[corners],height});
    }

    add(geometry, finish, x, y, z, w = 1, h = 1, d = 1, turn = 0, tilt = 0, stretchUV = false) {
      const o = this.object;
      o.position.set(x, y, z);
      o.scale.set(w, h, d);
      o.rotation.set(0, turn, tilt, "YXZ");
      o.updateMatrix();
      this.append(geometry, finish, o.matrix, stretchUV ? [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]] : null);
    }

    append(geometry, finish, matrix, boxTiles) {
      if (!this.batches.has(finish)) this.batches.set(finish, { xyz: [], normals: [], uv: [] });
      const { xyz, normals, uv } = this.batches.get(finish);
      const points = geometry.getAttribute("position");
      const directions = geometry.getAttribute("normal");
      const coords = geometry.getAttribute("uv");
      const index = geometry.getIndex();
      if (this.basis) matrix = new T.Matrix4().multiplyMatrices(this.basis, matrix);
      const p = new T.Vector3();
      const n = new T.Vector3();
      const normalMatrix = new T.Matrix3().getNormalMatrix(matrix);
      for (let k = 0; k < (index?.count ?? points.count); k++) {
        const i = index ? index.getX(k) : k;
        p.fromBufferAttribute(points, i).applyMatrix4(matrix);
        n.fromBufferAttribute(directions, i).applyMatrix3(normalMatrix).normalize();
        xyz.push(p.x, p.y, p.z);
        normals.push(n.x, n.y, n.z);
        const [u, v] = boxTiles?.[Math.floor(i / 4)] || [1, 1];
        if(finish===stone || finish===pale) {
          if(Math.abs(n.y)>.62) uv.push(p.x/3.3,p.z/3.3);
          else uv.push((Math.abs(n.z)>.65?p.x:p.z)/3.3,p.y/3.3);
        } else if (finish.map === M.crown) {
          uv.push(coords.getX(i)*2,coords.getY(i)*1.4);
        } else if (finish === billPaper) {
          uv.push(coords.getX(i),coords.getY(i));
        } else if (finish === pavement || finish === setts || finish === turf || finish === water || ["paving","setts","grass","asphalt"].includes(finish.userData?.surface)) {
          const repeat = finish.userData?.surface==="setts" ? .4 : .30;
          if (Math.abs(n.y)>.5) uv.push(p.x * repeat, p.z * repeat);
          else uv.push((Math.abs(n.x)>.5?p.z:p.x)*repeat,p.y*repeat);
        } else {
          uv.push(coords.getX(i) * u * .32, coords.getY(i) * v * .32);
        }
      }
    }

    box(finish, x, y, z, w, h, d, turn = 0) {
      this.add(unitBox, finish, x, y, z, w, h, d, turn, 0, true);
    }

    oval(finish, x, y, z, w, h, d, tilt = 0) {
      this.add(finish.map===M.crown && h>.6 ? bough : unitBall, finish, x, y, z, w, h, d, 0, tilt);
    }

    cyl(finish, x, y, z, top, base, height, segments = 20) {
      const geometry = new T.CylinderGeometry(top, base, height, segments);
      this.add(geometry, finish, x, y, z);
      geometry.dispose();
    }

    rod(finish, a, b, radius, sides = 8) {
      const start = new T.Vector3(...a);
      const end = new T.Vector3(...b);
      const delta = end.clone().sub(start);
      const geometry = new T.CylinderGeometry(radius, radius, delta.length(), sides);
      const matrix = new T.Matrix4().compose(
        start.addScaledVector(delta, .5),
        new T.Quaternion().setFromUnitVectors(up, delta.normalize()),
        new T.Vector3(1, 1, 1)
      );
      this.append(geometry, finish, matrix);
      geometry.dispose();
    }

    solid(finish, outline, x, y, z, depth, width = 1, height = width, turn = 0) {
      const shape = new T.Shape(outline.map(([a, b]) => new T.Vector2(a, b)));
      this.extrude(finish, shape, x, y, z, depth, width, height, turn);
    }

    extrude(finish, shape, x, y, z, depth, w = 1, h = 1, turn = 0) {
      const geometry = new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 12 });
      this.add(geometry, finish, x, y, z, w, h, 1, turn);
      geometry.dispose();
    }

    align(x, z, turn = 0) {
      this.basis = new T.Matrix4().makeRotationY(turn).setPosition(x, 0, z);
    }

    finish() {
      for (const [material, { xyz, normals, uv }] of this.batches) {
        const geometry = new T.BufferGeometry();
        geometry.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
        geometry.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
        geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
        geometry.computeBoundingSphere();
        const mesh = new T.Mesh(geometry, material);
        mesh.castShadow = ![pavement, setts, turf, water].includes(material);
        mesh.receiveShadow = true;
        this.group.add(mesh);
      }
    }
  }

  function glazing(m, x, y, z, w, h, depth, trim = pale, bars = 1) {
    m.box(recess, x, y, z, w + .13, h + .14, .04);
    const variant=Math.abs(Math.floor(x*19+y*13+(m.basis?.elements[12] || 0)*7))%3;
    m.box(windowGlass[variant], x, y, z + .032, w, h, .032);
    for (const dx of [-w / 2, 0, w / 2]) {
      m.box(frame, x + dx, y, z + .06, dx === 0 ? .062 : .085, h + .04, .048);
    }
    for (let k = 0; k <= bars + 1; k++) {
      m.box(frame, x, y + h * (k / (bars + 1) - .5), z + .06, w, .054, .05);
    }
    m.box(trim, x, y - h / 2 - .075, z + depth * .25, w + .31, .135, depth * 1.50);
  }

  function opening(m, x, y, z, w, h, depth, color, trim = pale) {
    const lintel = y + h + .1;
    glazing(m, x, y + h / 2, z - depth, w, h, depth, trim, 2);
    for (const sign of [-1, 1]) {
      m.box(color, x + sign * (w / 2 + .12), y + h / 2, z - depth / 2, .24, h, depth);
    }
    m.box(trim, x, lintel, z - depth / 2, w + .48, .2, depth + .08);
    m.box(trim, x, y - .1, z - depth / 2, w + .55, .22, depth + .32);
  }

  function arch(m, x, z, width, bottom, spring, radius, top, depth, color = stone) {
    const shape = new T.Shape();
    const half = width / 2;
    shape.moveTo(-half, 0);
    shape.lineTo(-radius, 0);
    shape.lineTo(-radius, spring);
    for (let i = 1; i <= 16; i++) {
      const angle = PI - i * PI / 16;
      shape.lineTo(Math.cos(angle) * radius, spring + Math.sin(angle) * radius);
    }
    shape.lineTo(radius, 0);
    shape.lineTo(half, 0);
    shape.lineTo(half, top);
    shape.lineTo(-half, top);
    shape.closePath();
    m.extrude(color, shape, x, bottom, z - depth, depth);
    const rim = .23;
    for (let i = 0; i < 13; i++) {
      const a = i * PI / 13 + .012;
      const b = (i + 1) * PI / 13 - .012;
      const wedge = [[a, radius], [b, radius], [b, radius + rim], [a, radius + rim]]
        .map(([angle, r]) => [Math.cos(angle) * r, spring + Math.sin(angle) * r]);
      m.solid(i === 6 ? pale : darkStone, wedge, x, bottom, z, i === 6 ? .14 : .075);
    }
    for (const sign of [-1, 1])
      m.box(pale, x + sign * (radius + .115), bottom + spring / 2, z + .032, .23, spring, .1);
  }

  function hip(m, color, x, y, z, w, d, ridge, across = false) {
    const a = w / 2, b = d / 2;
    const points = [[-a, 0, -b], [-a, 0, b], [a, 0, b], [a, 0, -b],
      across ? [0, ridge, -b * .72] : [-a * .8, ridge, 0],
      across ? [0, ridge, b * .72] : [a * .8, ridge, 0]];
    const triangles = across
      ? [[1,2,5],[0,1,5],[0,5,4],[2,3,4],[2,4,5],[3,0,4]]
      : [[0,1,4],[1,2,5],[1,5,4],[2,3,5],[3,0,4],[3,4,5]];
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(triangles.flatMap((f) => f.flatMap((i) => points[i])), 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(triangles.flatMap((f) =>
      f.flatMap((i) => [points[i][0] / 1.9, (points[i][2] + points[i][1]) / 1.9])), 2));
    geo.computeVertexNormals();
    m.add(geo, color, x, y, z);
    geo.dispose();
  }

  function ring(m, color, x, y, z, radius, width, height, start = 0, end = 2 * PI) {
    const shape = new T.Shape();
    const steps = Math.ceil(96 * (end - start) / (2 * PI));
    for (let i = 0; i <= steps; i++) {
      const a = start + i * (end - start) / steps;
      shape[i === 0 ? "moveTo" : "lineTo"](Math.cos(a) * radius, Math.sin(a) * radius);
    }
    for (let i = steps; i >= 0; i--) {
      const a = start + i * (end - start) / steps;
      shape.lineTo(Math.cos(a) * (radius - width), Math.sin(a) * (radius - width));
    }
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    geo.rotateX(-PI / 2);
    m.add(geo, color, x, y, z);
    geo.dispose();
  }

  function flagTexture(kind) {
    if (flags.has(kind)) return flags.get(kind);
    const canvas = document.createElement("canvas");
    canvas.width = 384;
    canvas.height = kind === "vertical" || kind === "olympic" ? 768 : 256;
    const c = canvas.getContext("2d");
    const { width, height } = canvas;
    c.fillStyle = kind === "olympic" ? "#e4decc" : "#a32d2c";
    c.fillRect(0, 0, width, height);
    c.translate(width / 2, height * (kind === "horizontal" ? .5 : .41));
    if (kind === "olympic") {
      const colors = ["#446d98", "#302d2a", "#9d3a33", "#c79a39", "#4c7351"];
      [[-79, -16], [0, -16], [79, -16], [-40, 23], [40, 23]].forEach(([x, y], i) => {
        c.beginPath();
        c.strokeStyle = colors[i];
        c.lineWidth = 9;
        c.arc(x, y, 34, 0, 2 * PI);
        c.stroke();
      });
    } else {
      const radius = width * (kind === "horizontal" ? .221 : .34);
      c.fillStyle = "#e5ded1";
      c.beginPath();
      c.arc(0, 0, radius, 0, 2 * PI);
      c.fill();
      c.rotate(PI / 4);
      c.fillStyle = "#252522";
      const r = radius * .55, w = radius * .19;
      for (let i = 0; i < 4; i++) {
        c.fillRect(-w / 2, -r, w, r);
        c.fillRect(-w / 2, -r, r + w / 2, w);
        c.rotate(PI / 2);
      }
    }
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    const material = mat(0xffffff, { side: T.DoubleSide, map: texture });
    flags.set(kind, material);
    return material;
  }

  function cloth(group, kind, x, y, z, w, h, phase = 0) {
    const geo = new T.PlaneGeometry(w, h, 24, 14);
    const p = geo.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / w + .5;
      const v = .5 - p.getY(i) / h;
      const attachment = kind === "horizontal" ? u : v;
      const waviness = attachment * (.12 + (kind === "horizontal" ? .12 : .08) * attachment);
      p.setZ(i, Math.sin(u * 15 - v * 3 + phase) * waviness * w);
      if (kind === "horizontal") p.setY(i, p.getY(i) - h * u * u * .16);
    }
    geo.computeVertexNormals();
    const mesh = new T.Mesh(geo, flagTexture(kind));
    mesh.name = kind === "olympic" ? "Olympic flag, 1936" : "Historical flag";
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }

  function pole(m, x, y, z, height, flag = false) {
    m.cyl(iron, x, y + .14, z, .13, .20, .28, 12);
    m.cyl(iron, x, y + height / 2, z, .025, .054, height, 10);
    m.oval(lightBronze, x, y + height, z, .081, .085, .081);
    m.rod(timber, [x + .09, y + .88, z], [x + .05, y + height - .06, z], .011);
    if (flag) cloth(m.group, "horizontal", x + 1.38, y + height - 1.22, z, 2.65, 1.56, x);
  }

  function eagle(m, x, y, z, w, finish, device) {
    const side = [[0, .04], [.09, .12], [.18, .16], [.5, .15], [.47, .09],
      [.43, .04], [.38, -.015], [.32, -.058], [.25, -.085], [.18, -.10], [.07, -.15]];
    for (const sign of [-1, 1]) {
      m.solid(finish, side.map(([a, b]) => [a * sign, b]), x, y, z, .043 * w, w);
      for (let i = 0; i < 10; i++) {
        const dx = .074 + i * .041;
        const dy = .045 - .13 * Math.sin(i / 9 * PI / 2);
        m.oval(finish, x + sign * dx * w, y + (.03 - dy) * w, z + .05 * w,
          w * (.055 - i * .002), .019 * w, .017 * w, sign * .49);
      }
    }
    m.oval(finish, x, y - .005 * w, z + .066 * w, .069 * w, .133 * w, .043 * w);
    m.oval(finish, x - .035 * w, y + .12 * w, z + .074 * w, .058 * w, .051 * w, .037 * w, .38);
    m.solid(finish, [[-.04,.017],[-.103,0],[-.045,-.024],[0,-.013]], x, y + .115 * w, z + .069 * w, .035 * w, w);
    m.solid(finish, [[-.06,.04],[.06,.04],[.084,-.095],[-.084,-.095]], x, y - .13 * w, z + .045 * w, .044 * w, w);
    if (!device) return;
    const radius = .125 * w;
    const emY = y - w * .245;
    const torus = new T.TorusGeometry(radius, .017 * w, 7, 26);
    m.add(torus, finish, x, emY, z + w * .062);
    torus.dispose();
    if (device === "cross") {
      for (let i = 0; i < 4; i++) {
        const theta = i * PI / 2;
        const arm = [[-.028, 0], [.028, 0], [.058, .097], [-.058, .097]].map(([a,b]) =>
          [a * Math.cos(theta) - b * Math.sin(theta), a * Math.sin(theta) + b * Math.cos(theta)]);
        m.solid(finish, arm, x, emY, z + w * .047, .035 * w, w);
      }
    } else {
      const sw = w * .045, arm = w * .083, zz = z + .070 * w;
      for (let i = 0; i < 4; i++) {
        const theta = PI / 4 + i * PI / 2;
        const transform = (a,b) => [x + a * Math.cos(theta) - b * Math.sin(theta), emY + b * Math.cos(theta) + a * Math.sin(theta), zz];
        m.rod(finish, transform(0,0), transform(0,arm), sw / 2, 4);
        m.rod(finish, transform(0,arm), transform(arm,arm), sw / 2, 4);
      }
    }
  }

  // One shared, upright copy of the Arezzo scan for the allegorical bronzes.
  let statueGeometry;
  const patina=mat(0x54685e,{metalness:.39,roughness:.56,side:T.DoubleSide});
  function figure(m,x,y,z,size,finish,stance=0) {
    if(!statueGeometry) {
      const [v,f]=window.BERLIN_MINERVA.map(data=>Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer);
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(new Int16Array(v),3));
      g.setIndex(new T.BufferAttribute(new Uint16Array(f),1));
      g.center().rotateX(-.475).rotateZ(PI-.09).rotateY(PI).center();
      g.computeBoundingBox();
      const h=g.boundingBox.max.y-g.boundingBox.min.y;
      g.scale(1/h,1/h,1/h).translate(0,.5,0);
      g.computeVertexNormals();
      statueGeometry=g;
    }
    const turn=Math.hypot(x,z)>50?Math.atan2(-x,-z):stance*4;
    const mesh=new T.Mesh(statueGeometry,finish===bronze?patina:finish);
    mesh.name="Minerva · Arezzo";
    mesh.scale.setScalar(size);
    mesh.position.set(x,y+.045*size,z);
    mesh.rotation.y=turn;
    mesh.castShadow=mesh.receiveShadow=true;
    m.group.add(mesh);
    m.cyl(finish,x,y+.027*size,z,.235*size,.245*size,.061*size,36);
    m.cyl(lightBronze,x,y+.064*size,z,.229*size,.229*size,.012*size,36);
  }

  function horse(m, x, y, z, scale, finish, raised = false, direction = 1) {
    const pt = (a,b,c) => [x + a * scale, y + b * scale, z + c * scale * direction];
    const joint = (a,b,r) => m.rod(finish, pt(...a), pt(...b), r * scale);
    m.oval(finish, ...pt(0,.85,0), .22*scale, .29*scale, .56*scale);
    m.oval(finish, ...pt(0,.87,-.37), .235*scale, .28*scale, .27*scale);
    joint([0,.9,.29], [0,1.37,.52], .17);
    m.oval(finish, ...pt(0,1.42,.66), .135*scale, .17*scale, .25*scale);
    m.oval(finish, ...pt(0,1.34,.83), .116*scale, .103*scale, .135*scale);
    for (const sign of [-1,1]) {
      joint([sign * .06,1.49,.62], [sign * .078,1.64,.58], .032);
      joint([sign * .124,.73,-.37], [sign * .137,.36,-.46], .083);
      joint([sign * .137,.36,-.46], [sign * .142,.045,-.54], .05);
      const lift = raised && sign * direction > 0;
      joint([sign * .133,.79,.31], [sign * .135,.43,lift ? .64 : .38], .058);
      joint([sign * .135,.43,lift ? .64 : .38], [sign * .144,lift ? .36 : .06,lift ? .44 : .50], .045);
    }
    for(let i=0;i<11;i++){
      const t=i/10;
      m.oval(finish,...pt(0,1.08+.473*t,.212+.242*t),scale*.114,scale*.102,scale*.066,-.15);
    }
    for(const s of [-1,1]) {
      m.oval(lightBronze,...pt(s*.132,1.442,.662),.025*scale,.026*scale,.025*scale);
      for(const [a,b] of [[[s*.142,1.52,.59],[s*.12,1.264,.81]],[[s*.12,1.264,.81],[s*.28,1.187,.04]],[[s*.28,1.187,.04],[s*.221,1.098,-.43]]])
        m.rod(lightBronze,pt(...a),pt(...b),scale*.013,6);
      m.oval(finish,...pt(s*.148,.052,-.536),scale*.093,scale*.053,scale*.108);
    }
    joint([0,.94,-.58], [0,.69,-.85], .054);
    joint([0,.69,-.85], [.065,.36,-.88], .045);
  }

  function wallRows(m, width, front, levels, count, finish, bottom = .65, top = 18, proportion = .48) {
    const step = width / count;
    const floor = (top - bottom) / levels;
    const depth = .51;
    const winW = Math.min(step * proportion, 2.45);
    for (let row = 0; row < levels; row++) {
      const base = bottom + floor * row;
      const gapY = base + floor * .22;
      const winH = floor * .59;
      m.box(finish, 0, base + floor * .11, front - depth / 2, width, floor * .22, depth);
      m.box(finish, 0, gapY + winH + floor * .095, front - depth / 2, width, floor * .19, depth);
      for (let i = 0; i < count; i++) {
        const x = (i + .5 - count / 2) * step;
        opening(m, x, gapY, front, winW, winH, depth, finish);
        const pier = (step - winW) / 2 - .24;
        for (const sign of [-1, 1])
          m.box(finish, x + sign * (step / 2 - pier / 2), gapY + winH / 2, front - depth / 2, pier, winH, depth);
      }
    }
  }

  // Every exposed edge gets an independent, recessed facade. The body
  // stops behind the glazing so the window apertures remain visible.
  function boundaryWall(m, basis, x, z, turn, width, height, levels, bays, finish = stucco, base = .92) {
    m.basis = basis.clone().multiply(new T.Matrix4().makeRotationY(turn).setPosition(x,0,z));
    wallRows(m,width,0,levels,bays,finish,base,height-1.25,.44);
    m.box(darkStone,0,base/2,-.29,width,base,.63);
    m.box(finish,0,height-.69,-.29,width,1.23,.63);
    for (const [y,d] of [[.98,.62],[height*.25,.62],[height-1.11,.76],[height-.27,.98]])
      m.box(pale,0,y,-.19,width+.11,y<2?.13:.24,d);
    for (const end of [-1,1]) {
      const px = end*(width/2-.40);
      m.box(stone,px,height/2,-.17,.65,height,.40);
      m.rod(iron,[px+end*.36,.45,.045],[px+end*.36,height-.9,.045],.043,7);
    }
    m.basis=basis;
  }

  function dormer(m,x,z,y,w,finish = zinc) {
    m.box(stucco,x,y+.74,z,w,1.35,1.4);
    glazing(m,x,y+.71,z+.715,w*.56,.88,.17,stone,1);
    hip(m,finish,x,y+1.40,z,w+.26,1.68,.54);
  }

  function allianz(m) {
    const {bays,bay:step,front:face,rear,wingLength,wingDepth,wingAngle}=district.office;
    const width = bays * step;
    const identity = new T.Matrix4();
    m.box(stone, 0, 15.0, (rear+.63+10)/2, width-1.25, 29.6, 10-rear-.63);
    m.box(roof, 0, 30.20, -1.5, width - .9, .36, 43);
    // Continuous curved eaves, with a valley-free junction to the rear slope.
    const skin=[],tex=[];
    const roofPoint=(x,f)=>[x,30.43+(f===1?4.8:0),f===0?rear-.18:f===1?(face(x)+rear)*.42:face(x)+.24];
    for(let i=0;i<bays;i++) {
      const a=i*step-width/2,b=a+step;
      for(let f=0;f<2;f++) for(const [x,j] of [[a,f],[a,f+1],[b,f+1],[a,f],[b,f+1],[b,f]]){
        const p=roofPoint(x,j);
        skin.push(...p);tex.push(x/4.2,p[2]/4.2);
      }
      m.rod(zinc,roofPoint(a,1),roofPoint(b,1),.165);
      m.rod(zinc,roofPoint(a,2),roofPoint(b,2),.105);
    }
    for(const side of [-1,1]) {
      for(const j of (side>0?[0,1,2]:[2,1,0])) {
        const p=roofPoint(side*width/2,j);
        skin.push(...p);tex.push(p[2]/4,p[1]/4);
      }
    }
    const skinGeo=new T.BufferGeometry();
    skinGeo.setAttribute("position",new T.Float32BufferAttribute(skin,3));
    skinGeo.setAttribute("uv",new T.Float32BufferAttribute(tex,2));
    skinGeo.computeVertexNormals();
    m.add(skinGeo,roof,0,0,0);
    skinGeo.dispose();
    for (let i = 0; i < bays; i++) {
      const x = (i + .5 - bays / 2) * step;
      const front = face(x);
      m.align(x, front, -Math.atan(.0035 * x));
      const wide = step * 1.035;
      const central=Math.abs(i-11)<=1;
      const corner=i===0 || i===bays-1;
      const arcade=central?1.13:corner?-.55:.35;
      arch(m,0,arcade,wide,.33,3.98,corner?1.83:2.13,6.53,1.93,stone);
      m.box(darkStone, 0, 3.6, -6.8, wide, 6.5, .52);
      glazing(m, 0, 3.00, -6.50, 2.45, 4.65, .34, darkStone, 3);
      m.box(pavement, 0, .28, -3.4, wide, .2, 6.9);
      m.box(roof, 0, 6.5, -(front - 20) / 2, wide, .52, front - 19);
      // In the 1939 model the two lower windows share a single tall
      // reveal. Above them is one squat opening, then paired attic lights.
      const shaft=step*.445;
      const side=(wide-shaft)/2;
      for(const sign of [-1,1]) {
        m.box(pale,sign*(shaft+side)/2,14.61,-.41,side,14.63,.88);
        m.box(stone,sign*(shaft/2+.065),14.66,-.176,.128,13.43,.55);
      }
      m.box(pale,0,7.74,-.35,wide,.94,.79);
      m.box(stone,0,14.43,-.492,shaft,1.62,.21);
      m.box(pale,0,21.32,-.35,wide,1.3,.79);
      for(const y of [10.96,17.97]) {
        glazing(m,0,y,-.395,shaft-.08,5.43,.43,pale,2);
        m.box(frame,0,y+1.32,-.29,shaft,.11,.08);
      }
      m.box(pale,0,22.17,-.41,wide,.53,.9);
      opening(m,0,22.42,.02,2.13,2.58,.33,pale);
      for(const sign of [-1,1]) {
        const pier=(wide-2.61)/2;
        m.box(pale,sign*(1.305+pier/2),23.71,-.25,pier,2.61,.56);
      }
      m.box(pale,0,25.32,-.27,wide,.66,.63);
      for (const [y,h,out] of [[6.92,.49,.42],[7.32,.19,.59],[25.77,.33,.2],[28.45,.42,.71],[29.24,.43,.89],[30.13,.91,.44]])
        m.box(pale,0,y,out/2-.26,wide,h,out+.75);
      m.box(stone,0,27.08,-.32,wide,2.38,.55);
      for (const sign of [-1,1]) glazing(m,sign*step*.25,27.04,-.023,1.39,1.88,.17,pale,1);
      if(i===9 || i===13 || corner) {
        const post=(i<11?1:-1)*step*.46;
        m.box(pale,post,3.78,1.03,1.01,6.94,1.55);
        m.box(stone,post,7.01,1.12,1.37,.42,1.93);
      }
      m.box(roof, 0, 30.20, -(front - 20) / 2, wide, .42, front - 18.9);
    }
    m.basis = null;

    boundaryWall(m,identity,0,rear,PI,width,30.05,5,36);
    for (const x of [-55,0,55]) {
      m.align(x,rear,PI);
      m.box(darkStone,0,2.52,.23,7.05,4.72,.44);
      m.box(recess,0,2.41,.462,4.47,4.03,.044);
      for (const side of [-1,1]) {
        glazing(m,side*1.03,2.32,.495,1.96,3.54,.23,stone,2);
        m.box(timber,side*1.039,1.52,.61,1.87,2.68,.105);
        m.box(iron,side*.22,1.64,.70,.061,.49,.055);
        m.box(pale,side*2.83,6.29,.34,.55,12.58,.65);
      }
      m.box(pale,0,4.67,.66,7.45,.31,1.37);
      m.box(roof,0,4.865,.64,7.29,.12,1.41);
      for (let step=0;step<3;step++)
        m.box(pale,0,.205+step*.115,1.23-step*.23,6.41-step*.18,.22,.93);
      m.box(pavement,0,.155,6.6,4.3,.24,10.2);
    }
    m.basis=null;
    for (const x of [-69,-35,-17,17,35,69]) {
      m.box(turf,x,.22,rear-5.8,10.6,.24,8.0);
      m.box(darkStone,x,.29,rear-9.78,10.89,.19,.25);
      m.box(darkStone,x,.29,rear-1.82,10.89,.19,.25);
      tree(m,x,rear-5.65,5.75+(x%3)*.18,x);
      bench(m,x+2.55,rear-10.95,PI);
    }
    for (const sign of [-1,1])
      boundaryWall(m,identity,sign*width/2,(face(width/2)+rear)/2,sign*PI/2,
        face(width/2)-rear,30.03,5,12);
    m.basis=null;
    for (const x of [-59,-40,-20,20,40,59]) {
      m.box(brick,x,34.5,-5.7,1.46,3.54,.92);
      m.box(pale,x,36.29,-5.7,1.65,.23,1.08);
      m.box(iron,x,36.49,-5.7,1.12,.25,.60);
    }
    for (const x of [-54,-36,-18,0,18,36,54]) {
      m.align(x,-19.5,PI);
      dormer(m,0,0,31.12,2.1);
    }
    m.basis=null;

    // Splayed lateral wings go back from the two corners of the square.
    for (const sign of [-1,1]) {
      m.align(sign * width / 2, face(width / 2), sign * wingAngle);
      const wingWidth = wingLength;
      const center = sign * wingWidth / 2;
      for (let i = 0; i < 13; i++) {
        const x = sign * (i + .5) * wingWidth / 13;
        arch(m, x, 0, wingWidth / 13 + .02, .33, 3.65, 1.67, 6.38, .82, darkStone);
        glazing(m, x, 3.05, -2.05, 2.10, 4.55, .28, darkStone, 2);
      }
      const root = m.basis.clone();
      m.basis.multiply(new T.Matrix4().makeTranslation(center, 0, 0));
      wallRows(m, wingWidth, -.09, 3, 13, pale, 7, 27.1,.42);
      m.basis.copy(root);
      m.box(stone,center,15.01,(-2.7-wingDepth+.63)/2,wingWidth-1.25,29.7,wingDepth-3.33);
      m.box(roof,center,30.15,-wingDepth/2,wingWidth,.34,wingDepth);
      hip(m,roof,center,30.32,-wingDepth/2,wingWidth-.8,wingDepth-.62,2.9);
      for (const y of [6.9,27.7,28.7,29.76]) m.box(pale,center,y,-.12,wingWidth,.48,1);
      boundaryWall(m,root,center,-wingDepth,PI,wingWidth,30.01,5,14);
      boundaryWall(m,root,sign*wingWidth,-wingDepth/2,sign*PI/2,wingDepth,30.02,5,4);
      for (const dx of [-17,12]) {
        m.box(brick,center+dx,33.15,-wingDepth/2,1.03,2.5,.87);
        m.box(stone,center+dx,34.4,-wingDepth/2,1.24,.17,1.01);
      }
    }
    m.basis = null;

    const letters = "ALLIANZ VERSICHERUNG";
    [...letters].forEach((letter, i) => {
      if (letter === " ") return;
      const x = (i - (letters.length - 1) / 2) * 5.7;
      lettering(m.group, letter, x, 31.32, face(x) - .18, 2.0, 1.66, -Math.atan(.0035 * x));
      m.box(iron, x, 30.5, face(x) - .27, .82, .13, .33);
    });
    for (const x of [-70,70]) pole(m, x, 30.6, face(x) - .5, 6.9);
    for (let i=0;i<bays;i++) {
      const x=(i+.5-bays/2)*step;
      m.box(setts,x,.155,face(x)+3.6,step+.07,.244,7.3,-Math.atan(.0035*x));
    }
    for (const x of [-64,-43,-21,21,43,64]) lamp(m,x,face(x)+5.7,PI,5.8);
    for (const x of [-61,-21,21,61]) bench(m,x,face(x)+4.4);
  }

  function lettering(group, word, x, y, z, width, height, turn) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 96;
    const c = canvas.getContext("2d");
    c.font = "700 77px Georgia, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineWidth = 2;
    c.strokeStyle = "#685b41";
    c.strokeText(word, 48, 53);
    c.fillStyle = "#e7d6a8";
    c.fillText(word, 48, 53);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    const mesh = new T.Mesh(new T.PlaneGeometry(width, height), mat(0xffffff, { map:texture, alphaTest: .42, side:T.DoubleSide }));
    mesh.name = "Allianz roof inscription";
    mesh.position.set(x,y,z);
    mesh.rotation.y = turn;
    mesh.castShadow = true;
    group.add(mesh);
  }

  const opalGlow = mat(0xfff3d4, { emissive: 0xffd284, emissiveIntensity: 0.65, roughness: 0.3 });
  opalGlow.userData.opal=true;
  const speerIron = mat(0x282b2a, { metalness: 0.62, roughness: 0.52 });
  // Famous Berlin Speerleuchte twin-lantern street lamp (see assets/11-speerleuchte-axis.jpg)
  function lamp(m, x, z, angle = 0, height = 5.6) {
    const dx = Math.sin(angle), dz = Math.cos(angle);
    const pos=new T.Vector3(x,height*.9+.54,z);
    if(m.basis)pos.applyMatrix4(m.basis);
    (m.group.userData.lamps ||= []).push([pos.x,pos.z,angle,pos.y]);
    // Stepped cast-iron octagonal plinth base
    m.cyl(speerIron, x, 0.22, z, 0.22, 0.29, 0.44, 8);
    m.cyl(speerIron, x, 0.62, z, 0.14, 0.21, 0.36, 8);
    m.cyl(speerIron, x, 0.86, z, 0.16, 0.15, 0.10, 10);
    // Tapered shaft
    m.cyl(speerIron, x, height * 0.50, z, 0.068, 0.125, height * 0.84, 10);
    // Flared collar & finial atop the T-crossarm
    const top = height * 0.90;
    m.cyl(speerIron, x, top, z, 0.15, 0.085, 0.16, 10);
    m.cyl(speerIron, x, top + 0.38, z, 0.03, 0.09, 0.36, 10);
    m.oval(speerIron, x, top + 0.60, z, 0.055, 0.08, 0.055);
    // Sculpted horizontal T-bar holding twin vertical cylindrical lanterns
    const span = 0.72;
    for(const [w,y,h,d] of [[1.82,.096,.073,.102],[1.84,.142,.019,.113],[1.72,.05,.024,.094]])
      m.box(speerIron,x,top+y,z,w,h,d,angle);
    for(const [r,y] of [[.105,.28],[.09,.32],[.077,.36]])m.cyl(speerIron,x,top+y,z,r,r,.046,8);
    // Gusset braces under each crossarm
    for (const s of [-1, 1]) {
      const lx = x - dz * span * s, lz = z + dx * span * s;
      const brace=[[.04,.05],[.45,.05],[.39,.005],[.30,-.015],[.22,-.06],[.158,-.13],[.12,-.24],[.085,-.275],[.04,-.275]];
      m.solid(speerIron,brace.map(([u,v])=>[u*s,v]),x-dx*.044,top,z-dz*.044,.088,1,1,angle);
      // Lantern lower cup
      m.cyl(speerIron, lx, top + 0.16, lz, 0.18, 0.08, 0.12, 12);
      // Luminous cylindrical opal-glass globe
      m.cyl(opalGlow, lx, top + 0.54, lz, 0.175, 0.175, 0.66, 14);
      // 4 vertical thin iron cage ribs around the glass
      for (let k = 0; k < 4; k++) {
        const a = k * PI / 2 + angle;
        m.rod(speerIron, [lx + Math.cos(a) * 0.182, top + 0.21, lz + Math.sin(a) * 0.182],
          [lx + Math.cos(a) * 0.182, top + 0.87, lz + Math.sin(a) * 0.182], 0.012, 5);
      }
      // Conical domed cap + tiny spike finial
      m.cyl(speerIron, lx, top + 0.91, lz, 0.05, 0.215, 0.12, 12);
      m.cyl(speerIron,lx,top+.87,lz,.198,.198,.04,12);
      m.cyl(speerIron,lx,top+.221,lz,.193,.193,.037,12);
      m.oval(speerIron,lx,top+1.005,lz,.043,.046,.043);
    }
  }

  function bench(m, x, z, turn = 0) {
    m.align(x,z,turn);
    for (const side of [-1,1]) {
      m.box(iron,side*.73,.30,0,.082,.55,.44);
      m.box(iron,side*.73,.62,-.17,.085,.64,.084);
    }
    for (const offset of [-.17,-.048,.074,.196])
      m.box(timber,0,.55,offset,1.79,.047,.09);
    for (const y of [.72,.85,.98])
      m.box(timber,0,y,-.195,1.78,.082,.055);
    m.basis=null;
  }

  // Original theatre and concert bills. The drum and cast-iron bands follow
  // Bundesarchiv Bild 183-R99205. Locations and programmes are illustrative.
  const billPaper=mat(0xffffff,{map:M.texture(1536,1024,(ctx,w,h)=>{
    const ink=["#252827","#893526","#254655","#ce873c","#364638"];
    const paper=["#e1cf9f","#eadbb9","#e5d6b7","#ddbc7a","#bdbfa5"];
    const titles=["THEATER","KONZERT","VARIETÉ","BERLIN","KINO","OPER","TANZ","REVUE"];
    const lines=["Großer Saal","Orchester","Heute Abend","Schauspiel","Lichtspiele","Festwoche"];
    const random=M.randomFrom(1933);
    ctx.fillStyle="#a79976";
    ctx.fillRect(0,0,w,h);
    ctx.textAlign="center";
    for(let i=0;i<6;i++) for(let j=0;j<3;j++) {
      const k=i*3+j;
      ctx.save();
      ctx.translate(i*256+128,j*342+171);
      ctx.rotate((random()-.5)*.064);
      ctx.fillStyle=paper[(k*3)%5];
      ctx.fillRect(-127,-170,254,342);
      ctx.strokeStyle=ctx.fillStyle=ink[k%5];
      ctx.lineWidth=4;
      ctx.strokeRect(-119,-160,238,319);
      ctx.font="bold 49px Georgia";
      ctx.fillText(titles[(k*3)%8],0,-103,214);
      ctx.font="bold 19px Georgia";
      ctx.fillText("B E R L I N   ·   "+(k%2?"W 8":"C 2"),0,-76);
      ctx.fillRect(-108,-65,216,3);
      if(k%3===0) {
        for(let r=0;r<4;r++) {
          ctx.font="bold 30px Georgia";
          ctx.fillText(lines[(r+k)%6],0,-28+r*40,202);
        }
      } else {
        ctx.beginPath();
        ctx.arc(0,15,66,0,2*PI);
        ctx.fill();
        ctx.fillStyle=paper[(k*3)%5];
        ctx.font="italic bold 109px Georgia";
        ctx.fillText(titles[(k*3)%8][0],-2,50);
        ctx.fillStyle=ink[k%5];
        ctx.font="bold 28px Georgia";
        ctx.fillText(lines[k%6],0,111,203);
      }
      ctx.fillRect(-108,120,216,2);
      ctx.font="bold 17px Georgia";
      ctx.fillText("Abends 8 Uhr  ·  Vorverkauf",0,145,206);
      ctx.restore();
    }
  },false)});
  function column(m,x,z,floor) {
    m.reserve(x,z,1.42,1.42,3.8);
    m.cyl(stone,x,floor+.11,z,.78,.81,.22,32);
    m.cyl(iron,x,floor+.305,z,.674,.76,.17,32);
    m.cyl(billPaper,x,floor+1.709,z,.65,.65,2.65,48);
    for(const h of [.407,.884,2.99,3.065])
      m.cyl(iron,x,floor+h,z,.687,.687,.061,40);
    m.cyl(iron,x,floor+3.156,z,.804,.673,.136,40);
    m.cyl(iron,x,floor+3.248,z,.817,.82,.075,40);
    m.cyl(iron,x,floor+3.404,z,.15,.777,.246,40);
    m.oval(iron,x,floor+3.552,z,.117,.127,.117);
  }

  function square(m) {
    column(m,-4,-74,.262);
    column(m,71,22,.262);
    column(m,-48,55,.262);
    m.cyl(setts, 0, .197, 0, 90, 90, .10, 100);
    ring(m, pavement, 0, .249, 0, 76.9, 4.9, .025);
    for (let i = 0; i < 16; i++) {
      const angle = 2 * PI * (i + .5) / 16;
      const x = Math.sin(angle), z = Math.cos(angle);
      m.box(darkStone, x * 65, .278, z * 65, .17, .025, 20, angle);
      if (i % 2 === 0) {
        lamp(m, x * 73.1, z * 73.1, angle + PI);
        bench(m, x * 70.5, z * 70.5, angle + PI);
      }
    }
    m.cyl(pavement, 0, .22, 0, 54, 54, .23, 100);
    for (const [radius, rise] of [[57,.37],[55,.265],[53,.158]])
      ring(m, stone, 0, .28, 0, radius, .66, rise);
    m.cyl(water, 0, .365, 0, 36.3,36.3,.047, 90);
    ring(m, pale, 0, .33, 0, 37, .88, .37);
    ring(m, darkStone, 0, .70, 0, 37.2, 1.16, .085);
    const jetMat = new T.MeshStandardMaterial({ color: 0xe6f2ef, emissive: 0x5c7c78, emissiveIntensity: 0.25, transparent: true, opacity: 0.72, roughness: 0.15 });
    for (let i = 0; i < 16; i++) {
      const angle = i * 2 * PI / 16;
      const x = Math.cos(angle) * 28, z = Math.sin(angle) * 28;
      m.cyl(stone, x, .47, z, .44, .65, .25, 12);
      const dx=Math.cos(angle), dz=Math.sin(angle);
      const points=[[x,.59,z],[x-dx*.42,1.65,z-dz*.42],[x-dx*1.18,1.92+.18*Math.sin(i),z-dz*1.18],
        [x-dx*2.25,.50,z-dz*2.25]];
      const curve=new T.CatmullRomCurve3(points.map((p)=>new T.Vector3(...p)));
      const stream=new T.TubeGeometry(curve,14,.045,6,false);
      const jMesh = new T.Mesh(stream, jetMat);
      jMesh.userData.fountainJet = { phase: i * 0.4, baseY: 0 };
      m.group.add(jMesh);
      const spray = new T.Mesh(new T.RingGeometry(0.36, 0.48, 20).rotateX(-PI/2), jetMat.clone());
      spray.position.set(x - dx * 2.25, 0.41, z - dz * 2.25);
      spray.userData.fountainRipple = { phase: i * 0.65 };
      m.group.add(spray);
    }
    // Tall central water plumes framing the equestrian sculpture
    for (let i = 0; i < 8; i++) {
      const a = i * PI / 4;
      const pMesh = new T.Mesh(new T.CylinderGeometry(0.06, 0.18, 2.8, 10), jetMat);
      pMesh.position.set(Math.cos(a) * 10.6, 3.0, Math.sin(a) * 10.6);
      pMesh.userData.fountainJet = { phase: i * 0.8 + 1.2, baseY: 3.0 };
      m.group.add(pMesh);
    }
    for (const [radius, y] of [[17.5,.51],[15.1,.90],[12.9,1.35],[10.9,1.82]]) {
      m.cyl(stone, 0, y, 0, radius,radius,.58,72);
      ring(m, pale, 0, y + .24, 0, radius + .11, .43, .14);
    }
    horse(m, -2.75,2.2,-.55,3.8, bronze, true, 1);
    horse(m, 2.8,2.2,.35,4.0, bronze, true, -1);
    figure(m, 0,2.22,0,4.1, bronze, .1);
    figure(m, 4,2.24,2.4,3.3, bronze);
    for (let i = 0; i < 6; i++) {
      const theta = (i + .5) * 2 * PI / 6;
      const x = Math.cos(theta) * 58.2, z = Math.sin(theta) * 58.2;
      m.box(stone, x,.52,z,3.65,.32,3.45);
      m.box(darkStone,x,1.19,z,2.82,1.05,2.79);
      m.box(pale,x,1.78,z,3.23,.22,3.15);
      for(const [yy,w] of [[.72,3.10],[1.61,3.05],[1.92,2.84]])m.box(pale,x,yy,z,w,.095,w);
      for(const sx of [-1,1])for(const sz of [-1,1])
        m.box(stone,x+1.32*sx,1.18,z+1.31*sz,.21,.82,.22);
      figure(m,x,1.965,z,2.78,bronze,.09);
    }

    for (const property of district.blocks) districtBuilding(m,property);

    // West side of Runder Platz: Haus des Fremdenverkehrs, Soldatenhalle & Ministry High-Rise
    fremdenverkehr(m);
    soldatenhalle(m);
    metroPortal(m,-68,-28,.42,"U-BAHN RUNDER PLATZ");

    // Fenced gardens lie behind the street-facing properties.
    for (const [x,z,width,depth] of [[236,-48,32,49],[236,46,32,43],[46,-150,35,16],[47,151,35,16]]) {
      m.box(turf,x,.145,z,width,.26,depth);
      m.box(pavement,x,.285,z,1.25,.07,depth);
      for (const offset of [-.25,.25]) {
        tree(m,x-width*.28,z+depth*offset,6.1,z+offset);
        tree(m,x+width*.28,z+depth*offset,7.15,x+offset);
      }
      fence(m,x,z+depth/2,width);
    }
  }

  function metroPortal(m,x,z,turn=0,label="UNTERGRUNDBAHN") {
    m.align(x,z,turn);
    m.reserve(0,0,3.6,8.2,3.4);
    m.box(recess,0,.18,0,3.2,.10,7.8);
    for(const s of [-1,1]){
      m.box(darkStone,s*1.74,.58,0,.32,.96,8.1);
      m.box(pale,s*1.74,1.10,0,.40,.14,8.26);
      m.cyl(iron,s*1.64,2.10,3.72,.065,.085,2.15,10);
      m.oval(opalGlow,s*1.64,3.25,3.72,.19,.24,.19);
    }
    m.box(darkStone,0,.58,-3.95,3.8,.96,.32);
    m.box(pale,0,1.10,-3.95,3.88,.14,.40);
    for(let j=0;j<9;j++){
      m.box(j%2?darkStone:pale,0,.25-j*.02,3.5-j*.45,3.08,.08,.40);
    }
    m.box(iron,0,3.15,3.72,3.48,.12,.14);
    m.basis=null;
    const fx=x+3.82*Math.sin(turn),fz=z+3.82*Math.cos(turn);
    window.BERLIN_STREET.sign(m.group,label,fx,3.15,fz,3.12,.38,"#1b4573","#fff6de",turn);
    window.BERLIN_STREET.sign(m.group,"U",x+3.86*Math.sin(turn),3.75,z+3.86*Math.cos(turn),.78,.78,"#1b4573","#ffffff",turn);
  }

  // Haus des Fremdenverkehrs (Theodor Dierksmeier, 1938-1942) on west Runder Platz
  function fremdenverkehr(m) {
    const bays=15, rIn=98, rOut=114, h=29.4;
    const a0=128*PI/180, a1=180*PI/180, step=(a1-a0)/bays;
    const midR=(rIn+rOut)/2, d=rOut-rIn;
    for(let i=0;i<bays;i++){
      const ang=a0+(i+.5)*step;
      const chord=2*rIn*Math.sin(step/2)*1.18;
      const cx=Math.cos(ang)*midR, cz=Math.sin(ang)*midR;
      const face=Math.atan2(-Math.cos(ang),-Math.sin(ang));
      m.align(cx,cz,face);
      // Main travertine body + dark podium
      m.box(stone,0,h/2,-1.1,chord+.3,h,d-2.2);
      m.box(darkStone,0,.55,0,chord+.35,1.1,d);
      // Double-height square-pillared colonnade facing Runder Platz (assets/03-haus-des-fremdenverkehrs.jpg)
      m.box(pale,-chord*.45,4.1,d/2-.55,.88,7.8,1.15);
      m.box(pale,chord*.45,4.1,d/2-.55,.88,7.8,1.15);
      m.box(pale,0,8.1,d/2-.5,chord+.38,.58,1.35);
      m.box(darkStone,0,4.1,d/2-3.2,chord,7.2,.45);
      glazing(m,0,3.6,d/2-2.92,chord*.68,5.2,.30,darkStone,3);
      // 4 upper office floors with deep vertical recessed stone mullions
      for(let f=0;f<4;f++){
        const fy=10.6+f*3.9;
        glazing(m,0,fy,d/2-.65,chord*.54,2.55,.45,pale,2);
        m.box(pale,-chord*.42,fy,d/2-.32,chord*.19,3.78,.72);
        m.box(pale,chord*.42,fy,d/2-.32,chord*.19,3.78,.72);
      }
      // Heavy projecting cornice + signature open-pillared attic loggia (Staffelgeschoss)
      m.box(pale,0,24.8,d/2-.18,chord+.42,.56,1.25);
      m.box(stone,0,27.0,d/2-1.8,chord,3.8,d-3.8);
      glazing(m,0,26.9,d/2-3.65,chord*.58,2.5,.28,darkStone,2);
      m.box(pale,-chord*.42,27.0,d/2-.45,.72,3.85,.92);
      m.box(pale,chord*.42,27.0,d/2-.45,.72,3.85,.92);
      m.box(pale,0,29.15,d/2-.22,chord+.46,.62,1.28);
      m.box(roof,0,h+.12,0,chord+.3,.28,d-.4);
      // Articulated rear courtyard elevation (facing west) so aerial/model views stay detailed
      m.align(cx,cz,face+PI);
      const backZ=d/2+0.02;
      m.box(darkStone,0,.55,backZ-.1,chord+.45,1.1,.45);
      m.box(pale,0,24.8,backZ+.05,chord+.45,.52,.55);
      m.box(pale,0,29.15,backZ+.05,chord+.45,.52,.55);
      for(let f=0;f<5;f++){
        const fy=4.6+f*4.5;
        glazing(m,0,fy,backZ+.02,chord*.46,2.55,.28,pale,2);
      }
    }
    m.basis=null;
    // Rear trapezoidal Ehrenhof wings completing the west courtyard
    const root=new T.Matrix4();
    m.box(stone,-148,14.5,10,76,29,16);
    m.box(roof,-148,29.1,10,75.4,.28,15.4);
    boundaryWall(m,root,-148,2,PI,76,29,5,17,pale);
    boundaryWall(m,root,-148,18,0,76,29,5,17,pale);
    m.box(stone,-140,14.5,86,92,29,16);
    m.box(roof,-140,29.1,86,91.4,.28,15.4);
    boundaryWall(m,root,-140,94,0,92,29,5,21,pale);
    boundaryWall(m,root,-140,78,PI,92,29,5,21,pale);
    m.box(stone,-186,14.5,48,16,29,76);
    m.box(roof,-186,29.1,48,15.4,.28,75.4);
    boundaryWall(m,root,-194,48,-PI/2,76,29,5,17,pale);
    boundaryWall(m,root,-178,48,PI/2,76,29,5,17,pale);
    // Courtyard paving & central bronze eagle emblem
    m.box(pavement,-148,.22,48,58,.14,58);
    m.box(darkStone,-148,1.2,48,4.2,2.1,4.2);
    eagle(m,-148,3.6,48,4.8,bronze,false);
  }

  // Soldatenhalle (Wilhelm Kreis, 1939) & Ministry High-Rise Tower (assets/archive/round-square.webp)
  function soldatenhalle(m) {
    const root=new T.Matrix4();
    // Main monumental travertine ceremonial hall oriented east toward the Nord-Süd-Achse
    const cx=-116,cz=-96,w=78,d=46,h=34;
    m.box(darkStone,cx,1.6,cz,w+4,3.2,d+4);
    m.box(pale,cx,h/2+1.6,cz,w,h-3.2,d);
    m.box(roof,cx,h+.16,cz,w-1.2,.32,d-1.2);
    // Giant fluted square-pier colonnade portico along the east entrance & south side
    m.align(cx,cz,0);
    for(let i=-4;i<=4;i++){
      const x=i*8.2;
      m.box(pale,x,16.5,d/2+.9,1.8,26.8,2.2);
      m.box(darkStone,x,3.3,d/2+1.1,2.3,1.2,2.6);
      m.box(pale,x,29.9,d/2+1.1,2.35,1.15,2.6);
      if(i<4) glazing(m,x+4.1,16.5,d/2-.05,4.2,17.2,.45,darkStone,4);
    }
    m.box(pale,0,31.9,d/2+.8,w+2,3.4,3.2);
    m.box(darkStone,0,33.9,d/2+.8,w+3.4,1.1,3.8);
    // Heavy stepped sacrificial roof plinth above hall
    m.box(stone,0,h+2.2,0,w*.68,4.2,d*.58);
    m.box(pale,0,h+4.7,0,w*.62,1.1,d*.52);
    // Central grand stair facing Tiergartenstraße & bronze reliefs
    for(let s=0;s<6;s++) m.box(pale,0,.35+s*.48,d/2+6.6-s*.75,26,.48,1.1);
    eagle(m,0,22.5,d/2+2.3,6.8,bronze,false);
    m.basis=null;
    boundaryWall(m,root,cx,cz-d/2,PI,w,h,3,15,pale,3.2);
    for(const s of [-1,1]) boundaryWall(m,root,cx+s*w/2,cz,s*PI/2,d,h,3,9,pale,3.2);
    // Western memorial column / obelisk overlooking Soldatenhalle court
    m.box(darkStone,-168,1.4,-96,7.2,2.8,7.2);
    m.box(pale,-168,3.6,-96,5.2,1.8,5.2);
    m.cyl(pale,-168,18.2,-96,1.15,1.95,28,4);
    m.cyl(bronze,-168,32.7,-96,.12,1.15,2.2,4);

    // 14-storey Ministry High-Rise Slab Tower (Hochhaus am Runden Platz)
    const tx=-186,tz=-58,tw=32,td=18,th=52;
    m.box(darkStone,tx,1.5,tz,tw+1.2,3.0,td+1.2);
    m.box(pale,tx,th/2,tz,tw-1.2,th,td-1.2);
    m.box(roof,tx,th+.15,tz,tw-.6,.30,td-.6);
    boundaryWall(m,root,tx,tz+td/2,0,tw,th,13,9,pale,3.0);
    boundaryWall(m,root,tx,tz-td/2,PI,tw,th,13,9,pale,3.0);
    boundaryWall(m,root,tx-tw/2,tz,-PI/2,td,th,13,5,pale,3.0);
    boundaryWall(m,root,tx+tw/2,tz,PI/2,td,th,13,5,pale,3.0);
    // Stepped crown pavilion & projecting cornice
    m.box(pale,tx,th+.9,tz,tw+1.0,1.2,td+1.0);
    m.box(stone,tx,th+3.6,tz,tw*.66,4.2,td*.64);
    m.box(pale,tx,th+5.9,tz,tw*.70,.75,td*.68);
  }

  // Großer Platz ensemble south of Volkshalle (assets/04-grosser-platz-fuehrerpalast.jpg & 10-grosser-platz-model-11.jpg)
  function grosserPlatz(m) {
    const root=new T.Matrix4();
    // Ceremonial granite parterre south of z=225 avenue
    m.box(pavement,0,.14,320,276,.14,158);
    for(const s of [-1,1]){
      // Volkshalle Flanking Honour-Court Colonnades (Ehrenhof-Flügel)
      const ex=s*164,ez=176,ew=22,ed=44,eh=28;
      m.reserve(ex,ez,ew,ed,eh);
      m.box(darkStone,ex,1.2,ez,ew+1,2.4,ed+1);
      m.box(pale,ex,eh/2,ez,ew-1.2,eh,ed-1.2);
      m.box(roof,ex,eh+.15,ez,ew-.6,.3,ed-.6);
      boundaryWall(m,root,ex-s*ew/2,ez,-s*PI/2,ed,eh,4,9,pale,2.4);
      boundaryWall(m,root,ex,ez+ed/2,0,ew,eh,4,4,pale,2.4);
      m.box(pale,ex,eh+.8,ez,ew+1.1,1.1,ed+1.1);
      // Perimeter twin lanterns framing Großer Platz
      for(const z of [264,304,344,384]) lamp(m,s*126,z,s*PI/2,6.2);
      for(const z of [284,324,364]) pole(m,s*132,0,z,11.5);
    }

    // 1) Führerpalast (west side of Großer Platz, east giant-order colonnade facing the plaza)
    const fx=-196,fz=334,fw=68,fd=148,fh=32;
    m.reserve(fx,fz,fw,fd,43);
    m.box(darkStone,fx,1.8,fz,fw+2,3.6,fd+2);
    m.box(pale,fx,fh/2,fz,fw-2,fh,fd-2);
    m.box(roof,fx,fh+.18,fz,fw-1.2,.36,fd-1.2);
    // East giant-order colonnaded loggia facing Großer Platz
    m.align(fx,fz,0);
    for(let i=-9;i<=9;i++){
      const z=i*7.4;
      m.box(pale,fw/2+.2,16.5,z,2.1,26.0,1.65);
      m.box(darkStone,fw/2+.4,3.8,z,2.6,1.2,2.1);
      m.box(pale,fw/2+.4,29.5,z,2.6,1.1,2.1);
    }
    m.box(pale,fw/2+.1,31.2,0,3.2,2.6,fd+1.4);
    m.box(darkStone,fw/2+.3,32.7,0,3.8,1.0,fd+2.0);
    // Raised central throne-hall attic pavilion (Aufsatz)
    m.box(stone,0,fh+5.0,0,fw*.62,10.0,fd*.36);
    m.box(pale,0,fh+10.4,0,fw*.66,1.1,fd*.39);
    eagle(m,fw/2+.6,fh+6.0,0,8.2,bronze,false);
    // Courtyard inner facades & west elevation
    m.basis=null;
    boundaryWall(m,root,fx-fw/2,fz,-PI/2,fd,fh,4,29,pale,3.6);
    boundaryWall(m,root,fx,fz-fd/2,PI,fw,fh,4,13,pale,3.6);
    boundaryWall(m,root,fx,fz+fd/2,0,fw,fh,4,13,pale,3.6);
    for(let i=-8;i<=8;i++){
      m.align(fx+fw/2-1.1,fz+i*7.4,PI/2);
      if(Math.abs(i)%2===0) glazing(m,0,15.5,0,3.6,11.2,.45,darkStone,3);
    }
    m.basis=null;

    // 3) Großdeutscher Reichstag (east side of Großer Platz, west colonnade facing Führerpalast)
    const rx=182,rz=304,rw=56,rd=88,rh=31;
    m.reserve(rx,rz,rw,rd,35);
    m.box(darkStone,rx,1.7,rz,rw+1.8,3.4,rd+1.8);
    m.box(pale,rx,rh/2,rz,rw-1.8,rh,rd-1.8);
    m.box(roof,rx,rh+.16,rz,rw-1.2,.32,rd-1.2);
    m.align(rx,rz,PI);
    for(let i=-6;i<=6;i++){
      const z=i*6.8;
      m.box(pale,rw/2+.1,15.5,z,1.95,24.8,1.55);
      m.box(pale,rw/2+.3,28.1,z,2.4,1.1,1.95);
    }
    m.box(pale,rw/2+.1,30.0,0,3.0,2.5,rd+1.2);
    m.box(stone,0,rh+2.8,0,rw*.68,5.6,rd*.54);
    m.box(pale,0,rh+5.9,0,rw*.72,1.0,rd*.58);
    eagle(m,rw/2+1.2,24.2,0,6.6,bronze,false);
    m.basis=null;
    boundaryWall(m,root,rx+rw/2,rz,PI/2,rd,rh,4,17,pale,3.4);
    boundaryWall(m,root,rx,rz-rd/2,PI,rw,rh,4,11,pale,3.4);
    boundaryWall(m,root,rx,rz+rd/2,0,rw,rh,4,11,pale,3.4);

    // 5) OKW & 6) Reichskanzlei ceremonial north wings framing southern vista
    for(const s of [-1,1]){
      const wx=s*94,wz=422,ww=104,wd=44,wh=27;
      m.reserve(wx,wz,ww,wd,29);
      m.box(darkStone,wx,1.4,wz,ww+1.4,2.8,wd+1.4);
      m.box(pale,wx,wh/2,wz,ww-1.4,wh,wd-1.4);
      m.box(roof,wx,wh+.14,wz,ww-.8,.28,wd-.8);
      boundaryWall(m,root,wx,wz-wd/2,PI,ww,wh,4,21,pale,2.8);
      boundaryWall(m,root,wx,wz+wd/2,0,ww,wh,4,21,pale,2.8);
      boundaryWall(m,root,wx-s*ww/2,wz,-s*PI/2,wd,wh,4,9,pale,2.8);
      boundaryWall(m,root,wx+s*ww/2,wz,s*PI/2,wd,wh,4,9,pale,2.8);
      // Corner pylon pavilion facing central Nord-Süd-Achse vista
      const px=s*48,pz=410;
      m.box(stone,px,wh/2+1.6,pz,14,wh+3.2,24);
      m.box(pale,px,wh+3.5,pz,15.2,1.2,25.2);
      eagle(m,px,wh-5.0,pz-12.5,5.2,bronze,false);
      // Ground-floor colonnade band
      m.box(pale,wx,wh+.6,wz,ww+1.0,1.0,wd+1.0);
    }
  }

  function fence(m,x,z,width) {
    const posts = Math.round(width/.24);
    for (let i=0;i<=posts;i++) {
      const pos=x+(i/posts-.5)*width;
      const corner=i===0||i===posts;
      m.box(iron,pos,.755,z,corner?.106:.024,corner?1.31:1.04,corner?.106:.027);
    }
    m.box(iron,x,.29,z,width,.048,.045);
    m.box(iron,x,1.16,z,width,.055,.041);
    m.box(stone,x,.13,z,width,.22,.33);
  }

  function districtBuilding(m,{x,z,w,d,h,levels,turn,skin}) {
    const arcades = skin === "arcade";
    const finish = {arcade:pale,ivory,ochre,red:terracotta}[skin];
    const topRoof = skin === "red" || skin === "ochre" ? tile : zinc;
    m.align(x,z,turn);
    const root = m.basis.clone();
    const bays = Math.round(w/(arcades ? 5.2 : 3.60));
    m.box(finish,0,h/2,0,w-1.28,h-.46,d-1.28);
    if (arcades) {
      const face=d/2;
      const step=w/bays;
      for (let i=0;i<bays;i++) {
        const col=(i+.5-bays/2)*step;
        arch(m,col,face,step+.02,.25,3.15,1.42,5.63,.88,darkStone);
        glazing(m,col,2.64,face-2.28,1.96,4.24,.35,stone,3);
      }
      wallRows(m,w,face,levels-1,bays,finish,5.92,h-1.28,.51);
      m.box(darkStone,0,5.83,face-.13,w+.22,.43,.78);
      m.box(stone,0,h-.68,face-.23,w,1.24,.64);
    } else {
      boundaryWall(m,root,0,d/2,0,w,h,levels,bays,finish);
      m.box(darkStone,0,1.78,d/2+.065,2.54,3.55,.29);
      m.box(timber,0,1.55,d/2+.225,1.94,3.09,.04);
      glazing(m,0,2.6,d/2+.25,1.68,.78,.085,stone,1);
      for (const sign of [-1,1]) m.box(pale,sign*1.17,1.64,d/2+.24,.29,3.28,.31);
      m.box(pale,0,3.22,d/2+.27,2.86,.24,.40);
      if (skin==="ivory") {
        for (const col of [-w*.24,w*.24]) {
          m.box(pale,col,h*.40,d/2+.35,3.05,.19,1.10);
          m.box(iron,col,h*.40+.6,d/2+.92,2.95,.06,.05);
          for (let i=-5;i<=5;i++) m.box(iron,col+i*.268,h*.40+.29,d/2+.92,.027,.58,.035);
        }
      }
    }
    boundaryWall(m,root,0,-d/2,PI,w,h,levels,Math.round(w/3.65),finish);
    for (const s of [-1,1])
      boundaryWall(m,root,s*w/2,0,s*PI/2,d,h,levels,Math.max(3,Math.round(d/3.75)),finish);
    m.box(stone,0,h-.18,0,w+.57,.38,d+.53);
    hip(m,topRoof,0,h+.016,0,w+.51,d+.51,arcades?3.7:3.3);
    for (const col of [-w*.28,w*.29]) {
      m.box(terracotta,col,h+3.46,-d*.13,.92,2.17,.76);
      m.box(stone,col,h+4.57,-d*.13,1.08,.18,.91);
    }
    for (const col of [-w*.28,0,w*.28]) dormer(m,col,d*.29,h+1.2,1.48,topRoof);
    m.basis=null;
  }

  function hedge(m, x, z, w, d) {
    for (const sign of [-1, 1]) {
      m.box(leaves, x + sign * w / 2, .54, z, .65, .76, d);
      m.box(leaves, x, .54, z + sign * d / 2, w, .76, .65);
    }
  }

  function tree(m, x, z, size, seed) {
    const origin=new T.Vector3(x,0,z);
    if(m.basis) origin.applyMatrix4(m.basis);
    (m.group.userData.streetTrees ||= []).push([origin.x,origin.z,size]);
    m.cyl(timber, x, size * .29, z, .13, size * .026, size * .58, 8);
    for (let i = 0; i < 5; i++) {
      const a = i * 2.4 + seed;
      const r = i ? size * .18 : 0;
      m.oval(leaves, x + Math.cos(a) * r, size * (i ? .66 + .11 * Math.sin(i + seed) : .83),
        z + Math.sin(a) * r, size * .19, size * .216, size * .18, a);
    }
  }

  function officeWing(m, x, z, w, depth, h, levels, count) {
    const old = m.basis;
    const root = old || new T.Matrix4();
    m.basis = root.clone().multiply(new T.Matrix4().makeTranslation(x,0,z));
    const basis=m.basis.clone();
    m.reserve(0,-depth/2,w,depth,h);
    const voss=m.group.userData.site==="11" && z>=24;
    wallRows(m,w,0,levels,count,pale,1.15,h-1.5,voss?.395:.48);
    m.box(stone,0,.62,-depth/2,w,1.24,depth+.20);
    m.box(stone,0,h/2,-depth/2,w-1.22,h-.45,depth-1.22);
    boundaryWall(m,basis,0,-depth,PI,w,h,levels,count,stucco);
    for(const side of [-1,1])
      boundaryWall(m,basis,side*w/2,-depth/2,side*PI/2,depth,h,levels,
        Math.max(2,Math.round(depth/3.65)),stucco);
    for (let row=1;row<levels;row++) {
      const y=1.15+(h-2.65)*row/levels;
      m.box(darkStone,0,y+.045,.043,w,.23,.27);
    }
    m.box(darkStone,0,h-1.10,-depth/2,w+.36,.43,depth+.41);
    m.box(pale,0,h-.3,-depth/2,w+.54,.50,depth+.60);
    m.box(roof,0,h-.016,-depth/2,w-.86,.115,depth-.78);
    m.basis = old;
  }

  function chancelleryPortal(m, x, z, width) {
    const h = 18.6;
    m.reserve(x,z-1.9,width,3.8,h);
    m.box(pale,x,9.3,z-1.9,width,18.6,3.8);
    m.box(recess,x,4.51,z+.021,7.3,8.48,.06);
    for (const offset of [-2.27,0,2.27]) {
      glazing(m,x+offset,3.82,z+.055,1.91,7.15,.42,darkStone,4);
      m.box(timber,x+offset,2.31,z+.155,1.58,4.02,.16);
      for (const sign of [-1,1]) {
        m.box(iron,x+offset+sign*.083,1.83,z+.257,.053,.5,.082);
        m.box(darkStone,x+offset+sign*.46,2.43,z+.253,.53,.064,.073);
      }
    }
    for (const shift of [-4.7,-1.62,1.62,4.7]) {
      m.box(pale,x+shift,4.93,z+.63,.99,9.42,1.64);
      m.box(stone,x+shift,.47,z+.92,1.44,.38,1.72);
      m.box(pale,x+shift,9.56,z+.89,1.42,.51,1.72);
    }
    m.box(pale,x,10.36,z+.57,width+.38,.85,1.5);
    m.box(pale,x,13.73,z+.045,width-.84,5.61,.14);
    eagle(m,x,14.18,z+.19,5.45,bronze,"wreath");
    m.box(pale,x,h-.18,z-.24,width+.38,.50,4.2);
    for (let i = 0; i < 4; i++) m.box(darkStone,x,.19 + i*.12,z+2.75-i*.54,width+.3,.23,1.25);
  }

  function chancellery(m) {
    // The Voßstraße elevation shows two portals and a taller central section.
    officeWing(m,-183,30,54,33,18.4,3,14);
    officeWing(m,-102,30,81,33,18.4,3,20);
    officeWing(m,0,24.5,124,39,22.1,2,19);
    officeWing(m,91,30,58,31,18.4,3,15);
    officeWing(m,151,30,52,29,18.4,2,12);
    officeWing(m,190,30,26,34,18.4,3,7);
    officeWing(m,206,30,12,35,18.4,3,3);
    for(const x of [-204,-159,-144,-130,-95,-65,-25,25,69,115,131,148,164,203])sentry(m,x,34.4);
    for(const x of [-160,-143,114,132]) guardBox(m,x,34.8,0);
    // Park luxury diplomatic vehicles outside the Chancellery
    for(const [i,x] of [-174,-120,-80,-40,20,76,104,154].entries()) {
      if (window.BERLIN_VEHICLES)
        m.group.add(window.BERLIN_VEHICLES.makeEliteVehicle(i, x, 39.7, PI / 2, 0.293));
      else if (window.BERLIN_URBAN.streetCar)
        m.group.add(window.BERLIN_URBAN.streetCar([0x3e4543,0x614738,0x65645c][i%3],x,39.7,PI/2));
    }
    chancelleryPortal(m,-151.5,30.18,14.2);
    chancelleryPortal(m,123,30.18,13.9);
    for (const x of [-203,-180,-153,-129,-104,114,135])
      pole(m,x,18.55,28.75,6.6,true);

    officeWing(m,0,-14.5,272,17,17.7,3,62);
    officeWing(m,0,-30.8,135,6.4,18.05,3,34);
    for (const sign of [-1,1]) {
      m.align(sign * 173,-67,sign * PI / 2);
      officeWing(m,0,0,108,19,17.7,3,25);
      m.basis = null;
    }
    officeWing(m,-180,11,59,52,17.15,3,14);
    officeWing(m,162,7.5,60,49,18.65,3,15);

    m.box(turf,0,.181,-80,318,.25,119);
    m.box(pavement,0,.34,-53,302,.14,6.7);
    m.box(pavement,0,.34,-83,9,.14,102);
    m.box(pavement,0,.34,-122,302,.15,4.8);
    m.box(darkStone,0,.54,-65,30,.41,18.8);
    m.box(water,0,.78,-65,26.8,.087,15.2);
    for (const sign of [-1,1]) {
      m.box(pale,sign * 14.5,.96,-65,1.8,.59,19.5);
      m.box(pale,0,.96,-65+sign*9.15,29,.59,1.8);
      for (const z of [-75,-112]) {
        m.box(pavement,sign * 77,.35,z,143,.15,3.5);
        for (const x of [24,145]) {
          hedge(m,sign*x,z-14,13,16);
          tree(m,sign*(x+7),z-14,8.2,x+z);
        }
      }
      for (let x = 35; x <= 143; x += 13)
        tree(m,sign*x,-106+Math.sin(x*.45)*8,6.6+Math.cos(x)*2.1,x);
    }
    for(const x of [-168,-83,51,162]) column(m,x,36.98,.325);
    metroPortal(m,-194,51.2,PI/2,"U-BAHNHOF KAISERHOF");
    m.box(pavement,-3,.249,34.4,412,.15,6.8);
    m.box(setts,-3,.235,43.72,413,.11,11.8);
    m.box(pavement,-3,.255,51.25,413,.18,4.4);
    for (let x = -197; x < 198; x += 4.65) {
      m.box(darkStone,x,.33,37.72,4.58,.22,.33);
      m.box(darkStone,x,.33,49.35,4.58,.22,.33);
    }
    for (let x = -194; x < 189; x += 32) lamp(m,x,49.75,PI,5.55);

    // Generalized frontage across the street, as seen in the Voßstraße photographs.
    for (const [x,w,h] of [[-208,20,20.3],[-184,27,19.5],[-153,33,23.2],[-121,29,21.8],
      [-88,35,20.1],[-48,43,24.3],[-5,39,22.2],[32,30,22.7],[73,45,21.2]]) {
      m.align(x,55.25,PI);
      officeWing(m,0,0,w,18,h,5,Math.round(w/3.2));
      hip(m,tile,0,h,-9,w+.35,18.75,2.4);
      m.basis=null;
    }
    for (const [i,x] of [-193,-179,-167,-143,-83,-52,97,145].entries()) {
      if (window.BERLIN_VEHICLES)
        m.group.add(window.BERLIN_VEHICLES.makeEliteVehicle(i + 3, x, 47.4, -PI/2, 0.293));
      else if (window.BERLIN_URBAN.streetCar)
        m.group.add(window.BERLIN_URBAN.streetCar([0x3e4543,0x614738,0x65645c][i%3],x,39.7,PI/2));
    }
  }

  function doric(m, x, z, height = 13.45, scale = 1) {
    m.box(pale,x,.38,z,2.13*scale,.69,2.17*scale);
    m.cyl(pale,x,(height-.66)/2+.72,z,.687*scale,.91*scale,height-1.39,20);
    for (let i = 0; i < 20; i++) {
      const angle = 2*PI*i/20;
      const a = Math.sin(angle), b = Math.cos(angle);
      m.rod(stone,[x+a*.91*scale,.78,z+b*.91*scale],
        [x+a*.691*scale,height-.65,z+b*.691*scale],.021*scale,5);
    }
    m.cyl(pale,x,height-.48,z,.92*scale,.70*scale,.42,20);
    m.box(pale,x,height-.12,z,2.04*scale,.32,2.04*scale);
  }

  function gate(m) {
    column(m,21,51,.298);
    column(m,-25,38,.298);
    metroPortal(m,-24,39,0,"UNTERGRUNDBAHN");
    m.box(setts,0,.202,19,104,.19,80);
    m.box(pavement,0,.185,-30,105,.18,74);
    const pillars = [-14,-8.4,-3.15,3.15,8.4,14];
    for (const x of pillars) {
      m.reserve(x,0,1.18,6.5,13.2);
      m.box(stone,x,6.85,0,1.18,12.7,6.5);
      for (const z of [-4.58,4.58]) {
        m.reserve(x,z,2.13,2.17,13.45);
        doric(m,x,z);
      }
    }
    for (const [y,w,h,d] of [[13.73,31.1,.71,10.65],[14.58,31.3,.97,10.75],[15.42,31.4,.72,10.85],
      [16.02,32.15,.40,11.25],[16.37,32.8,.29,11.60],[17.71,30.55,2.37,10.42],[19.1,31.0,.37,11.0]])
      m.box(pale,0,y,0,w,h,d);
    for (const side of [-1,1]) {
      for (let i = -10; i <= 10; i++) {
        const x = i * 1.39;
        m.box(stone,x,15.23,side * 5.485,.47,.77,.15);
        for (const dx of [-.135,0,.135])
          m.box(pale,x+dx,15.22,side*5.58,.058,.70,.16);
      }
      for (const x of pillars) {
        const medallion = new T.TorusGeometry(.44,.082,6,16);
        m.add(medallion,pale,x,15.5,side*5.72);
        medallion.dispose();
        m.oval(darkStone,x,15.49,side*5.65,.37,.37,.11);
      }
    }
    m.box(pale,0,19.22,0,8.8,.54,4.8);
    m.box(pale,0,20.0,.25,8.0,1.23,4.62);
    m.box(pale,0,20.68,.22,8.55,.29,4.92);
    for (let i = 0; i < 4; i++)
      horse(m,(i-1.5)*1.58,20.81,-.8+Math.abs(i-1.5)*.24,2.36,bronze,i%2===0,-1);
    m.box(bronze,0,21.32,1.8,2.62,.65,1.46);
    figure(m,0,21.11,2.0,2.94,bronze,.09);
    for (const sign of [-1,1]) {
      const wheel = new T.TorusGeometry(.67,.084,7,24).rotateY(PI/2);
      m.add(wheel,bronze,sign*1.35,21.08,1.87);
      wheel.dispose();
      m.solid(bronze,[[0,0],[.44,.65],[.72,1.23],[.10,.99],[0,.64]].map(([x,y])=>[x*sign,y]),
        0,22.25,2.04,.15,1.52);
    }
    m.rod(bronze,[-.62,22.15,1.85],[-.62,25.44,1.85],.042);
    eagle(m,-.62,25.34,1.85,1.02,bronze,"cross");

    for (const sign of [-1,1]) {
      const x=sign*24.1;
      m.reserve(x,-1.82,15.64,6.78,7.6);
      m.box(stone,x,3.85,-1.82,15.64,7.6,6.78);
      for (const z of [-5.243,1.60]) {
        m.align(x,z,z>0?0:PI);
        for (const offset of [-3.85,3.85]) glazing(m,offset,3.04,0,1.64,2.86,.24,pale,2);
        m.basis=null;
      }
      for (let i=0;i<5;i++) {
        const sx=sign*(17.75+i*3.13);
        m.reserve(sx,3.05,1.3,1.31,6.5);
        doric(m,sx,3.05,6.45,.60);
      }
      m.box(pale,sign*24.06,6.8,0,16.75,.71,10.27);
      m.box(pale,sign*24.06,7.37,0,17.50,.38,11.0);
      m.solid(stone,[[-8.75,0],[8.75,0],[0,2.05]],sign*24.06,7.56,-5.43,10.86);
      for (const side of [-1,1])
        m.box(pale,sign*24.06,7.55,side*5.55,17.95,.28,.40);
    }
    for (const [i,x] of [-11.2,-5.78,0,5.78,11.2].entries()) {
      const olympic = i%2===1;
      const width = olympic ? 2.72 : 3.26;
      m.rod(iron,[x-width/2,13.31,5.48],[x+width/2,13.31,5.48],.042);
      cloth(m.group,olympic ? "olympic" : "vertical",x,9.55,5.51,width,7.54,i*2.7);
    }
    for (let i = -1; i <= 1; i++) {
      const x = i * 2.44;
      for (let j = 0; j < 11; j++) {
        const u = j/10;
        m.oval(leaves,x+(u-.5)*2.43,19.88-.48*Math.sin(u*PI),2.72,.16,.13,.15,j);
      }
    }
    for (const sign of [-1,1]) {
      for (const z of [25,47,70]) lamp(m,sign*15.3,z,sign*-PI/2,5.4);
      for (const z of [42,65]) tree(m,sign*47,z,8.51,z);
      // Government sentries & Schilderhäuser flanking Pariser Platz
      guardBox(m,sign*18.8,11.5,0);
      sentry(m,sign*16.2,11.8,.22);
      sentry(m,sign*9.8,9.2,.22);
    }
  }

  function backSchoolRelief(m, x, y, z) {
    const ribbon = (u) => .48*Math.sin(u*1.65) * Math.exp(-u*u*.025)
      + .105*Math.sin(u*2.7);
    const line = Array.from({length:73}, (_,i) => {
      const t = (i-36)/36*8.15;
      return [t, ribbon(t)];
    });
    const upper = line.map(([a,b]) => [a,b+.125]);
    const lower = [...line].reverse().map(([a,b]) => [a,b-.125]);
    m.solid(pale, [...upper,...lower], x,y,z,.12);
    eagle(m,x,y+.31,z+.1,3.06,pale);
    m.solid(pale,[[-.25,.18],[.25,.18],[.21,-.26],[-.21,-.26]],x,y-.45,z+.16,.13);
    const shield = new T.CylinderGeometry(.50,.50,.156,24).rotateX(PI/2);
    const rim = new T.TorusGeometry(.446,.031,7,24);
    for (const sign of [-1,1]) {
      const u = sign*5.82;
      m.add(shield,pale,x+u,y+.27,z+.171);
      m.add(rim,darkStone,x+u,y+.27,z+.263);
    }
    const crossX=x-5.82;
    m.solid(darkStone,[[-.246,.21],[.246,.21],[.23,-.03],[.15,-.23],[0,-.34],[-.15,-.23],[-.23,-.03]],
      crossX,y+.27,z+.286,.027);
    m.box(pale,crossX,y+.32,z+.33,.42,.045,.055);
    m.box(pale,crossX,y+.24,z+.33,.054,.46,.054);

    const bear = [[-.27,.24],[-.15,.20],[-.11,.25],[-.07,.26],[-.08,.32],[-.18,.34],
      [-.17,.43],[-.10,.43],[-.08,.5],[-.04,.47],[.04,.48],[.10,.46],[.13,.37],[.09,.29],
      [.16,.16],[.159,.006],[.096,-.08],[.16,-.19],[.138,-.27],[.004,-.27],[-.052,-.22],
      [.01,-.19],[-.055,-.05],[-.137,-.21],[-.25,-.21],[-.267,-.16],[-.17,-.137],
      [-.117,.044],[-.217,.04],[-.275,.12],[-.253,.15],[-.177,.122],[-.132,.128],[-.14,.167]];
    m.solid(darkStone,bear,x+5.88,y+.20,z+.265,.051,.77);
  }

  function clock(m, x, y, z, radius) {
    const dial = new T.CylinderGeometry(radius,radius,.14,28).rotateX(PI/2);
    m.add(dial,darkStone,x,y,z);
    m.add(dial,pale,x,y,z+.09,.88,.88,.7);
    dial.dispose();
    for (let i=0;i<12;i++) {
      const a=i*PI/6;
      m.oval(iron,x+Math.sin(a)*radius*.73,y+Math.cos(a)*radius*.73,z+.17,radius*.031,radius*.038,.018);
    }
    m.rod(iron,[x,y,z+.19],[x+radius*.51,y+radius*.29,z+.19],.04);
    m.rod(iron,[x,y,z+.19],[x-radius*.18,y-radius*.55,z+.19],.03);
  }

  function school(m) {
    const root=new T.Matrix4();
    m.box(turf,0,.112,49,126,.19,80);
    m.box(pavement,0,.28,35,111,.18,12.6);
    m.box(pavement,0,.24,59,5.1,.10,53);
    for (const y of [.42,.59,.78])
      m.box(darkStone,0,y,32.1+(1-y)*2.1,17.4,.175,1.9);
    for (const sign of [-1,1]) {
      m.align(sign*28.5,29.3);
      wallRows(m,40,0,4,10,render,.92,18.3);
      m.basis=null;
      m.reserve(sign*27.6,19.65,45.6,18.6,19);
      m.box(render,sign*27.6,9.3,19.65,43.9,18.42,17.55);
      boundaryWall(m,root,sign*25.55,10.36,PI,39.6,18.6,4,10,render);
      boundaryWall(m,root,sign*50.3,.75,sign*PI/2,58.4,18.56,4,14,render);
      m.basis=null;
      m.reserve(sign*45.4,.15,9.8,60,19);
      m.box(render,sign*45.4,9.3,-1.7,8.52,18.4,52.1);
      boundaryWall(m,root,sign*40.48,-9.6,-sign*PI/2,39,18.4,4,10,render);
      boundaryWall(m,root,sign*45.4,-28.49,PI,9.8,18.4,4,3,render);
      hip(m,tile,sign*45.4,18.4,-5.7,11,65,4.0,true);
      hip(m,tile,sign*26.7,18.41,19.04,47,19.1,3.42);
    }
    m.reserve(0,20,17,19,19);
    m.box(render,0,11.38,19.75,17,14.18,17.85);
    boundaryWall(m,root,0,10.66,PI,17,18.4,4,5,render);
    m.box(render,0,2.50,23.32,17,4.55,9.65);
    m.align(0,29.4);
    wallRows(m,17,0,3,5,render,5.74,18.3);
    m.basis=null;
    m.box(roof,0,18.51,20,18,.24,19);
    m.box(render,0,20.13,18.34,16,3.52,10.55);
    hip(m,tile,0,21.88,18.32,17.2,11.5,1.6);
    for (const offset of [-5.62,-2.81,0,2.81,5.62]) {
      glazing(m,offset,2.81,28.28,1.45,3.64,.42,pale,4);
      m.box(pale,offset-1.42,2.83,29.62,.31,4.25,.66);
    }
    m.box(pale,7.035,2.83,29.62,.33,4.25,.66);
    m.box(pale,0,5.06,29.59,16.9,.55,.72);
    m.box(render,0,5.50,29.51,17,.62,.48);
    backSchoolRelief(m,0,5.58,29.77);

    m.reserve(-4.19,4,7.18,6.1,27);
    m.box(brick,-4.19,13.43,4,7.18,26.8,6.1);
    for (const side of [-1,1]) {
      m.align(-4.19+side*3.62,4,side*PI/2);
      for(const y of [5,9.75,14.5,19.25,24])
        glazing(m,0,y,0,1.12,2.32,.23,pale,2);
    }
    m.basis=null;
    m.box(brick,-4.19,26.6,4,7.53,.61,6.44);
    hip(m,tile,-4.19,26.92,4,7.75,6.66,2.62);
    clock(m,-4.19,24.5,7.098,1.19);
    m.align(-4.19,.87,PI);
    clock(m,0,24.5,0,1.19);
    m.basis=null;

    for (const sign of [-1,1]) {
      const x=sign*38;
      m.box(brick,x,.68,78,67,.83,.50);
      for (let i=0;i<20;i++) m.box(iron,x+(i-9.5)*3.25,1.32,78,.052,.96,.052);
      m.box(iron,x,1.72,78,67,.054,.049);
      m.box(iron,x,1.12,78,67,.057,.049);
      m.box(brick,sign*3.1,1.35,78,.56,2.25,.56);
      m.box(pale,sign*3.1,2.52,78,.77,.23,.74);
      for (const z of [40,56,70]) tree(m,sign*(22+(z%3)*3.2),z,8.35-(z%5)*.24,z);
      hedge(m,sign*43,49,22,18);
    }
  }

  function telefunken(m) {
    m.box(iron,0,5.93,-.016,6.30,1.48,.10);
    for (const sign of [-1,1]) {
      m.box(pale,0,5.93 + sign*.77,.035,6.45,.125,.11);
      m.box(pale,sign*3.16,5.93,.035,.15,1.43,.11);
    }
    for (let i = 0; i < 5; i++) {
      const x = (i-2)*1.23;
      m.oval(pale,x,5.97,.145,.284,.41,.122,(i-2)*-.43);
      m.oval(pale,x+(i-2)*.145,6.39,.18,.115,.132,.102);
      m.oval(pale,x+.079*(i-2),5.58,.165,.30,.18,.12,(i-2)*.35);
      for (const sign of [-1,1]) {
        m.rod(pale,[x+sign*.15,6.13,.14],[x+sign*.38,6.06,.18],.099);
        m.rod(pale,[x+sign*.38,6.06,.18],[x+sign*.53,6.22,.19],.062);
        m.rod(pale,[x+sign*.1,5.65,.20],[x+sign*.33,5.49,.192],.093);
      }
    }
    const waves = [[-.92,.04],[-.65,.13],[-.70,-.007],[-.28,.08],[-.34,-.065],
      [.38,-.037],[.22,.076],[.77,-.006],[.69,.105],[.93,.037]];
    for (let i=0;i<waves.length-1;i++)
      m.rod(pale,[waves[i][0],6.26+waves[i][1],.25],[waves[i+1][0],6.26+waves[i+1][1],.25],.034);
  }

  function stoneFrieze(m, x, y, z, width, height, carved = false) {
    const limestone = carved ? pale : darkStone;
    m.box(limestone,x,y,z,width,height,.17);
    for (const sign of [-1,1]) {
      m.box(pale,x+sign*(width/2-.055),y,z+.105,.11,height,.14);
      m.box(pale,x,y+sign*(height/2-.055),z+.105,width,.11,.14);
    }
  }

  function carvedPerson(m, x, y, z, size, pose) {
    const [lean, left, right, crouch] = pose;
    const px = x + lean*size;
    const yy = y + (crouch ? .48 : .69) * size;
    const foot = y + .03*size;
    m.oval(pale,px,yy,z,.125*size,.19*size,.081*size,lean);
    m.oval(pale,px+(left?-1:1)*.025*size,yy+.25*size,z+.023,.069*size,.087*size,.064*size);
    m.oval(pale,x,y+(crouch?.34:.53)*size,z,.121*size,.115*size,.082*size);
    for (const s of [-1,1]) {
      const knee=[x+s*(crouch?.18:.092)*size,y+(crouch?.20:.26)*size,z+.056*size];
      const hip=[x+s*.065*size,y+(crouch?.36:.52)*size,z];
      const ankle=[x+s*(crouch?.12:.16)*size,foot,z+.054*size];
      m.rod(pale,hip,knee,.056*size);
      m.rod(pale,knee,ankle,.042*size);
      const raised = s < 0 ? left : right;
      const shoulder=[px+s*.089*size,yy+.106*size,z];
      const elbow=[px+s*.231*size,yy+raised*.11*size,z+.045*size];
      const hand=[px+s*.323*size,yy+raised*.24*size,z+.061*size];
      m.rod(pale,shoulder,elbow,.042*size);
      m.rod(pale,elbow,hand,.031*size);
    }
  }

  function karstadt(m) {
    m.box(darkStone,0,2.1,.035,17.4,4.14,.42);
    for (const [x,w] of [[-5.22,2.85],[0,6.42],[5.22,2.85]]) {
      m.box(recess,x,1.94,.27,w,3.54,.085);
      for (const step of [-1,1]) {
        glazing(m,x+step*w*.24,1.85,.339,w*.41,3.03,.22,darkStone,3);
        m.box(iron,x+step*.11,1.43,.44,.049,.46,.075);
      }
    }
    for (const sign of [-1,1]) {
      const x=sign*8.01;
      stoneFrieze(m,x,2.09,.24,2.95,2.80,true);
      if (sign < 0) {
        carvedPerson(m,x-.68,.88,.362,2.34,[.092,1,1,false]);
        carvedPerson(m,x+.17,.86,.37,2.0,[.18,1,0,true]);
        carvedPerson(m,x+.79,.92,.376,2.21,[.079,0,1,false]);
        m.rod(pale,[x-.64,2.65,.48],[x+.67,2.58,.48],.046);
      } else {
        carvedPerson(m,x-.58,.85,.39,2.21,[-.17,0,1,false]);
        carvedPerson(m,x+.55,.88,.37,2.37,[-.045,1,1,false]);
        m.rod(pale,[x-.49,1.15,.42],[x+.10,3.16,.46],.038);
        m.rod(pale,[x+.93,1.08,.41],[x-.22,2.86,.47],.041);
      }
    }
    m.box(pale,0,4.18,.27,19.18,.23,.55);
    m.box(darkStone,0,.24,.63,18.7,.24,1.4);
  }

  function nordstern(m) {
    m.box(darkStone,0,2.52,.005,14.2,5.04,.50);
    m.box(stone,0,5.76,.054,14.2,2.67,.332);
    const panels = [
      {x:-4.24, people:[[-.52,1.74,0,1,false],[.52,1.74,1,0,false]]},
      {x:0, people:[[-.64,1.77,0,1,false],[.01,1.52,1,1,false],[.57,1.69,1,0,false],[.39,.93,0,0,false]]},
      {x:4.24, people:[[-.60,1.76,0,1,false],[0,1.72,1,1,false],[.60,1.74,1,0,false]]}
    ];
    for (const {x,people} of panels) {
      m.box(recess,x,2.07,.273,3.21,3.73,.074);
      m.box(timber,x,1.92,.322,1.92,2.64,.053);
      m.box(darkStone,x,4.05,.34,3.58,.27,.54);
      stoneFrieze(m,x,5.67,.154,2.40,2.38);
      m.box(recess,x,5.67,.263,2.14,2.12,.058);
      for (const [offset,s,left,right,crouch] of people)
        carvedPerson(m,x+offset,4.78,.321,s,[0,left,right,crouch]);
    }
    m.box(pale,0,.23,.55,14.2,.26,1.22);

    // The Fates face the adjoining side passage.
    m.align(8.43,-3.42,PI/2-.078);
    m.box(recess,0,2.07,.09,3.13,3.83,.106);
    stoneFrieze(m,0,5.67,.12,2.48,2.40);
    m.box(recess,0,5.67,.232,2.22,2.13,.061);
    for (const x of [-.61,0,.61])
      carvedPerson(m,x,4.72,.35,1.94,[0,1,0,true]);
    m.basis=null;
  }

  function hallBase(m) {
    const basis=new T.Matrix4();
    m.reserve(0,0,315,315,269);
    m.box(stone,0,4,0,315,8,315);
    m.box(pale,0,34,0,282.68,54,274.68);
    m.box(pale,0,65,0,289,8,279);
    for(const side of [-1,1]) {
      boundaryWall(m,basis,side*142,0,side*PI/2,276,60,4,39,pale,8);
      boundaryWall(m,basis,0,side*138,side<0?PI:0,284,60,4,41,pale,8);
    }
    m.box(stone,0,55,142.8,201,15.2,12.9);
    m.box(pale,0,61.7,147,204,3.8,17.1);
    m.box(darkStone,0,35,138.6,198,54,1.32);
    for(let i=0;i<13;i++) {
      const x=(i-6)*14.1;
      m.cyl(pale,x,33,145.5,2.38,3.1,50.4,18);
      m.box(stone,x,8.85,145.5,6.6,1.6,6.27);
      m.box(pale,x,58.4,145.5,6.44,1.48,6.1);
      if(i<12) glazing(m,x+7.05,29,139.40,6.5,33,.88,pale,5);
    }
    for(let i=0;i<44;i++) {
      const h=.31+(i+1)*.175;
      m.box(i%2?pale:stone,0,h/2,179.1-i*.504,203-i*.14,h,.515);
    }
    for(const x of [-86,-43,0,43,86]){
      m.rod(bronze,[x,1.31,179.25],[x,8.92,157.58],.071);
      for(let j=0;j<=10;j++)m.cyl(bronze,x,.79+j*.7,179.1-j*2.016,.043,.058,1.03,8);
    }
    m.box(pavement,0,.19,189,247,.22,48);
    footbridge(m,-66,225);
    // Flanking monumental wing colonnades echoing the Bundesarchiv model
    for (const side of [-1, 1]) {
      const px = side * 144;
      m.box(pale, px, 35, 147, 26, 56, 22);
      m.box(darkStone, px, 64, 147, 28, 3.6, 24);
      m.box(stone, px, 66.5, 147, 25, 2.2, 21);
      eagle(m, px, 51, 158.6, 7.8, bronze, false);
      // Flanking plinth sculpture
      m.box(stone, side * 110, 4.5, 158, 12, 9, 12);
      horse(m, side * 110, 9.1, 158, 4.2, bronze, true, side);
      // Guard boxes & perimeter sentries along the ceremonial entrance
      guardBox(m, side * 102, 182.5, 0);
      guardBox(m, side * 28, 182.5, 0);
    }
    for(const x of [-96,-72,-48,-24,-10,10,24,48,72,96])sentry(m,x,181.1);
    // Forecourt reflection basin edge lights
    for (const x of [-120,-80,-40,40,80,120]) lamp(m,x,198,0,6.2);
    for(const y of [70,73,102,107,110])ring(m,stone,0,y,0,123,3.8,1.49);
    // Cornice dentils across the main entablature
    for(let i=-32;i<=32;i++) m.box(pale, i*3.1, 63.3, 155.3, 1.4, 1.5, 1.1);
    for(let i=0;i<96;i++){
      m.align(0,0,i*PI/48);
      glazing(m,0,88,122.46,4.7,23,.64,pale,3);
      m.cyl(pale,3.94,88,123.4,.74,.98,28,12);
      for(const y of [74,101.5])m.box(stone,3.94,y,123.4,2.1,1.25,2.15);
    }
    m.basis=null;
    for(let i=0;i<16;i++)m.cyl(bronze,12.9*Math.sin(i*PI/8),260,12.9*Math.cos(i*PI/8),.62,.76,9);
    m.cyl(zinc,0,266,0,6,14,4,32);
    m.oval(lightBronze,0,271,0,4.5,4.5,4.5);
    eagle(m,0,278,0,21,bronze,false);
    for(const side of [-1,1]) for(const z of [175,197,208,241])
      lamp(m,side*122,z,side*PI/2,6.4);
    grosserPlatz(m);
  }

  // Stone-balustraded pedestrian underpass (Unterführung) beneath 6-lane avenues
  function underpass(m, x, z, turn = 0) {
    m.align(x, z, turn);
    m.reserve(0, 0, 3.8, 9.2, 1.2);
    m.box(recess, 0, 0.16, 0, 3.4, 0.10, 8.6);
    for (const s of [-1, 1]) {
      m.box(darkStone, s * 1.82, 0.62, 0, 0.34, 0.96, 9.0);
      m.box(pale, s * 1.82, 1.14, 0, 0.44, 0.14, 9.16);
      m.cyl(iron, s * 1.72, 2.15, 4.1, 0.065, 0.085, 2.2, 10);
      m.oval(opalGlow, s * 1.72, 3.32, 4.1, 0.20, 0.26, 0.20);
    }
    m.box(darkStone, 0, 0.62, -4.35, 3.98, 0.96, 0.34);
    m.box(pale, 0, 1.14, -4.35, 4.08, 0.14, 0.44);
    for (let j = 0; j < 9; j++) {
      m.box(j % 2 ? darkStone : pale, 0, 0.24 - j * 0.02, 3.9 - j * 0.48, 3.28, 0.08, 0.44);
    }
    m.box(iron, 0, 3.12, 4.1, 3.65, 0.10, 0.12);
    window.BERLIN_STREET.sign(m.group,"FUSSGÄNGERTUNNEL",x+4.2*Math.sin(turn),3.12,z+4.2*Math.cos(turn),3.2,.42,"#1f3548","#f7efd8",turn);
    m.basis = null;
  }

  function triumph(m) {
    for(const side of [-1,1]) m.reserve(side*56,0,58,66,117);
    const cut=new T.Shape();
    cut.moveTo(-85,0);
    cut.lineTo(-27,0);
    cut.lineTo(-27,55);
    cut.absarc(0,55,27,PI,0,true);
    cut.lineTo(27,0);
    cut.lineTo(85,0);
    cut.lineTo(85,110);
    cut.lineTo(-85,110);
    cut.closePath();
    m.extrude(pale,cut,0,0,-33,66);
    // Coffered barrel-vault ribs inside the main archway
    for(let rz=-28;rz<=28;rz+=8){
      for(let k=0;k<12;k++){
        const a0=k*PI/12,a1=(k+1)*PI/12;
        m.rod(stone,[-26.6*Math.cos(a0),55+26.6*Math.sin(a0),rz],[-26.6*Math.cos(a1),55+26.6*Math.sin(a1),rz],.48,6);
      }
    }
    // Lower colonnaded screen gallery inside the arch opening (see 02-triumphbogen-model-15.jpg!)
    for(const gz of [-26,26]){
      m.box(pale,0,22.4,gz,54,2.6,4.2);
      m.box(darkStone,0,24.1,gz,54,1.1,4.8);
      for(let i=-3;i<=3;i++){
        m.cyl(pale,i*7.1,11.2,gz,.95,1.18,21.2,16);
        m.box(stone,i*7.1,0.8,gz,2.7,1.4,2.7);
        m.box(stone,i*7.1,21.4,gz,2.6,1.1,2.6);
      }
    }
    // Crowning rooftop quadriga / memorial sculpture group atop the attic
    m.box(stone,0,118.4,0,28,3.2,18);
    m.box(pale,0,120.5,0,22,1.6,14);
    for(let i=0;i<4;i++) horse(m,(i-1.5)*3.4,121.3,2.2,4.4,bronze,i%2===0,1);
    figure(m,0,121.5,-1.5,5.8,bronze,.1);
    eagle(m,0,105.5,35.6,9.5,bronze,false);
    eagle(m,0,105.5,-35.6,9.5,bronze,false);
    for(const side of [-1,1]) {
      for(const x of [-77,-34,34,77]) {
        m.box(stone,x,47,side*34,5.25,89.3,4.0);
        m.box(pale,x,7.3,side*34.7,6.4,2.5,4.1);
        m.box(pale,x,91.3,side*34.7,7.4,2.7,4.4);
      }
      for(const x of [-57,57]) {
        m.box(stone,x,51,side*33.22,26,58,.68);
        m.box(pale,x,51,side*33.65,23.2,54.95,.36);
        for(const y of [26,35,44,53,62,71])
          m.box(stone,x,y,side*33.895,20,.14,.12);
      }
      for(const z of [-23,-8,8,23]) {
        m.box(stone,side*85.9,48,z,2.7,80,2.8);
        m.box(pale,side*86.34,8,z,3.7,2.1,3.3);
      }
      m.box(darkStone,side*85.25,2.65,0,.57,4.2,5.8);
      m.box(timber,side*85.58,2.65,0,.29,3.8,4.55);
    }
    for(const [y,w,d,h] of [[3,175,69,2.7],[95,175,70,2],[99,176,71,3.2],[111.5,174,70,3],[115.1,147,62,4.2]]) {
      if(y<90) {
        for(const side of [-1,1]) m.box(stone,side*57,y,0,61,h,d);
      } else m.box(pale,0,y,0,w,h,d);
    }
    m.box(pavement,0,.18,0,205,.14,239);
    // Ceremonial trophy pedestals, sentries & guard boxes along the approach
    for(const side of [-1,1]) {
      for(const z of [-102,-72,69,99]) lamp(m,side*79,z,side*PI/2,6.1);
      for(const z of [-106,-88,-70,70,88,106]) {
        m.box(stone,side*36,.95,z,4.2,1.8,4.2);
        m.box(pale,side*36,2.05,z,4.6,.36,4.6);
        m.cyl(bronze,side*36,2.75,z,.55,.85,1.1,12);
      }
      guardBox(m,side*31,42,0);
      guardBox(m,side*31,-42,PI);
      for(const z of [-38,38,56]) sentry(m,side*29,z,.25);
    }
  }

  function station(m,x,z,width,depth,height,label="B A H N H O F") {
    officeWing(m,x,z,width,depth,height,4,Math.round(width/5.5));
    m.align(x,z);
    m.box(stone,0,12.1,.22,width*.70,21.1,.44);
    const count=Math.round(width/6);
    for(let k=0;k<count;k++) {
      const px=(k+.5-count/2)*(width*.69/count);
      const spacing=width*.69/count;
      glazing(m,px,13.7,.50,spacing*.71,12.6,.47,pale,5);
      m.box(pale,px-spacing/2,11.8,.78,.38,23.4,.74);
      if(k%2===0) {
        m.box(recess,px,2.56,.55,spacing*.70,4.19,.25);
        m.box(timber,px,2.48,.72,spacing*.57,3.83,.13);
        m.box(iron,px,2.35,.81,.077,3.44,.075);
      }
    }
    // Projecting monumental colonnaded station portico + eagle sculpture (see 07-nordbahnhof-basin-08.jpg)
    m.box(pale,0,5.2,4.05,56,9.4,6.17);
    m.box(darkStone,0,10.2,4.6,58,1.1,7.8);
    for(let i=-5;i<=5;i++){
      m.box(pale,i*5.0,5.1,8.1,1.15,9.2,1.25);
      if(i<5) glazing(m,i*5.0+2.5,4.2,7.6,3.2,6.4,.35,darkStone,3);
    }
    for(let step=0;step<4;step++) m.box(pale,0,.18+step*.14,10.8-step*.55,60-step*.8,.22,1.4);
    eagle(m,0,14.2,5.0,7.2,bronze,false);
    window.BERLIN_STREET.sign(m.group,label,x,24.1,z+2.22,52,2.1,"#2b2f2e","#efe3c2");
    for(const sx of [-32,32]) {
      window.BERLIN_STREET.sign(m.group,"S",x+sx,8.4,z+1.23,1.8,1.8,"#1f6c45","#ffffff");
      window.BERLIN_STREET.sign(m.group,"U",x-sx*1.12,8.4,z+1.23,1.8,1.8,"#164882","#ffffff");
    }
    m.box(pale,0,23.7,1.02,width*.72,1.55,2.2);
    m.box(darkStone,0,.42,2.1,width*.75,.56,4.1);
    m.box(pale,0,.19,4.05,width*.77,.23,1.35);
    m.basis=null;
  }

  // Unbuilt broad gauge study. Positions match the platform camera anchors.
  function railYard(m,north) {
    const start=north?-248:-38, length=north?120:108, mid=start-length/2;
    const red=mat(0x812d32),cream=mat(0xe4d6b3),blue=mat(0x283e50),lampGlass=mat(0xffedc4,{emissive:0xffd888,emissiveIntensity:.75});
    const chrome=mat(0xd2cec0,{metalness:.65,roughness:.30});
    m.box(setts,0,.08,mid,222,.18,length+3);
    // Grand vaulted steel-and-glass arched roof ribs spanning over the Breitspurbahn hall
    for (let j = 0; j <= 8; j++) {
      const z = start - j * (length / 8);
      for (const span of [-44, 0, 44]) {
        for (let k = 0; k < 10; k++) {
          const a0 = k * PI / 10, a1 = (k + 1) * PI / 10;
          m.rod(iron, [span + 22 * Math.cos(a0), 9.9 + 11.2 * Math.sin(a0), z],
            [span + 22 * Math.cos(a1), 9.9 + 11.2 * Math.sin(a1), z], 0.24, 6);
        }
        // Overhead catenary portal beam
        m.box(iron, span, 8.6, z, 44, 0.16, 0.16);
      }
    }
    for (const span of [-44, 0, 44]) {
      for (const off of [-8, 8]) {
        m.rod(iron, [span + off, 8.2, start], [span + off, 8.2, start - length], 0.032, 5);
        m.rod(iron, [span + off, 8.55, start], [span + off, 8.55, start - length], 0.025, 5);
      }
      for(const side of [-1,1]){
        for(let j=0;j<=8;j++){
          const z=start-j*length/8;
          m.box(iron,span+side*22,5.1,z,.34,9.78,.34);
          m.rod(iron,[span+side*22,7.3,z],[span+side*17,13.55,z],.13,6);
        }
      }
      // Glazed nave with continuous ridge and longitudinal purlins
      const skylight=mat(0xb9cdd0,{transparent:true,opacity:.26,depthWrite:false,roughness:.24,side:T.DoubleSide});
      for(let j=0;j<10;j++){
        const a=j*PI/10,b=(j+1)*PI/10;
        const dx=22*(Math.cos(b)-Math.cos(a)),dy=11.2*(Math.sin(b)-Math.sin(a));
        const x=span+22*Math.cos(a),y=9.9+11.2*Math.sin(a);
        m.box(iron,x,y,mid,.13,.18,length);
        m.add(unitBox,j===0||j===9?zinc:skylight,x+dx/2,y+dy/2,mid,Math.hypot(dx,dy),.045,length,0,Math.atan2(dy,dx));
      }
      // Skylight strip along the ridge
      m.box(lampGlass, span, 21.0, mid, 4.2, 0.14, length - 4);
    }
    for(const x of [-88,-44,0,44,88]) {
      m.box(pale,x,.33,mid,9.3,.42,length);
      for(const s of [-1,1])m.box(cream,x+s*4.29,.551,mid,.22,.02,length-.4);
      m.box(zinc,x,9.83,mid,10,.34,length);
      // Skylight glass strip down platform canopy ridge
      m.box(glass,x,10.02,mid,3.2,.14,length-2);
      for(let j=0;j<7;j++){
        const z=start-6-j*15;
        for(const s of [-1,1]){
          m.box(iron,x+s*1.95,5,z,.21,9.42,.27);
          m.rod(iron,[x+s*1.95,6.6,z],[x+s*4.75,9.68,z],.115);
          m.box(lampGlass,x+s*3.35,9.49,z,.31,.16,4.7);
          (m.group.userData.lamps ||= []).push([x+s*3.35,z,0,9.46]);
        }
        m.box(iron,x,9.42,z,9.84,.32,.28);
        if(j%2===0)bench(m,x-2.85,z-3,Math.PI/2);
        if(j===2)clock(m,x,7.6,z,0.85);
        // Platform luggage trolley
        if(j===1 && Math.abs(x)<=44) {
          m.box(timber, x+1.4, 0.88, z+3.5, 1.35, 0.14, 2.2);
          for (const wx of [-0.5,0.5]) for (const wz of [-0.8,0.8]) m.rod(iron,[x+1.34+wx,.70,z+3.5+wz],[x+1.46+wx,.70,z+3.5+wz],.16,12);
          m.box(timber, x+1.25, 1.18, z+3.2, 0.65, 0.48, 0.85);
          m.box(blue, x+1.55, 1.12, z+3.9, 0.55, 0.36, 0.62);
        }
      }
      window.BERLIN_STREET.sign(m.group,"GLEIS  "+(6+x/22),x,6.91,start-10,3.54,.92,"#253744","#fff8df");
      m.box(iron,x,8.36,start-10,.06,2.1,.07);
      for(const s of [-1,1]){
        const track=x+8*s,body=(x<0)!==(s===1)?red:blue;
        m.box(darkStone,track,.18,mid,5.9,.12,length);
        for(let z=start-1;z>start-length;z-=1.4)m.box(timber,track,.26,z,4.4,.15,.26);
        for(const k of [-1,1])m.box(iron,track+k*1.5,.4,mid,.13,.21,length);
        m.box(timber,track,1,start-1,4.8,.29,.26);
        if(x!==0 && (s===1)===(x>0))continue;
        const nose=start-(s<0?21:17),coaches=x===0?2:3;
        const slack=length-(start-nose)-coaches*28.42-1.6;
        const travel=coaches===2?Math.max(0,slack):0;
        m.reserve(track,nose-length/2+9,5.76,length-9,7.37);
        const consist=new T.Group();
        consist.name="Breitspurbahn · "+(north?"Nord":"Süd");
        if(travel)consist.userData.railMotion={axis:"z",from:0,to:-travel,run:11,halt:5,phase:s===1?2:14};
        m.group.add(consist);
        buildConsist(new Masonry(consist));
        function buildConsist(m){
    const rounded=(finish,x,y,z,w,h,d,r)=>{
      const geo=new window.BerlinLoaders.RoundedBoxGeometry(w,h,d,2,r);
      m.add(geo,finish,x,y,z);geo.dispose();
    };
        for(let j=0;j<coaches;j++){
          const z=nose-14-j*28.42;
          rounded(body,track,3.9,z,5.65,6.46,28,1.14);
          m.box(iron,track,1.03,z,4.7,.84,27.3);
          rounded(cream,track,4.64,z,5.69,4.13,27.95,.72);
          // Detailed bogie wheelsets
          for (const bz of [-10.2, 10.2]) {
            m.box(iron, track, 0.72, z + bz, 4.9, 0.44, 4.6);
            for (const wx of [-1.52, 1.52]) for (const dz of [-1.35, 1.35]) {
              m.rod(iron,[track+wx-.12,.94,z+bz+dz],[track+wx+.12,.94,z+bz+dz],.44,16);
              m.rod(chrome,[track+wx-.14,.94,z+bz+dz],[track+wx+.14,.94,z+bz+dz],.22,12);
            }
          }
          for(const k of [-1,1]){
            m.box(body,track+k*2.85,4.53,z,.06,.37,26.85);
            m.box(chrome,track+k*2.87,2.29,z,.06,.16,26.85);
            m.box(chrome,track+k*2.87,4.28,z,.06,.09,26.85);
            for(const y of [3.47,5.69])for(let i=-5;i<=5;i++) {
              m.box(chrome,track+k*2.86,y,z+i*2.04,.071,1.28,1.78);
              m.box(glass,track+k*2.887,y,z+i*2.04,.08,1.18,1.68);
              m.box(iron,track+k*2.935,y+.28,z+i*2.04,.03,.046,1.69);
              if ((i + j) % 3 === 0) m.box(lampGlass,track+k*2.928,y-.22,z+i*2.04,.03,.42,1.2);
            }
            for(const dz of [-12.03,12.03]){
              m.box(body,track+k*2.85,2.98,z+dz,.09,3.87,1.55);
              m.box(glass,track+k*2.91,3.51,z+dz,.055,1.4,1.27);
              m.box(iron,track+k*2.71,1.11,z+dz,.69,.15,1.61);
            }
          }
          for(const k of [-1,1]){
            for(const dz of [-9,9])m.box(zinc,track+k*.94,7.18,z+dz,1.04,.19,2.52);
            m.box(iron,track+k*2.875,1.86,z,.09,.38,4.63);
            window.BERLIN_STREET.sign(m.group,(north?"HAMBURG":"MÜNCHEN")+"   ·   "+(j+1),track+k*2.931,1.86,z,4.42,.34,"#202a2d","#fff0cb",k*PI/2);
          }
          if(j+1<coaches)m.box(iron,track,3.79,z-14.25,4.28,5.44,.88);
        }
        // Aerodynamic streamlined 1940s Breitspurbahn bullet nose with cowcatcher & triple headlamps
        m.add(new T.SphereGeometry(1,36,22),body,track,3.74,nose-.87,2.817,3.11,4.6);
        for(const y of [2.26,4.28]){
          const scale=Math.sqrt(1-((y-3.74)/3.11)**2);
          const edge=a=>[track+2.844*scale*Math.sin(a),y,nose-.87+4.642*scale*Math.cos(a)];
          for(let k=-15;k<15;k++)m.rod(chrome,edge(k*PI/30),edge((k+1)*PI/30),.068,5);
        }
        m.box(chrome,track,1.35,nose+2.65,4.2,0.72,1.65);
        for (let i = -5; i <= 5; i++) m.box(iron, track + i * 0.34, 1.32, nose + 3.45, 0.08, 0.68, 0.14);
        m.oval(chrome,track,5.86,nose+2.47,.38,.38,.26);
        m.oval(lampGlass,track,5.86,nose+2.62,.29,.29,.19);
        for(const k of [-1,1]) {
          const windshield=(u,y)=>[track+k*u,y,nose-.87+4.68*Math.sqrt(1-(u/2.817)**2-((y-3.74)/3.11)**2)];
          m.rod(iron,windshield(.32,4.43),windshield(1.14,4.94),.029);
          m.rod(iron,windshield(.57,4.64),windshield(1.45,5.12),.037);
        }
        m.oval(chrome,track,3.54,nose+3.72,.41,.41,.09);
        m.oval(blue,track,3.54,nose+3.78,.336,.336,.055);
        window.BERLIN_STREET.sign(m.group,"DR",track,3.54,nose+3.85,.48,.28,"#23394b","#faf1cf");
        for(const k of [-1,1]){
          const point=(u,y)=>[track+k*u,y,nose-.87+4.63*Math.sqrt(Math.max(.01,1-(u/2.817)**2-((y-3.74)/3.11)**2))];
          for(let j=0;j<8;j++){
            const l=.095+j*.23,r=l+.23;
            m.rod(chrome,point(l,4.39),point(r,4.39),.057);
            m.rod(chrome,point(l,5.53),point(r,5.53),.057);
            for(let i=0;i<4;i++){
              const y=4.39+i*.285;
              const geo=new T.BufferGeometry();
              geo.setAttribute("position",new T.Float32BufferAttribute([point(l,y),point(r,y),point(r,y+.285),point(l,y+.285)].flat(),3));
              geo.setAttribute("uv",new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
              geo.setIndex(k>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]);
              geo.computeVertexNormals();m.add(geo,glass,0,0,0);geo.dispose();
            }
          }
          for(const u of [.095,1.935])for(let i=0;i<4;i++)m.rod(chrome,point(u,4.39+i*.285),point(u,4.675+i*.285),.048);
          m.oval(chrome,track+k*1.53,2.89,nose+2.42,.42,.42,.36);
          m.oval(lampGlass,track+k*1.53,2.89,nose+2.65,.29,.29,.22);
        }
        for(let j=0;j<6;j++)m.box(pale,track,2.12+j*.19,nose+2.82+j*.068,1.65,.079,.12);
        // Pantograph on roof
        m.rod(iron, [track-0.7, 7.1, nose-10], [track-0.7, 8.2, nose-11], 0.04, 5);
        m.rod(iron, [track+0.7, 7.1, nose-10], [track+0.7, 8.2, nose-11], 0.04, 5);
        m.box(iron, track, 8.2, nose-11, 2.2, 0.08, 0.12);
          m.finish();
        }
      }
    }
  }

  function footbridge(m,x,z){
    m.box(darkStone,x,5.88,z,3.6,.48,30);
    for(const s of [-1,1]){
      const zz=z+s*13.4;
      for(const k of [-1,1]){
        m.box(iron,x+k*1.55,3.09,zz,.33,5.7,.37);
        m.rod(iron,[x+k*1.55,3.61,zz],[x+k*1.55,5.67,zz-s*3.85],.13);
      }
      for(const y of [6.61,7.25]){
        m.box(iron,x+s*1.73,y,z,.1,.1,s===1?23.6:29.8);
        for(const k of [-1,1])m.rod(iron,[x+1.77,y,zz+k*1.48],[x+13.67,y-5.86,zz+k*1.48],.062);
      }
      for(let i=0;i<32;i++){
        const xx=x+1.98+i*.37;
        m.box(pale,xx,5.825-i*.183,zz,.38,.27,3);
        if(i%3===0)for(const k of [-1,1])m.box(iron,xx,6.55-i*.183,zz+1.46*k,.074,1.22,.074);
      }
      for(let j=-14;j<=14;j++)if(s<0||Math.abs(j)<12)m.box(iron,x+s*1.72,6.65,z+j,.065,1.2,.065);
    }
  }

  function guardBox(m, x, z, turn = 0) {
    m.align(x, z, turn);
    m.box(darkStone, 0, 0.25, 0, 1.38, 0.24, 1.38);
    m.box(pale, 0, 1.40, 0, 1.18, 2.08, 1.18);
    m.box(recess, 0, 1.24, 0.57, 0.80, 1.88, 0.12);
    // Chevron painted guard-box plinth & roof fascia
    m.box(iron, 0, 2.50, 0, 1.44, 0.16, 1.44);
    m.add(new T.ConeGeometry(0.98, 0.65, 4), roof, 0, 2.88, 0, 1, 1, 1, PI / 4);
    m.cyl(iron, 0, 3.24, 0, 0.04, 0.06, 0.22, 8);
    m.basis = null;
  }

  function sentry(m,x,z,y=.3){
    const uniform=mat(0x232625),skin=mat(0xc29574),strap=mat(0x1a1c1b);
    for(const s of [-1,1]){
      m.box(iron,x+s*.112,y+.09,z+.047,.15,.18,.33);
      m.cyl(uniform,x+s*.107,y+.52,z,.103,.08,.81,8);
      m.rod(uniform,[x+s*.22,y+1.38,z],[x+s*.25,y+.87,z+.054],.083);
      m.oval(skin,x+s*.25,y+.83,z+.054,.065,.09,.078);
    }
    m.cyl(uniform,x,y+1.13,z,.243,.189,.62,9);
    // Belt + cross-strap (Sam Browne style period uniform)
    m.cyl(strap,x,y+1.025,z,.238,.226,.085);
    m.box(lightBronze,x,y+1.025,z+.228,.07,.06,.025);
    m.rod(strap,[x-.16,y+1.40,z+.16],[x+.14,y+1.03,z+.20],.024,5);
    // Shouldered period rifle
    m.rod(timber,[x+.28,y+.78,z+.06],[x+.25,y+1.84,z-.04],.024,6);
    m.rod(iron,[x+.25,y+1.52,z-.01],[x+.24,y+2.06,z-.07],.014,6);
    m.oval(skin,x,y+1.585,z,.134,.18,.136);
    // Steel helmet (Stahlhelm silhouette)
    m.oval(iron,x,y+1.73,z-.01,.165,.11,.18);
    m.cyl(iron,x,y+1.675,z-.01,.182,.198,.055,12);
    for(let i=0;i<3;i++)m.oval(pale,x,y+1.14+i*.089,z+.218,.014,.014,.014);
  }

  function northStation(m) {
    railYard(m,true);
    station(m,0,-207,222,38,28.5,"N O R D B A H N H O F");
    underpass(m,129,-38,0);
    underpass(m,-129,-38,0);
    for(const sign of [-1,1]) column(m,sign*136,-65,.335);
    m.box(pavement,0,.165,-.4,274,.24,405);
    m.box(water,0,.295,0,231,.05,382);
    for(const side of [-1,1]) {
      const x=side*117;
      m.box(pale,x,.49,0,3.25,.40,386);
      m.box(pavement,side*129,.25,0,19,.17,387);
      for(const z of [-86,20,126]) {
        m.box(pale,side*113,.41,z,13,.29,10.2);
        for(let i=0;i<4;i++) m.box(stone,side*(113-i*1.05),.30+i*.071,z,1.12,.13,9.3);
      }
      const px=side*89.5;
      m.reserve(px,-188,8.2,8.5,39.2);
      m.box(stone,px,.95,-188,8.3,1.42,8.75);
      m.box(pale,px,20.7,-188,4.6,37.5,4.6);
      for(const y of [5.1,15.8,26.5,37.1]) m.box(stone,px,y,-188,5.1,.40,5.1);
      m.box(pale,px,40.44,-188,4.93,2.2,4.93);
      for(let z=-173;z<187;z+=20.5) {
        tree(m,side*135,z,7.4+(z%3)*.10,z);
        if(z%2<1) bench(m,side*125,z,side*PI/2);
      }
      for(const z of [-159,-99,-39,21,81,141,181]) lamp(m,side*125.2,z,side*PI/2,5.6);
    }
    for(const z of [-191,191]) m.box(pale,0,.49,z,234,.36,3.25);
  }

  function southStation(m) {
    station(m,0,29,222,63,34,"S Ü D B A H N H O F");
    underpass(m,62,111,PI/2);
    underpass(m,-62,111,-PI/2);
    if(window.BERLIN_VEHICLES){
      for(const [i,x] of [-48,-28,26,46].entries())
        m.group.add(window.BERLIN_VEHICLES.makeEliteVehicle(i+2,x,52,PI/2,.26));
    }
    for(const sign of [-1,1]) column(m,sign*67,96,.25);
    officeWing(m,-139,15,51,44,22,4,13);
    officeWing(m,139,15,51,44,22,4,13);
    m.box(pavement,0,.13,70,312,.24,81);
    for(const side of [-1,1]) {
      for(const z of [54,75,96,108]) {
        tree(m,side*103,z,6.7+(z%3)*.1,z);
        bench(m,side*91,z,side*PI/2);
        lamp(m,side*111,z,side*PI/2,5.8);
      }
      m.box(turf,side*111,.269,77,5.2,.10,69);
      m.box(pavement,side*96,.289,75,3.8,.13,72);
    }
    railYard(m,false);
    footbridge(m,-36,124);
  }

  function rayWing(m,side) {
    const theta=side>0?0:PI;
    const angularSpan=1.55, lengthStep=angularSpan/12;
    const inner=119, outer=143;
    const footprint=[];
    const position=(radius,phase)=>[radius*Math.cos(phase),radius*Math.sin(phase)];
    for(let i=0;i<=12;i++) footprint.push(position(inner,theta-angularSpan/2+i*lengthStep));
    for(let i=12;i>=0;i--) footprint.push(position(outer,theta-angularSpan/2+i*lengthStep));
    (m.group.userData.footprints ||= []).push({rings:[footprint],height:21.5});
    for(let i=0;i<12;i++){
      const a=theta-angularSpan/2+i*lengthStep,b=a+lengthStep;
      const turn=(a+b)/2;
      for(const [radius,face] of [[inner,-1],[outer,1]]) {
        const [x,z]=position(radius*Math.cos(lengthStep*.5),turn);
        m.align(x,z,PI/2-turn+(face<0?PI:0));
        const width=radius*2*Math.sin(lengthStep/2);
        wallRows(m,width,0,4,4,pale,.82,20.4,.46);
        m.box(stone,0,.448,-.25,width,.84,.57);
        m.box(pale,0,20.95,-.22,width+.16,1.09,.75);
      }
      m.basis=null;
      const slab=[position(inner,a),position(inner,b),position(outer,b),position(outer,a)];
      const roofShape=new T.Shape(slab.map(([x,z])=>new T.Vector2(x,-z)));
      const geo=new T.ShapeGeometry(roofShape).rotateX(-PI/2);
      m.add(geo,zinc,0,21.5,0);
      geo.dispose();
    }
    const root=new T.Matrix4();
    for(const sign of [-1,1]) {
      const turn=theta+sign*angularSpan/2;
      const [x,z]=position((inner+outer)/2,turn);
      boundaryWall(m,root,x,z,(sign<0?PI:0)-turn,outer-inner,21.45,4,6,pale);
    }
    m.basis=null;
  }

  function radioPlaza(m) {
    column(m,-30,81,.323);
    column(m,74,20,.323);
    rayWing(m,1);
    rayWing(m,-1);
    m.cyl(pavement,0,.228,0,112,112,.19,96);
    ring(m,stone,0,.315,0,51.25,1.55,.19);
    for(let i=0;i<25;i++){
      const a=i/25*PI*2;
      if(i%6===0) continue;
      const x=Math.sin(a)*49.8,z=Math.cos(a)*49.8;
      m.align(x,z,a);
      arch(m,0,0,12.56,.50,4.63,3.92,9.60,1.0,stone);
      m.basis=null;
    }
    m.box(stone,0,1.75,0,15,3.2,15);
    m.box(pale,0,5.1,0,9.8,3.4,9.8);
    m.box(stone,0,10.5,0,5.25,8.4,5.25);
    m.box(pale,0,14.95,0,6.35,.95,6.35);
    for(const [y,w] of [[.41,16.3],[.75,15.7],[3.32,15.4],[3.65,10.6],[6.68,10.25],[7.06,6.1],[14.12,5.75],[15.43,6.75]])m.box(pale,0,y,0,w,.21,w);
    for(let i=0;i<4;i++){
      m.align(0,0,i*PI/2);
      for(const x of [-2.32,2.32])m.box(pale,x,10.62,2.67,.43,6.85,.29);
      for(let j=0;j<17;j++)m.box(darkStone,(j-8)*.236,10.6,2.642,.065,6.71,.045);
      m.box(bronze,0,5.09,4.93,6.3,1.91,.121);
      for(let j=0;j<24;j++) {
        const a=PI*j/12;
        m.oval(lightBronze,1.12*Math.cos(a),5.08+.72*Math.sin(a),5.04,.174,.071,.056,a+.5*PI);
      }
    }
    m.basis=null;
    figure(m,0,15.53,0,5.12,bronze,.09);
    for(let i=0;i<8;i++){
      const angle=(i+.5)*PI/4;
      const x=Math.sin(angle)*88,z=Math.cos(angle)*88;
      lamp(m,x,z,angle+PI,5.3);
      bench(m,x*.957,z*.957,angle+PI);
    }
  }

  // An interpretation of the fenced approach in assets/business/siemens.webp.
  // Local origin is the centre of the north-facing end wall of way 344843907.
  function worksEntrance(m) {
    m.box(pavement,13.2,.034,1.3,7.6,.19,24.5);
    m.box(setts,13.2,.045,-13,7.6,.18,4.2);
    m.box(pavement,.12,.028,1.44,17.1,.16,2.8);
    for(const [a,b] of [[-16,9.4],[17,46]]) {
      const centre=(a+b)/2,w=b-a;
      m.reserve(centre,5.6,w,.46,1.84);
      m.box(brick,centre,.18,5.6,w,.53,.42);
      m.box(darkStone,centre,.485,5.6,w,.092,.48);
      for(const h of [.73,1.62]) m.box(iron,centre,h,5.6,w,.051,.056);
      for(let x=a;x<b;x+=.175) m.box(iron,x,1.152,5.61,.028,1.28,.031);
      const n=Math.ceil(w/4.7);
      for(let k=0;k<=n;k++) {
        const x=a+w*k/n;
        m.box(brick,x,.944,5.6,.48,1.96,.48);
        m.box(pale,x,1.962,5.6,.54,.11,.54);
      }
    }
    for(const x of [9.4,17]) {
      m.box(brick,x,1.41,5.6,.75,2.85,.71);
      m.box(darkStone,x,2.86,5.6,.93,.12,.91);
      m.cyl(iron,x,3,5.6,.14,.21,.23,10);
      m.oval(frame,x,3.239,5.6,.22,.242,.22);
    }
    m.reserve(19.31,2.74,4.35,4.44,3.45);
    m.box(brick,19.31,1.66,2.74,4.35,3.34,4.44);
    m.box(zinc,19.31,3.46,2.74,4.96,.22,4.97);
    glazing(m,19.31,2.07,5,3.63,1.63,.1,frame,1);
    m.align(17.10,2.74,-PI/2);
    glazing(m,0,2.07,0,3.53,1.63,.1,frame,1);
    m.basis=null;
    for(const x of [9.4,17]) m.box(iron,x,3.31,5.6,.193,1.08,.193);
    m.box(zinc,13.2,3.81,5.58,8.35,.17,2.76);
    m.box(iron,13.2,3.638,6.83,8.18,.21,.075);
    for(let i=0;i<9;i++) m.box(iron,9.28+i*.98,3.922,5.58,.052,.065,2.71);
    for(const x of [-11.4,4.5,24.4,34.8,43.9]) {
      m.box(turf,x,.025,9.46,4.55,.137,5.3);
      tree(m,x,9.46,6.7+Math.sin(x)*.94,x);
    }
    lamp(m,8.55,11.38,0,5.4);
    lamp(m,18.05,11.38,0,5.4);
  }

  // Curved corner entrance canopy, stone pier & fan steps of Haus der Brauwirtschaft (assets/business/brauwirtschaft.webp)
  function brauwirtschaft(m) {
    // The local axes follow the two return walls of the courtyard.
    m.box(pavement,6.04,.102,10.38,4.52,.19,14.2);
    m.box(pavement,7.64,.102,27.48,4.52,.19,21.5,-.153);
    for(const side of [-1,1]){
      const x=6+side*2.54;
      m.box(darkStone,x,.34,12,.44,.55,10);
      for(let j=0;j<12;j++)m.oval(leaves,x,.73,7.52+j*.81,.64,.41,.62);
      lamp(m,x,17.78,0,4.1);
    }
    m.box(bronze,1.45,2.29,.57,.038,.54,.055);
    m.box(bronze,.57,2.29,1.45,.055,.54,.038);
    for (let i = 0; i < 6; i++) {
      const r = 7.4 - i * 0.55;
      m.cyl(darkStone, 0, 0.14 + i * 0.13, 0, r, r + 0.25, 0.15, 24);
    }
    // Curved projecting concrete/stone canopy
    m.cyl(pale, 0, 4.35, 0, 6.2, 6.2, 0.26, 28);
    m.cyl(darkStone, 0, 4.52, 0, 6.32, 6.22, 0.10, 28);
    // Signature freestanding square stone corner pier rising past the canopy
    m.box(darkStone, 4.1, 2.75, 4.1, 0.88, 5.5, 0.88);
    m.box(pale, 4.1, 5.58, 4.1, 0.98, 0.18, 0.98);
    m.cyl(iron, 4.1, 7.6, 4.1, 0.035, 0.055, 3.9, 8);
    // Recessed double glazed entrance doors
    glazing(m, 1.4, 2.45, 0.35, 2.4, 3.1, 0.25, pale, 3);
    m.align(0.35, 1.4, PI / 2);
    glazing(m, 0, 2.45, 0, 2.4, 3.1, 0.25, pale, 3);
    m.basis = null;
  }

  const builders = {
    ...window.BERLIN_LANDMARKS({T,mat,stone,pale,darkStone,brick,iron,zinc,glass,bronze,timber,roof,tile,water,waterJet,hip,ring,wallRows,arch,glazing,figure,clock,bench,lamp,tree,hedge,eagle,carvedPerson,sentry,guardBox}),
    "01-base":hallBase, "02":triumph, "03":square, "06":southStation,
    "07":northStation, "11":chancellery, "12":allianz, "18":radioPlaza,
    gate, school, telefunken, karstadt, nordstern, worksEntrance, brauwirtschaft
  };

  function build(group, id) {
    const create = builders[id];
    if (!create) return false;
    group.userData.site=id;
    const masonry = new Masonry(group);
    create(masonry);
    masonry.finish();
    group.name = "Historic site: " + id;
    return true;
  }

  window.BERLIN_HISTORIC = { build, flagTexture, Masonry, lamp };
})();
