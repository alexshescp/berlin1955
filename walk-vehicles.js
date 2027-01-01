/* Interpretations based on period body styles. The saloons and Pullmans share
   two GLB templates. The other body types use the profiles below. */
(function () {
  const T = window.THREE;
  if (!T) return;

  const enamel = new T.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.34,
    roughness: 0.28,
  });
  enamel.userData = { envBoost: 0.24 };
  window.BERLIN_ASSETS?.illuminate?.(enamel);

  const geoCache = new Map();
  const matCache = new Map();
  const glbTemplates = {};

  const unitBox = new T.BoxGeometry();
  const unitBall = new T.SphereGeometry(1, 18, 14);
  const unitWheel = new T.CylinderGeometry(1, 1, 1, 28).rotateZ(Math.PI / 2);
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 20);

  // Dimensions and trims describe scene variants, not surveyed replicas.
  const FLEET = [
    { id: "mercedes-770k",  name: "Mercedes-Benz 770K Pullman", glb: "limousine", kind: "limo",     elite: true,  len: 5.62, wid: 1.94, h: 1.76, color: 0x14171b, roof: 0x101215, grille: "tall",   whitewall: true,  spare: true },
    { id: "maybach-ds8",    name: "Maybach Zeppelin DS8",       glb: "limousine", kind: "limo",     elite: true,  len: 5.52, wid: 1.90, h: 1.78, color: 0x1a2738, roof: 0x111a25, grille: "tall",   whitewall: true,  spare: true },
    { id: "horch-951",      name: "Horch 951 Pullman",          glb: "limousine", kind: "limo",     elite: true,  len: 5.36, wid: 1.88, h: 1.74, color: 0x4e191f, roof: 0x240f12, grille: "tall",   whitewall: true,  spare: true },
    { id: "horch-853",      name: "Horch 853 Sportcabriolet",   glb: "limousine", kind: "cabrio",   elite: true,  len: 5.14, wid: 1.86, h: 1.50, color: 0x611c22, roof: 0xcabca0, grille: "tall",   whitewall: true,  spare: true },
    { id: "mercedes-540k",  name: "Mercedes-Benz 540K Kurier",  glb: "limousine", kind: "coupe",    elite: true,  len: 5.05, wid: 1.86, h: 1.48, color: 0x6e1a1a, roof: 0x521313, grille: "tall",   whitewall: true,  spare: true },
    { id: "mercedes-300sl", name: "Mercedes-Benz 300SL Coupé",  glb: "sedan",     kind: "stream",   elite: true,  len: 4.54, wid: 1.82, h: 1.38, color: 0x9aa2aa, roof: 0x9aa2aa, grille: "wide",   whitewall: false, spare: false },
    { id: "porsche-356",    name: "Porsche 356 Coupé",          glb: "sedan",     kind: "stream",   elite: true,  len: 4.02, wid: 1.70, h: 1.36, color: 0x1b2e44, roof: 0x1b2e44, grille: "none",   whitewall: false, spare: false },
    { id: "bmw-328",        name: "BMW 328 Coupé",              glb: "sedan",     kind: "roadster", elite: true,  len: 4.05, wid: 1.60, h: 1.40, color: 0xcfc7b4, roof: 0x2b2825, grille: "kidney", whitewall: false, spare: false },
    { id: "bmw-327",        name: "BMW 327 Sport-Coupé",        glb: "sedan",     kind: "coupe",    elite: true,  len: 4.52, wid: 1.66, h: 1.45, color: 0x1c3a32, roof: 0x152a24, grille: "kidney", whitewall: true,  spare: false },
    { id: "bmw-501",        name: "BMW 501 Limousine",          glb: "limousine", kind: "sedan",    elite: true,  len: 4.76, wid: 1.78, h: 1.56, color: 0x283038, roof: 0x283038, grille: "kidney", whitewall: true,  spare: false },
    { id: "audi-front",     name: "Audi / Auto Union 225",      glb: "limousine", kind: "sedan",    elite: true,  len: 4.66, wid: 1.72, h: 1.58, color: 0x3e2d27, roof: 0x2a1f1b, grille: "rings",  whitewall: true,  spare: false },
    { id: "tatra-t87",      name: "Tatra T87 Aerodynamik",      glb: "limousine", kind: "tatra",    elite: true,  len: 4.78, wid: 1.70, h: 1.50, color: 0x23272b, roof: 0x23272b, grille: "none",   whitewall: true,  spare: false },
    { id: "mercedes-170v",  name: "Mercedes-Benz 170V",         glb: "sedan",     kind: "sedan",    elite: false, len: 4.28, wid: 1.62, h: 1.61, color: 0x2a3736, roof: 0x212b2a, grille: "tall",   whitewall: false, spare: false },
    { id: "mercedes-170d",  name: "Mercedes-Benz 170D Taxi",    glb: "sedan",     kind: "sedan",    elite: false, len: 4.30, wid: 1.62, h: 1.62, color: 0x1b1c1a, roof: 0xd4b86c, grille: "tall",   whitewall: false, taxi: true },
    { id: "vw-kaefer",      name: "Volkswagen Käfer",           glb: "sedan",     kind: "beetle",   elite: false, len: 4.06, wid: 1.56, h: 1.50, color: 0x3b4e5b, roof: 0x3b4e5b, grille: "none",   whitewall: false, spare: false },
    { id: "vw-limousine",   name: "Volkswagen Export",          glb: "sedan",     kind: "beetle",   elite: false, len: 4.06, wid: 1.56, h: 1.50, color: 0x7d725a, roof: 0x7d725a, grille: "none",   whitewall: true,  spare: false },
    { id: "opel-kapitaen",  name: "Opel Kapitän",               glb: "limousine", kind: "sedan",    elite: false, len: 4.62, wid: 1.72, h: 1.59, color: 0x3b4a3e, roof: 0x3b4a3e, grille: "wide",   whitewall: true,  spare: false },
    { id: "opel-olympia",   name: "Opel Olympia",               glb: "sedan",     kind: "sedan",    elite: false, len: 4.06, wid: 1.56, h: 1.55, color: 0x5c4034, roof: 0x5c4034, grille: "wide",   whitewall: false, spare: false },
    { id: "dkw-f8",         name: "DKW F8 Meisterklasse",       glb: "sedan",     kind: "coupe",    elite: false, len: 3.96, wid: 1.54, h: 1.49, color: 0x4b5444, roof: 0x252421, grille: "rings",  whitewall: false, spare: false },
    { id: "borgward-hansa", name: "Borgward Hansa 1500",        glb: "sedan",     kind: "sedan",    elite: false, len: 4.45, wid: 1.66, h: 1.53, color: 0x5f322e, roof: 0x5f322e, grille: "wide",   whitewall: false, spare: false },
    { id: "hanomag-rekord", name: "Hanomag Rekord",             glb: "sedan",     kind: "sedan",    elite: false, len: 4.22, wid: 1.58, h: 1.58, color: 0x363f4a, roof: 0x363f4a, grille: "tall",   whitewall: false, spare: false },
    { id: "adler-trumpf",   name: "Adler Trumpf",               glb: "sedan",     kind: "sedan",    elite: false, len: 4.18, wid: 1.58, h: 1.53, color: 0x6f593f, roof: 0xbcae95, grille: "tall",   whitewall: false, spare: false },
    { id: "polizei-wagen",  name: "Polizei Streifenwagen",      glb: "limousine", kind: "sedan",    elite: false, len: 4.56, wid: 1.72, h: 1.60, color: 0x22392e, roof: 0xd5d9d0, grille: "tall",   police: true,     spare: false },
    { id: "lieferwagen",    name: "Lieferwagen Kasten",         glb: null,        kind: "van",      elite: false, len: 4.48, wid: 1.74, h: 1.98, color: 0x3d4750, roof: 0x2f363d, grille: "tall",   whitewall: false, spare: false },
    { id: "pritschenwagen", name: "Pritschenwagen LKW",         glb: null,        kind: "truck",    elite: false, len: 5.65, wid: 2.04, h: 2.36, color: 0x464e3e, roof: 0x343a2e, grille: "tall",   whitewall: false, spare: false },
  ];

  const ELITE_INDICES = FLEET.map((m, i) => (m.elite ? i : -1)).filter((i) => i >= 0);
  const COMMON_INDICES = FLEET.map((m, i) => (!m.elite && m.kind !== "truck" ? i : -1)).filter((i) => i >= 0);

  // Smooth beveled side-profile extrusion (XZ profile extruded along X width!)
  function profileGeometry(pts, width, bevel = 0.11, curveSegments = 20) {
    const shape = new T.Shape();
    pts.forEach(([z, y], i) => {
      if (i === 0) shape.moveTo(z, y);
      else shape.lineTo(z, y);
    });
    shape.closePath();
    const depth = Math.max(0.1, width - bevel * 2);
    const geo = new T.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: bevel > 0.005,
      bevelThickness: bevel,
      bevelSize: bevel * 0.85,
      bevelSegments: 5,
      curveSegments,
    });
    // ExtrudeGeometry extrudes along +Z from 0..depth with X=z_car, Y=y_car.
    // Rotate +90° around Y? Wait: if shape X = car Z, shape Y = car Y, and shape Z = car X:
    // rotateY(-PI/2) sends (x_shape, y_shape, z_shape) -> (-z_shape, y_shape, x_shape)?
    // Let's verify: rotateY(PI/2) maps (x, y, z) -> (z, y, -x).
    // If shape uses (-carZ, carY), then rotateY(PI/2) maps (-carZ, carY, z_ext) -> (z_ext, carY, carZ)!
    geo.translate(0, 0, -depth / 2);
    geo.rotateY(Math.PI / 2);
    // Wait: we passed [carZ, carY], so after rotateY(PI/2), Z becomes -carZ! Let's flip X before rotateY!
    geo.scale(1, 1, -1);
    // Flipping scale(-1) inverts winding; fix triangle winding so normals face outward:
    const pos = geo.attributes.position;
    if (geo.index) {
      const arr = geo.index.array;
      for (let i = 0; i < arr.length; i += 3) {
        const tmp = arr[i + 1]; arr[i + 1] = arr[i + 2]; arr[i + 2] = tmp;
      }
    } else {
      for (let i = 0; i < pos.count; i += 3) {
        for (let k = 0; k < 3; k++) {
          const a = pos.array[(i + 1) * 3 + k];
          pos.array[(i + 1) * 3 + k] = pos.array[(i + 2) * 3 + k];
          pos.array[(i + 2) * 3 + k] = a;
        }
      }
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Spline-smoothed profile points from control vertices [z, y]
  function smoothProfile(ctrl, samples = 36) {
    const pts3 = ctrl.map(([z, y]) => new T.Vector3(z, y, 0));
    const curve = new T.CatmullRomCurve3(pts3, true, "centripetal", 0.35);
    return curve.getPoints(samples).map((v) => [v.x, v.y]);
  }

  function buildProceduralGeometry(spec) {
    const xyz = [], rgb = [], normals = [];
    const paint = spec.color;
    const roofTone = spec.roof;
    const chrome = 0xdad6cc, black = 0x1a1c1e, rubber = 0x171818, glass = 0x2d3e48, glassHi = 0x627c8a;
    const wood = 0x7c5333, tan = 0xc0a378, cream = 0xeee6d2;
    const tr = new T.Object3D(), p = new T.Vector3(), n = new T.Vector3(), nm = new T.Matrix3();
    const tint = new T.Color();
    const RB = window.BerlinLoaders?.RoundedBoxGeometry;

    function fit(geo, color, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, pitch = 0, yaw = 0, roll = 0) {
      tr.position.set(x, y, z);
      tr.scale.set(w, h, d);
      tr.rotation.set(pitch, yaw, roll);
      tr.updateMatrix();
      nm.getNormalMatrix(tr.matrix);
      tint.setHex(color);
      const idx = geo.index;
      const count = idx ? idx.count : geo.attributes.position.count;
      for (let k = 0; k < count; k++) {
        const i = idx ? idx.getX(k) : k;
        p.fromBufferAttribute(geo.attributes.position, i).applyMatrix4(tr.matrix);
        n.fromBufferAttribute(geo.attributes.normal, i).applyMatrix3(nm).normalize();
        xyz.push(p.x, p.y, p.z);
        normals.push(n.x, n.y, n.z);
        rgb.push(tint.r, tint.g, tint.b);
      }
    }

    function fitRound(color, x, y, z, w, h, d, r = 0.12, pitch = 0) {
      if (RB) {
        const g = new RB(w, h, d, 4, Math.min(r, w * 0.45, h * 0.45, d * 0.45));
        fit(g, color, x, y, z, 1, 1, 1, pitch);
        g.dispose();
      } else {
        fit(unitBox, color, x, y, z, w, h, d, pitch);
      }
    }

    const L = spec.len, W = spec.wid, H = spec.h;
    const hl = L / 2, hw = W / 2;
    const axleZ = L * 0.31;
    const wheelR = spec.kind === "truck" ? 0.44 : spec.kind === "van" ? 0.36 : 0.34;
    const wheelW = spec.kind === "truck" ? 0.22 : 0.17;
    const cy = wheelR + 0.03;

    // Dark recessed wheel-arch drums & chassis pan
    fitRound(black, 0, cy + 0.04, 0, W * 0.78, 0.16, L * 0.84, 0.05);
    for (const s of [-1, 1]) {
      for (const z of [-axleZ, axleZ]) {
        // Dark inner wheel well shadow cylinder
        fit(unitWheel, 0x0e1011, s * (hw - wheelW * 0.8), wheelR + 0.02, z, wheelW * 1.15, wheelR * 1.18, wheelR * 1.18);
        // Sculpted rubber tire + rim + chrome hubcap
        fit(unitWheel, rubber, s * (hw - wheelW * 0.48), wheelR, z, wheelW, wheelR, wheelR);
        if (spec.whitewall) {
          fit(unitWheel, cream, s * (hw + 0.005), wheelR, z, 0.022, wheelR * 0.75, wheelR * 0.75);
        }
        fit(unitWheel, paint, s * (hw + 0.015), wheelR, z, 0.025, wheelR * 0.56, wheelR * 0.56);
        fit(unitWheel, chrome, s * (hw + 0.026), wheelR, z, 0.024, wheelR * 0.36, wheelR * 0.36);
        fit(unitBall, chrome, s * (hw + 0.04), wheelR, z, 0.038, wheelR * 0.24, wheelR * 0.24);
      }
      if (spec.spare) {
        fit(unitWheel, paint, s * (hw - 0.01), cy + 0.42, L * 0.14, 0.16, 0.33, 0.33);
        fit(unitBall, chrome, s * (hw + 0.07), cy + 0.42, L * 0.14, 0.04, 0.16, 0.16);
      }
    }

    // Smooth curved chrome bumpers & plates
    for (const s of [-1, 1]) {
      fitRound(chrome, 0, wheelR + 0.03, s * (hl + 0.03), W * 0.94, 0.085, 0.11, 0.035);
      for (const bx of [-hw * 0.52, hw * 0.52]) {
        fitRound(chrome, bx, wheelR + 0.06, s * (hl + 0.07), 0.06, 0.18, 0.07, 0.025);
      }
      fit(unitBox, cream, 0, wheelR + 0.14, s * (hl + 0.065), 0.40, 0.095, 0.02);
    }

    if (spec.kind === "beetle") {
      // Smooth spline-lofted VW Käfer hull + rounded teardrop fenders!
      const hull = profileGeometry(smoothProfile([
        [-hl * 0.94, cy + 0.04],
        [-hl * 0.88, cy + 0.38],
        [-hl * 0.58, cy + 0.84],
        [-hl * 0.18, H - 0.03],
        [hl * 0.14, H - 0.06],
        [hl * 0.38, cy + 0.62],
        [hl * 0.78, cy + 0.46],
        [hl * 0.96, cy + 0.16],
        [hl * 0.84, cy + 0.02],
      ], 44), W * 0.82, 0.16);
      fit(hull, paint);
      hull.dispose();

      // Smooth curved pontoon fenders on each side
      const fender = profileGeometry(smoothProfile([
        [-axleZ - 0.54, cy - 0.02],
        [-axleZ - 0.36, cy + 0.34],
        [-axleZ + 0.24, cy + 0.32],
        [-0.1, cy + 0.08],
        [axleZ - 0.36, cy + 0.32],
        [axleZ + 0.32, cy + 0.36],
        [hl * 0.94, cy + 0.08],
        [axleZ, cy - 0.02],
      ], 36), 0.22, 0.07);
      for (const s of [-1, 1]) {
        fit(fender, paint, s * (hw * 0.80));
        fit(unitBox, black, s * (hw * 0.88), wheelR - 0.03, 0, 0.14, 0.04, L * 0.36);
        fit(unitBall, chrome, s * (hw * 0.72), wheelR + 0.30, hl * 0.84, 0.11, 0.11, 0.13);
        fit(unitBall, 0xfff2c6, s * (hw * 0.72), wheelR + 0.30, hl * 0.90, 0.09, 0.09, 0.04);
        fit(unitBall, 0x9b221a, s * (hw * 0.68), wheelR + 0.26, -hl * 0.88, 0.055, 0.055, 0.04);
      }
      fender.dispose();
      // Flush windows & chrome trim strip
      fitRound(glass, 0, cy + 0.76, 0.22, W * 0.68, 0.32, 0.28, 0.06, -0.52);
      fitRound(glass, 0, cy + 0.78, -0.16, W * 0.75, 0.30, 0.78, 0.08);
      fitRound(glass, 0, cy + 0.72, -0.68, W * 0.56, 0.24, 0.26, 0.06, 0.56);
      fit(unitBox, chrome, 0, cy + 0.52, hl * 0.58, 0.03, 0.025, 0.78, 0.22);
    } else if (spec.kind === "stream" || spec.kind === "tatra") {
      // Smooth aerodynamic fastback coupe (Porsche 356, Mercedes 300SL, Tatra T87)
      const lower = profileGeometry(smoothProfile([
        [-hl * 0.98, cy + 0.08],
        [-hl * 0.92, cy + 0.42],
        [-hl * 0.35, cy + 0.56],
        [hl * 0.38, cy + 0.54],
        [hl * 0.90, cy + 0.40],
        [hl * 0.99, cy + 0.14],
        [hl * 0.82, cy + 0.02],
        [-hl * 0.82, cy + 0.02],
      ], 44), W * 0.98, 0.15);
      fit(lower, paint);
      lower.dispose();

      const greenhouse = profileGeometry(smoothProfile([
        [-hl * 0.82, cy + 0.44],
        [-hl * 0.48, H - 0.14],
        [-hl * 0.08, H - 0.02],
        [hl * 0.16, H - 0.06],
        [hl * 0.36, cy + 0.48],
      ], 32), W * 0.76, 0.13);
      fit(greenhouse, roofTone);
      greenhouse.dispose();

      fitRound(glass, 0, H - 0.24, hl * 0.22, W * 0.68, 0.30, 0.32, 0.06, -0.58);
      fitRound(glassHi, 0, H - 0.23, -hl * 0.10, W * 0.77, 0.26, L * 0.26, 0.06);
      fitRound(glass, 0, H - 0.26, -hl * 0.46, W * 0.58, 0.24, 0.36, 0.06, 0.62);

      if (spec.kind === "tatra") {
        const fin = profileGeometry([
          [-hl * 0.95, cy + 0.34], [-hl * 0.44, H - 0.08], [-hl * 0.24, cy + 0.52], [-hl * 0.88, cy + 0.24]
        ], 0.06, 0.015, 8);
        fit(fin, paint);
        fin.dispose();
        fit(unitBall, chrome, 0, wheelR + 0.30, hl * 0.94, 0.10, 0.10, 0.10);
        fit(unitBall, 0xfff2c6, 0, wheelR + 0.30, hl * 0.99, 0.08, 0.08, 0.04);
      }
      for (const s of [-1, 1]) {
        fit(unitBox, chrome, s * (hw * 0.97), cy + 0.30, 0, 0.025, 0.03, L * 0.76);
        fit(unitBall, chrome, s * (hw * 0.68), wheelR + 0.28, hl * 0.89, 0.11, 0.11, 0.12);
        fit(unitBall, 0xfff2c6, s * (hw * 0.68), wheelR + 0.28, hl * 0.95, 0.085, 0.085, 0.04);
        fit(unitBall, 0x9b221a, s * (hw * 0.66), wheelR + 0.24, -hl * 0.94, 0.055, 0.05, 0.04);
      }
    } else if (spec.kind === "roadster" || spec.kind === "cabrio") {
      // Swooping sculpted 1930s roadster / cabriolet (BMW 328, Horch 853) — NO jagged fender boxes!
      const body = profileGeometry(smoothProfile([
        [-hl * 0.96, cy + 0.12],
        [-hl * 0.82, cy + 0.48],
        [-hl * 0.36, cy + 0.54],
        [-hl * 0.05, cy + 0.50],
        [hl * 0.32, cy + 0.62],
        [hl * 0.88, cy + 0.60],
        [hl * 0.92, cy + 0.10],
        [-hl * 0.75, cy + 0.04],
      ], 40), W * 0.74, 0.12);
      fit(body, paint);
      body.dispose();

      // Smooth flowing 1930s swept-wing fenders!
      const wing = profileGeometry(smoothProfile([
        [-hl * 0.96, cy + 0.06],
        [-axleZ - 0.30, cy + 0.38],
        [-axleZ + 0.28, cy + 0.32],
        [-0.15, cy + 0.06],
        [0.25, cy + 0.08],
        [axleZ - 0.35, cy + 0.42],
        [axleZ + 0.25, cy + 0.46],
        [hl * 0.97, cy + 0.20],
        [hl * 0.82, cy + 0.04],
        [0, cy - 0.01],
      ], 44), 0.26, 0.08);
      for (const s of [-1, 1]) {
        fit(wing, paint, s * (hw * 0.78));
        fit(unitBox, chrome, s * (hw * 0.93), cy + 0.03, -0.05, 0.03, 0.03, L * 0.36);
        fit(unitBall, chrome, s * (hw * 0.64), wheelR + 0.42, hl * 0.88, 0.13, 0.13, 0.17);
        fit(unitBall, 0xfff2c6, s * (hw * 0.64), wheelR + 0.42, hl * 0.96, 0.105, 0.105, 0.04);
        fit(unitBall, 0x9b221a, s * (hw * 0.68), wheelR + 0.28, -hl * 0.93, 0.055, 0.055, 0.04);
      }
      wing.dispose();

      // Leather cockpit, steering wheel, raked chrome-framed windscreen & folded soft top
      fitRound(tan, 0, cy + 0.46, -L * 0.12, W * 0.66, 0.26, L * 0.28, 0.06);
      fitRound(0x523522, 0, cy + 0.56, -L * 0.23, W * 0.64, 0.24, 0.16, 0.05);
      fitRound(glassHi, 0, cy + 0.74, L * 0.06, W * 0.66, 0.30, 0.05, 0.02, -0.38);
      fitRound(chrome, 0, cy + 0.89, L * 0.03, W * 0.68, 0.035, 0.05, 0.015, -0.38);
      if (spec.kind === "cabrio") {
        fitRound(roofTone, 0, cy + 0.64, -L * 0.30, W * 0.70, 0.24, 0.48, 0.11);
      }
    } else if (spec.kind === "van") {
      // Smooth rounded 1940s/1950s Lieferwagen panel van
      fitRound(paint, 0, cy + 0.76, -L * 0.12, W * 0.92, 1.34, L * 0.68, 0.18);
      fitRound(roofTone, 0, cy + 1.44, -L * 0.12, W * 0.86, 0.16, L * 0.64, 0.08);
      fitRound(paint, 0, cy + 0.38, L * 0.30, W * 0.78, 0.62, L * 0.32, 0.14);
      fitRound(glass, 0, cy + 0.96, L * 0.22, W * 0.78, 0.40, 0.10, 0.04, -0.18);
      fit(unitBox, cream, 0, cy + 0.84, -L * 0.14, W * 0.93, 0.28, L * 0.48);
      for (const s of [-1, 1]) {
        fitRound(paint, s * (hw * 0.78), wheelR + 0.12, axleZ, 0.26, 0.34, 0.76, 0.12);
        fit(unitBall, chrome, s * (hw * 0.66), wheelR + 0.34, hl * 0.88, 0.115, 0.115, 0.13);
        fit(unitBall, 0xfff2c6, s * (hw * 0.66), wheelR + 0.34, hl * 0.95, 0.09, 0.09, 0.04);
      }
    } else if (spec.kind === "truck") {
      // Rounded cab flatbed truck (Opel Blitz / Mercedes L3000 style)
      fitRound(paint, 0, cy + 0.46, L * 0.32, W * 0.72, 0.68, L * 0.26, 0.14);
      fitRound(paint, 0, cy + 0.88, L * 0.12, W * 0.86, 1.24, 1.32, 0.16);
      fitRound(glass, 0, cy + 1.10, L * 0.23, W * 0.76, 0.42, 0.08, 0.03, -0.12);
      fit(unitBox, wood, 0, cy + 0.34, -L * 0.20, W * 0.98, 0.14, L * 0.56);
      for (const s of [-1, 1]) {
        fit(unitBox, wood, s * (hw * 0.94), cy + 0.66, -L * 0.20, 0.07, 0.52, L * 0.56);
        fitRound(0x3a3f34, s * (hw * 0.78), wheelR + 0.16, axleZ, 0.30, 0.38, 0.86, 0.14);
        fit(unitBall, chrome, s * (hw * 0.66), wheelR + 0.38, hl * 0.90, 0.12, 0.12, 0.13);
        fit(unitBall, 0xfff2c6, s * (hw * 0.66), wheelR + 0.38, hl * 0.97, 0.095, 0.095, 0.04);
      }
      fit(unitBox, wood, 0, cy + 0.66, -L * 0.47, W * 0.98, 0.52, 0.07);
      fitRound(0x7c7662, 0, cy + 1.12, -L * 0.20, W * 0.92, 0.96, L * 0.54, 0.28);
    } else {
      // Smooth beveled pre-GLB fallback sedan (until async GLB finishes in ~50ms)
      const body = profileGeometry(smoothProfile([
        [-hl * 0.96, cy + 0.10],
        [-hl * 0.84, cy + 0.54],
        [-hl * 0.62, H - 0.12],
        [-hl * 0.08, H - 0.03],
        [hl * 0.16, H - 0.06],
        [hl * 0.30, cy + 0.58],
        [hl * 0.90, cy + 0.56],
        [hl * 0.94, cy + 0.08],
      ], 40), W * 0.78, 0.13);
      fit(body, paint);
      body.dispose();
      fitRound(glass, 0, H - 0.30, -L * 0.12, W * 0.80, 0.38, L * 0.40, 0.08);
    }

    // Signature grilles
    if (spec.grille === "tall") {
      fitRound(chrome, 0, wheelR + 0.38, hl * 0.94, W * 0.34, 0.62, 0.10, 0.04);
      fit(unitBox, black, 0, wheelR + 0.38, hl * 0.97, W * 0.28, 0.54, 0.03);
      for (let i = -4; i <= 4; i++) {
        fit(unitBox, chrome, i * (W * 0.03), wheelR + 0.38, hl * 0.985, 0.013, 0.52, 0.018);
      }
      fit(unitBall, chrome, 0, wheelR + 0.72, hl * 0.93, 0.035, 0.065, 0.045);
    } else if (spec.grille === "kidney") {
      for (const s of [-1, 1]) {
        fitRound(chrome, s * 0.12, wheelR + 0.35, hl * 0.95, 0.18, 0.50, 0.07, 0.04);
        fit(unitBox, black, s * 0.12, wheelR + 0.35, hl * 0.975, 0.13, 0.43, 0.02);
      }
    } else if (spec.grille === "wide") {
      fitRound(chrome, 0, wheelR + 0.24, hl * 0.95, W * 0.56, 0.24, 0.07, 0.035);
      for (let i = -2; i <= 2; i++) {
        fit(unitBox, black, 0, wheelR + 0.24 + i * 0.04, hl * 0.975, W * 0.50, 0.018, 0.02);
      }
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    geometry.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    geometry.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
    geometry.computeBoundingSphere();
    return geometry;
  }

  // Re-tint the 19k-tri GLB diffuse map on an offscreen canvas while keeping
  // chrome, glass, tires, lamps, ORM map, and normal map completely intact!
  function buildGlbVariant(idx, spec, template, illuminate) {
    const baseGeo = template.geometry.clone();
    baseGeo.computeBoundingBox();
    const s = baseGeo.boundingBox.getSize(new T.Vector3());
    baseGeo.scale(spec.wid / s.x, spec.h / s.y, spec.len / s.z);
    baseGeo.computeBoundingSphere();

    const baseMat = template.material;
    const img = baseMat.map?.image;
    let map = baseMat.map;
    if (img && img.width) {
      const canvas = document.createElement("canvas");
      // 512x512 diffuse re-tint runs ~12x faster while normalMap & roughnessMap stay full-res!
      const cw = Math.min(512, img.width), ch = Math.min(512, img.height);
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, cw, ch);
      const data = ctx.getImageData(0, 0, cw, ch);
      const px = data.data;
      const target = new T.Color(spec.color);
      const roofCol = new T.Color(spec.roof);
      const twoTone = spec.color !== spec.roof;
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sat = max > 0.01 ? (max - min) / max : 0;
        // Preserve bright chrome/headlamps (lum > 0.72 & low sat) and black tires/rubber (lum < 0.09)
        if ((lum > 0.70 && sat < 0.16) || lum < 0.075) continue;
        // Tint painted body panels smoothly according to local shading luminance
        const c = twoTone && (i / 4) % canvas.width > canvas.width * 0.62 ? roofCol : target;
        const shade = Math.min(1.55, Math.max(0.28, lum * 2.15));
        const blend = sat > 0.12 ? 0.88 : 0.74;
        px[i]     = Math.min(255, Math.round((r * (1 - blend) + c.r * shade * blend) * 255));
        px[i + 1] = Math.min(255, Math.round((g * (1 - blend) + c.g * shade * blend) * 255));
        px[i + 2] = Math.min(255, Math.round((b * (1 - blend) + c.b * shade * blend) * 255));
      }
      ctx.putImageData(data, 0, 0);
      map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      map.flipY = baseMat.map.flipY;
      map.anisotropy = 4;
    }
    const mat = baseMat.clone();
    mat.map = map;
    mat.metalness = 0.52;
    mat.roughness = 0.38;
    mat.userData = { envBoost: 0.25 };
    illuminate?.(mat);
    geoCache.set(idx, baseGeo);
    matCache.set(idx, mat);
  }

  function onTemplateLoaded(name, obj, scene, illuminate) {
    glbTemplates[name] = obj;
    illuminate?.(enamel);
    FLEET.forEach((spec, idx) => {
      if (spec.glb === name && ["limo","sedan"].includes(spec.kind)) buildGlbVariant(idx, spec, obj, illuminate);
    });
    scene?.traverse((o) => {
      const idx = o.userData?.fleetIndex;
      if (idx !== undefined && FLEET[idx]?.glb === name) {
        o.geometry = vehicleGeometry(idx);
        o.material = o.userData.fadeable ? vehicleFadeMaterial(idx, o) : vehicleMaterial(idx);
      }
    });
  }

  function vehicleGeometry(index) {
    const idx = ((index % FLEET.length) + FLEET.length) % FLEET.length;
    if (!geoCache.has(idx)) geoCache.set(idx, buildProceduralGeometry(FLEET[idx]));
    return geoCache.get(idx);
  }

  function vehicleMaterial(index) {
    const idx = ((index % FLEET.length) + FLEET.length) % FLEET.length;
    return matCache.get(idx) || enamel;
  }

  function vehicleFadeMaterial(index, mesh) {
    const idx = ((index % FLEET.length) + FLEET.length) % FLEET.length;
    const base = vehicleMaterial(idx);
    mesh.userData.fadeMats ||= new Map();
    if (!mesh.userData.fadeMats.has(base)) {
      const m = base.clone();
      m.transparent = true;
      window.BERLIN_ASSETS?.illuminate?.(m);
      mesh.userData.fadeMats.set(base, m);
    }
    return mesh.userData.fadeMats.get(base);
  }

  function makeVehicle(index, x = 0, z = 0, angle = 0, ground = 0.293) {
    const idx = ((index % FLEET.length) + FLEET.length) % FLEET.length;
    const spec = FLEET[idx];
    const mesh = new T.Mesh(vehicleGeometry(idx), vehicleMaterial(idx));
    mesh.name = spec.name;
    mesh.userData.fleetIndex = idx;
    mesh.userData.elite = spec.elite;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.position.set(x, ground, z);
    mesh.rotation.y = angle;
    return mesh;
  }

  function makeEliteVehicle(seed, x = 0, z = 0, angle = 0, ground = 0.293) {
    const idx = ELITE_INDICES[Math.abs(Math.floor(seed)) % ELITE_INDICES.length];
    return makeVehicle(idx, x, z, angle, ground);
  }

  // Curved Büssing D2U double-decker omnibus (Berlin BVG 1950s)
  function buildOmnibus(m, variant = 0) {
    const low=variant===2;
    const yellow = variant === 1 ? 0xdfc178 : 0xe8cc84;
    const cream = 0xf7f1dc;
    const stripe = variant === 1 ? 0x204038 : 0x8b2820;
    const iron = 0x2a2f30, dark = 0x1a1d1f, glass = 0x465c66, glassHi = 0x859da6;
    const chrome = 0xdad6cc, seat = 0x5d3d30, amber = 0xe27e22, red = 0x9c2820, linen = 0xfff4d6;
    const round = (tone, x, y, z, w, h, d, r) => {
      const geo = new window.BerlinLoaders.RoundedBoxGeometry(w, h, d, 3, r);
      m.add(geo, tone, x, y, z);
      geo.dispose();
    };
    const pi = Math.PI;
    m.box(dark, 0, 0.48, 0, 2.22, 0.44, 9.85);
    round(yellow, 0, 1.56, -0.04, 2.48, 2.18, 9.96, 0.24);
    if(!low)round(yellow, 0, 3.04, -0.04, 2.44, 1.48, 9.88, 0.30);
    round(cream, 0, low?2.77:3.88, -0.04, 2.38, 0.48, 9.68, 0.26);
    round(cream, 0, low?2.93:4.08, -0.04, 2.02, 0.22, 9.20, 0.14);
    round(yellow,0,1.01,4.86,2.28,.92,.56,.22);
    if(low){
      round(stripe,0,.837,-.04,2.493,.71,9.956,.23);
      for(const z of [-2.7,.1,2.9])round(iron,0,3.072,z,1.04,.115,1.09,.04);
    }
    round(cream, 0, 2.46, 4.78, 2.36, 0.28, 0.32, 0.10);
    for (const [y, c, h] of [[0.56, dark, 0.08], [1.06, chrome, 0.055], [2.42, stripe, 0.10], [2.52, chrome, 0.045], [low?2.69:3.74, chrome, 0.045]]) {
      m.box(c, 0, y, -0.04, 2.51, h, 9.98);
    }
    m.box(dark, 0, 0.98, 5.14, 1.06, 0.72, 0.06);
    for (let i = -6; i <= 6; i++) m.box(chrome, i * 0.072, 0.98, 5.17, 0.02, 0.66, 0.03);
    round(dark, 0, 2.52, 4.92, 2.18, 0.46, 0.14, 0.05);
    for (const s of [-1, 1]) {
      for (const [deck, y] of [[0, 1.72], [1, 3.24]]) {
        if(low&&deck)continue;
        const count = deck === 0 ? 7 : 8;
        const step = deck === 0 ? 1.14 : 1.12;
        const z0 = deck === 0 ? 0.40 : -0.04;
        for (let j = 0; j < count; j++) {
          const z = z0 + (j - (count - 1) / 2) * step;
          m.box(iron, s * 1.24, y, z, 0.05, 0.96, step - 0.11);
          m.box(glass, s * 1.26, y, z, 0.03, 0.86, step - 0.20);
          m.box(glassHi, s * 1.27, y + 0.24, z, 0.015, 0.22, step - 0.22);
          m.box(chrome, s * 1.27, y + 0.14, z, 0.02, 0.035, step - 0.16);
          m.box(seat,s*1.28,y-.365,z,.012,.09,step-.23);
          if ((j + deck * 3) % 2 === 0) {
            m.oval(0x3a4044, s * 1.287, y - 0.207, z + 0.05, 0.009, 0.176, 0.176);
            m.oval(0x252b27,s*1.294,y+.056,z+.03,.016,.051,.096);
            m.oval(0x947058, s * 1.29, y - 0.008, z + 0.05, 0.012, 0.107, 0.08);
          }
        }
      }
      for (const [dir, zf] of [[1, 4.96], [-1, -5.045]]) {
        for (const [deck, y] of [[0, 1.78], [1, 3.24]]) {
          if(low&&deck)continue;
          m.box(iron, s * 0.56, y, zf, 1.08, 0.96, 0.05);
          m.box(glass, s * 0.56, y, zf + dir * 0.02, 0.98, 0.84, 0.03);
          m.box(glassHi, s * 0.56, y + 0.24, zf + dir * 0.03, 0.94, 0.22, 0.015);
          if (deck === 0 && dir > 0) m.rod(iron, [s * 0.24, 1.38, 5.014], [s * 0.72, 1.74, 5.014], 0.018);
        }
      }
      for (const z of [-3.08, 3.12]) {
        m.rod(dark, [s * 0.98, 0.52, z], [s * 1.29, 0.52, z], 0.52, 24);
        m.rod(0x585a54, [s * 1.28, 0.52, z], [s * 1.30, 0.52, z], 0.29, 20);
        m.rod(chrome, [s * 1.30, 0.52, z], [s * 1.33, 0.52, z], 0.16, 16);
        for(let i=0;i<8;i++){
          const a=i*pi/4;
          m.oval(iron,s*1.333,.52+.113*Math.cos(a),z+.113*Math.sin(a),.013,.018,.018);
        }
        m.oval(0x282926, s * 1.33, 0.52, z, 0.02, 0.07, 0.07);
      }
      m.box(chrome, 0, 0.42, s * 5.09, 2.48, 0.14, 0.12);
      m.rod(chrome,[s*.88,.92,5.08],[s*.88,.92,5.17],.16,18);
      for(let j=0;j<7;j++)m.box(iron,s*1.253,.705+j*.058,-1.47,.038,.023,1.04);
      for(let j=-1;j<=1;j++)m.oval(amber,s*1.265,.75,j*3.91,.041,.046,.078);
      m.oval(linen, s * 0.88, 0.92, 5.18, 0.12, 0.12, 0.05);
      m.oval(amber, s * 1.08, 1.12, 5.04, 0.05, 0.05, 0.04);
      m.oval(red, s * 0.92, 0.82, -5.06, 0.075, 0.075, 0.04);
      m.rod(chrome, [s * 1.12, 2.18, 4.92], [s * 1.36, 2.08, 4.82], 0.018);
      m.box(iron, s * 1.36, 1.94, 4.82, 0.16, 0.28, 0.05);
    }
    m.box(dark,-1.254,1.385,-4.14,.067,2.07,1.24);
    for(const leaf of [-1,1]){
      const door=window.BERLIN_STREET.bake(m.group,part=>{
        part.box(iron,0,1.381,0,.038,2.036,.57);
        part.box(yellow,-.021,1.374,0,.039,1.95,.524);
        part.box(glass,-.051,1.737,0,.033,1.056,.432);
        part.box(glassHi,-.061,2.114,0,.025,.134,.396);
        part.box(stripe,-.062,.764,0,.032,.347,.43);
        part.rod(chrome,[-.101,.945,leaf*.18],[-.101,1.46,leaf*.18],.021,8);
      });
      door.userData.leaf=leaf;
      door.position.set(-1.309,0,-4.14+leaf*.292);
    }
    for (let j = 0; j < 3; j++) m.box(0x88816c, -1.29, 0.36 + j * 0.16, -4.18, 0.08, 0.06, 1.30);
    m.cyl(0xc8a454,-1.311,1.38,-4.795,.028,.028,1.72,12);
    const sign = window.BERLIN_STREET.sign;
    sign(m.group, variant === 1 ? "B · V  418" : "B · V  725", 0, 0.44, 5.17, 0.68, 0.16, "#eee9d6", "#222421");
    sign(m.group, ["12   STADTMITTE","29   ZOO · MITTE","46   SÜDBAHNHOF"][variant], 0, 2.52, 5.01, 2.08, 0.38, "#161d1a", "#ffeec9");
    const line=["12","29","46"][variant];
    sign(m.group,line,0,2.44,-5.095,.74,.428,"#1d2224","#fff0c8",pi);
    for(const k of [-1,1]){
      sign(m.group,line,k*1.312,2.445,3.69,.75,.393,"#1d2224","#fff0c8",k*pi/2);
      sign(m.group,low?"BVG  312":"BVG  7"+line,k*1.282,.88,1.08,1.04,.238,"#e7c780","#49371d",k*pi/2);
    }
    sign(m.group, variant === 1 ? "SCHULTHEISS   BIER" : "BERLINER   KAFFEE", -1.308, 2.46, -0.04, 5.4, 0.42, variant === 1 ? "#1f3e34" : "#7d2e24", "#ffedca", -pi / 2);
    sign(m.group, variant === 1 ? "SCHULTHEISS   BIER" : "BERLINER   KAFFEE", 1.308, 2.46, -0.04, 5.4, 0.42, variant === 1 ? "#1f3e34" : "#7d2e24", "#ffedca", pi / 2);
  }

  window.BERLIN_VEHICLES = {
    FLEET,
    ELITE_INDICES,
    COMMON_INDICES,
    makeVehicle,
    makeEliteVehicle,
    vehicleGeometry,
    vehicleMaterial,
    vehicleFadeMaterial,
    onTemplateLoaded,
    buildOmnibus,
  };
})();
