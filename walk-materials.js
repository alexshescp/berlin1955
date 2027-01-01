/* Repeating material maps drawn at building scale. All textures are local. */
(function () {
  const T = window.THREE;
  if (!T) return;

  function randomFrom(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function texture(width, height, paint, repeat = true) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    paint(canvas.getContext("2d"), width, height);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    if (repeat) map.wrapS = map.wrapT = T.RepeatWrapping;
    map.anisotropy = 8;
    return map;
  }

  function grain(ctx, width, height, seed, amount) {
    const image = ctx.getImageData(0, 0, width, height);
    const next = randomFrom(seed);
    for (let i = 0; i < image.data.length; i += 4) {
      const n = (next() + next() + next() - 1.5) * amount;
      image.data[i] += n;
      image.data[i + 1] += n;
      image.data[i + 2] += n;
    }
    ctx.putImageData(image, 0, 0);
  }

  function surface(type) {
    return texture(256, 256, (ctx, w, h) => {
      const random = randomFrom(w + type.length);
      ctx.fillStyle =
        type === "roof" ? "#bcbab4" : type === "brick" ? "#aaaaa3" : "#dfded8";
      ctx.fillRect(0, 0, w, h);
      if (
        type === "stone" ||
        type === "brick" ||
        type === "paving" ||
        type === "roof"
      ) {
        const [width, height] = {
          stone: [128, 64],
          brick: [64, 21.3333],
          paving: [64, 64],
          roof: [32, 16],
        }[type];
        for (let row = 0; row < Math.round(h / height); row++) {
          const stagger = type === "paving" ? 0 : ((row % 2) * width) / 2;
          for (let x = stagger - width; x < w; x += width) {
            const v = (type === "brick" ? 190 : 223) + random() * 22;
            ctx.fillStyle = `rgb(${v},${v},${v - 3})`;
            ctx.fillRect(x, row * height, width - 1.2, height - 1);
            ctx.fillStyle = "rgba(255,255,255,.13)";
            ctx.fillRect(x + 1, row * height + 1, width - 2, 1);
          }
        }
      }
      grain(ctx,w,h,1939,type==="asphalt"?54:type==="ground"?26:31);
    });
  }

  const shopSigns = [
    ["BÄCKEREI", "#2b1d14", "#eddcb8", "#8b3226"],
    ["APOTHEKE", "#182d24", "#e8ebd8", "#26543f"],
    ["BUCHHANDLUNG", "#1f2630", "#ece2c8", "#324960"],
    ["KONDITOREI", "#3b2219", "#f4e6c9", "#7b3f2a"],
    ["KOLONIALWAREN", "#233329", "#efe4c6", "#355842"],
    ["HERRENMODEN", "#20242a", "#e8e2d2", "#3e4856"],
    ["OPTIK · UHREN", "#1c2224", "#eee7d4", "#2c4c54"],
    ["DELIKATESSEN", "#3d1d1d", "#f3e5c8", "#7d2828"],
    ["TABAKWAREN", "#2d231a", "#ead9b7", "#69482c"],
    ["DROGERIE", "#1d3130", "#eae8d5", "#2d5855"],
  ];

  function bay(brickwork, ground, variant) {
    return texture(128, 160, (ctx, w, h) => {
      ctx.fillStyle = brickwork ? "#d9d4cd" : "#f2eee6";
      ctx.fillRect(0, 0, w, h);
      if (brickwork || ground) {
        ctx.strokeStyle = brickwork
          ? "rgba(65,49,42,.35)"
          : "rgba(65,63,59,.18)";
        ctx.lineWidth = 1;
        const step = brickwork ? 8 : 22;
        for (let y = step, i = 0; y < h; y += step, i++) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.moveTo(i % 2 ? 40 : 88, y - step);
          ctx.lineTo(i % 2 ? 40 : 88, y);
          ctx.stroke();
        }
      }
      // 1930s Berlin ground-floor storefronts (Schaufenster) & arched courtyard portals
      if (ground && variant % 4 !== 0) {
        if (variant % 4 === 3) {
          // Classic Berlin arched house/courtyard portal (Hausdurchfahrt)
          ctx.fillStyle = "rgba(58,54,49,.24)";
          ctx.fillRect(0, h - 18, w, 18);
          ctx.fillStyle = "#b5aca0";
          ctx.fillRect(22, 34, 84, 126);
          ctx.beginPath();
          ctx.arc(64, 52, 42, Math.PI, 0);
          ctx.fill();
          ctx.fillStyle = "#3c322a";
          ctx.fillRect(28, 44, 72, 116);
          ctx.beginPath();
          ctx.arc(64, 54, 36, Math.PI, 0);
          ctx.fill();
          // Glazed fanlight & panelled timber double doors
          ctx.fillStyle = "#566870";
          ctx.beginPath();
          ctx.arc(64, 54, 31, Math.PI, 0);
          ctx.fill();
          ctx.strokeStyle = "#d8d0c0";
          ctx.lineWidth = 2;
          for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
            ctx.beginPath();
            ctx.moveTo(64, 54);
            ctx.lineTo(64 + Math.sin(a) * 31, 54 - Math.cos(a) * 31);
            ctx.stroke();
          }
          ctx.fillStyle = "#4d3c30";
          ctx.fillRect(32, 58, 30, 98);
          ctx.fillRect(66, 58, 30, 98);
          ctx.strokeStyle = "#292019";
          ctx.lineWidth = 2;
          for (const dx of [36, 70]) {
            ctx.strokeRect(dx, 66, 22, 36);
            ctx.strokeRect(dx, 110, 22, 38);
          }
          ctx.fillStyle = "#cbb06a";
          ctx.fillRect(58, 102, 3, 9);
          ctx.fillRect(67, 102, 3, 9);
          grain(ctx, w, h, 57 + variant, 14);
          return;
        }
        // 1930s Shopfront with fascia sign, striped awning & warm illuminated display window
        const [label, signBg, signFg, awningCol] = shopSigns[variant % shopSigns.length];
        // Stone plinth & dark granite stallriser
        ctx.fillStyle = "#47433e";
        ctx.fillRect(0, h - 22, w, 22);
        ctx.fillStyle = "#8e867a";
        ctx.fillRect(6, 18, 116, 138);
        // Fascia signboard
        ctx.fillStyle = signBg;
        ctx.fillRect(9, 20, 110, 19);
        ctx.strokeStyle = "#c5a86a";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(11, 22, 106, 15);
        ctx.fillStyle = signFg;
        ctx.font = "bold 11px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(label, 64, 33, 100);
        // Striped canvas awning casting a soft shadow
        for (let s = 0; s < 10; s++) {
          ctx.fillStyle = s % 2 === 0 ? awningCol : "#efe6cf";
          ctx.fillRect(8 + s * 11.2, 40, 11.3, 13);
        }
        ctx.fillStyle = "rgba(20,16,14,.32)";
        ctx.fillRect(10, 53, 108, 6);
        // Warm illuminated shop vitrine + side glazed shop door
        const vitrine = ctx.createLinearGradient(0, 56, 0, 136);
        vitrine.addColorStop(0, "#47565c");
        vitrine.addColorStop(0.45, "#7c7259");
        vitrine.addColorStop(1, "#b39460");
        ctx.fillStyle = vitrine;
        ctx.fillRect(13, 56, 72, 80);
        // Display goods silhouettes inside shop window
        ctx.fillStyle = "#dfd2b2";
        ctx.fillRect(17, 118, 64, 15);
        for (let g = 0; g < 4; g++) {
          ctx.fillStyle = g % 2 ? "#593b2b" : "#2e3c43";
          ctx.fillRect(21 + g * 15, 96 + (g % 2) * 5, 10, 22 - (g % 2) * 5);
        }
        // Glazed reflection streak
        ctx.fillStyle = "rgba(245,248,242,.18)";
        ctx.beginPath();
        ctx.moveTo(18, 58); ctx.lineTo(34, 58); ctx.lineTo(22, 132); ctx.lineTo(14, 132);
        ctx.closePath(); ctx.fill();
        // Shop door on right
        ctx.fillStyle = "#453326";
        ctx.fillRect(89, 56, 26, 98);
        ctx.fillStyle = "#5c6d73";
        ctx.fillRect(93, 62, 18, 54);
        ctx.strokeStyle = "#c9ab6b";
        ctx.lineWidth = 2;
        ctx.strokeRect(13, 56, 72, 80);
        ctx.fillStyle = "#d4b46a";
        ctx.fillRect(91, 106, 3, 10);
        grain(ctx, w, h, 71 + variant, 13);
        return;
      }
      const top = 40;
      const windowWidth = ground ? 62 : 54;
      const opening = (w - windowWidth) / 2;
      ctx.fillStyle = brickwork ? "#b1a99c" : "#d2ccc0";
      ctx.fillRect(opening - 5, top - 5, windowWidth + 10, 87);
      const glazing = ctx.createLinearGradient(0, top, 0, top + 77);
      glazing.addColorStop(0, "#394952");
      glazing.addColorStop(0.54, "#53646c");
      glazing.addColorStop(1, "#31383a");
      ctx.fillStyle = glazing;
      ctx.fillRect(opening, top, windowWidth, 77);
      ctx.fillStyle = "rgba(236,243,235,.10)";
      ctx.fillRect(opening + 3, top + 3, windowWidth - 6, 8);
      // Rolling blinds, reflections and recessed painted timber surrounds.
      ctx.fillStyle = "rgba(146,191,222,"+(.11+.07*(variant%5))+")";
      ctx.fillRect(opening,top,windowWidth,77);
      if(variant%4===0) {
        const height=11+variant*2;
        ctx.fillStyle="#bcb8a8";
        ctx.fillRect(opening,top,windowWidth,height);
        ctx.fillStyle="rgba(90,81,69,.31)";
        for(let t=0;t<height;t+=4) ctx.fillRect(opening,top+t,windowWidth,1);
      }
      ctx.fillStyle="rgba(31,28,26,.42)";
      ctx.fillRect(opening,top,windowWidth,5);
      ctx.fillRect(opening,top,4,77);
      ctx.strokeStyle="#f1eee0";
      ctx.lineWidth=2.3;
      ctx.strokeRect(opening+2,top+2,windowWidth-4,73);
      ctx.fillStyle = "#e7e4dc";
      if(brickwork) {
        ctx.fillRect(opening,top+49,windowWidth,2);
        for(const t of [.25,.75]) ctx.fillRect(opening+windowWidth*t-1,top,1.8,77);
      }
      ctx.fillRect(w / 2 - 1, top, 2, 77);
      ctx.fillRect(opening, top + 24, windowWidth, 2);
      ctx.fillStyle = "#e3ddcf";
      ctx.fillRect(opening - 8, 118, windowWidth + 16, 5);
      if (ground) {
        ctx.fillStyle = "rgba(67,63,61,.19)";
        ctx.fillRect(0, h - 15, w, 15);
      }
      grain(ctx, w, h, ground ? 41 : 31, 15);
    });
  }

  function facade(brick,ground) {
    const atlas=texture(512,640,ctx=>{
      for(let i=0;i<16;i++){
        const tile=bay(brick,ground,(i*7)%16);
        ctx.drawImage(tile.image,(i%4)*128,Math.floor(i/4)*160);
        tile.dispose();
      }
    });
    atlas.repeat.set(.25,.25);
    return atlas;
  }

  const crown=texture(256,256,ctx=>{
    const random=randomFrom(481);
    ctx.fillStyle="#969984";
    ctx.fillRect(0,0,256,256);
    for(let i=0;i<4200;i++) {
      const light=32+random()*66;
      ctx.fillStyle="hsl(72,14%,"+light+"%)";
      ctx.beginPath();
      ctx.ellipse(random()*256,random()*256,2+random()*4,2+random()*7,random()*Math.PI,0,2*Math.PI);
      ctx.fill();
    }
  });

  const maps = new Map();
  function getMap(type) {
    if (!maps.has(type)) {
      maps.set(
        type,
        {
          "plaster-wall": () => facade(false, false),
          "plaster-base": () => facade(false, true),
          "brick-wall": () => facade(true, false),
          "brick-base": () => facade(true, true),
        }[type]?.() || surface(type),
      );
    }
    return maps.get(type);
  }

  // Diffuse and OpenGL normal maps share the same world-space UV grid.
  // Keep the procedural finish until both images have decoded, including offline.
  const scans = {
    ashlar: ["white_plaster_02",2.18,.21],
    clinker: ["red_brick_03",2.72,.44],
    plaster: ["white_plaster_02",2.19,.24],
    paving: ["pavement_01", 2.45, .55],
    setts: ["cobblestone_pavement", 2.5, .82],
    grass: ["leafy_grass", 2.2, .75],
    lawn: ["leafy_grass", 1.65, .56],
    asphalt: ["clean_asphalt", 4.2, .68],
  };
  const loads = new Map();
  function installScan(material,type) {
    const [name,gain,depth] = scans[type];
    const sources = window.BERLIN_SURFACES?.[name];
    if (!sources) return;
    if (!loads.has(name)) {
      const loader = new T.TextureLoader();
      loads.set(name, Promise.all(sources.map(async (url,index) => {
        const map = await loader.loadAsync(url);
        map.wrapS = map.wrapT = T.RepeatWrapping;
        map.colorSpace = index ? T.NoColorSpace : T.SRGBColorSpace;
        map.anisotropy = 8;
        map.minFilter=T.LinearMipmapLinearFilter;
        map.name = name + (index ? " normal" : " diffuse");
        return map;
      })));
    }
    loads.get(name).then(([map,normalMap]) => {
      material.map = map;
      material.normalMap = normalMap;
      material.normalScale.setScalar(depth);
      material.color.multiplyScalar(gain);
      material.needsUpdate = true;
      window.dispatchEvent(new Event("berlin-material"));
    }).catch(() => { /* Keep the local procedural fallback. */ });
  }

  function finish(type, tint, vertexColors = false) {
    const material = new T.MeshStandardMaterial({
      color: tint,
      vertexColors,
      map: getMap(type),
      roughness: 0.88,
    });
    material.userData.surface=type;
    if (scans[type]) installScan(material,type);
    if(type==="ashlar") {
      material.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec2 course = vMapUv * vec2(3.0,6.0);
          course.x += mod(floor(course.y),2.0)*.5;
          vec2 joint = abs(fract(course+.5)-.5);
          vec2 px = max(fwidth(course), vec2(.001));
          vec2 seam = 1.-smoothstep(vec2(.0015),vec2(.004)+px*.62,joint);
          diffuseColor.rgb *= 1.-.27*max(seam.x,seam.y)*(1.-smoothstep(.055,.36,max(px.x,px.y)));
        `);
      };
    }
    return material;
  }

  function sky() {
    const material = new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
      fog: false,
      uniforms: {
        horizon: { value: new T.Color(0xe2e7e8) },
        zenith: { value: new T.Color(0x87a9c5) },
        highCloud: { value: new T.Color(0xf7f7f1) },
      },
      vertexShader: `
        varying vec3 skyDirection;
        void main() {
          skyDirection = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        varying vec3 skyDirection;
        uniform vec3 horizon;
        uniform vec3 zenith;
        uniform vec3 highCloud;
        float randomAt(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 cell = floor(p);
          vec2 f = fract(p);
          f = f * f * (3. - 2. * f);
          return mix(mix(randomAt(cell), randomAt(cell + vec2(1., 0.)), f.x),
            mix(randomAt(cell + vec2(0., 1.)), randomAt(cell + 1.), f.x), f.y);
        }
        void main() {
          vec3 d = normalize(skyDirection);
          float angle = max(d.y, 0.);
          vec3 color = mix(horizon, zenith, smoothstep(0., .83, angle));
          vec2 p = d.xz / (angle + .25) * 4.5;
          float cloud = noise(p) * .55 + noise(p * 2.17 + 3.) * .25
            + noise(p * 4.31 - 1.) * .13 + noise(p * 8.67) * .07;
          color = mix(color, highCloud, smoothstep(.54, .77, cloud) * smoothstep(.01, .16, angle) * .76);
          gl_FragColor = vec4(color, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const dome = new T.Mesh(new T.SphereGeometry(13500, 32, 16), material);
    dome.renderOrder = -10;
    dome.frustumCulled = false;
    return dome;
  }

  window.BERLIN_MATERIALS = { finish, randomFrom, sky, texture, crown };
})();
