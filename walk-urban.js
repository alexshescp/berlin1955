/* OpenStreetMap provides alignments and footprints. Heights without mapped
 * values, period materials, street furniture and glazing are interpretations. */
(function () {
  const T = window.THREE;
  const M = window.BERLIN_MATERIALS;
  if (!T || !M) return;

  const PALE = [
    0xf0ece2, 0xe8e4d9, 0xebe6d8, 0xe1ddd2, 0xf4f0e7, 0xdad7cc, 0xe6e1d3, 0xdedbd0,
  ];
  const BRICK = [0xb67258, 0xa86a54, 0x9c604c, 0xaf765c, 0x966350];
  // Postwar Kulturforum venues and modern blocks around Voßstraße / Spreebogen
  // whose construction years are missing from the source snapshot.
  const modernBuildings = new Set([
    -2201742, 15218372, 15218375, 363924687, 1557865157, -27785, -28134, -1290213, 305425477,
    14582095, 14582098, 194066303, 217521257,
    219818932, 219818935, 24045417, 380104430, 551686117,
    26444282, 143367746, 22990276, -3626233, 25777561, 40444370, 120608711, 120608720, 424415181,
  ]);
  const recent = (year) => year >= 1946 && year < 2100;
  const pathClass = new Set([
    "path",
    "footway",
    "cycleway",
    "steps",
    "track",
    "pedestrian",
  ]);
  const mainClass = new Set(["trunk", "primary", "secondary", "tertiary"]);
  const streetNames = {
    13: "Potsdamer Straße",
    14: "Badensche Straße",
    15: "Platz des 4. Juli",
    16: "Hohenzollerndamm",
    17: "Hohenzollerndamm",
    18: "Theodor-Heuss-Platz",
    19: "Heerstraße",
    20: "Heerstraße",
    21: "Siemensdamm",
  };

  function batch() {
    const positions = [],
      uvs = [],
      colors = [],
      indices = [];
    function add(vertices, texcoords, triangles, tint) {
      const first = positions.length / 3;
      const color = new T.Color(tint);
      vertices.forEach(([x, y, z], i) => {
        positions.push(x, y, z);
        uvs.push(...texcoords[i]);
        colors.push(color.r, color.g, color.b);
      });
      triangles.forEach((index) => indices.push(first + index));
    }
    function finish(material, shade = false) {
      if (!indices.length) return null;
      const geometry = new T.BufferGeometry();
      geometry.setAttribute(
        "position",
        new T.Float32BufferAttribute(positions, 3),
      );
      geometry.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
      geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      const mesh = new T.Mesh(geometry, material);
      mesh.castShadow = shade;
      mesh.receiveShadow = true;
      return mesh;
    }
    return { add, finish };
  }

  function quad(layer, vertices, tint, u = 1, v = 1, flip = false) {
    layer.add(
      vertices,
      [
        [0, 0],
        [u, 0],
        [u, v],
        [0, v],
      ],
      flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3],
      tint,
    );
  }

  function ringArea(ring) {
    return (
      ring.reduce((area, p, i) => {
        const q = ring[(i + 1) % ring.length];
        return area + p[0] * q[1] - q[0] * p[1];
      }, 0) / 2
    );
  }

  function polygon(layer, rings, y, tint, scale = 4) {
    const vectors = rings.map((ring) =>
      ring.map(([x, z]) => new T.Vector2(x, z)),
    );
    const shape = vectors[0];
    const holes = vectors.slice(1);
    const triangles = T.ShapeUtils.triangulateShape(shape, holes);
    const points = vectors.flat();
    const indices = [];
    // The local horizontal plane is x/z, so triangle normals point up
    // when the vertices make a clockwise turn in x/z.
    for (const [a, b, c] of triangles) {
      const p = points[a],
        q = points[b],
        r = points[c];
      if ((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) > 0)
        indices.push(a, c, b);
      else indices.push(a, b, c);
    }
    layer.add(
      points.map((p) => [p.x, y, p.y]),
      points.map((p) => [p.x / scale, p.y / scale]),
      indices,
      tint,
    );
  }

  function edgeBands(layer, ring, height, thickness, tint, outward) {
    const h = height + thickness;
    ring.forEach(([x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length];
      const length = Math.hypot(u - x, v - z);
      if (length < 0.25) return;
      const dx = ((v - z) / length) * outward;
      const dz = ((x - u) / length) * outward;
      quad(
        layer,
        [
          [x + dx, height, z + dz],
          [u + dx, height, v + dz],
          [u + dx, h, v + dz],
          [x + dx, h, z + dz],
        ],
        tint,
        length / 4,
        0.14,
        outward > 0,
      );
    });
  }

  function pitchedOutline(layer, ring, height, tint, rise) {
    const sign = Math.sign(ringArea(ring));
    const inset = ring.map(([x, z], i) => {
      const previous = ring[(i + ring.length - 1) % ring.length],
        next = ring[(i + 1) % ring.length];
      const edgeA = new T.Vector2(x - previous[0], z - previous[1]);
      const edgeB = new T.Vector2(next[0] - x, next[1] - z);
      const margin = Math.min(
        3.1,
        edgeA.length() * 0.33,
        edgeB.length() * 0.33,
      );
      edgeA.normalize();
      edgeB.normalize();
      const perpendicular = new T.Vector2(
        -edgeA.y - edgeB.y,
        edgeA.x + edgeB.x,
      ).normalize();
      return [
        x + perpendicular.x * margin * sign,
        z + perpendicular.y * margin * sign,
      ];
    });
    polygon(layer, [inset], height + rise, tint, 7);
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length;
      const vertices = [ring[i], ring[j], inset[j], inset[i]].map(
        ([x, z], k) => [x, k < 2 ? height : height + rise, z],
      );
      layer.add(
        vertices,
        vertices.map(([x, , z]) => [x / 7, z / 7]),
        sign > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3],
        tint,
      );
    }
  }

  // A separate normal and tile basis on each plane keeps ridges sharp.
  // Distances are measured to the eaves, including courtyard walls.
  function roofStack(layer,x,z,base,top,w,d,color) {
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
    const point=(i,y,b)=>[x+corners[i][0]*(w+b),y,z+corners[i][1]*(d+b)];
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      for(const [a,b,size,tone] of [[base,top,0,color],[top,top+.15,.085,0xaaa18f]]) {
        quad(layer,[point(i,a,size),point(j,a,size),point(j,b,size),point(i,b,size)],tone,.24,(b-a)*.22,true);
      }
    }
    quad(layer,corners.map((_,i)=>point(i,top+.15,.085)),0x514f48,.31,.25,true);
  }

  // A continuous break in pitch across adjoining planes. Cut triangles, not whole
  // concave slopes: the same interpolated eaves distance is used at every hip.
  function skeletonRoof(layer, data, height, rise, tint, profile) {
    const [nodes,faces]=data;
    const span=Math.max(...nodes.map(p=>p[2]));
    if(span<.1)return false;
    const slope=Math.min(.91,rise/span);
    const mansard=!profile?.stop && height>=12 && span>4.8 && Math.abs(Math.round(nodes[0][0]))%3!==1;
    const bend=1.53,knee=2.49;
    const upper=Math.min(.48,Math.max(1.47,rise-knee+.56)/(span-bend));
    const level=s=>height+(!mansard?s*slope:s<bend?s*knee/bend:knee+(s-bend)*upper);
    function split(tri,below){
      const shape=[];
      for(let j=0;j<3;j++){
        const a=tri[j],b=tri[(j+1)%3];
        const from=below?a[2]<=bend:a[2]>=bend,to=below?b[2]<=bend:b[2]>=bend;
        if(from)shape.push(a);
        if(from===to)continue;
        const t=(bend-a[2])/(b[2]-a[2]);
        if(t>0&&t<1)shape.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,bend]);
      }
      return shape;
    }
    const stacks=[];
    if(height>=10)for(const [x,z,s] of nodes){
      if(s<2.4||s<span*.68||stacks.some(([u,v])=>Math.hypot(u-x,v-z)<18))continue;
      roofStack(layer,x,z,level(s)-.87,level(s)+1.08,.48,.32,0x8e5d47);
      stacks.push([x,z]);if(stacks.length>=(profile?.stop?5:3))break;
    }
    for(const face of faces){
      const pts=face.map(i=>nodes[i]);
      const triangles=T.ShapeUtils.triangulateShape(pts.map(([x,z])=>new T.Vector2(x,z)),[]);
      const eaves=pts.filter(p=>p[2]<.015);
      const [a,b]=eaves[0]||pts[0],[c,d]=eaves[1]||pts.at(-1),length=Math.hypot(c-a,d-b)||1;
      const dx=(c-a)/length,dz=(d-b)/length;
      const project=([x,z,s])=>[((x-a)*dx+(z-b)*dz)/3.45,Math.hypot(s,level(s)-height)/3.45];
      const draw=(shape,indices)=>layer.add(shape.map(([x,z,s])=>[x,level(s),z]),shape.map(project),indices,tint);
      if(!mansard)draw(pts,triangles.flatMap(([i,j,k])=>[i,k,j]));
      else for(const [i,j,k] of triangles){
        for(const below of [false,true]){
          const poly=split([pts[i],pts[k],pts[j]],below);
          if(poly.length>=3)draw(poly,poly.length===4?[0,1,2,0,2,3]:[0,1,2]);
        }
      }
      if(profile?.stop||height<11||eaves.length!==2||length<12)continue;
      let nx=-dz,nz=dx;
      const high=pts.find(p=>p[2]>1.8);
      if(!high)continue;
      if((high[0]-a)*nx+(high[1]-b)*nz<0){nx=-nx;nz=-nz;}
      const count=Math.min(6,Math.floor(length/5.45));
      for(let j=1;j<=count;j++){
        const t=length*j/(count+1);
        const point=(u,y,v)=>[a+dx*(t+u)+nx*v,y,b+dz*(t+u)+nz*v];
        const y=level(.54)-.13,top=y+1.49;
        if(![-.83,.83].every(u=>{const [x,,z]=point(u,y,1.79);return inside(x,z,pts)}))continue;
        const front=(l,r,b,t,v,color)=>quad(layer,[point(l,b,v),point(r,b,v),point(r,t,v),point(l,t,v)],color,.24,.31);
        front(-.81,.81,y,top,.49,0xcec4af);
        front(-.54,.54,y+.18,top-.14,.47,0x36434b);
        front(-.035,.035,y+.18,top-.14,.45,0xcac1b2);
        front(-.56,.56,y+.92,y+.99,.45,0xd3cbb9);
        front(-.84,.84,y,y+.14,.38,0x928879);
        for(const s of [-1,1]){
          const x=s*.81;
          quad(layer,[point(x,y,.49),point(x,top,.49),point(x,top,2.54),point(x,y,2.54)],0x807d72,.34,.33);
          quad(layer,[point(0,top+.41,.29),point(s*.96,top,.29),point(s*.96,top,2.68),point(0,top+.41,2.68)],0x67696a,.25,.49);
        }
        layer.add([point(-.83,top,.48),point(.83,top,.48),point(0,top+.41,.48)],[[0,0],[.35,0],[.175,.17]],[0,1,2],0xbbb2a1);
      }
    }
    return true;
  }

  function roof(layer, rings, style, height, tint, rise, id, profile) {
    const data=window.BERLIN_ROOFS?.[id];
    if(style!=="flat" && data && skeletonRoof(layer,data,height,rise,tint,profile)) return;
    if(style==="flat" && profile){
      // Low roof access housings must fit entirely inside a wing.
      const ring=rings[0];
      const saved=[];
      for(let i=0;i<ring.length;i++){
        const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length],l=Math.hypot(u-x,v-z);
        if(l<15)continue;
        const k=4.8*Math.sign(ringArea(ring))/l, a=(x+u)/2-(v-z)*k,b=(z+v)/2+(u-x)*k;
        if(!inside(a,b,ring)||rings.slice(1).some(r=>inside(a,b,r))||
          rings.some(r=>distanceToRoad(a,b,[...r,r[0]])?.dist<3.1)||saved.some(p=>Math.hypot(a-p[0],b-p[1])<36))continue;
        roofStack(layer,a,b,height+.02,height+1.21,1.67,1.19,profile.stone);
        saved.push([a,b]);
        if(saved.length>=2)break;
      }
      for(const [j,ring] of rings.entries()) {
        const sign=Math.sign(ringArea(ring))*(j?-1:1);
        // Stone parapet, with an inward return and a continuous zinc coping.
        const h=height+(profile.stop==="15"?.72:.39);
        const outer=offsetLine([...ring,ring[0]],-.075*sign);
        const inner=offsetLine([...ring,ring[0]],.28*sign);
        for(let i=1;i<outer.length;i++) {
          const p=(a,y)=>[a[0],y,a[1]];
          const a=outer[i-1],b=outer[i],c=inner[i],d=inner[i-1];
          const w=Math.hypot(a[0]-b[0],a[1]-b[1]);
          quad(layer,[p(a,h),p(b,h),p(c,h),p(d,h)],0x786f62,w/4,.1,sign>0);
          for(const [u,v] of [[a,b],[c,d]]) quad(layer,[p(u,height-.2),p(v,height-.2),p(v,h),p(u,h)],profile.stop==="21"?0x925f4e:profile.stone,w/4,.1,sign>0);
        }
      }
    }
    const ring = rings[0];
    const points = ring.filter(
      (p, i) =>
        Math.hypot(
          p[0] - ring[(i + 1) % ring.length][0],
          p[1] - ring[(i + 1) % ring.length][1],
        ) > 0.35,
    );
    const area = ringArea(points);
    if (
      style === "hipped" &&
      points.length > 4 &&
      rings.length === 1 &&
      Math.abs(area) > 220
    ) {
      pitchedOutline(layer, points, height, tint, rise * 0.52);
      return;
    }
    if (
      !["gabled", "hipped", "gambrel"].includes(style) ||
      points.length !== 4 ||
      rings.length !== 1 ||
      Math.abs(area) < 38
    ) {
      polygon(layer, rings, height + 0.07, tint, 9);
      return;
    }
    const p = points.map(([x, z]) => [x, height, z]);
    if (
      Math.hypot(p[1][0] - p[0][0], p[1][2] - p[0][2]) <
      Math.hypot(p[2][0] - p[1][0], p[2][2] - p[1][2])
    )
      p.push(p.shift());
    const ridgeA = p[0].map((c, i) =>
      i === 1 ? height + rise : (c + p[3][i]) / 2,
    );
    const ridgeB = p[1].map((c, i) =>
      i === 1 ? height + rise : (c + p[2][i]) / 2,
    );
    if (style !== "gabled") {
      for (const i of [0, 2]) {
        const shift = (ridgeB[i] - ridgeA[i]) * 0.18;
        ridgeA[i] += shift;
        ridgeB[i] -= shift;
      }
    }
    const positions = [p[0], p[1], p[2], p[3], ridgeA, ridgeB];
    const faceOrder = [0, 1, 5, 0, 5, 4, 1, 2, 5, 2, 3, 4, 2, 4, 5, 3, 0, 4];
    const ix =
      area > 0
        ? faceOrder.flatMap((v, i) =>
            i % 3 === 1
              ? [faceOrder[i + 1]]
              : i % 3 === 2
                ? [faceOrder[i - 1]]
                : [v],
          )
        : faceOrder;
    layer.add(
      positions,
      positions.map(([x, , z]) => [x / 7, z / 7]),
      ix,
      tint,
    );
  }

  function entrance(layers,rings,[x,z],color) {
    const ring = rings[0];
    const edge = distanceToRoad(x, z, [...ring, ring[0]]);
    if (!edge || edge.dist > 13) return;
    let [nx, nz] = edge.normal;
    const [ex, ez] = edge.p;
    if (inside(ex + nx * 0.65, ez + nz * 0.65, ring)) {
      nx = -nx;
      nz = -nz;
    }
    function surface(top, bottom, width, depth, tint) {
      const px = ex + nx * depth,
        pz = ez + nz * depth;
      const dx = (-nz * width) / 2,
        dz = (nx * width) / 2;
      quad(
        layers.mark,
        [
          [px - dx, bottom, pz - dz],
          [px + dx, bottom, pz + dz],
          [px + dx, top, pz + dz],
          [px - dx, top, pz - dz],
        ],
        tint,
      );
    }
    surface(3.25, 0.07, 2.52, 0.071, 0xafa088);
    surface(2.98, 0.09, 2.02, 0.079, 0x423a34);
    surface(2.54, 0.11, 1.78, 0.086, color);
    surface(2.54, 0.11, 0.08, 0.096, 0x2d2925);
    // Stone entry steps & brass door handles connecting building entrance to pavement
    surface(0.24, 0.0, 2.68, 0.42, 0xa89f8e);
    surface(0.42, 0.0, 2.48, 0.22, 0xb8af9d);
    // Small stone lintel canopy
    surface(3.46, 3.22, 2.86, 0.34, 0xbcb19b);
  }

  function windowTrim(layer, from, to, start, end, rows, bays, flip, tint, pediments = false) {
    const [x, z] = from;
    const dx = (to[0] - x) / bays;
    const dz = (to[1] - z) / bays;
    const span = Math.hypot(dx, dz);
    if (span < 1.9) return;
    const sign = flip ? 1 : -1;
    const nx = sign * dz / span;
    const nz = -sign * dx / span;
    const storey = (end - start) / rows;
    for (let i = 0; i < bays; i++) {
      const px = x + dx * (i + .5);
      const pz = z + dz * (i + .5);
      for (let row = 0; row < rows; row++) {
        for (const [level, width, reach] of [[.249, .59, .185], [.756, .50, .09]]) {
          const y = start + (row + level) * storey;
          const a = [-1, 1].map((s) => [px + s * dx * width / 2, pz + s * dz * width / 2]);
          const p = (i,h,e) => [a[i][0] + nx * e, h, a[i][1] + nz * e];
          quad(layer, [p(0,y,reach),p(1,y,reach),p(1,y+.09,reach),p(0,y+.09,reach)],tint,1,.12,flip);
          quad(layer, [p(0,y+.09,.005),p(1,y+.09,.005),p(1,y+.09,reach),p(0,y+.09,reach)],tint,1,.12);
          // Classic Berlin Gründerzeit triangular stucco pediments (Dreiecksgiebel) on piano nobile
          if (pediments && row === 0 && level > .5) {
            const topY = y + .09 + Math.min(.42, storey * .13);
            const apex = [px + nx * (reach + .07), topY, pz + nz * (reach + .07)];
            const tri = flip ? [0, 2, 1] : [0, 1, 2];
            layer.add([p(0, y + .09, reach), p(1, y + .09, reach), apex], [[0, 0], [1, 0], [.5, .3]], tri, tint);
          }
        }
      }
    }
  }

  // 1930-1940 Master Plan neoclassical avenue block elevation (assets/06-south-axis-model-13.jpg)
  function axisElevation(layers, profile, x, z, u, v, flip, plinth, lower, end, levels, color, bays) {
    const length = Math.hypot(u - x, v - z);
    const dx = (u - x) / length, dz = (v - z) / length;
    const side = flip ? 1 : -1;
    const pt = (a, y, out = 0) => [x + a * dx + side * dz * out, y, z + a * dz - side * dx * out];
    const trim = profile.stone || 0xd8d2c5;
    const face = (layer, a, b, y, h, d, tint) => {
      if (b <= a || h <= 0) return;
      layer.add([pt(a, y, d), pt(b, y, d), pt(b, y + h, d), pt(a, y + h, d)],
        [[a / 3.4, y / 3.4], [b / 3.4, y / 3.4], [b / 3.4, (y + h) / 3.4], [a / 3.4, (y + h) / 3.4]],
        flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3], tint);
    };
    const pitch = length / bays;
    const corniceY = end - Math.min(3.3, (end - lower) * 0.20);
    // Ground-floor recessed colonnade/arcade
    for (let i = 0; i < bays; i++) {
      const a = i * pitch, b = a + pitch, mid = (a + b) * 0.5;
      const pw = Math.min(0.68, pitch * 0.19);
      face(layers.stone, a, a + pw * 0.5, plinth, lower - plinth, 0.32, trim);
      face(layers.stone, b - pw * 0.5, b, plinth, lower - plinth, 0.32, trim);
      face(layers.panes, mid - pitch * 0.34, mid + pitch * 0.34, plinth, lower - plinth - 0.36, -0.35, 0x35434b);
      face(layers.stone, a, b, lower - 0.36, 0.36, 0.32, trim);
    }
    // Giant-order ashlar pilasters + deep recessed vertical window bays
    const bodyLevels = Math.max(2, levels - 2);
    const floorH = (corniceY - lower) / bodyLevels;
    for (let i = 0; i <= bays; i++) {
      const px = i * pitch;
      const w = i === 0 || i === bays ? 0.52 : 0.36;
      face(layers.ashlar, Math.max(0, px - w), Math.min(length, px + w), lower, corniceY - lower, 0.24, color);
    }
    for (let i = 0; i < bays; i++) {
      const mid = (i + 0.5) * pitch, ww = pitch * 0.50;
      for (let r = 0; r < bodyLevels; r++) {
        const y0 = lower + r * floorH;
        face(layers.ashlar, i * pitch + 0.32, (i + 1) * pitch - 0.32, y0, floorH * 0.26, 0, color);
        face(layers.panes, mid - ww * 0.5, mid + ww * 0.5, y0 + floorH * 0.26, floorH * 0.62, -0.18, 0x35454e);
        face(layers.mark, mid - 0.03, mid + 0.03, y0 + floorH * 0.26, floorH * 0.62, -0.13, 0xd8d2c5);
        face(layers.ashlar, i * pitch + 0.32, (i + 1) * pitch - 0.32, y0 + floorH * 0.88, floorH * 0.12, 0, color);
      }
    }
    // Projecting dentil cornice
    face(layers.stone, 0, length, corniceY - 0.22, 0.44, 0.46, trim);
    quad(layers.stone, [pt(0, corniceY + 0.22, 0.46), pt(length, corniceY + 0.22, 0.46),
      pt(length, corniceY + 0.22, 0), pt(0, corniceY + 0.22, 0)], trim, length / 3, 0.2, !flip);
    // Set-back top attic storey (Staffelgeschoss)
    face(layers.stone, 0, length, corniceY + 0.22, end - corniceY - 0.22, -0.45, color);
    for (let i = 0; i < bays; i++) {
      const mid = (i + 0.5) * pitch, ww = pitch * 0.44;
      face(layers.panes, mid - ww * 0.5, mid + ww * 0.5, corniceY + 0.65, Math.max(0.9, end - corniceY - 1.35), -0.41, 0x3b4a52);
    }
    face(layers.stone, 0, length, end - 0.32, 0.34, -0.35, trim);
  }

  // Octagonal Gründerzeit corner Erker turret & copper/slate cupola (Eckkuppel)
  function cornerCupola(layers, ring, height, lower, profile, id) {
    if (ring.length < 4 || height < 14.5) return;
    const sign = Math.sign(ringArea(ring)) || 1;
    let built = 0;
    for (let i = 0; i < ring.length && built < 2; i++) {
      if (Math.abs(id + i * 31) % 4 !== 0) continue;
      const prev = ring[(i - 1 + ring.length) % ring.length];
      const curr = ring[i];
      const next = ring[(i + 1) % ring.length];
      const ax = prev[0] - curr[0], az = prev[1] - curr[1], la = Math.hypot(ax, az);
      const bx = next[0] - curr[0], bz = next[1] - curr[1], lb = Math.hypot(bx, bz);
      if (la < 11 || lb < 11) continue;
      const dot = (ax * bx + az * bz) / (la * lb);
      if (dot < -0.47 || dot > 0.47) continue;
      // Only convex exterior corners
      const cross = ax * bz - az * bx;
      if (cross * sign >= 0) continue;
      const ix = ax / la + bx / lb, iz = az / la + bz / lb, li = Math.hypot(ix, iz) || 1;
      const cx = curr[0] + (ix / li) * 0.45, cz = curr[1] + (iz / li) * 0.45;
      const r = 1.65, top = height + 2.4, drumTop = height + 0.55;
      const domeTone = Math.abs(id) % 2 === 0 ? 0x5f7d73 : 0x5c6266;
      const segs = 8;
      for (let s = 0; s < segs; s++) {
        const a0 = (s * Math.PI * 2) / segs, a1 = ((s + 1) * Math.PI * 2) / segs;
        const p0 = [cx + Math.cos(a0) * r, lower, cz + Math.sin(a0) * r];
        const p1 = [cx + Math.cos(a1) * r, lower, cz + Math.sin(a1) * r];
        const p2 = [cx + Math.cos(a1) * r, top, cz + Math.sin(a1) * r];
        const p3 = [cx + Math.cos(a0) * r, top, cz + Math.sin(a0) * r];
        quad(layers.stone, [p0, p1, p2, p3], profile.color || 0xe4dfd3, 0.5, (top - lower) / 4, true);
        // Stone cornice band
        const cr = r + 0.18;
        quad(layers.stone, [
          [cx + Math.cos(a0) * cr, drumTop, cz + Math.sin(a0) * cr],
          [cx + Math.cos(a1) * cr, drumTop, cz + Math.sin(a1) * cr],
          [cx + Math.cos(a1) * cr, drumTop + 0.28, cz + Math.sin(a1) * cr],
          [cx + Math.cos(a0) * cr, drumTop + 0.28, cz + Math.sin(a0) * cr],
        ], profile.stone || 0xd2ccc0, 0.5, 0.12, true);
        // Faceted dome cupola rising to apex + finial spike
        for (let k = 0; k < 4; k++) {
          const t0 = k / 4, t1 = (k + 1) / 4;
          const r0 = r * 1.06 * Math.cos(t0 * Math.PI * 0.48), y0 = top + 2.55 * Math.sin(t0 * Math.PI * 0.48);
          const r1 = r * 1.06 * Math.cos(t1 * Math.PI * 0.48), y1 = top + 2.55 * Math.sin(t1 * Math.PI * 0.48);
          quad(layers.roofs, [
            [cx + Math.cos(a0) * r0, y0, cz + Math.sin(a0) * r0],
            [cx + Math.cos(a1) * r0, y0, cz + Math.sin(a1) * r0],
            [cx + Math.cos(a1) * r1, y1, cz + Math.sin(a1) * r1],
            [cx + Math.cos(a0) * r1, y1, cz + Math.sin(a0) * r1],
          ], domeTone, 0.4, 0.35, true);
        }
      }
      // Small finial spire
      quad(layers.mark, [[cx - 0.06, top + 2.5, cz], [cx + 0.06, top + 2.5, cz], [cx + 0.02, top + 4.1, cz], [cx - 0.02, top + 4.1, cz]], 0x3a403e, 1, 1);
      built++;
    }
  }

  // Approximate photo ratios: clear width / pitch, clear height / storey,
  // width on the ground floor, lights across, transom positions and frame.
  const fenestration={
    "13":[.73,.72,.44,4,[.34,.69],0x383c3b],
    "14":[.51,.64,.41,2,[.68],0xe4ded0],
    "15":[.37,.52,.43,2,[.64],0xc6c0b4],
    "16":[.40,.72,.49,2,[.62],0xc6c3b2],
    "17":[.62,.585,.50,2,[.63],0xa7a699],
    "19":[.42,.61,.32,2,[.7],0xe1dbcb],
    "20":[.46,.65,.34,2,[.67],0xe3dccd],
    "21":[.60,.62,.55,4,[.32,.66],0xb0aaa0],
  };

  function officeElevation(layers,profile,x,z,u,v,flip,start,lower,end,levels,color,bays) {
    const id=profile.stop;
    const [ratio,hRatio,baseRatio,lights,bars,frame]=fenestration[id];
    const length=Math.hypot(u-x,v-z),dx=(u-x)/length,dz=(v-z)/length;
    const side=flip?1:-1;
    const point=(a,y,out=0)=>[x+a*dx+side*dz*out,y,z+a*dz-side*dx*out];
    const masonry=id==="21"?layers.klinker:id==="14"?layers.mark:layers.ashlar;
    const tile=id==="21"?1.22:3.4;
    const face=(layer,a,b,y,h,d,tint)=>{
      if(b<=a || h<=0) return;
      layer.add([point(a,y,d),point(b,y,d),point(b,y+h,d),point(a,y+h,d)],
        [[a/tile,y/tile],[b/tile,y/tile],[b/tile,(y+h)/tile],[a/tile,(y+h)/tile]],
        flip?[0,2,1,0,3,2]:[0,1,2,0,2,3],tint);
    };
    const ledge=(a,b,y,front,back,tint)=>{
      quad(layers.stone,[point(a,y,back),point(b,y,back),point(b,y,front),point(a,y,front)],tint,(b-a)/2,.16);
    };
    const pitch=length/bays;
    const depth=id==="21"?.18:.245;
    const trim=profile.stone;
    for(let row=0;row<levels;row++){
      const ground=row===0;
      const story=ground?start:lower+(row-1)*(end-lower)/(levels-1);
      const h=ground?lower-start:(end-lower)/(levels-1);
      const base=ground && id!=="21";
      const wall=base?trim:id==="21"?0xcba898:color;
      const wallLayer=base?layers.stone:masonry;
      const height=h*(id==="14" && row===1?.75:ground && ["19","20"].includes(id)?.51:hRatio);
      const bottom=story+(h-height)*(ground?.44:.51);
      const top=bottom+height;
      const width=Math.min(pitch*(ground?baseRatio:ratio),height*(id==="13" || id==="21"?1.22:.81));
      face(wallLayer,0,length,story,bottom-story,0,wall);
      face(wallLayer,0,length,top,story+h-top,0,wall);
      let cursor=0;
      for(let i=0;i<bays;i++) {
        const shift=id==="17" && bays>=4 && i-i%4+3<bays?(.135*(1.5-i%4))*pitch:0;
        const center=pitch*(i+.5)+shift,a=center-width/2,b=center+width/2;
        face(wallLayer,cursor,a,bottom,height,0,wall);
        cursor=b;
        for(const edge of [a,b]) {
          quad(layers.stone,[point(edge,bottom),point(edge,top),point(edge,top,-depth),point(edge,bottom,-depth)],trim,.1,height*.5);
        }
        ledge(a,b,top,0,-depth,0x928879);
        ledge(a-.09,b+.09,bottom,.15,-depth,trim);
        face(layers.stone,a-.09,b+.09,bottom-.094,.094,.15,trim);
        const seed=Math.abs(Math.sin(x*5.31+z+row*7.9+i*81.6));
        const glass=seed>.88?0x566268:seed>.42?0x3e4c54:0x303c44;
        face(layers.panes,a,b,bottom,height,-depth,glass);
        if(seed<.19) face(layers.mark,a,b,top-height*(.18+seed),height*(.18+seed),-depth+.016,0xb9ae95);
        const panes=width<1.04?2:lights;
        for(let k=0;k<=panes;k++) {
          const line=a+width*k/panes;
          const thickness=k===0||k===panes?.054:.025;
          face(layers.mark,line-thickness,line+thickness,bottom,height,-depth+.047,frame);
        }
        for(const fraction of [0,...bars,1]) {
          const y=bottom+fraction*height;
          face(layers.mark,a,b,y-.035,.07,-depth+.048,frame);
        }
        if(id==="16" || id==="19" || id==="20") {
          face(layers.stone,a-.104,b+.104,top,.09,.062,trim);
          for(const j of [a-.084,b]) face(layers.stone,j,j+.084,bottom,height,.052,trim);
        }
      }
      face(wallLayer,cursor,length,bottom,height,0,wall);
    }
    face(masonry,0,length,end,.2,0,color);
    if(id==="13" && length>38) {
      // The entrance is framed by a deep vertical grid on Potsdamer Straße.
      const mid=length*.5;
      for(let j=-2;j<=2;j++) {
        const a=mid+j*pitch;
        face(layers.stone,a-.12,a+.12,lower,end-lower-.38,.28,trim);
        for(const out of [a-.12,a+.12]) quad(layers.stone,[point(out,lower),point(out,end-.38),
          point(out,end-.38,.28),point(out,lower,.28)],trim,5,.1);
      }
      face(layers.stone,mid-2*pitch,mid+2*pitch,end-.4,.19,.28,trim);
      face(layers.stone,mid-2*pitch,mid+2*pitch,lower-.22,.26,.28,trim);
      face(layers.mark,mid-2.1,mid+2.1,.17,lower-.46,.1,0x443e36);
      for(const s of [-1,1]) {
        face(layers.panes,mid+s*.89-.77,mid+s*.89+.77,.28,lower-.86,.135,0x506065);
        face(layers.mark,mid+s*.155-.031,mid+s*.155+.031,1.02,.52,.18,0xc0ad7d);
      }
    }
    if((id==="17" || id==="14") && length>19) {
      for(let i=1;i<bays-1;i+=id==="14"?2:4) {
        const mid=(i+.45)*pitch;
        face(layers.stone,mid-1.42,mid+1.42,end+.2,1.34,-.6,trim);
        for(const s of [-1,0,1]) face(layers.panes,mid+s*.79-.32,mid+s*.79+.32,end+.34,1.0,-.55,0x465860);
        face(layers.mark,mid-1.55,mid+1.55,end+1.48,.13,-.42,0x615e55);
        ledge(mid-1.55,mid+1.55,end+1.61,-.42,-2.61,0x78746b);
        for(const side of [-1,1]){
          const a=mid+side*1.42;
          quad(layers.stone,[point(a,end+.2,-.6),point(a,end+1.52,-.6),
            point(a,end+1.52,-2.6),point(a,end+.2,-2.6)],trim,.5,.5);
        }
      }
    }
    if(id!=="21"){
      ledge(0,length,end-.14,.39,0,trim);
      face(layers.stone,0,length,end-.14,.17,.39,trim);
      face(layers.mark,0,length,end+.03,.075,.405,0x655f52);
    }
  }

  function buildMass(layers, record, profile) {
    const [id, rings, h, levels, roofStyle, wall] = record;
    if (!rings[0] || rings[0].length < 3) return;
    const random = M.randomFrom(Math.abs(id));
    const brick = profile?.wall ? profile.wall === "brick" : wall === "brick";
    const palette = brick ? BRICK : PALE;
    const color =
      profile?.color || palette[Math.floor(random() * palette.length)];
    const stories = profile?.levels || Math.max(1, levels);
    const height = profile?.height || Math.min(37, h);
    const plinth = Math.min(1.05, height * 0.21);
    const lower = Math.max(
      plinth + 0.6,
      Math.min(height-(stories===1?.2:1),(height/stories)*1.1),
    );
    const upper = layers[brick ? "brickWall" : "plasterWall"];
    const formal=profile?.stop || profile?.industrial ||
      ["public","government","office","school","college","university","civic","church","hospital","train_station","industrial","railway","warehouse"].includes(record[7]);
    const ground = formal ? upper : layers[brick ? "brickBase" : "plasterBase"];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const isClockwise = ringArea(ring) > 0;
      const flip = r > 0 ? !isClockwise : isClockwise;
      ring.forEach(([x, z], i) => {
        const [u, v] = ring[(i + 1) % ring.length];
        const length = Math.hypot(u - x, v - z);
        if (length < 0.25) return;
        const bays = Math.max(1, Math.round(length / (profile?.bay || 3.2)));
        if (length >= 2.2 && height >= 2.7) {
          if(fenestration[profile?.stop] && stories>1) {
            officeElevation(layers,profile,x,z,u,v,flip,plinth,lower,height-.2,stories,color,bays);
          } else if(profile?.axis && stories>=3) {
            axisElevation(layers,profile,x,z,u,v,flip,plinth,lower,height-.2,stories,color,bays);
          } else {
            quad(
              ground,
              [
                [x, plinth, z],
                [u, plinth, v],
                [u, lower, v],
                [x, lower, z],
              ],
              color,
              bays,
              1,
              flip,
            );
            if (stories>1) quad(
              upper,
              [
                [x, lower, z],
                [u, lower, v],
                [u, height - 0.2, v],
                [x, height - 0.2, z],
              ],
              color,
              bays,
              stories - 1,
              flip,
            );
            if (profile) {
              const prewar = (!record[6] || record[6] < 1920) && ["apartments", "commercial", "retail", "hotel", "residential"].includes(record[7]);
              windowTrim(layers.stone, [x,z], [u,v], plinth, lower, 1, bays, flip, profile.stone);
              if (stories>1) windowTrim(layers.stone,[x,z],[u,v],lower,height-.2,stories-1,bays,flip,profile.stone,prewar);
            }
          }
          quad(
            layers.stone,
            [
              [x, 0, z],
              [u, 0, v],
              [u, plinth, v],
              [x, plinth, z],
            ],
            profile?.stone || 0xcac4b7,
            length / 2,
            0.5,
            flip,
          );
        } else {
          quad(
            layers.stone,
            [
              [x, 0, z],
              [u, 0, v],
              [u, height, v],
              [x, height, z],
            ],
            color,
            length / 2,
            height / 2,
            flip,
          );
        }
      });
      if (profile) {
        const outward = (flip ? 1 : -1) * 0.14;
        edgeBands(
          layers.stone,
          ring,
          lower - 0.18,
          0.27,
          profile.stone,
          outward,
        );
        edgeBands(
          layers.stone,
          ring,
          height - 0.42,
          0.47,
          profile.stone,
          outward * 1.6,
        );
      }
    }
    for (const [lat,lon] of profile?.doors || [])
      entrance(layers,rings,[(lon-13.37)*67700,(52.51-lat)*111200],profile.doorTone);
    if (profile?.streetDoor) entrance(layers,rings,profile.streetDoor,profile.doorTone);
    const contextual=roofStyle==="flat" && !profile?.stop && window.BERLIN_ROOFS?.[id] && !record[6] &&
      ["house","residential","apartments"].includes(record[7]);
    const style=contextual?"hipped":profile?.roof || roofStyle;
    if (profile && !profile.stop && !profile.axis && (!record[6] || record[6] < 1919) && stories >= 4 && height >= 14.5 &&
      ["apartments", "commercial", "retail", "hotel"].includes(record[7])) {
      cornerCupola(layers, rings[0], height, lower, profile, id);
    }
    roof(
      layers.roofs,
      rings,
      style,
      height,
      profile?.roofColor ||
        (style === "flat"
          ? 0x878580
          : [0x9a7062, 0x89766e, 0x7d7772][Math.floor(random() * 3)]),
      profile?.roofRise || Math.min(4.3, height * 0.25), id, profile,
    );
  }

  function walkableLayers() {
    return Object.fromEntries(
      [
        "land",
        "wood",
        "water",
        "sidewalk",
        "road",
        "path",
        "mark",
        "panes",
        "klinker",
        "ashlar",
        "brickWall",
        "brickBase",
        "plasterWall",
        "plasterBase",
        "stone",
        "roofs",
        "roofMap",
      ].map((key) => [key, batch()]),
    );
  }

  function strip(layer, line, width, y, tint, shift = 0, tile = 5) {
    const sides = [shift - width / 2, shift + width / 2].map((offset) => offsetLine(line,offset));
    const pos = [], uv = [], indices = [];
    for (let i=0;i<sides[0].length;i++) {
      for (const side of sides) {
        const [u,v] = side[i];
        pos.push([u,y,v]);
        uv.push([u/tile,v/tile]);
      }
      const j = i*2;
      if (i) indices.push(j-2,j-1,j,j-1,j+1,j);
    }
    if (indices.length) layer.add(pos,uv,indices,tint);
  }

  function capStreet(layer,network,line,width,y,tint,tile) {
    // At a true cul-de-sac use a semicircular kerb return, with no lane paint past it.
    for(const first of [true,false]){
      const p=first?line[0]:line.at(-1),q=first?line[1]:line.at(-2);
      if(!q||!network.terminal(p))continue;
      const a=Math.atan2(p[1]-q[1],p[0]-q[0])-Math.PI/2;
      const points=Array.from({length:15},(_,j)=>[p[0]+Math.cos(a+j*Math.PI/14)*width/2,p[1]+Math.sin(a+j*Math.PI/14)*width/2]);
      polygon(layer,[points],y,tint,tile);
    }
  }

  function offsetLine(line, offset) {
    const points = line.filter(([x,z],i) =>
      !i || Math.hypot(x-line[i-1][0],z-line[i-1][1])>.10);
    if (points.length<2) return [];
    const direction = (a,b) => new T.Vector2(b[0]-a[0],b[1]-a[1]).normalize();
    return points.map(([x,z],i) => {
      const a=i?direction(points[i-1],points[i]):direction(points[i],points[i+1]);
      const b=i<points.length-1?direction(points[i],points[i+1]):a;
      const tangent=a.clone().add(b).normalize();
      const miter=offset*Math.min(1.45,1/Math.max(.3,Math.abs(tangent.dot(a))));
      return [x-tangent.y*miter,z+tangent.x*miter];
    });
  }

  function distanceToRoad(x, z, line) {
    let best;
    for (let i = 1; i < line.length; i++) {
      const [ax, az] = line[i - 1],
        [bx, bz] = line[i];
      const dx = bx - ax,
        dz = bz - az,
        len2 = dx * dx + dz * dz;
      if (len2 < 0.01) continue;
      const t = T.MathUtils.clamp(((x - ax) * dx + (z - az) * dz) / len2, 0, 1);
      const p = [ax + t * dx, az + t * dz];
      const dist = Math.hypot(x - p[0], z - p[1]);
      if (!best || dist < best.dist)
        best = {
          p,
          dist,
          normal: [-dz / Math.sqrt(len2), dx / Math.sqrt(len2)],
        };
    }
    return best;
  }

  function samples(line, spacing, start = spacing * 0.72) {
    const out = [];
    let next = start;
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]];
      const x = b[0] - a[0],
        z = b[1] - a[1],
        length = Math.hypot(x, z);
      if (length < 0.05) continue;
      for (; next < length; next += spacing) {
        out.push({
          x: a[0] + (x * next) / length,
          z: a[1] + (z * next) / length,
          dx: x / length,
          dz: z / length,
        });
      }
      next -= length;
    }
    return out;
  }

  function inside(x, z, ring) {
    let hit = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, az] = ring[i],
        [bx, bz] = ring[j];
      if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax)
        hit = !hit;
    }
    return hit;
  }

  function obstacle(rings) {
    const ring = rings[0];
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1]);
    return {
      rings,
      x0: Math.min(...xs),
      x1: Math.max(...xs),
      z0: Math.min(...zs),
      z1: Math.max(...zs),
    };
  }

  function blocksPoint(x, z, obstacles) {
    return obstacles.some(
      ({ rings, x0, x1, z0, z1 }) =>
        x > x0 &&
        x < x1 &&
        z > z0 &&
        z < z1 &&
        inside(x, z, rings[0]) &&
        !rings.slice(1).some((r) => inside(x, z, r)),
    );
  }

  function obstacleIndex(obstacles) {
    const grid = new Map(), cellSize = 42;
    function positions(x0,z0,x1,z1) {
      const keys = [];
      for (let x=Math.floor(x0/cellSize);x<=Math.floor(x1/cellSize);x++) {
        for (let z=Math.floor(z0/cellSize);z<=Math.floor(z1/cellSize);z++) keys.push(x+":"+z);
      }
      return keys;
    }
    for (const item of obstacles) {
      for (const key of positions(item.x0,item.z0,item.x1,item.z1)) {
        if (!grid.has(key)) grid.set(key,[]);
        grid.get(key).push(item);
      }
    }
    return (a,b) => {
      const x0=Math.min(a[0],b[0]),z0=Math.min(a[1],b[1]);
      const x1=Math.max(a[0],b[0]),z1=Math.max(a[1],b[1]);
      const candidates = new Set(positions(x0,z0,x1,z1).flatMap((key)=>grid.get(key)||[]));
      return [...candidates].filter((p)=>p.x1>=x0&&p.x0<=x1&&p.z1>=z0&&p.z0<=z1);
    };
  }

  function crossing(a,b,c,d) {
    const dx=b[0]-a[0],dz=b[1]-a[1],ex=d[0]-c[0],ez=d[1]-c[1];
    const det=dx*ez-dz*ex;
    if (Math.abs(det)<1e-8) return null;
    const px=c[0]-a[0],pz=c[1]-a[1];
    const t=(px*ez-pz*ex)/det, u=(px*dz-pz*dx)/det;
    return t>0 && t<1 && u>=0 && u<=1 ? t : null;
  }

  function intersectsParcel(ring, parcel) {
    const region=parcel.rings[0];
    if (ring.some(([x,z])=>inside(x,z,region)) || region.some(([x,z])=>inside(x,z,ring))) return true;
    return ring.some((a,i)=>region.some((c,j)=>
      crossing(a,ring[(i+1)%ring.length],c,region[(j+1)%region.length])!==null));
  }

  // Subdivide source segments at parcel boundaries. This also handles long
  // ways whose two endpoints sit outside the reconstructed neighbourhood.
  function clipLine(line, candidates) {
    const parts = [];
    let part = [];
    for (let i=1;i<line.length;i++) {
      const a=line[i-1], b=line[i];
      const obstacles=candidates(a,b);
      const positions=[0,1];
      for (const {rings} of obstacles) {
        for (const ring of rings) {
          for (let j=0;j<ring.length;j++) {
            const t=crossing(a,b,ring[j],ring[(j+1)%ring.length]);
            if (t!==null) positions.push(t);
          }
        }
      }
      positions.sort((p,q)=>p-q);
      const at=(t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
      for (let j=1;j<positions.length;j++) {
        const min=positions[j-1],max=positions[j];
        if (max-min<1e-7) continue;
        if (blocksPoint(...at((min+max)*.5),obstacles)) {
          if (part.length>1) parts.push(part);
          part=[];
          continue;
        }
        if (!part.length) part.push(at(min));
        part.push(at(max));
      }
    }
    if (part.length>1) parts.push(part);
    return parts;
  }

  function polygonTriangles(parcel) {
    if (parcel.triangles) return parcel.triangles;
    const rings=parcel.rings.map((ring)=>ring.map(([x,z])=>new T.Vector2(x,z)));
    const faces=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1));
    const flat=rings.flat().map(({x,y})=>[x,y]);
    parcel.triangles=faces.map((face)=>{
      const points=face.map((index)=>flat[index]);
      if(ringArea(points)<0) points.reverse();
      return {points,...obstacle([points])};
    });
    return parcel.triangles;
  }

  function below(x,z,a,b) {
    return (b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]);
  }

  // A convex cutter removes all of the covered surface, including the
  // pavement margins. The remaining vertices keep their elevation and UVs.
  function subtractTriangle(poly,cut) {
    const pieces=[];
    let inside=poly;
    for(let i=0;i<3;i++) {
      const a=cut[i],b=cut[(i+1)%3];
      const next=[], outside=[];
      for(let j=0;j<inside.length;j++) {
        const p=inside[j],q=inside[(j+1)%inside.length];
        const d=below(p[0],p[2],a,b),e=below(q[0],q[2],a,b);
        const first=d>=-1e-8, second=e>=-1e-8;
        (first?next:outside).push(p);
        if(first===second) continue;
        const t=d/(d-e);
        const point=p.map((v,k)=>v+(q[k]-v)*t);
        next.push(point);
        outside.push(point);
      }
      if(next.length<3) return [poly];
      if(outside.length>=3) pieces.push(outside);
      inside=next;
    }
    return pieces;
  }

  function clipPaving(layer,index) {
    function add(vertices,uv,triangles,tint) {
      const xs=vertices.map((p)=>p[0]),zs=vertices.map((p)=>p[2]);
      const bounds={x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)};
      const parcels=index([bounds.x0,bounds.z0],[bounds.x1,bounds.z1]);
      if(!parcels.length) {
        layer.add(vertices,uv,triangles,tint);
        return;
      }
      const input=vertices.map((p,i)=>[...p,...uv[i]]);
      for(let i=0;i<triangles.length;i+=3) {
        const triangle=triangles.slice(i,i+3).map((vertex)=>input[vertex]);
        const x=triangle.map((p)=>p[0]),z=triangle.map((p)=>p[2]);
        const minX=Math.min(...x),maxX=Math.max(...x),minZ=Math.min(...z),maxZ=Math.max(...z);
        const overlaps=(cut)=>cut.x0<=maxX && cut.x1>=minX && cut.z0<=maxZ && cut.z1>=minZ;
        const cuts=parcels.filter(overlaps).flatMap(polygonTriangles).filter(overlaps);
        let polygons=[triangle];
        for(const cut of cuts) {
          polygons=polygons.flatMap((poly)=>subtractTriangle(poly,cut.points));
          if(!polygons.length) break;
        }
        for(const poly of polygons) {
          const order=[];
          for(let j=1;j<poly.length-1;j++) order.push(0,j,j+1);
          layer.add(poly.map((p)=>p.slice(0,3)),poly.map((p)=>p.slice(3)),order,tint);
        }
      }
    }

    return {add};
  }

  function corridors(roads,includeFootways=false) {
    const out=[];
    for (const [kind,width,,,line] of roads) {
      if (!includeFootways && pathClass.has(kind) && !["pedestrian","track"].includes(kind)) continue;
      const margin=width/2+(includeFootways && pathClass.has(kind)?.44:mainClass.has(kind)?3.65:2.55);
      const left=offsetLine(line,-margin),right=offsetLine(line,margin);
      for(let i=1;i<left.length;i++) out.push(obstacle([[left[i-1],left[i],right[i],right[i-1]]]));
    }
    return out;
  }

  function landParcels(roads,stops,occupied,protectedLand,greenAreas,proposedLots) {
    const candidates=roads.filter(([kind,width,name,bridge])=>width>=4.5 && (name||kind==="proposed") &&
      !bridge && !pathClass.has(kind) && !["rail","service"].includes(kind));
    const roadLand=obstacleIndex(corridors(roads,true));
    const existing=obstacleIndex([...occupied,...protectedLand]);
    const greens=obstacleIndex(greenAreas);
    const placed=[], limits=new Map(), seen=new Set();
    const random=M.randomFrom(1938);

    function add(shape,padded,door,style,includeGreens) {
      const hull=obstacle([padded]);
      const a=[hull.x0,hull.z0], b=[hull.x1,hull.z1];
      const exclusions=includeGreens?greens(a,b):[];
      const blocked=[...existing(a,b),...exclusions,...roadLand(a,b),...placed]
        .some((item)=>item.x1>=hull.x0 && item.x0<=hull.x1 &&
          item.z1>=hull.z0 && item.z0<=hull.z1 && intersectsParcel(padded,item));
      if(blocked) return false;

      const axis = style === "axis";
      const industrial=style==="industrial";
      const stories=axis?(5+Math.floor(random()*2)):style==="city"?3+Math.floor(random()*3):2+Math.floor(random()*2);
      const height=axis?(22.5+(stories-5)*3.0):stories*(3.04+random()*.46)+.45;
      const id=-(700000000+Math.round(random()*100000000));
      const brick=!axis&&(industrial||random()<.24);
      const roofStyle=axis?"flat":industrial && random()<.39?"flat":random()<.18?"gabled":"hipped";
      const palette=brick?BRICK:PALE;
      const entry={
        record:[id,[shape],height,stories,roofStyle,brick?"brick":"plaster",0],
        profile:{
          bay:axis?3.6:3.03+random()*.53,stone:axis?0xd8d2c5:brick?0xbfb3a3:0xd6d0c3,
          color:palette[Math.floor(random()*palette.length)],
          industrial,axis,streetDoor:door,doorTone:brick?0x5c4c42:0x514f45,
          roofColor:axis?0x8a8780:[0x9e7d6c,0x90857e,0x868581][Math.floor(random()*3)],
        }
      };
      placed.push({...obstacle([shape]),entry});
      return true;
    }

    for(const {ring,buffer,door,style} of proposedLots) add(ring,buffer,door,style,false);
    for(const [kind,width,,,line] of candidates) {
      for(const {x,z,dx,dz} of samples(line,17.4,8.7)) {
        let stop,nearest=365;
        for(const candidate of stops) {
          const distance=Math.hypot(candidate.position.x-x,candidate.position.z-z);
          if(distance>=nearest) continue;
          nearest=distance;
          stop=candidate;
        }
        if(!stop || (limits.get(stop.id)||0)>=38) continue;
        const industrial=["15","21"].includes(stop.id);
        const residential=["18","19","20","school"].includes(stop.id);
        for(const side of [-1,1]) {
          const loWidth=industrial?13:residential?9.8:10.2;
          const front=loWidth+random()*(industrial?9:residential?4.8:6.3);
          const depth=(industrial?10.4:8.8)+random()*4.6;
          const margin=width/2+(mainClass.has(kind)?4.2:3.1)+(residential?2.9:0);
          const distance=margin+depth*.5;
          const nx=-dz*side,nz=dx*side;
          const center=[x+nx*distance,z+nz*distance];
          const key=Math.round(center[0]/8)+":"+Math.round(center[1]/8);
          if(seen.has(key)) continue;
          const rectangle=(pad)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
            [center[0]+u*dx*(front/2+pad)+v*nx*(depth/2+pad),
              center[1]+u*dz*(front/2+pad)+v*nz*(depth/2+pad)]);
          const door=[center[0]-nx*depth/2,center[1]-nz*depth/2];
          const style=industrial?"industrial":residential?"residential":"city";
          let courtyard=false;
          if(style==="city"&&front>14.1&&kind!=="proposed"){
            // A Vorderhaus and two attached side wings. Check the entire yard before
            // claiming it, including public paths, water and neighbouring parcels.
            const hw=12.8,wing=5.1,back=depth+10;
            const plot=(u,v)=>[door[0]+u*dx+v*nx,door[1]+u*dz+v*nz];
            const outline=[[-hw,0],[hw,0],[hw,back],[hw-wing,back],[hw-wing,depth],
              [-hw+wing,depth],[-hw+wing,back],[-hw,back]].map(([u,v])=>plot(u,v));
            const envelope=[[-hw-.7,-.4],[hw+.7,-.4],[hw+.7,back+.7],[-hw-.7,back+.7]].map(([u,v])=>plot(u,v));
            courtyard=add(outline,envelope,door,style,true);
          }
          if(!courtyard&&!add(rectangle(0),rectangle(1),door,style,kind!=="proposed"))continue;
          seen.add(key);
          limits.set(stop.id,(limits.get(stop.id)||0)+1);
        }
      }
    }
    return placed;
  }

  function parcelAtStop(stop,bounds) {
    const [left,right,back,front]=bounds;
    const s=Math.sin(stop.rotation),c=Math.cos(stop.rotation);
    const ring=[[left,back],[right,back],[right,front],[left,front]].map(([x,z])=>
      [stop.position.x+x*c+z*s,stop.position.z-x*s+z*c]);
    return obstacle([ring]);
  }

  function roadJunctions(roads) {
    const nodes=new Map();
    for (const {line,width} of roads) {
      for (const [x,z] of line) {
        const key=Math.round(x*100)+":"+Math.round(z*100);
        const node=nodes.get(key)||{x,z,width,count:0};
        node.width=Math.max(node.width,width);
        node.count++;
        nodes.set(key,node);
      }
    }
    return [...nodes.values()].filter((node)=>node.count>1);
  }

  function renderDistrict(scene,district,radiusObstacles,network) {
    const group=new T.Group();
    group.name=(district.id || "Runder Platz")+" streets";
    const layers=walkableLayers();
    const pavement={...layers};
    for(const key of ["path","road","sidewalk","mark","stone"]) pavement[key]=clipPaving(layers[key],radiusObstacles);
    const trees=[],lamps=[];
    const junctions=roadJunctions(district.roads);
    polygon(layers.land,[district.boundary],.157,0xb7b9a2,4.7);
    for (const {ring,tint} of district.surfaces) polygon(layers.land,[ring],.171,tint,6);
    const fits=(x,z)=>!blocksPoint(x,z,radiusObstacles([x,z],[x,z]));
    const otherRoad=(x,z,road,padding=0)=>district.roads.some((other)=>other!==road &&
      distanceToRoad(x,z,other.line)?.dist<other.width/2+padding);
    for (const road of district.roads) {
      const {line,width,walk,service}=road;
      const street=service || width<8?pavement.path:pavement.road;
      const tone=service?0x9b9180:0x77766c;
      strip(pavement.sidewalk,line,width+2*walk,.243,0xb7af9c,0,3.8);
      const elevation=street===pavement.road?.293:.285;
      strip(street,line,width,elevation,tone,0,4.2);
      capStreet(street,network,line,width,elevation,tone,4.2);
      for (const side of [-1,1]) {
        const trace=offsetLine(line,side*(width/2+.081));
        const points=[...samples(trace,1.3,1.3).map(({x,z})=>[x,z]),trace.at(-1)];
        let last=trace[0];
        for (const p of points) {
          const mx=(last[0]+p[0])/2,mz=(last[1]+p[1])/2;
          const connected=network.junction(mx,mz,line) || otherRoad(mx,mz,road,.17) ||
            junctions.some(({x,z,width})=>Math.hypot(x-mx,z-mz)<width*.51);
          if (!connected) {
            strip(pavement.stone,[last,p],.21,.349,0xa7a090,0,2);
            strip(pavement.road,[last,p],.23,.299,0x64645b,-side*.195,3.8);
            quad(pavement.stone,[[last[0],.283,last[1]],[p[0],.283,p[1]],
              [p[0],.348,p[1]],[last[0],.348,last[1]]],0xa7a090);
          }
          last=p;
        }
      }
      for (const {x,z,dx,dz} of samples(line,22,10)) {
        const gx=x-dz*(width/2-.23),gz=z+dx*(width/2-.23);
        if (otherRoad(gx,gz,road,1.3)) continue;
        const edge=[[gx-dx*.32,gz-dz*.32],[gx+dx*.32,gz+dz*.32]];
        strip(pavement.mark,edge,.24,.307,0x555750);
        for(let i=-2;i<=2;i++) {
          const ax=gx+i*dx*.112,az=gz+i*dz*.112;
          strip(pavement.mark,[[ax-dz*.10,az+dx*.10],[ax+dz*.10,az-dx*.10]],.023,.312,0x7d7e71);
        }
      }
      for (const {x,z,dx,dz} of samples(line,24,12)) {
        const side=lamps.length%2===0?1:-1;
        const margin=width/2+walk+.42;
        const tx=x-dz*margin*side,tz=z+dx*margin*side;
        if (!fits(tx,tz) || otherRoad(tx,tz,road,2.2) || lamps.some(([a,b])=>Math.hypot(a-tx,b-tz)<13)) continue;
        lamps.push([tx,tz,Math.atan2(dx*side,dz*side)]);
        if (!service && Math.hypot(tx-district.center[0],tz-district.center[1])>94 &&
          trees.every(([a,b])=>Math.hypot(a-tx,b-tz)>11.5)) {
          const px=tx-dx*4.6,pz=tz-dz*4.6;
          if (fits(px,pz) && !otherRoad(px,pz,road,1.3)) {
            trees.push([px,pz,6.8+Math.sin(px*.65+pz)*1.6]);
            const cut=[[px-.95,pz-.95],[px+.95,pz-.95],[px+.95,pz+.95],[px-.95,pz+.95]];
            polygon(layers.land,[cut],.269,0x5f5d42);
          }
        }
      }
      if (!service && width>=10.3 && width<15 && group.children.length<16) {
        for (const {x,z,dx,dz} of samples(line,68,22)) {
          if ((!district.id && Math.hypot(x-district.center[0],z-district.center[1])<86) || group.children.length>=16 || otherRoad(x,z,road,9) || !fits(x,z)) continue;
          const offset=width/2-1.10;
          const car = window.BERLIN_VEHICLES
            ? window.BERLIN_VEHICLES.makeEliteVehicle(group.children.length, x+dz*offset, z-dx*offset, Math.atan2(dx,dz))
            : streetCar([0x4c4941,0x3f4a48,0x76584b][group.children.length%3], x+dz*offset, z-dx*offset, Math.atan2(dx,dz));
          group.add(car);
        }
      }
    }
    for (const {x,z,width} of junctions) {
      const rim=Array.from({length:24},(_,i)=>[x+Math.cos(i*Math.PI/12)*width*.5,z+Math.sin(i*Math.PI/12)*width*.5]);
      polygon(pavement.road,[rim],.294,0x77766c,4.2);
    }
    for (const [key,layer] of Object.entries(layers)) {
      const mesh=layer.finish(finishes[key]);
      if (mesh) {
        mesh.name=key;
        group.add(mesh);
      }
    }
    group.add(plantMesh(trees),streetLights(lamps));
    scene.add(group);
    return group;
  }

  // Cull distant crowns by street block. The map uses the original footprint layer.
  function streetGroves(trees) {
    const chunks=new Map(),group=new T.Group();
    group.name="Street groves";
    for(const row of trees){
      const key=Math.floor(row[0]/155)+":"+Math.floor(row[1]/155);
      if(!chunks.has(key))chunks.set(key,[]);
      chunks.get(key).push(row);
    }
    for(const rows of chunks.values()){
      const child=plantMesh(rows);
      child.userData.centre=[(Math.floor(rows[0][0]/155)+.5)*155,(Math.floor(rows[0][1]/155)+.5)*155];
      group.add(child);
    }
    return group;
  }
  function plantMesh(trees) {
    const group = new T.Group();
    if (!trees.length) return group;
    group.userData.streetTrees=trees;
    const canopy = new T.IcosahedronGeometry(1,1);
    const positions = canopy.getAttribute("position");
    const normals = canopy.getAttribute("normal");
    const colors = [];
    for(let i=0;i<positions.count;i++) {
      const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
      const folds=Math.sin(x*11+y*7-z*9)*Math.cos(z*11-y*8);
      const r=1+folds*.13;
      positions.setXYZ(i,x*r,y*r,z*r);
      normals.setXYZ(i,x,y,z);
      const light=.78+(y+1)*.095+folds*.07;
      colors.push(light,light,light*.95);
    }
    canopy.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    const foliage = new T.InstancedMesh(canopy,
      new T.MeshStandardMaterial({ color:0xffffff,roughness:.96,vertexColors:true,map:M.crown }),trees.length*6);
    const treeBark = new T.MeshStandardMaterial({ color:0x74634f,roughness:1 });
    const bark = new T.InstancedMesh(new T.CylinderGeometry(.63,1,1,8),treeBark,trees.length);
    const branches = new T.InstancedMesh(new T.CylinderGeometry(.36,1,1,6),treeBark,trees.length*3);
    const random=M.randomFrom(1941);
    const t=new T.Object3D();
    const up=new T.Vector3(0,1,0);
    const palette=[0x587240,0x456038,0x7d8f52,0x677c45,0x3d5536,0x8c8e4d,0x4f6d46];
    trees.forEach(([x,z,h],i)=>{
      const reach=h*((i%6===1?.125:i%5===0?.266:.194)+random()*.06);
      const lean=(random()-.5)*.24;
      const tone=new T.Color(palette[Math.floor(random()*palette.length)]);
      t.position.set(x+lean*.5,h*.32,z);
      t.rotation.set(0,0,-lean);
      t.scale.set(h*.027,h*.64,h*.027);
      t.updateMatrix();
      bark.setMatrixAt(i,t.matrix);
      for(let j=0;j<6;j++) {
        const angle=j*2.40+random()*.68;
        const radius=j===0?0:reach*(.43+.33*random());
        const px=x+Math.cos(angle)*radius,pz=z+Math.sin(angle)*radius;
        const py=h*(j===0?.81:.59+random()*.20);
        t.position.set(px,py,pz);
        t.rotation.set(random()*.4,angle,random()*.4);
        t.scale.set(reach*(.51+random()*.36),(i%6===1?h*.285:reach*(.66+random()*.52)),reach*(.57+random()*.31));
        t.updateMatrix();
        foliage.setMatrixAt(i*6+j,t.matrix);
        foliage.setColorAt(i*6+j,tone.clone().multiplyScalar(.84+.27*random()));
        if (j===0 || j>3) continue;
        const root=new T.Vector3(x,h*.32,z);
        const limb=new T.Vector3(px-x,py-h*.41,pz-z);
        t.position.copy(root).addScaledVector(limb,.5);
        t.quaternion.setFromUnitVectors(up,limb.clone().normalize());
        t.scale.set(h*.013,limb.length(),h*.013);
        t.updateMatrix();
        branches.setMatrixAt(i*3+j-1,t.matrix);
      }
    });
    for(const mesh of [bark,branches,foliage]) {
      mesh.castShadow=true;
      mesh.receiveShadow=true;
      group.add(mesh);
    }
    return group;
  }

  // The archival twin lantern is shared with the landmark squares.
  let lampPrototype;
  function streetLights(lamps) {
    const group=new T.Group();
    if(!lamps.length)return group;
    if(!lampPrototype){
      lampPrototype=new T.Group();
      const {Masonry,lamp}=window.BERLIN_HISTORIC;
      const m=new Masonry(lampPrototype);
      lamp(m,0,0,0,6.03);
      m.finish();
    }
    group.userData.lamps=lamps;
    group.name="Speerleuchten";
    const matrix=new T.Matrix4();
    for(const piece of lampPrototype.children){
      const instances=new T.InstancedMesh(piece.geometry,piece.material,lamps.length);
      lamps.forEach(([x,z,angle],i)=>{
        matrix.makeRotationY(angle+Math.PI/2).setPosition(x,.03,z);
        instances.setMatrixAt(i,matrix);
      });
      instances.castShadow=true;
      group.add(instances);
    }
    return group;
  }

  function mapContext() {
    const source = window.BERLIN_OVERVIEW;
    const group = new T.Group();
    if (!source) return group;
    const layer = batch();
    for (const [kind, rings] of source.areas) {
      polygon(layer, rings, 0.064, kind === "water" ? 0x8cabb7 : 0xb6c4a4);
    }
    const styles = {
      secondary: [20, 0xb7b5a9],
      primary: [32, 0xadada1],
      trunk: [37, 0xaaa99e],
      river: [62, 0x97b1ba],
      canal: [31, 0x97b1ba],
    };
    for (const [kind, line] of source.paths) {
      const [width, tone] = styles[kind];
      strip(
        layer,
        line,
        width,
        kind === "river" || kind === "canal" ? 0.062 : 0.081,
        tone,
      );
    }
    const mesh = layer.finish(
      new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
    if (mesh) group.add(mesh);
    return group;
  }

  // Bake each paint variant once. Local +Z points towards the radiator.
  const motorcars=new Map();
  const enamel=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.43});
  const underbody=new T.MeshBasicMaterial({transparent:true,depthWrite:false,
    map:M.texture(64,128,c=>{
      for(let i=0;i<16;i++){
        c.fillStyle="rgba(22,18,14,.061)";
        c.fillRect(i,i,64-i*2,128-i*2);
      }
    },false)});
  const shadowPlane=new T.PlaneGeometry(2.6,5.25).rotateX(-Math.PI/2);
  function contactShadow(width,length) {
    const shadow=new T.Mesh(shadowPlane,underbody);
    shadow.scale.set(width/2.6,1,length/5.25);
    shadow.position.y=.016;
    return shadow;
  }
  function motorBody(paint) {
    const xyz=[],rgb=[],normals=[];
    const chrome=0xb3ada1, black=0x232423, glass=0x40525a;
    const transform=new T.Object3D(), p=new T.Vector3(),n=new T.Vector3(), normal=new T.Matrix3();
    const box=new T.BoxGeometry(),ball=new T.SphereGeometry(1,14,9);
    const wheel=new T.CylinderGeometry(1,1,1,20).rotateZ(Math.PI/2);
    function fit(geo,color,x,y,z,w,h,d,pitch=0,roll=0) {
      transform.position.set(x,y,z);
      transform.scale.set(w,h,d);
      transform.rotation.set(pitch,0,roll);
      transform.updateMatrix();
      normal.getNormalMatrix(transform.matrix);
      const tint=new T.Color(color);
      for(let k=0;k<geo.index.count;k++) {
        const i=geo.index.getX(k);
        p.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(transform.matrix);
        n.fromBufferAttribute(geo.attributes.normal,i).applyMatrix3(normal).normalize();
        xyz.push(p.x,p.y,p.z);
        normals.push(n.x,n.y,n.z);
        rgb.push(tint.r,tint.g,tint.b);
      }
    }
    fit(box,black,0,.39,0,1.29,.19,3.8);
    fit(box,paint,0,.702,-.37,1.45,.56,2.77);
    fit(box,paint,0,.79,1.28,1.05,.57,1.34);
    fit(ball,paint,0,1.062,1.24,.551,.096,.75);
    fit(ball,paint,0,.692,-1.69,.728,.343,.383);
    fit(box,glass,0,1.231,-.461,1.329,.494,1.89);
    fit(box,glass,0,1.23,.515,1.303,.5,.122,-.24);
    fit(box,paint,0,1.46,-.478,1.395,.079,2.057);
    fit(ball,paint,0,1.489,-.48,.711,.142,1.06);
    fit(box,paint,0,1.217,-1.44,1.355,.561,.135,.16);
    fit(box,glass,0,1.246,-1.51,.906,.311,.025,.16);
    fit(box,chrome,0,.787,1.998,.74,.772,.095);
    fit(box,black,0,.801,2.05,.663,.702,.023);
    for(let i=-6;i<=6;i++) fit(box,chrome,i*.049,.801,2.067,.014,.683,.016);
    fit(ball,chrome,0,1.221,1.966,.041,.067,.048);
    for(const s of [-1,1]) {
      fit(box,chrome,0,.38,s*2.091,1.74,.086,.092);
      fit(box,0xd3cbb3,0,.5,s*2.1,.41,.109,.029);
      fit(box,black,s*.758,.371,-.06,.312,.067,1.98);
      fit(box,chrome,s*.91,.38,-.06,.026,.046,1.92);
      fit(box,chrome,s*.731,.982,-.31,.025,.035,2.724);
      for(const z of [-1.374,-.48,.483])
        fit(box,paint,s*.656,1.22,z,.089,.51,.092,z>0?-.24:0);
      for(const z of [-.857,.062]) fit(box,chrome,s*.744,.908,z,.034,.028,.152);
      for(let i=0;i<9;i++) fit(box,black,s*.53,.901,.94+i*.067,.014,.186,.024,.17);
      for(const axle of [-1.305,1.323]) {
        fit(wheel,black,s*.755,.355,axle,.168,.353,.353);
        fit(wheel,paint,s*.843,.355,axle,.024,.231,.231);
        fit(wheel,chrome,s*.86,.355,axle,.028,.145,.145);
        fit(ball,chrome,s*.881,.355,axle,.04,.113,.113);
        for(let i=-5;i<=5;i++) {
          const a=i*.257;
          fit(box,paint,s*.735,.36+.434*Math.cos(a),axle+.434*Math.sin(a),.388,.076,.135,a);
        }
      }
      fit(ball,chrome,s*.62,.926,1.827,.147,.147,.179);
      fit(ball,0xf5dfaa,s*.62,.926,1.954,.122,.122,.058);
      fit(ball,0x972d20,s*.624,.66,-1.929,.065,.063,.041);
    }
    const geometry=new T.BufferGeometry();
    for(const [key,data] of [["position",xyz],["normal",normals],["color",rgb]])
      geometry.setAttribute(key,new T.Float32BufferAttribute(data,3));
    return geometry;
  }

  function streetCar(material,x,z,angle,ground=.293,elite=false) {
    if(window.BERLIN_VEHICLES) {
      const seed = Math.abs(Math.floor(material * 0.001 + Math.round(x + z)));
      const v = elite
        ? window.BERLIN_VEHICLES.makeEliteVehicle(seed, x, z, angle, ground)
        : window.BERLIN_VEHICLES.makeVehicle(seed, x, z, angle, ground);
      const contact=new T.Mesh(shadowPlane,underbody);
      contact.position.y=.016;
      v.add(contact);
      return v;
    }
    if(!motorcars.has(material)) motorcars.set(material,motorBody(material));
    const vehicle=new T.Mesh(motorcars.get(material),enamel);
    vehicle.name="Saloon, c. 1935";
    window.BERLIN_ASSETS?.dressCar(vehicle,material%3===1?"limousine":"sedan");
    vehicle.receiveShadow=vehicle.castShadow=true;
    const contact=new T.Mesh(shadowPlane,underbody);
    contact.position.y=.016;
    vehicle.add(contact);
    vehicle.position.set(x,ground,z);
    vehicle.rotation.y=angle;
    return vehicle;
  }

  const finishes = {
    land: M.finish("ground", 0xffffff, true),
    wood: M.finish("grass", 0xffffff, true),
    water: new T.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.39,
      metalness: 0.08,
    }),
    sidewalk: M.finish("paving", 0xffffff, true),
    road: M.finish("asphalt", 0xffffff, true),
    path: M.finish("setts", 0xffffff, true),
    mark: new T.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.95,
    }),
    stone: M.finish("stone", 0xffffff, true),
    roofs: M.finish("roof", 0xffffff, true),
    roofMap: new T.MeshBasicMaterial({ color: 0xffffff, vertexColors: true }),
    panes: new T.MeshStandardMaterial({vertexColors:true,roughness:.21,metalness:.18}),
    klinker: M.finish("clinker",0xffffff,true),
    ashlar: M.finish("ashlar",0xffffff,true),
    brickWall: M.finish("brick-wall", 0xffffff, true),
    brickBase: M.finish("brick-base", 0xffffff, true),
    plasterWall: M.finish("plaster-wall", 0xffffff, true),
    plasterBase: M.finish("plaster-base", 0xffffff, true),
  };
  Object.values(finishes).forEach((mat) => (mat.side = T.DoubleSide));

  function nearbyFacade(record, district, stops) {
    const [id,rings,height,levels,roofStyle,wall,year]=record;
    const corner=rings[0][0];
    const plazaDistance=Math.hypot(corner[0]-district.center[0]-85,corner[1]-district.center[1]);
    const near=stops.some(({position})=>Math.hypot(position.x-corner[0],position.z-corner[1])<275);
    if((plazaDistance>560 && !near) || levels<2) return undefined;
    const random=M.randomFrom(Math.abs(id));
    const stories=plazaDistance<520 && !year?Math.min(levels,6):levels;
    const palette=wall==="brick"?BRICK:PALE;
    return {
      levels:stories,height:Math.min(height,stories*3.35+.65),
      color:palette[Math.floor(random()*palette.length)],
      stone:0xd2ccc0,bay:3.26+random()*.55,
      roof:plazaDistance<520 && roofStyle==="flat" && !year && rings.length===1 && rings[0].length<=7 ? "hipped" : roofStyle,
      roofColor:[0x8c847f,0x9d796b,0x8a837b][Math.floor(random()*3)],
    };
  }

  function withinReplacement(stop, x, z) {
    const dx = x - stop.position.x;
    const dz = z - stop.position.z;
    const sin = Math.sin(stop.rotation);
    const cos = Math.cos(stop.rotation);
    const localX = dx * cos - dz * sin;
    const localZ = dx * sin + dz * cos;
    const [left, right, back, front] = stop.replacement;
    return localX > left && localX < right && localZ > back && localZ < front;
  }

  function develop(scene, stops, profiles, modelFootprints) {
    const regions = window.BERLIN_GEODATA || [];
    const detail = new T.Group();
    const overview = new T.Group();
    scene.add(detail, overview);
    overview.add(mapContext());
    const district=window.BERLIN_DISTRICT.build(stops);
    const districtBoundary=obstacle([district.boundary]);
    const projects=window.BERLIN_SITE_PLANS.create(stops);
    const projectGround=projects.map((project)=>obstacle([project.boundary]));
    const protectedPlots=[districtBoundary,...projects.map(({noInfill})=>obstacle([noInfill]))];
    const chancellery=stops.find(({id})=>id==="11");
    const school=stops.find(({id})=>id==="school");
    protectedPlots.push(parcelAtStop(chancellery,[-220,219,-130,74]),parcelAtStop(school,[-65,65,-40,79]));
    const reconstructedRoadSites=[districtBoundary,...projectGround,parcelAtStop(chancellery,chancellery.replacement)];
    const reconstructedIndex=obstacleIndex(reconstructedRoadSites);
    const southStation=stops.find(({id})=>id==="06");
    const rebuiltTracks=parcelAtStop(southStation,[-171,171,-150,-32]);
    const buildings=[...modelFootprints.map(({rings,height})=>({...obstacle(rings),height})),
      ...district.footprints.map((rings)=>({...obstacle(rings),height:38}))];
    const customIndex=obstacleIndex(buildings);
    const allRoads = [];
    const parcels = new Map();
    const priority = regions
      .flatMap((region) => region.buildings)
      .filter((record) => profiles.has(record[0]));
    const elevations=new Map();
    for (const record of priority) {
      const layers = walkableLayers();
      const profile = profiles.get(record[0]);
      if(!elevations.has(profile.stop)) elevations.set(profile.stop,[]);
      elevations.get(profile.stop).push({ring:record[1][0],height:profile.height || record[2]});
      buildMass(layers, record, profile);
      const group = parcels.get(profile.stop) || new T.Group();
      for (const [key, layer] of Object.entries(layers)) {
        const mesh = layer.finish(finishes[key], true);
        if (mesh) group.add(mesh);
      }
      parcels.set(profile.stop, group);
    }

    const sites = [],frontages=[];
    const occupied = priority.map((record) => ({...obstacle(record[1]),height:profiles.get(record[0])?.height || record[2]}));
    const planRoads=[district,...projects].flatMap(({roads})=>
      roads.map(({width,line})=>["proposed",width,"",false,line]));
    const proposedStreets=corridors(planRoads);
    const projectIndex=obstacleIndex([...protectedPlots,...buildings,...proposedStreets]);
    const rawRoads=regions.flatMap(({roads})=>roads).filter((road)=>road[2]!=="Tunnel Tiergarten Spreebogen");
    const mappedContext=new Map(regions.map((region)=>[region,region.buildings.filter(([id,rings,,,,,year])=>{
      if(!rings.length || modernBuildings.has(id) || profiles.has(id) || recent(year)) return false;
      const parcel=obstacle(rings);
      const clashes=projectIndex([parcel.x0,parcel.z0],[parcel.x1,parcel.z1]);
      return !clashes.some((site)=>intersectsParcel(rings[0],site));
    })]));
    const mappedObstacles=[...mappedContext.values()].flat()
      .map((record)=>({...obstacle(record[1]),height:Math.min(37,record[2])}));
    const originalRoads=rawRoads.flatMap(([kind,width,name,bridge,line])=>
      clipLine(line,reconstructedIndex).map((part)=>[kind,width,name,bridge,part]));
    const waters=regions.flatMap(({areas})=>areas.filter(([kind])=>kind==="water").map(([,rings])=>obstacle(rings)));
    const clearForecourt=(x,z)=>{
      const dx=x+2529,dz=z-256;
      const u=dx*Math.cos(1.12)-dz*Math.sin(1.12),v=dx*Math.sin(1.12)+dz*Math.cos(1.12);
      return (Math.abs(u)<34 && v>21 && v<68) ||
        (x>-2102 && x<-2075 && z>2733 && z<2752);
    };
    const gate=stops.find(s=>s.id==="zoo");
    const pond=Array.from({length:48},(_,i)=>[gate.position.x-50*Math.sin(gate.rotation)+15.6*Math.cos(i*Math.PI/24),
        gate.position.z-50*Math.cos(gate.rotation)+15.6*Math.sin(i*Math.PI/24)]);
    waters.push(obstacle([pond]));
    const woods=regions.flatMap(({areas})=>areas.filter(([kind])=>kind==="wood").map(([,rings])=>obstacle(rings)));
    const greenAreas=regions.flatMap(({areas})=>areas
      .filter(([kind,rings])=>kind!=="water"&&kind!=="wood"&&Math.abs(ringArea(rings[0]))>620)
      .map(([,rings])=>obstacle(rings)));
    const zooGround=obstacle([[[-2540,-670],[-645,-670],[-645,-160],[-1700,180],[-1970,493],[-2490,399]]]);
    const infill=landParcels([...planRoads,...originalRoads],stops,[...buildings,...occupied,...mappedObstacles],
      [...protectedPlots,...waters,...woods,zooGround],greenAreas,projects.flatMap(({parcels})=>parcels));
    const developedIndex=obstacleIndex([...occupied,...mappedObstacles,...buildings,...infill]);
    const roadObstacles=[...occupied,...mappedObstacles,...buildings,...infill,...reconstructedRoadSites];
    const roadsAtGrade=obstacleIndex(roadObstacles);
    const railIndex=obstacleIndex([...roadObstacles,rebuiltTracks]);
    const surfacesAtGrade=obstacleIndex([...occupied,...mappedObstacles,...buildings,...infill,...waters,...reconstructedRoadSites]);
    const infillFootprints=infill.map((item)=>({...item,height:item.entry.record[2]}));
    const shoreline=[
      parcelAtStop(stops.find(({id})=>id==="07"),[-115.55,115.55,-190.8,190.8]),
      parcelAtStop(chancellery,[-14,14,-73.8,-56.2]),
    ];
    const squareRing=Array.from({length:32},(_,i)=>[
      district.center[0]+37.05*Math.cos(i*Math.PI/16),
      district.center[1]+37.05*Math.sin(i*Math.PI/16),
    ]);
    shoreline.push(obstacle([squareRing]));
    shoreline.forEach((item)=>{item.height=3;});
    const footprintsAtStreet=obstacleIndex([...occupied,...mappedObstacles,...buildings,...infillFootprints,...shoreline]);
    const regionalRoads=new Map();
    for(const region of regions) {
      const rows=region.roads.flatMap(([kind,width,name,bridge,line])=>
        name==="Tunnel Tiergarten Spreebogen"?[]:
          clipLine(line,kind==="rail"?railIndex:bridge?reconstructedIndex:roadsAtGrade)
            .filter(part=>part.length>=2 && (kind==="rail"||pathClass.has(kind)||part.length>2||
                Math.hypot(part[1][0]-part[0][0],part[1][1]-part[0][1])>1.3))
            .map((part)=>[kind,width,name,bridge,part]));
      regionalRoads.set(region,rows);
      allRoads.push(...rows);
    }
    const roadWater=obstacleIndex(waters);
    const network=window.BERLIN_ROADS.prepare([...allRoads,...planRoads],(p,q,half)=>{
      const d=Math.hypot(q[0]-p[0],q[1]-p[1]),dx=(q[0]-p[0])/d,dz=(q[1]-p[1])/d;
      const a=[Math.min(p[0],q[0])-half,Math.min(p[1],q[1])-half];
      const b=[Math.max(p[0],q[0])+half,Math.max(p[1],q[1])+half];
      const excluded=[...footprintsAtStreet(a,b),...roadWater(a,b)];
      for(let j=0;j<=Math.ceil(d);j++)for(const r of [-half,0,half]){
        if(blocksPoint(p[0]+Math.min(j,d)*dx-r*dz,p[1]+Math.min(j,d)*dz+r*dx,excluded))return false;
      }
      return true;
    });
    const districtStreets=renderDistrict(scene,district,customIndex,network);
    const projectStreets=projects.map((project)=>renderDistrict(scene,project,footprintsAtStreet,network));

    for (const region of regions) {
      const [x0, z0, x1, z1] = region.bounds;
      const centre = new T.Vector3((x0 + x1) / 2, 0, (z0 + z1) / 2);
      const layers = walkableLayers();
      const nearby = stops.filter(
        (stop) => stop.position.distanceTo(centre) < (region.name==="zoo"?1580:980),
      );
      const regular=mappedContext.get(region);
      regular.forEach((record)=>{
        const candidate=nearbyFacade(record,district,nearby);
        buildMass(layers,record,candidate);
        if(!candidate?.stop && ["apartments","residential","house","commercial","retail","hotel"].includes(record[7]) && record[3]>=2)
          frontages.push({ring:record[1][0],height:candidate?.height||Math.min(37,record[2]),id:record[0],year:record[6],residential:["residential","house","apartments"].includes(record[7]),flat:record[4]==="flat"&&!window.BERLIN_ROOFS[record[0]]});
        polygon(layers.roofMap,record[1],.53,0xbab5a8);
      });
      const additions=infill.filter(({x0,z0,x1,z1})=>{
        const x=(x0+x1)/2,z=(z0+z1)/2;
        const owner=regions.find(({bounds:[a,b,c,d]})=>x>=a&&x<=c&&z>=b&&z<=d);
        return owner===region;
      });
      const filled=walkableLayers();
      for(const parcel of additions){
        const {record,profile}=parcel.entry;
        buildMass(filled,record,profile);
        if(!profile.industrial)frontages.push({ring:record[1][0],height:record[2],id:record[0],year:0,residential:true,door:profile.streetDoor,flat:record[4]==="flat"});
        polygon(layers.roofMap,record[1],.54,0xb6aea0);
      }
      for (const [kind, rings] of region.areas) {
        polygon(
          layers[kind === "green" ? "wood" : kind === "square" ? "sidewalk" : kind],
          rings,
          kind === "water" ? .11 : kind === "square" ? .144 : kind === "wood" ? .126 : .133,
          {
            green: 0xadb690,
            wood: 0x8e9f75,
            water: 0x728998,
            square: 0xc2bdb2,
          }[kind],
          7,
        );
      }
      const lamps = [];
      const parked = new T.Group();
      const restored = nearby.filter((stop) => stop.replacement);
      const nearStop = (x, z, radius) => nearby.some(({position}) =>
        Math.hypot(x - position.x, z - position.z) < radius);
      const treeCells = new Set();
      const spacing=region.name==="zoo"?6.5:8.5;
      const trees = region.trees.filter(([x, z]) => {
        const cell = `${Math.floor(x / spacing)}:${Math.floor(z / spacing)}`;
        if (
          treeCells.has(cell) || clearForecourt(x,z) || inside(x,z,pond) ||
          blocksPoint(x,z,reconstructedIndex([x,z],[x,z])) ||
          restored.some((stop) => withinReplacement(stop, x, z)) ||
          blocksPoint(x,z,developedIndex([x,z],[x,z]))
        )
          return false;
        treeCells.add(cell);
        return true;
      });
      const roads=regionalRoads.get(region);
      const pavement={}, bridgePavement={};
      for(const key of ["path","road","sidewalk","mark","stone"]) {
        pavement[key]=clipPaving(layers[key],surfacesAtGrade);
        bridgePavement[key]=clipPaving(layers[key],roadsAtGrade);
      }
      const streetIndex=obstacleIndex([...roads,...planRoads].filter(([kind])=>!pathClass.has(kind)).map(([,width,,,line])=>({...obstacle([line]),width,line})));
      const localWater=obstacleIndex(waters);
      const plant=(x,z,h)=>{
        const k=Math.floor(x/spacing)+":"+Math.floor(z/spacing);
        if(treeCells.has(k)||clearForecourt(x,z)||blocksPoint(x,z,localWater([x,z],[x,z]))||blocksPoint(x,z,developedIndex([x,z],[x,z])))return;
        if(streetIndex([x-11,z-11],[x+11,z+11]).some(r=>distanceToRoad(x,z,r.line)?.dist<r.width/2+.92))return;
        if(nearby.some(s=>Math.hypot(s.position.x-x,s.position.z-z)<36))return;
        trees.push([x,z,h]);treeCells.add(k);
      };
      for(let i=trees.length-1;i>=0;i--){
        const [x,z]=trees[i];
        if(streetIndex([x-13,z-13],[x+13,z+13]).some(r=>distanceToRoad(x,z,r.line)?.dist<r.width/2+.55))trees.splice(i,1);
      }
      for(const [kind,width,name,bridge,line] of roads){
        if(bridge || kind==="rail" || kind==="service")continue;
        const path=pathClass.has(kind);
        if(path && region.name!=="zoo")continue;
        for(const {x,z,dx,dz} of samples(line,path?12:14,8)){
          if(!nearStop(x,z,path?390:265))continue;
          for(const s of [-1,1]){
            const d=(width/2+(path?3.7:1.76))*s;
            plant(x-dz*d,z+dx*d,(path?10:7.6)+Math.sin(x+z)*1.8);
          }
        }
      }

      for (const [kind, width, name, bridge, line] of roads) {
        const street=bridge?bridgePavement:pavement;
        const y = bridge ? .31 : mainClass.has(kind) ? .21 : .201;
        if (kind === "rail") {
          strip(street.path, line, 2.85, y - 0.045, 0x938b80);
          strip(street.mark, line, 0.075, y + 0.016, 0x655f59, -0.76);
          strip(street.mark, line, 0.075, y + 0.016, 0x655f59, 0.76);
          for (const {x,z,dx,dz} of samples(line, 1.45)) {
            if (!nearStop(x,z,185)) continue;
            const beam = [[x-dz*1.14,z+dx*1.14],[x+dz*1.14,z-dx*1.14]];
            strip(street.mark,beam,.18,y+.009,0x6a5a4a);
          }
          continue;
        }
        if (pathClass.has(kind)) {
          strip(street.path, line, width, y - 0.045, 0xbfb8a9);
          continue;
        }
        const major = mainClass.has(kind);
        if (kind !== "service") {
          strip(
            street.sidewalk,
            line,
            width + (major ? 5.8 : 3.3),
            y - 0.03,
            0xb7b5af,
            0,
            3.2,
          );
          if (name && !bridge && line.some(([x,z]) => nearStop(x,z,170))) {
            for (const side of [-1,1]) {
              const curb=offsetLine(line,side*(width/2+.11));
              for(let i=1;i<curb.length;i++){
                const [x,z]=curb[i-1],[u,v]=curb[i];
                const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-z)/1.35));
                const point=t=>[x+(u-x)*t/n,z+(v-z)*t/n];
                let start=0;
                for(let j=0;j<=n;j++){
                  if(j<n&&!network.junction(...point(j+.5),line))continue;
                  if(j>start){
                    const a=point(start),b=point(j);
                    strip(street.stone,[a,b],.31,y+.035,0xaaa597,0,2.1);
                    quad(street.stone,[[a[0],y-.026,a[1]],[b[0],y-.026,b[1]],
                      [b[0],y+.035,b[1]],[a[0],y+.035,a[1]]],0x9b9587,Math.hypot(b[0]-a[0],b[1]-a[1])*.53,.15);
                  }
                  start=j+1;
                }
              }
            }
          }
        }
        strip(major ? street.road : street.path, line, width, y, major ? 0x969797 : 0xaaa79e, 0, major ? 3.2 : 2.5);
        if(!bridge)capStreet(major?street.road:street.path,network,line,width,y,major?0x969797:0xaaa79e,major?3.2:2.5);
        if (
          major &&
          !bridge &&
          [
            "Heerstraße",
            "Potsdamer Straße",
            "Siemensdamm",
            "Badensche Straße",
          ].includes(name) &&
          width>=10.3 && width<15 && parked.children.length < 7
        ) {
          for (const candidate of samples(line, 52, 18)) {
            if (parked.children.length >= 7) break;
            const { x, z, dx, dz } = candidate;
            if (!nearby.some((stop) => parcels.has(stop.id) && Math.hypot(x - stop.position.x, z - stop.position.z) < 125)) continue;
            const margin = Math.max(1.1, width / 2 - 1.08);
            parked.add(
              streetCar(
                parked.children.length * 1007 + 123,
                x + dz * margin,
                z - dx * margin,
                Math.atan2(dx, dz), y,
                true,
              ),
            );
          }
        }
        if (!major || !name || bridge) continue;
        for (const { x, z, dx, dz } of samples(line, 28, 14)) {
          const side = lamps.length % 2 === 0 ? 1 : -1;
          const margin = width / 2 + 1.9;
          const p = [x - dz * margin * side, z + dx * margin * side];
          if (!network.junction(...p,line) && !clearForecourt(...p) && !blocksPoint(...p,developedIndex(p,p)))
            lamps.push([...p, Math.atan2(dx * side, dz * side)]);
        }
      }
      const visual = new T.Group();
      const mapFace = new T.Group();
      for (const [key, layer] of Object.entries(layers)) {
        const mesh = layer.finish(
          finishes[key],
          [
            "plasterWall",
            "plasterBase",
            "brickWall",
            "brickBase",
            "roofs",
          ].includes(key),
        );
        if (!mesh) continue;
        mesh.name=key;
        if (key === "roofMap") mapFace.add(mesh);
        else visual.add(mesh);
      }
      const surrounding = new T.Group();
      surrounding.name = "Street-front infill";
      for(const [key,layer] of Object.entries(filled)) {
        const mesh=layer.finish(finishes[key],true);
        if(mesh) surrounding.add(mesh);
      }
      visual.add(surrounding, streetGroves(trees), streetLights(lamps), parked);
      detail.add(visual);
      overview.add(mapFace);
      sites.push({ visual, centre });
    }

    function update(camera, mode) {
      const map = mode === "map";
      overview.visible = map;
      districtStreets.visible=map || Math.hypot(camera.x-district.center[0],camera.z-district.center[1])<1450;
      projectStreets.forEach((group,i)=>{
        const {center}=projects[i];
        group.visible=map || Math.hypot(camera.x-center[0],camera.z-center[1])<1200;
      });
      for (const site of sites) {
        site.visual.visible =
          map ||
          Math.hypot(camera.x - site.centre.x, camera.z - site.centre.z) < 1500;
        for (const family of site.visual.children) {
          if(family.name==="Street groves")for(const g of family.children){
            const [x,z]=g.userData.centre;
            g.visible=Math.hypot(camera.x-x,camera.z-z)<(mode==="model"?930:435);
          }
          if (
            family.isGroup ||
            family.castShadow ||
            family.material === finishes.stone
          )
            family.visible = !map;
        }
      }
    }

    function blocked(point,clearance=0) {
      const {x,y,z}=point;
      const range=clearance || .001;
      const parcels=footprintsAtStreet([x-range,z-range],[x+range,z+range])
        .filter((parcel)=>y < (parcel.height || 18)+.3);
      if(blocksPoint(x,z,parcels)) return true;
      if(!clearance) return false;
      return [[x-clearance,z],[x+clearance,z],[x,z-clearance],[x,z+clearance]]
        .some(([a,b])=>blocksPoint(a,b,parcels));
    }

    function cameraAnchor(stop) {
      const name = streetNames[stop.id];
      if (!name || !parcels.has(stop.id)) return null;
      const oppositeSidewalk = {
        19: [52.508918, 13.26812],
        20: [52.508802, 13.26495],
      }[stop.id];
      if (oppositeSidewalk) {
        const [lat, lon] = oppositeSidewalk;
        const eye = new T.Vector3(
          (lon - 13.37) * 67700,
          1.68,
          (52.51 - lat) * 111200,
        );
        if (!blocked(eye)) return eye;
      }
      const { x, z } = stop.position;
      const candidates = allRoads
        .filter(
          ([kind, , given, bridge]) =>
            given === name &&
            !bridge &&
            kind !== "rail" &&
            !pathClass.has(kind),
        )
        .map((road) => ({ road, near: distanceToRoad(x, z, road[4]) }))
        .filter(({ near }) => near && near.dist > 3 && near.dist < 115)
        .sort((a, b) => a.near.dist - b.near.dist);
      for (const { road, near } of candidates.sort(
        (a, b) => Math.abs(a.near.dist - 26) - Math.abs(b.near.dist - 26),
      )) {
        const [nx, nz] = near.normal;
        const sign = (near.p[0] - x) * nx + (near.p[1] - z) * nz > 0 ? 1 : -1;
        const width = road[1];
        const offset = width / 2 + 2.4;
        const tangent = stop.id === "19" ? 22 : 14;
        for (const step of [tangent, -tangent, 0]) {
          const point = new T.Vector3(
            near.p[0] + nx * sign * offset - nz * step,
            1.68,
            near.p[1] + nz * sign * offset + nx * step,
          );
          if (!blocked(point)) return point;
        }
      }
      return null;
    }

    let cachedAtlas;
    function worldAtlas() {
      if(cachedAtlas) return cachedAtlas;
      const margin=17;
      const tiles=regions.map(({name,bounds:[x0,z0,x1,z1]})=>({
        name,x0:x0-margin,z0:z0-margin,x1:x1+margin,z1:z1+margin,
        x:(x0+x1)/2,z:(z0+z1)/2,area:null,
      }));
      for(const root of tiles) {
        if(root.area) continue;
        root.area=root.name;
        const stack=[root];
        while(stack.length) {
          const a=stack.pop();
          for(const b of tiles) {
            if(b.area || a.x1<b.x0 || a.x0>b.x1 || a.z1<b.z0 || a.z0>b.z1) continue;
            b.area=root.area;
            stack.push(b);
          }
        }
      }

      const landscape=regions.flatMap(({areas})=>areas.map(([kind,rings])=>({...obstacle(rings),kind})));
      const plaza=Array.from({length:44},(_,i)=>[
        district.center[0]+90*Math.cos(i*Math.PI/22),
        district.center[1]+90*Math.sin(i*Math.PI/22),
      ]);
      landscape.push({...obstacle([plaza]),kind:"plaza"});
      landscape.push(...shoreline.map((area)=>({...area,kind:"basin"})));
      const landscapeIndex=obstacleIndex(landscape);
      const wetIndex=obstacleIndex(waters);
      const buildingIndex=obstacleIndex([...occupied,...mappedObstacles,...buildings,...infillFootprints]);
      const bridges=obstacleIndex(corridors(allRoads.filter((road)=>road[3] && road[0]!=="rail"),true));
      const mappedRoads=[...allRoads,...planRoads].map(([kind,width,name,bridge,line])=>({
        ...obstacle([line]),kind,width,name,bridge,line,
      }));
      const vossLine=[-204,196].map(x=>[chancellery.position.x+x*Math.cos(chancellery.rotation)+43.72*Math.sin(chancellery.rotation),
        chancellery.position.z-x*Math.sin(chancellery.rotation)+43.72*Math.cos(chancellery.rotation)]);
      mappedRoads.push({...obstacle([vossLine]),voss:true,kind:"primary",width:11.8,line:vossLine,name:"Voßstraße"});
      for(const road of mappedRoads){
        const {line,width,name,kind}=road;
        const span=Math.hypot(line[0][0]-line.at(-1)[0],line[0][1]-line.at(-1)[1]);
        if(kind==="proposed"&&width===21&&span>290)
          road.tram=line[0][1]<0?{number:"24",ends:["MOABIT","REICHSTAG"]}:{number:"42",ends:["TEMPELHOF","SÜDBAHNHOF"]};
        if(name==="Heerstraße"&&width>15&&span>450)road.tram={number:"75",ends:["HEERSTRASSE","WESTEND"]};
      }
      const roadIndex=obstacleIndex(mappedRoads);

      function regionAt(x,z) {
        let nearest=null, closest=Infinity;
        for(const tile of tiles) {
          if(x<tile.x0 || x>tile.x1 || z<tile.z0 || z>tile.z1) continue;
          const distance=Math.hypot(tile.x-x,tile.z-z);
          if(distance>=closest) continue;
          nearest=tile;
          closest=distance;
        }
        return nearest;
      }

      function canWalk(point) {
        const {x,z}=point;
        if(!regionAt(x,z) || cachedAtlas?.furnished?.(x,z,.24) || blocked(point,.38)) return false;
        const p=[x,z];
        return !blocksPoint(x,z,wetIndex(p,p)) || blocksPoint(x,z,bridges(p,p));
      }

      function mapAreaOrder(kind) {
        return kind==="basin"?2:kind==="plaza"?1:0;
      }

      function mapAt(x,z,radius) {
        const low=[x-radius,z-radius],high=[x+radius,z+radius];
        return {
          areas:landscapeIndex(low,high).sort((a,b)=>mapAreaOrder(a.kind)-mapAreaOrder(b.kind)),
          buildings:buildingIndex(low,high),
          roads:roadIndex(low,high),
        };
      }

      function clearLane(x,z,dx,dz) {
        if(!regionAt(x,z) || cachedAtlas?.furnished?.(x,z,1.34) || blocked({x,z,y:1.55},.46)) return false;
        const a=[x-1.6,z-1.6],b=[x+1.6,z+1.6];
        const obstacles=footprintsAtStreet(a,b),wet=wetIndex(a,b);
        if(!obstacles.length && !wet.length) return true;
        const spans=wet.length?bridges(a,b):[];
        return [-1.12,0,1.12].every(s=>{
          const u=x+dz*s,v=z-dx*s;
          return !blocksPoint(u,v,obstacles) && (!blocksPoint(u,v,wet) || blocksPoint(u,v,spans));
        });
      }
      cachedAtlas={regionAt,canWalk,mapAt,trafficRoads:mappedRoads,clearLane,frontages,inside,network};
      return cachedAtlas;
    }

    return { detail, parcels, elevations, update, blocked, cameraAnchor, worldAtlas };

  }

  window.BERLIN_URBAN = { develop, streetCar, contactShadow, distanceToRoad };
})();
