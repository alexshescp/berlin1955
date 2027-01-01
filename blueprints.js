/* 1935–1938 German Architectural India-Ink & Stone-Wash Plates (Tuschezeichnung auf Pergament)
 * Fully localized in DE / RU / EN via window.GERMANIA_I18N
 * Classic script (no ESM) for full offline file:// compatibility.
 * Exposes window.GERMANIA_BLUEPRINTS
 */
(function () {
  const DEFS = `
    <defs>
      <radialGradient id="inkVellum" cx="50%" cy="44%" r="74%">
        <stop offset="0%" stop-color="#f7f1e3" />
        <stop offset="72%" stop-color="#efe6d3" />
        <stop offset="100%" stop-color="#e3d6bc" />
      </radialGradient>
      <pattern id="inkGridMinor" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#968364" stroke-opacity="0.14" stroke-width="0.6" />
      </pattern>
      <pattern id="inkGridMajor" width="100" height="100" patternUnits="userSpaceOnUse">
        <rect width="100" height="100" fill="url(#inkGridMinor)" />
        <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#7d6c50" stroke-opacity="0.24" stroke-width="0.9" />
      </pattern>
      <pattern id="inkHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="#2c261f" stroke-opacity="0.28" stroke-width="1" />
      </pattern>
      <pattern id="inkHatchRed" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="#8b1e19" stroke-opacity="0.32" stroke-width="1" />
      </pattern>
      <pattern id="inkSoilSand" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="4" r="0.9" fill="#6b5636" fill-opacity="0.45" />
        <circle cx="10" cy="9" r="0.8" fill="#8b7350" fill-opacity="0.4" />
        <circle cx="7" cy="2" r="0.7" fill="#5b492e" fill-opacity="0.32" />
      </pattern>
      <pattern id="inkSoilMarsh" width="18" height="10" patternUnits="userSpaceOnUse">
        <line x1="2" y1="5" x2="10" y2="5" stroke="#435c6b" stroke-opacity="0.48" stroke-width="1.1" />
        <line x1="12" y1="8" x2="16" y2="8" stroke="#435c6b" fill-opacity="0.36" stroke-width="1" />
      </pattern>
      <marker id="arrInk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#191714" />
      </marker>
      <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#8b1e19" />
      </marker>
      <linearGradient id="stoneDome" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e4d8c0" />
        <stop offset="55%" stop-color="#cec0a4" />
        <stop offset="100%" stop-color="#b4a384" />
      </linearGradient>
      <linearGradient id="waterWash" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#9cb1bc" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#768f9c" stop-opacity="0.65" />
      </linearGradient>
    </defs>
  `;

  function getLangPack(lang, key) {
    const l = (lang && window.GERMANIA_I18N && window.GERMANIA_I18N.bp[lang]) ? lang : "ru";
    return {
      lang: l,
      ui: window.GERMANIA_I18N.ui[l],
      t: window.GERMANIA_I18N.bp[l][key]
    };
  }

  function bpLabel(x, y, text, opts) {
    opts = opts || {};
    const size = opts.size || 12;
    const fill = opts.fill || "#191714";
    const anchor = opts.anchor || "middle";
    const weight = opts.weight || "500";
    const family = opts.mono
      ? 'font-family="IBM Plex Mono, Courier New, monospace"'
      : opts.serif
      ? 'font-family="Cormorant Garamond, Georgia, serif"'
      : 'font-family="Jost, Helvetica Neue, Arial, sans-serif"';
    if (opts.pill) {
      const approxW = Math.max(46, text.length * size * 0.68 + 20);
      const rx = anchor === "middle" ? x - approxW / 2 : anchor === "end" ? x - approxW : x - 6;
      return `<g>
        <rect x="${rx.toFixed(1)}" y="${(y - size + 1).toFixed(1)}" width="${approxW.toFixed(1)}" height="${(size + 7).toFixed(1)}" fill="#f6efe0" fill-opacity="0.94" stroke="${opts.pillStroke || "#5c503f"}" stroke-width="0.9"/>
        <text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${family}>${text}</text>
      </g>`;
    }
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${family}>${text}</text>`;
  }

  function bpDim(x1, y1, x2, y2, label, color, labelOffset) {
    color = color || "#8b1e19";
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const isVert = Math.abs(x1 - x2) < 2;
    const ox = labelOffset ? labelOffset[0] : (isVert ? -14 : 0);
    const oy = labelOffset ? labelOffset[1] : (isVert ? 4 : -8);
    const marker = color === "#191714" || color === "#3e372e" ? "url(#arrInk)" : "url(#arrRed)";
    return `<g>
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2" marker-start="${marker}" marker-end="${marker}" />
      ${bpLabel(mx + ox, my + oy, label, { size: 11, fill: color, mono: true, weight: "600", pill: true, pillStroke: color })}
    </g>`;
  }

  function bpFrame(opts) {
    const ui = opts.ui;
    const estTitleW = opts.title.length * 8.4 + 34;
    const estSubW = opts.subtitle.length * 6.8 + 34;
    const hdrBoxW = Math.min(896, Math.max(460, Math.ceil(Math.max(estTitleW, estSubW))));

    const scaleBar = opts.scaleLabel ? `
      <g transform="translate(46, 588)">
        <rect x="0" y="0" width="28" height="6" fill="#191714"/>
        <rect x="28" y="0" width="28" height="6" fill="#f5eee0" stroke="#191714" stroke-width="1"/>
        <rect x="56" y="0" width="28" height="6" fill="#191714"/>
        <rect x="84" y="0" width="28" height="6" fill="#f5eee0" stroke="#191714" stroke-width="1"/>
        <text x="0" y="18" fill="#3a332a" font-size="10.5" font-family="IBM Plex Mono, monospace">0</text>
        <text x="56" y="18" text-anchor="middle" fill="#3a332a" font-size="10.5" font-family="IBM Plex Mono, monospace">${opts.scaleMid || ""}</text>
        <text x="112" y="18" text-anchor="end" fill="#3a332a" font-size="10.5" font-family="IBM Plex Mono, monospace">${opts.scaleLabel}</text>
      </g>` : "";

    return `<svg class="bp-svg" viewBox="0 0 1000 640" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${opts.title}">
      ${DEFS}
      <rect width="1000" height="640" fill="url(#inkVellum)" />
      <rect x="24" y="24" width="952" height="592" fill="url(#inkGridMajor)" />
      <!-- Formal rectilinear double ink drafting border -->
      <rect x="14" y="14" width="972" height="612" fill="none" stroke="#191714" stroke-width="2.2" />
      <rect x="22" y="22" width="956" height="596" fill="none" stroke="#191714" stroke-width="0.9" />
      <!-- Crimson corner register marks -->
      <path d="M 14 42 L 22 42 M 42 14 L 42 22 M 958 14 L 958 22 M 978 42 L 986 42 M 14 598 L 22 598 M 42 618 L 42 626 M 958 618 L 958 626 M 978 598 L 986 598" stroke="#8b1e19" stroke-width="1.8" />
      <!-- Top sheet label -->
      <g>
        <rect x="38" y="34" width="${hdrBoxW}" height="46" fill="#f6efe0" fill-opacity="0.96" stroke="#191714" stroke-width="1.1"/>
        <rect x="38" y="34" width="${hdrBoxW}" height="3" fill="#8b1e19"/>
        <text x="50" y="55" fill="#191714" font-size="13.2" font-weight="700" font-family="Jost, Helvetica Neue, Arial, sans-serif" letter-spacing="0.06em">${opts.title}</text>
        <text x="50" y="72" fill="#5e5241" font-size="10.4" font-family="IBM Plex Mono, Courier New, monospace">${opts.subtitle}</text>
      </g>
      <!-- Plate drawing -->
      ${opts.body}
      <!-- Scale bar -->
      ${scaleBar}
      <!-- Lower-right architectural title cartouche -->
      <g transform="translate(556, 548)">
        <rect x="0" y="0" width="412" height="60" fill="#f5eee0" fill-opacity="0.98" stroke="#151311" stroke-width="1.4"/>
        <rect x="0" y="0" width="412" height="3.5" fill="#961b15"/>
        <line x1="0" y1="22" x2="412" y2="22" stroke="#151311" stroke-width="0.9"/>
        <line x1="300" y1="0" x2="300" y2="60" stroke="#151311" stroke-width="0.9"/>
        <line x1="46" y1="4" x2="46" y2="60" stroke="#151311" stroke-width="0.7"/>
        <a class="bp-coat" href="https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Berlin_(1935).svg" target="_blank" rel="noopener noreferrer" aria-label="${ui.historicCoat}">
          <title>${ui.historicCoat}</title>
          <rect x="0" y="4" width="46" height="56" fill="#f5eee0"/>
          <image href="assets/heraldry/berlin-1935.svg" x="11" y="9" width="24" height="46"/>
        </a>
        <text x="56" y="16" fill="#961b15" font-size="10" font-weight="700" font-family="IBM Plex Mono, monospace" letter-spacing="0.08em">${ui.archiveHeading}</text>
        <text x="312" y="16" fill="#151311" font-size="10" font-weight="700" font-family="IBM Plex Mono, monospace">${ui.platePrefix} ${opts.sheet}</text>
        <text x="56" y="38" fill="#151311" font-size="11.5" font-weight="700" font-family="Jost, Helvetica Neue, Arial, sans-serif">${opts.stampTitle}</text>
        <text x="56" y="52" fill="#5e5241" font-size="10" font-family="IBM Plex Mono, monospace">${opts.stampSub}</text>
        <text x="312" y="38" fill="#5e5241" font-size="9.5" font-family="IBM Plex Mono, monospace">${ui.scaleLabel}</text>
        <text x="312" y="52" fill="#961b15" font-size="11" font-weight="700" font-family="IBM Plex Mono, monospace">${opts.scale}</text>
      </g>
      <!-- Decorative archive seal from the exhibition design -->
      <g transform="translate(524, 578) rotate(-11)" opacity="0.62" pointer-events="none">
        <circle cx="0" cy="0" r="26" fill="none" stroke="#961b15" stroke-width="1.8"/>
        <circle cx="0" cy="0" r="22" fill="none" stroke="#961b15" stroke-width="0.9" stroke-dasharray="2.5,1.5"/>
        <circle cx="0" cy="0" r="13" fill="none" stroke="#961b15" stroke-width="0.9"/>
        <!-- Stylized linear architectural eagle & column inside seal -->
        <path d="M0 -5 L-3 -7 L-10 -8 L-9 -6 L-3 -4.5 L-7 -2 L-2 -1.5 L0 -1.5 L2 -1.5 L7 -2 L3 -4.5 L9 -6 L10 -8 L3 -7 Z" fill="#961b15"/>
        <rect x="-1.6" y="-0.5" width="3.2" height="7" fill="#961b15"/>
        <rect x="-3.4" y="6.2" width="6.8" height="1.4" fill="#961b15"/>
        <text x="0" y="-15.2" text-anchor="middle" fill="#961b15" font-size="5.6" font-weight="700" font-family="IBM Plex Mono, monospace" letter-spacing="0.06em">G.B.I.</text>
        <text x="0" y="19" text-anchor="middle" fill="#961b15" font-size="5" font-weight="700" font-family="IBM Plex Mono, monospace" letter-spacing="0.08em">BERLIN 1938</text>
      </g>
    </svg>`;
  }

  function pin(num, cx, cy, label, lx, ly, anchor) {
    return `<g class="bp-pin" data-goto="${num}" role="button" tabindex="0" aria-label="${num}: ${label}" style="cursor:pointer;">
      <line x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}" stroke="#8b1e19" stroke-opacity="0.72" stroke-width="1" stroke-dasharray="3,2"/>
      <rect x="${cx - 12}" y="${cy - 12}" width="24" height="24" fill="#f5eee0" stroke="#8b1e19" stroke-width="1.2" class="bp-pin-ring"/>
      <rect x="${cx - 9.5}" y="${cy - 9.5}" width="19" height="19" fill="#191714" class="bp-pin-dot"/>
      <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#f5eee0" font-size="10.8" font-weight="700" font-family="IBM Plex Mono, monospace" class="bp-pin-num">${num}</text>
      <text x="${lx}" y="${ly + 4}" text-anchor="${anchor || "start"}" fill="#191714" font-size="11.2" font-weight="600" font-family="Jost, Helvetica Neue, Arial, sans-serif" class="bp-pin-lbl">${label}</text>
    </g>`;
  }

  const blueprints = {
    /* ── 0. MASTERPLAN ── */
    masterplan: (lang) => {
      const { ui, t } = getLangPack(lang, "masterplan");
      return bpFrame({
        ui, sheet: "0 / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <!-- Compass -->
          <g transform="translate(918, 92)">
            <rect x="-24" y="-24" width="48" height="48" fill="#f5eee0" fill-opacity="0.92" stroke="#191714" stroke-width="1.1"/>
            <polygon points="0,-18 4.5,0 0,-3.5 -4.5,0" fill="#8b1e19"/>
            <polygon points="0,18 4.5,0 0,3.5 -4.5,0" fill="#191714" fill-opacity="0.55"/>
            <text x="0" y="-29" text-anchor="middle" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.north}</text>
            <text x="0" y="38" text-anchor="middle" fill="#3a332a" font-size="10.5" font-family="IBM Plex Mono, monospace">${t.south}</text>
          </g>

          <!-- Ring Autobahn -->
          <ellipse cx="485" cy="312" rx="340" ry="215" fill="none" stroke="#b9aa90" stroke-opacity="0.55" stroke-width="9" />
          <ellipse cx="485" cy="312" rx="340" ry="215" fill="none" stroke="#8b1e19" stroke-width="1.7" stroke-dasharray="10,6" />
          <ellipse cx="485" cy="312" rx="185" ry="125" fill="none" stroke="#5e5241" stroke-opacity="0.5" stroke-width="1.2" stroke-dasharray="4,4" />

          <!-- Spree river -->
          <path d="M 110 285 Q 245 275 330 260 T 465 232 Q 520 220 555 258 T 650 322 Q 740 340 875 375"
                fill="none" stroke="#7892a0" stroke-opacity="0.52" stroke-width="12" stroke-linecap="round"/>
          <path d="M 110 285 Q 245 275 330 260 T 465 232 Q 520 220 555 258 T 650 322 Q 740 340 875 375"
                fill="none" stroke="#36505e" stroke-opacity="0.82" stroke-width="1.1" stroke-dasharray="6,4"/>
          ${bpLabel(745, 330, t.spree, { size: 10.2, fill: "#304854", pill: true, pillStroke: "#435c6b" })}

          <!-- Grunewald forest -->
          <ellipse cx="222" cy="340" rx="68" ry="82" fill="#7f9171" fill-opacity="0.28" stroke="#495a40" stroke-opacity="0.6" stroke-width="1.1" stroke-dasharray="5,3"/>
          ${bpLabel(215, 434, t.grunewald, { size: 11, fill: "#3c4b34", weight: "600" })}

          <!-- East-West Axis -->
          <line x1="95" y1="308" x2="860" y2="308" stroke="#cfc0a4" stroke-width="14"/>
          <line x1="95" y1="308" x2="860" y2="308" stroke="#191714" stroke-width="1.8"/>
          ${bpLabel(855, 294, t.ewAxis, { size: 10.8, fill: "#191714", anchor: "end", weight: "600" })}

          <!-- North-South Axis -->
          <line x1="485" y1="68" x2="485" y2="552" stroke="#d5c6ac" stroke-width="18"/>
          <line x1="485" y1="68" x2="485" y2="552" stroke="#191714" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="6,4"/>
          <rect x="477" y="135" width="16" height="335" fill="#8b1e19" fill-opacity="0.18" stroke="#8b1e19" stroke-width="1.4"/>

          <!-- Basin, square, dome, round plaza, arch, stations -->
          <rect x="462" y="138" width="46" height="72" fill="url(#waterWash)" stroke="#36505e" stroke-width="1.2"/>
          <rect x="458" y="255" width="54" height="50" fill="#8b1e19" fill-opacity="0.14" stroke="#8b1e19" stroke-width="1.3"/>
          <circle cx="485" cy="233" r="19" fill="url(#stoneDome)" stroke="#191714" stroke-width="1.7"/>
          <circle cx="485" cy="233" r="5" fill="#f5eee0" stroke="#8b1e19" stroke-width="1.2"/>
          <circle cx="485" cy="368" r="13" fill="#f5eee0" stroke="#191714" stroke-width="1.3"/>
          <rect x="468" y="405" width="34" height="14" fill="#8b1e19" fill-opacity="0.28" stroke="#191714" stroke-width="1.5"/>
          <rect x="462" y="110" width="46" height="22" fill="#cfc0a4" stroke="#191714" stroke-width="1.3"/>
          <rect x="458" y="458" width="54" height="26" fill="#cfc0a4" stroke="#191714" stroke-width="1.3"/>
          <ellipse cx="220" cy="272" rx="22" ry="15" fill="#cfc0a4" stroke="#8b1e19" stroke-width="1.3"/>
          <rect x="200" y="346" width="44" height="32" fill="#cfc0a4" stroke="#191714" stroke-width="1.3"/>
          <line x1="200" y1="362" x2="244" y2="362" stroke="#191714" stroke-width="0.9"/>
          <rect x="430" y="264" width="24" height="34" fill="#cfc0a4" stroke="#191714" stroke-width="1.2"/>
          <rect x="516" y="264" width="24" height="34" fill="#cfc0a4" stroke="#191714" stroke-width="1.2"/>

          <!-- Interactive pins 1..10 -->
          ${pin(7, 485, 121, t.p7, 545, 121, "start")}
          ${pin(1, 485, 233, t.p1, 565, 200, "start")}
          ${pin(4, 442, 281, t.p4, 385, 232, "end")}
          ${pin(5, 528, 281, t.p5, 592, 260, "start")}
          ${pin(10, 485, 280, t.p10, 648, 152, "start")}
          ${pin(3, 485, 344, t.p3, 568, 366, "start")}
          ${pin(2, 485, 412, t.p2, 570, 424, "start")}
          ${pin(6, 485, 471, t.p6, 560, 486, "start")}
          ${pin(8, 220, 272, t.p8, 166, 204, "start")}
          ${pin(9, 222, 362, t.p9, 68, 468, "start")}

          ${bpLabel(500, 520, t.hint, { size: 10.6, fill: "#8b1e19", mono: true, weight: "700", pill: true, pillStroke: "#8b1e19" })}
        `
      });
    },

    /* ── I. VOLKSHALLE ── */
    volkshalle: (lang) => {
      const { ui, t } = getLangPack(lang, "volkshalle");
      return bpFrame({
        ui, sheet: "I / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <line x1="48" y1="504" x2="952" y2="504" stroke="#191714" stroke-width="2.2" />
          <rect x="48" y="504" width="904" height="18" fill="url(#inkHatch)" />
          <line x1="360" y1="90" x2="360" y2="516" stroke="#5e5241" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="6,5" />

          <!-- Volkshalle -->
          <rect x="179" y="419" width="362" height="85" fill="#d5c6ac" stroke="#191714" stroke-width="1.8" />
          <rect x="206" y="346" width="308" height="73" fill="#cfc0a4" stroke="#191714" stroke-width="1.5" />
          <path d="M 206 346 C 206 205, 514 205, 514 346" fill="url(#stoneDome)" stroke="#191714" stroke-width="2" />
          <path d="M 224 419 L 224 346 C 224 226, 496 226, 496 346 L 496 419" fill="#f7f1e3" stroke="#5e5241" stroke-width="1.2" stroke-dasharray="5,3"/>
          <polygon points="224,492 224,442 268,492" fill="#b9a88b" stroke="#191714" stroke-width="0.9"/>
          <polygon points="496,492 496,442 452,492" fill="#b9a88b" stroke="#191714" stroke-width="0.9"/>
          <rect x="268" y="486" width="184" height="18" fill="#c7b89c" stroke="#191714" stroke-width="0.8"/>

          <!-- Lantern & spire -->
          <rect x="334" y="170" width="52" height="44" fill="#d5c6ac" stroke="#191714" stroke-width="1.3"/>
          <line x1="360" y1="136" x2="360" y2="170" stroke="#8b1e19" stroke-width="2"/>
          <path d="M 347 141 Q 360 132 373 141" fill="none" stroke="#8b1e19" stroke-width="2.2"/>
          <circle cx="360" cy="138" r="3" fill="#8b1e19"/>

          <!-- Microclimate cloud & rain -->
          <g>
            <path d="M 290 296 Q 285 280 306 278 Q 316 263 340 270 Q 362 256 382 272 Q 408 265 418 282 Q 434 285 426 300 Z"
                  fill="#8da5b2" fill-opacity="0.34" stroke="#435c6b" stroke-width="1.1" stroke-dasharray="3,2"/>
            <g stroke="#435c6b" stroke-opacity="0.72" stroke-width="1" stroke-dasharray="4,5">
              <line x1="308" y1="304" x2="308" y2="412"/>
              <line x1="328" y1="304" x2="328" y2="430"/>
              <line x1="348" y1="304" x2="348" y2="440"/>
              <line x1="372" y1="304" x2="372" y2="430"/>
              <line x1="392" y1="304" x2="392" y2="412"/>
              <line x1="412" y1="304" x2="412" y2="400"/>
            </g>
            ${bpLabel(360, 290, t.cloudHead, { size: 10.2, fill: "#283a45", mono: true, weight: "700" })}
            ${bpLabel(360, 326, t.cloudSub, { size: 10, fill: "#36505e", pill: true, pillStroke: "#435c6b" })}
          </g>

          <!-- Roman Pantheon inside -->
          <g transform="translate(360, 504)">
            <rect x="-25" y="-26" width="50" height="26" fill="#8b1e19" fill-opacity="0.22" stroke="#8b1e19" stroke-width="1.3"/>
            <path d="M -25 -26 C -25 -52, 25 -52, 25 -26" fill="#8b1e19" fill-opacity="0.16" stroke="#8b1e19" stroke-width="1.3"/>
            <line x1="0" y1="-52" x2="0" y2="-70" stroke="#8b1e19" stroke-width="1" stroke-dasharray="2,2"/>
            ${bpLabel(0, -75, t.pantheon, { size: 10.2, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}
          </g>

          <!-- Dimensions -->
          ${bpDim(142, 170, 142, 504, t.dim290, "#191714", [-42, 4])}
          ${bpDim(100, 136, 100, 504, t.dim320, "#8b1e19", [-40, 4])}
          ${bpDim(224, 376, 496, 376, t.dimDome, "#8b1e19", [0, -10])}
          ${bpDim(179, 532, 541, 532, t.dimBase, "#191714", [0, 18])}
          ${bpLabel(472, 176, t.oculus, { size: 10.5, fill: "#191714", anchor: "start", mono: true })}
          <line x1="386" y1="184" x2="466" y2="174" stroke="#191714" stroke-opacity="0.7" stroke-width="1"/>

          <!-- Comparison block -->
          <text x="772" y="164" text-anchor="middle" fill="#8b1e19" font-size="12" font-weight="700" font-family="Jost, sans-serif" letter-spacing="0.06em">${t.compHead}</text>
          <line x1="600" y1="175" x2="942" y2="175" stroke="#191714" stroke-opacity="0.45" stroke-width="1"/>

          <g transform="translate(682, 504)">
            <rect x="-52" y="-58" width="104" height="58" fill="#d5c6ac" stroke="#191714" stroke-width="1.3"/>
            <rect x="-26" y="-96" width="52" height="38" fill="#cfc0a4" stroke="#191714" stroke-width="1.2"/>
            <path d="M -26 -96 C -26 -140, 26 -140, 26 -96" fill="url(#stoneDome)" stroke="#191714" stroke-width="1.3"/>
            <line x1="0" y1="-157" x2="0" y2="-130" stroke="#8b1e19" stroke-width="1.5"/>
            ${bpLabel(0, -182, t.stPeter, { size: 11, fill: "#191714", weight: "600" })}
            ${bpLabel(0, -166, t.stPeterH, { size: 10.5, fill: "#8b1e19", mono: true, weight: "700" })}
          </g>

          <g transform="translate(862, 504)">
            <rect x="-38" y="-24" width="76" height="24" fill="#d5c6ac" stroke="#191714" stroke-width="1.2"/>
            <rect x="-12" y="-32" width="24" height="8" fill="#8b1e19" fill-opacity="0.4" stroke="#8b1e19" stroke-width="1"/>
            ${bpLabel(0, -55, t.bGate1, { size: 10.5, fill: "#191714", weight: "600" })}
            ${bpLabel(0, -39, t.bGate2, { size: 10.2, fill: "#8b1e19", mono: true, weight: "700" })}
          </g>

          <line x1="560" y1="136" x2="942" y2="136" stroke="#8b1e19" stroke-opacity="0.65" stroke-width="1" stroke-dasharray="4,4"/>
          ${bpLabel(772, 126, t.eiffel, { size: 9.8, fill: "#8b1e19", mono: true, pill: true, pillStroke: "#8b1e19" })}

          <g transform="translate(612, 192)">
            <rect x="0" y="0" width="320" height="114" fill="#f6efe0" fill-opacity="0.96" stroke="#191714" stroke-width="1.1"/>
            <rect x="0" y="0" width="320" height="2.5" fill="#8b1e19"/>
            <text x="14" y="23" fill="#8b1e19" font-size="11" font-weight="700" font-family="IBM Plex Mono, monospace">${t.specHead}</text>
            <text x="14" y="44" fill="#191714" font-size="11.2" font-family="Jost, sans-serif">${t.spec1}</text>
            <text x="14" y="64" fill="#191714" font-size="11.2" font-family="Jost, sans-serif">${t.spec2}</text>
            <text x="14" y="84" fill="#191714" font-size="11.2" font-family="Jost, sans-serif">${t.spec3}</text>
            <text x="14" y="103" fill="#36505e" font-size="11" font-family="Jost, sans-serif">${t.spec4}</text>
          </g>
        `
      });
    },

    /* ── II. TRIUMPHBOGEN ── */
    triumphbogen: (lang) => {
      const { ui, t } = getLangPack(lang, "triumphbogen");
      return bpFrame({
        ui, sheet: "II / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <line x1="48" y1="472" x2="620" y2="472" stroke="#191714" stroke-width="2.2" />
          <rect x="48" y="472" width="572" height="22" fill="url(#inkHatch)" />

          <rect x="104" y="168" width="442" height="304" fill="#d5c6ac" stroke="#191714" stroke-width="2" />
          <rect x="96" y="160" width="458" height="16" fill="#c3b397" stroke="#191714" stroke-width="1.4" />
          <line x1="104" y1="226" x2="546" y2="226" stroke="#191714" stroke-width="1.1" />
          <line x1="104" y1="262" x2="546" y2="262" stroke="#5e5241" stroke-width="1" stroke-dasharray="4,3"/>

          <rect x="128" y="280" width="84" height="130" fill="url(#inkHatchRed)" stroke="#8b1e19" stroke-width="1"/>
          <rect x="438" y="280" width="84" height="130" fill="url(#inkHatchRed)" stroke="#8b1e19" stroke-width="1"/>
          ${bpLabel(170, 342, t.namesNum, { size: 11, fill: "#8b1e19", mono: true, pill: true, pillStroke: "#8b1e19" })}
          ${bpLabel(170, 360, t.namesWord, { size: 10.2, fill: "#191714", pill: true, pillStroke: "#8b1e19" })}
          ${bpLabel(480, 342, t.namesNum, { size: 11, fill: "#8b1e19", mono: true, pill: true, pillStroke: "#8b1e19" })}
          ${bpLabel(480, 360, t.namesWord, { size: 10.2, fill: "#191714", pill: true, pillStroke: "#8b1e19" })}

          <path d="M 234 472 L 234 352 A 91 91 0 0 1 416 352 L 416 472 Z" fill="#f7f1e3" stroke="#191714" stroke-width="1.9" />

          <g transform="translate(325, 472)">
            <rect x="-58" y="-130" width="116" height="130" fill="#8b1e19" fill-opacity="0.16" stroke="#8b1e19" stroke-width="1.8" />
            <path d="M -22 0 L -22 -46 A 22 22 0 0 1 22 -46 L 22 0 Z" fill="#f7f1e3" stroke="#8b1e19" stroke-width="1.3" />
            <line x1="-61" y1="-102" x2="61" y2="-102" stroke="#8b1e19" stroke-width="1.2"/>
            ${bpLabel(0, -142, t.paris, { size: 10.2, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}
          </g>

          ${bpDim(66, 160, 66, 472, t.dimH, "#8b1e19", [-2, -2])}
          ${bpDim(104, 130, 546, 130, t.dimW, "#191714", [0, -10])}
          ${bpLabel(325, 200, t.archSub, { size: 10.5, fill: "#191714", mono: true, weight: "600" })}

          <!-- Geotechnical inset -->
          <g transform="translate(648, 108)">
            <rect x="0" y="0" width="318" height="414" fill="#f6efe0" fill-opacity="0.96" stroke="#191714" stroke-width="1.2"/>
            <rect x="0" y="0" width="318" height="3" fill="#8b1e19"/>
            <text x="159" y="26" text-anchor="middle" fill="#8b1e19" font-size="11.2" font-weight="700" font-family="Jost, sans-serif">${t.geoHead}</text>
            <text x="159" y="42" text-anchor="middle" fill="#5e5241" font-size="10" font-family="IBM Plex Mono, monospace">${t.geoSub}</text>

            <rect x="18" y="246" width="282" height="58" fill="url(#inkSoilSand)" stroke="#5e5241" stroke-width="0.9"/>
            <rect x="18" y="304" width="282" height="68" fill="url(#inkSoilMarsh)" stroke="#435c6b" stroke-width="0.9"/>
            <line x1="18" y1="246" x2="300" y2="246" stroke="#191714" stroke-width="1.6"/>
            ${bpLabel(290, 266, t.soilSand, { size: 10, fill: "#5e492e", anchor: "end", weight: "600" })}
            ${bpLabel(290, 336, t.soilMarsh, { size: 10, fill: "#36505e", anchor: "end", weight: "600" })}

            <rect x="108" y="138" width="102" height="108" fill="#c3b69f" stroke="#191714" stroke-width="1.8"/>
            <rect x="128" y="246" width="62" height="44" fill="#a89a81" stroke="#8b1e19" stroke-width="1.6"/>

            <line x1="60" y1="256" x2="258" y2="256" stroke="#36505e" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="60" y1="290" x2="258" y2="290" stroke="#8b1e19" stroke-width="1.4" stroke-dasharray="4,2"/>
            ${bpLabel(28, 236, t.norm, { size: 9.8, fill: "#36505e", anchor: "start", mono: true, pill: true, pillStroke: "#435c6b" })}
            ${bpLabel(28, 308, t.actual, { size: 10, fill: "#8b1e19", anchor: "start", mono: true, pill: true, pillStroke: "#8b1e19" })}

            <line x1="138" y1="98" x2="138" y2="130" stroke="#8b1e19" stroke-width="2" marker-end="url(#arrRed)"/>
            <line x1="159" y1="92" x2="159" y2="130" stroke="#8b1e19" stroke-width="2" marker-end="url(#arrRed)"/>
            <line x1="180" y1="98" x2="180" y2="130" stroke="#8b1e19" stroke-width="2" marker-end="url(#arrRed)"/>
            ${bpLabel(159, 82, t.mass, { size: 11, fill: "#8b1e19", mono: true, pill: true, pillStroke: "#8b1e19" })}
            ${bpLabel(159, 192, t.cylDims, { size: 10.5, fill: "#191714", mono: true, weight: "600" })}
            ${bpLabel(159, 396, t.extant, { size: 10.2, fill: "#34492f", pill: true, pillStroke: "#495a40" })}
          </g>
        `
      });
    },

    /* ── III. NORD-SÜD-ACHSE ── */
    axis: (lang) => {
      const { ui, t } = getLangPack(lang, "axis");
      const nodes = [
        { x: 98, a: t.n1a, b: t.n1b, type: "rect" },
        { x: 228, a: t.n2a, b: t.n2b, type: "water" },
        { x: 358, a: t.n3a, b: t.n3b, type: "dome" },
        { x: 472, a: t.n4a, b: t.n4b, type: "sq" },
        { x: 608, a: t.n5a, b: t.n5b, type: "circ" },
        { x: 745, a: t.n6a, b: t.n6b, type: "arch" },
        { x: 892, a: t.n7a, b: t.n7b, type: "rect" }
      ];
      return bpFrame({
        ui, sheet: "III / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <text x="50" y="110" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec1}</text>
          <line x1="65" y1="168" x2="935" y2="168" stroke="#d5c6ac" stroke-width="26"/>
          <line x1="65" y1="168" x2="935" y2="168" stroke="#8b1e19" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="8,5"/>

          ${nodes.map(n => {
            let s = "";
            if (n.type === "rect") s = `<rect x="${n.x-22}" y="150" width="44" height="36" fill="#cfc0a4" stroke="#191714" stroke-width="1.5"/>`;
            if (n.type === "water") s = `<rect x="${n.x-36}" y="154" width="72" height="28" fill="url(#waterWash)" stroke="#36505e" stroke-width="1.3"/>`;
            if (n.type === "dome") s = `<circle cx="${n.x}" cy="168" r="21" fill="url(#stoneDome)" stroke="#8b1e19" stroke-width="1.7"/>`;
            if (n.type === "sq") s = `<rect x="${n.x-22}" y="148" width="44" height="40" fill="#8b1e19" fill-opacity="0.16" stroke="#8b1e19" stroke-width="1.4"/>`;
            if (n.type === "circ") s = `<circle cx="${n.x}" cy="168" r="16" fill="#f5eee0" stroke="#191714" stroke-width="1.4"/>`;
            if (n.type === "arch") s = `<rect x="${n.x-10}" y="144" width="20" height="48" fill="#8b1e19" fill-opacity="0.28" stroke="#191714" stroke-width="1.5"/>`;
            return `${s}
              <text x="${n.x}" y="206" text-anchor="middle" fill="#191714" font-size="11" font-weight="600" font-family="Jost, sans-serif">${n.a}</text>
              <text x="${n.x}" y="220" text-anchor="middle" fill="#5e5241" font-size="10.2" font-family="Jost, sans-serif">${n.b}</text>`;
          }).join("")}
          ${bpDim(98, 130, 892, 130, t.dimAxis, "#191714", [0, -8])}

          <text x="50" y="266" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec2}</text>

          <rect x="64" y="294" width="176" height="128" fill="#d5c6ac" stroke="#191714" stroke-width="1.6"/>
          <rect x="760" y="294" width="176" height="128" fill="#d5c6ac" stroke="#191714" stroke-width="1.6"/>
          ${[0,1,2,3,4,5].map(i => `
            <rect x="${84 + i*25}" y="318" width="12" height="86" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
            <rect x="${780 + i*25}" y="318" width="12" height="86" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
          `).join("")}
          ${bpLabel(152, 310, t.minLeft, { size: 9.8, fill: "#191714", mono: true, weight: "700" })}
          ${bpLabel(848, 310, t.minRight, { size: 9.8, fill: "#191714", mono: true, weight: "700" })}

          <line x1="48" y1="422" x2="952" y2="422" stroke="#191714" stroke-width="2.2"/>
          <rect x="240" y="416" width="62" height="6" fill="#b4a384"/>
          <rect x="698" y="416" width="62" height="6" fill="#b4a384"/>
          <rect x="302" y="418" width="188" height="4" fill="#5e5241"/>
          <rect x="510" y="418" width="188" height="4" fill="#5e5241"/>
          <line x1="296" y1="364" x2="296" y2="422" stroke="#8b1e19" stroke-width="1.4"/>
          <circle cx="296" cy="364" r="4" fill="#8b1e19"/>
          <line x1="704" y1="364" x2="704" y2="422" stroke="#8b1e19" stroke-width="1.4"/>
          <circle cx="704" cy="364" r="4" fill="#8b1e19"/>

          ${bpDim(240, 392, 760, 392, t.dim120, "#8b1e19", [0, -10])}
          ${bpDim(350, 344, 650, 344, t.dim70, "#191714", [0, -9])}

          <rect x="48" y="422" width="904" height="106" fill="#e5dac4" stroke="#5e5241" stroke-width="1"/>
          <rect x="424" y="444" width="152" height="36" fill="url(#waterWash)" stroke="#36505e" stroke-width="1.6"/>
          ${bpLabel(500, 466, t.spreeTunnel, { size: 10.6, fill: "#1d313d", weight: "600" })}
          <rect x="266" y="444" width="120" height="34" fill="#f5eee0" stroke="#8b1e19" stroke-width="1.5"/>
          ${bpLabel(326, 465, t.autoTunnel, { size: 10.2, fill: "#8b1e19", weight: "600" })}
          <rect x="614" y="444" width="120" height="34" fill="#f5eee0" stroke="#8b1e19" stroke-width="1.5"/>
          ${bpLabel(674, 465, t.railTunnel, { size: 10.2, fill: "#8b1e19", weight: "600" })}
          <circle cx="385" cy="502" r="14" fill="#f5eee0" stroke="#191714" stroke-width="1.3"/>
          <circle cx="615" cy="502" r="14" fill="#f5eee0" stroke="#191714" stroke-width="1.3"/>
          ${bpLabel(500, 506, t.metroSub, { size: 10.2, fill: "#3a332a", mono: true })}
        `
      });
    },

    /* ── IV. FÜHRERPALAST ── */
    fuehrerpalast: (lang) => {
      const { ui, t } = getLangPack(lang, "fuehrerpalast");
      return bpFrame({
        ui, sheet: "IV / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <text x="52" y="108" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec1}</text>

          <rect x="632" y="128" width="286" height="256" fill="#8b1e19" fill-opacity="0.08" stroke="#8b1e19" stroke-width="1.2" stroke-dasharray="6,4"/>
          ${bpLabel(775, 250, "GROẞER PLATZ", { size: 13, fill: "#8b1e19", mono: true, weight: "700" })}
          ${bpLabel(775, 268, t.gpSub, { size: 10.8, fill: "#5e5241" })}
          <path d="M 678 128 A 97 38 0 0 1 872 128" fill="url(#stoneDome)" stroke="#191714" stroke-width="1.4"/>
          ${bpLabel(775, 118, t.vhNorth, { size: 10.2, fill: "#191714", weight: "600" })}
          <rect x="708" y="346" width="134" height="32" fill="#cfc0a4" stroke="#191714" stroke-width="1.2"/>
          ${bpLabel(775, 366, t.reichstag, { size: 10.5, fill: "#191714", weight: "600" })}

          <rect x="520" y="142" width="102" height="226" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
          <rect x="130" y="142" width="390" height="58" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
          <rect x="130" y="310" width="390" height="58" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
          <rect x="330" y="200" width="44" height="110" fill="#c7b89c" stroke="#191714" stroke-width="1.4"/>
          <rect x="64" y="142" width="66" height="226" fill="#7f9171" fill-opacity="0.26" stroke="#495a40" stroke-width="1.2"/>
          ${bpLabel(97, 255, t.park, { size: 10.5, fill: "#3c4b34", weight: "600" })}

          <rect x="134" y="204" width="192" height="102" fill="#f7f1e3" stroke="#5e5241" stroke-width="1" stroke-dasharray="4,3"/>
          ${bpLabel(230, 250, t.garden1, { size: 10.8, fill: "#191714", weight: "600" })}
          ${bpLabel(230, 268, t.garden2, { size: 10, fill: "#5e5241" })}

          <rect x="378" y="204" width="138" height="102" fill="#f7f1e3" stroke="#8b1e19" stroke-width="1.1" stroke-dasharray="4,3"/>
          ${bpLabel(447, 250, t.court1, { size: 10.6, fill: "#8b1e19", weight: "600" })}
          ${bpLabel(447, 268, t.court2, { size: 9.6, fill: "#5e5241", mono: true })}

          <rect x="150" y="154" width="352" height="18" fill="#8b1e19" fill-opacity="0.16" stroke="#8b1e19" stroke-width="1"/>
          ${bpLabel(326, 167, t.enfilade, { size: 10.2, fill: "#8b1e19", mono: true, weight: "600" })}
          ${bpLabel(326, 343, t.dining, { size: 10.5, fill: "#191714", weight: "600" })}
          ${bpLabel(571, 252, t.rec1, { size: 10.2, fill: "#191714", weight: "600" })}
          ${bpLabel(571, 268, t.rec2, { size: 10.2, fill: "#191714", weight: "600" })}

          ${bpDim(130, 392, 622, 392, t.dimLen, "#8b1e19", [0, 16])}

          <text x="52" y="446" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec2}</text>
          <line x1="48" y1="532" x2="624" y2="532" stroke="#191714" stroke-width="2"/>
          <rect x="64" y="468" width="544" height="64" fill="#d5c6ac" stroke="#191714" stroke-width="1.6"/>
          <rect x="274" y="458" width="124" height="74" fill="#c3b397" stroke="#8b1e19" stroke-width="1.6"/>
          ${[0,1,2,3,4,5,6,7].map(i => `<line x1="${288 + i*14}" y1="464" x2="${288 + i*14}" y2="532" stroke="#191714" stroke-width="1.4"/>`).join("")}
          ${[0,1,2,3,4,5,6].map(i => `
            <rect x="${82 + i*25}" y="484" width="10" height="34" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
            <rect x="${418 + i*25}" y="484" width="10" height="34" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
          `).join("")}
          ${bpLabel(336, 449, t.balcony, { size: 10, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}
        `
      });
    },

    /* ── V. OKW ── */
    okw: (lang) => {
      const { ui, t } = getLangPack(lang, "okw");
      return bpFrame({
        ui, sheet: "V / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <text x="50" y="110" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec1}</text>
          <line x1="56" y1="306" x2="944" y2="306" stroke="#191714" stroke-width="2.2"/>
          <rect x="56" y="306" width="888" height="14" fill="url(#inkHatch)"/>

          <rect x="86" y="176" width="828" height="130" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
          <rect x="86" y="274" width="828" height="32" fill="#bfb094" stroke="#191714" stroke-width="1.2"/>
          <rect x="78" y="164" width="844" height="14" fill="#c3b397" stroke="#191714" stroke-width="1.5"/>
          <rect x="372" y="146" width="256" height="160" fill="#cabaa0" stroke="#8b1e19" stroke-width="1.8"/>
          ${Array.from({length: 10}).map((_, i) => `<rect x="${392 + i*23}" y="176" width="8" height="98" fill="#f5eee0" stroke="#191714" stroke-width="1"/>`).join("")}
          ${Array.from({length: 9}).map((_, i) => `
            <rect x="${108 + i*27}" y="196" width="12" height="58" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
            <rect x="${652 + i*27}" y="196" width="12" height="58" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
          `).join("")}
          <rect x="208" y="274" width="38" height="32" fill="#3a332a" stroke="#191714" stroke-width="1.3"/>
          <rect x="754" y="274" width="38" height="32" fill="#3a332a" stroke="#191714" stroke-width="1.3"/>
          <rect x="474" y="264" width="52" height="42" fill="#3a332a" stroke="#8b1e19" stroke-width="1.6"/>
          ${bpLabel(500, 134, t.centerLbl, { size: 10.6, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}
          ${bpDim(86, 336, 914, 336, t.dimFac, "#191714", [0, 16])}

          <text x="50" y="388" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec2}</text>

          <g transform="translate(86, 404)">
            <rect x="0" y="0" width="440" height="122" fill="#d5c6ac" stroke="#191714" stroke-width="1.6"/>
            <rect x="28" y="24" width="110" height="74" fill="#f7f1e3" stroke="#191714" stroke-width="1"/>
            <rect x="165" y="24" width="110" height="74" fill="#f7f1e3" stroke="#8b1e19" stroke-width="1.3"/>
            <rect x="302" y="24" width="110" height="74" fill="#f7f1e3" stroke="#191714" stroke-width="1"/>
            ${bpLabel(83, 58, t.w1a, { size: 10.5, fill: "#191714", weight: "600" })}
            ${bpLabel(83, 73, t.w1b, { size: 10, fill: "#5e5241", mono: true })}
            ${bpLabel(220, 58, t.w2a, { size: 11, fill: "#8b1e19", weight: "700" })}
            ${bpLabel(220, 73, t.w2b, { size: 10, fill: "#5e5241" })}
            ${bpLabel(357, 58, t.w3a, { size: 10.5, fill: "#191714", weight: "600" })}
            ${bpLabel(357, 73, t.w3b, { size: 10, fill: "#5e5241" })}
          </g>

          <g transform="translate(568, 404)">
            <rect x="0" y="0" width="346" height="122" fill="#f6efe0" stroke="#191714" stroke-width="1.1"/>
            <rect x="22" y="34" width="66" height="58" fill="#cfc0a4" stroke="#8b1e19" stroke-width="1.4"/>
            ${bpLabel(55, 67, "OKW", { size: 11, fill: "#8b1e19", mono: true, weight: "700" })}
            <rect x="114" y="28" width="118" height="70" fill="#8b1e19" fill-opacity="0.1" stroke="#8b1e19" stroke-dasharray="4,3"/>
            ${bpLabel(173, 59, "Großer Platz", { size: 10.2, fill: "#191714", weight: "600" })}
            ${bpLabel(173, 75, t.gpDist, { size: 9.5, fill: "#5e5241", mono: true })}
            <rect x="258" y="34" width="66" height="58" fill="#cfc0a4" stroke="#191714" stroke-width="1.4"/>
            ${bpLabel(291, 61, t.pal1, { size: 10, fill: "#191714", weight: "600" })}
            ${bpLabel(291, 75, t.pal2, { size: 10, fill: "#191714", weight: "600" })}
            <line x1="88" y1="63" x2="258" y2="63" stroke="#8b1e19" stroke-width="1.1" marker-start="url(#arrRed)" marker-end="url(#arrRed)"/>
            ${bpLabel(173, 18, t.mirror, { size: 10.2, fill: "#8b1e19", weight: "600" })}
          </g>
        `
      });
    },

    /* ── VI. SÜDBAHNHOF ── */
    suedbahnhof: (lang) => {
      const { ui, t } = getLangPack(lang, "suedbahnhof");
      return bpFrame({
        ui, sheet: "VI / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <text x="50" y="108" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec1}</text>
          <line x1="56" y1="296" x2="944" y2="296" stroke="#191714" stroke-width="2.2"/>
          <rect x="86" y="176" width="828" height="120" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
          <rect x="78" y="164" width="844" height="14" fill="#c3b397" stroke="#191714" stroke-width="1.4"/>

          ${[190, 345, 500, 655, 810].map((cx, idx) => {
            const r = idx === 2 ? 48 : 34;
            const h = idx === 2 ? 84 : 68;
            return `<g>
              <path d="M ${cx-r} 296 L ${cx-r} ${296-h+r} A ${r} ${r} 0 0 1 ${cx+r} ${296-h+r} L ${cx+r} 296 Z" fill="#3a332a" stroke="${idx===2?"#8b1e19":"#191714"}" stroke-width="${idx===2?2:1.5}"/>
              <path d="M ${cx-r+8} 296 L ${cx-r+8} ${296-h+r} A ${r-8} ${r-8} 0 0 1 ${cx+r-8} ${296-h+r} L ${cx+r-8} 296" fill="none" stroke="#cfc0a4" stroke-opacity="0.6" stroke-width="1"/>
            </g>`;
          }).join("")}
          <path d="M 190 164 C 240 120, 760 120, 810 164" fill="#8da5b2" fill-opacity="0.18" stroke="#435c6b" stroke-width="1.4" stroke-dasharray="6,4"/>
          ${bpLabel(500, 146, t.vault, { size: 10.2, fill: "#304854", pill: true, pillStroke: "#435c6b" })}
          ${bpLabel(500, 318, t.plaza, { size: 10.6, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}

          <text x="50" y="366" fill="#8b1e19" font-size="11.5" font-weight="700" font-family="IBM Plex Mono, monospace">${t.sec2}</text>
          <line x1="56" y1="454" x2="944" y2="454" stroke="#191714" stroke-width="2"/>
          <rect x="56" y="454" width="888" height="78" fill="#e5dac4" stroke="#5e5241" stroke-width="1"/>

          <rect x="78" y="466" width="380" height="54" fill="#f7f1e3" stroke="#8b1e19" stroke-width="1.4"/>
          <line x1="92" y1="504" x2="444" y2="504" stroke="#8b1e19" stroke-width="2"/>
          <line x1="92" y1="486" x2="444" y2="486" stroke="#191714" stroke-width="1.1" stroke-dasharray="8,4"/>
          ${bpLabel(268, 480, t.tracks, { size: 10.5, fill: "#8b1e19", weight: "600" })}
          <rect x="118" y="492" width="128" height="11" fill="#3a332a" stroke="#191714" stroke-width="1"/>

          <rect x="278" y="392" width="160" height="62" fill="#d5c6ac" stroke="#191714" stroke-width="1.6"/>
          ${bpLabel(358, 424, t.hall, { size: 10.5, fill: "#191714", weight: "600" })}

          <rect x="438" y="446" width="218" height="8" fill="#8b1e19" fill-opacity="0.24"/>
          <rect x="720" y="388" width="54" height="66" fill="#cfc0a4" stroke="#8b1e19" stroke-width="1.5"/>
          <path d="M 736 454 L 736 420 A 11 11 0 0 1 758 420 L 758 454 Z" fill="#f7f1e3" stroke="#8b1e19" stroke-width="1.1"/>
          ${bpLabel(747, 379, t.archDist, { size: 10.2, fill: "#8b1e19", weight: "600" })}

          <path d="M 836 454 L 836 404 C 836 376, 898 376, 898 404 L 898 454" fill="url(#stoneDome)" stroke="#191714" stroke-width="1.3"/>
          ${bpLabel(867, 374, t.vhDist, { size: 10, fill: "#191714", weight: "600" })}

          <line x1="438" y1="438" x2="718" y2="410" stroke="#8b1e19" stroke-width="1.3" stroke-dasharray="5,4" marker-end="url(#arrRed)"/>
          ${bpLabel(574, 412, t.sight, { size: 10.2, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}
        `
      });
    },

    /* ── VII. NORDBAHNHOF ── */
    nordbahnhof: (lang) => {
      const { ui, t } = getLangPack(lang, "nordbahnhof");
      return bpFrame({
        ui, sheet: "VII / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <line x1="56" y1="340" x2="944" y2="340" stroke="#36505e" stroke-width="2" />
          <rect x="228" y="340" width="392" height="17" fill="url(#waterWash)" stroke="#36505e" stroke-width="1.4"/>

          <rect x="82" y="276" width="128" height="64" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
          <path d="M 96 340 L 96 306 A 20 20 0 0 1 136 306 L 136 340 M 156 340 L 156 306 A 20 20 0 0 1 196 306 L 196 340" fill="#3a332a" stroke="#8b1e19" stroke-width="1.3"/>
          ${bpLabel(146, 258, t.stTitle, { size: 11.2, fill: "#191714", weight: "700" })}
          ${bpLabel(146, 271, "(Nordbahnhof)", { size: 9.8, fill: "#5e5241", mono: true })}

          <rect x="56" y="357" width="160" height="32" fill="#f7f1e3" stroke="#8b1e19" stroke-width="1.3" stroke-dasharray="5,3"/>
          ${bpLabel(136, 377, t.subTracks, { size: 10.2, fill: "#8b1e19", weight: "600" })}

          <g transform="translate(762, 340)">
            <rect x="-112" y="-54" width="224" height="54" fill="#d5c6ac" stroke="#191714" stroke-width="1.6"/>
            <path d="M -94 -54 C -94 -146, 94 -146, 94 -54" fill="url(#stoneDome)" stroke="#191714" stroke-width="1.8"/>
            <rect x="-14" y="-168" width="28" height="22" fill="#d5c6ac" stroke="#191714" stroke-width="1.2"/>
            <line x1="0" y1="-168" x2="0" y2="-188" stroke="#8b1e19" stroke-width="1.8"/>
            ${bpLabel(0, -198, t.vhTop, { size: 11, fill: "#8b1e19", pill: true, pillStroke: "#8b1e19" })}
          </g>

          <line x1="762" y1="152" x2="438" y2="340" stroke="#8b1e19" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="5,4"/>
          <line x1="438" y1="340" x2="210" y2="306" stroke="#8b1e19" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="5,4"/>

          <g transform="translate(762, 340) scale(1, -0.78)" opacity="0.34">
            <rect x="-112" y="-54" width="224" height="54" fill="#7892a0" stroke="#36505e" stroke-width="1.4"/>
            <path d="M -94 -54 C -94 -146, 94 -146, 94 -54" fill="#7892a0" stroke="#36505e" stroke-width="1.6"/>
            <rect x="-14" y="-168" width="28" height="22" fill="#7892a0" stroke="#36505e" stroke-width="1.1"/>
          </g>
          ${bpLabel(762, 434, t.refl, { size: 10.2, fill: "#36505e", mono: true })}

          ${bpDim(228, 384, 620, 384, t.dimBasin, "#191714", [0, 18])}

          <g transform="translate(82, 444)">
            <rect x="0" y="0" width="528" height="84" fill="#f6efe0" stroke="#191714" stroke-width="1.1"/>
            <rect x="0" y="0" width="528" height="2.5" fill="#8b1e19"/>
            <text x="16" y="24" fill="#8b1e19" font-size="11" font-weight="700" font-family="IBM Plex Mono, monospace">${t.boxHead}</text>
            <text x="16" y="46" fill="#191714" font-size="11.2" font-family="Jost, sans-serif">${t.box1}</text>
            <text x="16" y="66" fill="#3a332a" font-size="11.2" font-family="Jost, sans-serif">${t.box2}</text>
          </g>
        `
      });
    },

    /* ── VIII. STADIUMS ── */
    stadiums: (lang) => {
      const { ui, t } = getLangPack(lang, "stadiums");
      return bpFrame({
        ui, sheet: "VIII / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <line x1="470" y1="108" x2="470" y2="526" stroke="#5e5241" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="6,5"/>

          <text x="258" y="114" text-anchor="middle" fill="#8b1e19" font-size="12" font-weight="700" font-family="Jost, sans-serif">${t.lTitle}</text>
          <text x="258" y="131" text-anchor="middle" fill="#5e5241" font-size="10" font-family="IBM Plex Mono, monospace">${t.lSub}</text>

          <g transform="translate(258, 304)">
            <ellipse cx="0" cy="0" rx="146" ry="112" fill="none" stroke="#8b1e19" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="6,4"/>
            <ellipse cx="0" cy="0" rx="108" ry="80" fill="#d5c6ac" stroke="#191714" stroke-width="1.8"/>
            <ellipse cx="0" cy="0" rx="68" ry="44" fill="#f7f1e3" stroke="#5e5241" stroke-width="1.2"/>
            <rect x="-126" y="-14" width="28" height="28" fill="#3a332a" stroke="#8b1e19" stroke-width="1.3"/>
            <rect x="-42" y="-26" width="84" height="52" fill="#7f9171" fill-opacity="0.34" stroke="#495a40" stroke-width="1.1"/>
            ${bpLabel(0, 5, t.field, { size: 10.5, fill: "#3c4b34", weight: "600" })}
            ${bpDim(-108, 134, 108, 134, t.lDim, "#191714", [0, 16])}
            ${bpLabel(0, -124, t.lDash, { size: 9.8, fill: "#8b1e19", weight: "600" })}
          </g>

          <text x="722" y="114" text-anchor="middle" fill="#8b1e19" font-size="12" font-weight="700" font-family="Jost, sans-serif">${t.rTitle}</text>
          <text x="722" y="131" text-anchor="middle" fill="#5e5241" font-size="10" font-family="IBM Plex Mono, monospace">${t.rSub}</text>

          <g transform="translate(722, 304)">
            <path d="M -166 -110 L 40 -110 A 132 132 0 0 1 40 110 L -166 110 L -166 64 L 30 64 A 64 64 0 0 0 30 -64 L -166 -64 Z"
                  fill="#cfc0a4" stroke="#8b1e19" stroke-width="2"/>
            <path d="M -154 -94 L 36 -94 A 108 108 0 0 1 36 94 L -154 94" fill="none" stroke="#191714" stroke-opacity="0.6" stroke-width="1"/>
            <path d="M -154 -78 L 32 -78 A 84 84 0 0 1 32 78 L -154 78" fill="none" stroke="#5e5241" stroke-opacity="0.65" stroke-width="1"/>
            <rect x="-148" y="-36" width="144" height="72" fill="#7f9171" fill-opacity="0.34" stroke="#495a40" stroke-width="1.2"/>
            ${bpLabel(-76, -4, t.arenaDims, { size: 10.5, fill: "#34442d", mono: true, weight: "700" })}
            ${bpLabel(-76, 12, t.arenaSub, { size: 10, fill: "#3c4b34" })}
            <rect x="-192" y="-120" width="26" height="240" fill="#b4a384" stroke="#191714" stroke-width="1.4"/>
            ${bpDim(-192, 134, 172, 134, t.rDimL, "#8b1e19", [0, 16])}
            ${bpDim(194, -110, 194, 110, t.rDimW, "#191714", [26, 4])}
          </g>

          ${bpLabel(258, 502, t.lNote, { size: 10.2, fill: "#191714", mono: true, pill: true })}
          ${bpLabel(722, 502, t.rNote, { size: 10.2, fill: "#8b1e19", mono: true, pill: true, pillStroke: "#8b1e19" })}
        `
      });
    },

    /* ── IX. HOCHSCHULSTADT ── */
    hochschulstadt: (lang) => {
      const { ui, t } = getLangPack(lang, "hochschulstadt");
      const north = [
        { x: 112, w: 126, h: 86, a: t.b1a, b: t.b1b },
        { x: 266, w: 140, h: 98, a: t.b2a, b: t.b2b },
        { x: 432, w: 136, h: 110, a: t.b3a, b: t.b3b },
        { x: 594, w: 140, h: 98, a: t.b4a, b: t.b4b },
        { x: 762, w: 126, h: 86, a: t.b5a, b: t.b5b }
      ];
      const south = [
        { x: 112, w: 126, h: 86, a: t.s1a, b: t.s1b },
        { x: 266, w: 140, h: 98, a: t.s2a, b: t.s2b },
        { x: 432, w: 136, h: 102, a: t.s3a, b: t.s3b },
        { x: 762, w: 126, h: 86, a: t.s4a, b: t.s4b }
      ];
      return bpFrame({
        ui, sheet: "IX / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <rect x="64" y="106" width="872" height="308" fill="#7f9171" fill-opacity="0.16" stroke="#495a40" stroke-width="1.2" stroke-dasharray="7,4"/>
          ${bpLabel(860, 128, t.forest, { size: 10.5, fill: "#3c4b34", weight: "600" })}

          <line x1="78" y1="260" x2="922" y2="260" stroke="#cfc0a4" stroke-width="24"/>
          <line x1="78" y1="260" x2="922" y2="260" stroke="#8b1e19" stroke-width="1.5" stroke-dasharray="8,5"/>
          ${bpLabel(500, 264, t.avenue, { size: 10.2, fill: "#8b1e19", mono: true, pill: true, pillStroke: "#8b1e19" })}

          ${north.map(b => `
            <rect x="${b.x}" y="${234 - b.h}" width="${b.w}" height="${b.h}" fill="#d5c6ac" stroke="#191714" stroke-width="1.5"/>
            <rect x="${b.x + 14}" y="${234 - b.h + 14}" width="${b.w - 28}" height="${b.h - 28}" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
            ${bpLabel(b.x + b.w/2, 234 - b.h/2 - 2, b.a, { size: 10.2, fill: "#191714", weight: "600" })}
            ${bpLabel(b.x + b.w/2, 234 - b.h/2 + 13, b.b, { size: 9.8, fill: "#5e5241" })}
          `).join("")}

          ${south.map(b => `
            <rect x="${b.x}" y="286" width="${b.w}" height="${b.h}" fill="#d5c6ac" stroke="#191714" stroke-width="1.5"/>
            <rect x="${b.x + 14}" y="300" width="${b.w - 28}" height="${b.h - 28}" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
            ${bpLabel(b.x + b.w/2, 286 + b.h/2 - 2, b.a, { size: 10.2, fill: "#191714", weight: "600" })}
            ${bpLabel(b.x + b.w/2, 286 + b.h/2 + 13, b.b, { size: 9.8, fill: "#5e5241" })}
          `).join("")}

          <rect x="594" y="286" width="140" height="98" fill="#8b1e19" fill-opacity="0.16" stroke="#8b1e19" stroke-width="2"/>
          ${bpLabel(664, 326, "Wehrtechnische", { size: 10.2, fill: "#8b1e19", mono: true, weight: "700" })}
          ${bpLabel(664, 342, "Fakultät", { size: 10.2, fill: "#8b1e19", mono: true, weight: "700" })}
          ${bpLabel(664, 359, t.wtNote1, { size: 9.2, fill: "#191714" })}
          ${bpLabel(664, 372, t.wtNote2, { size: 9, fill: "#5e5241" })}

          <text x="64" y="435" fill="#8b1e19" font-size="11.2" font-weight="700" font-family="IBM Plex Mono, monospace">${t.elevHead}</text>
          <line x1="64" y1="530" x2="624" y2="530" stroke="#191714" stroke-width="2"/>
          <rect x="86" y="464" width="516" height="66" fill="#d5c6ac" stroke="#191714" stroke-width="1.5"/>
          <polygon points="292,464 344,444 396,464" fill="#c3b397" stroke="#8b1e19" stroke-width="1.4"/>
          ${[0,1,2,3,4,5].map(i => `<line x1="${304 + i*16}" y1="464" x2="${304 + i*16}" y2="530" stroke="#191714" stroke-width="1.3"/>`).join("")}
          ${[0,1,2,3,4,5,6].map(i => `
            <rect x="${104 + i*25}" y="478" width="10" height="36" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
            <rect x="${414 + i*25}" y="478" width="10" height="36" fill="#f7f1e3" stroke="#5e5241" stroke-width="0.9"/>
          `).join("")}
        `
      });
    },

    /* ── X. GROẞER PLATZ & RING ── */
    grosser_platz_ring: (lang) => {
      const { ui, t } = getLangPack(lang, "grosser_platz_ring");
      return bpFrame({
        ui, sheet: "X / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        scaleLabel: t.scaleLabel, scaleMid: t.scaleMid,
        body: `
          <g transform="translate(46, 102)">
            <rect x="0" y="0" width="444" height="422" fill="#f6efe0" stroke="#191714" stroke-width="1.2"/>
            <rect x="0" y="0" width="444" height="3" fill="#8b1e19"/>
            <text x="16" y="24" fill="#8b1e19" font-size="11" font-weight="700" font-family="IBM Plex Mono, monospace">${t.p1Head}</text>

            <path d="M 118 96 A 104 54 0 0 1 326 96 Z" fill="url(#stoneDome)" stroke="#191714" stroke-width="1.6"/>
            ${bpLabel(222, 82, t.vh, { size: 11, fill: "#191714", weight: "600" })}

            <rect x="112" y="102" width="220" height="236" fill="#8b1e19" fill-opacity="0.1" stroke="#8b1e19" stroke-width="1.8"/>
            ${Array.from({length: 7}).map((_, r) =>
              Array.from({length: 7}).map((__, c) =>
                `<rect x="${136 + c*28}" y="${126 + r*30}" width="3.6" height="3.6" fill="#8b1e19" fill-opacity="0.38"/>`
              ).join("")
            ).join("")}
            ${bpLabel(222, 208, "~350 000 m²", { size: 13.5, fill: "#8b1e19", mono: true, weight: "700", pill: true, pillStroke: "#8b1e19" })}
            ${bpLabel(222, 232, t.crowd, { size: 10.6, fill: "#191714", pill: true })}

            <rect x="24" y="128" width="76" height="162" fill="#d5c6ac" stroke="#191714" stroke-width="1.4"/>
            ${bpLabel(62, 206, t.fp1, { size: 10.5, fill: "#191714", weight: "600" })}
            ${bpLabel(62, 222, t.fp2, { size: 10.5, fill: "#191714", weight: "600" })}

            <rect x="344" y="128" width="76" height="162" fill="#d5c6ac" stroke="#191714" stroke-width="1.4"/>
            ${bpLabel(382, 214, "OKW", { size: 11, fill: "#8b1e19", mono: true, weight: "700" })}

            <rect x="150" y="348" width="144" height="40" fill="#cfc0a4" stroke="#191714" stroke-width="1.4"/>
            ${bpLabel(222, 372, t.rt, { size: 10.5, fill: "#191714", weight: "600" })}
          </g>

          <g transform="translate(514, 102)">
            <rect x="0" y="0" width="438" height="202" fill="#f6efe0" stroke="#191714" stroke-width="1.2"/>
            <rect x="0" y="0" width="438" height="3" fill="#8b1e19"/>
            <text x="16" y="24" fill="#8b1e19" font-size="11" font-weight="700" font-family="IBM Plex Mono, monospace">${t.p2Head}</text>
            <line x1="22" y1="62" x2="416" y2="62" stroke="#191714" stroke-width="2"/>
            ${bpLabel(219, 52, t.lvl0, { size: 9.8, fill: "#191714", mono: true })}
            <rect x="38" y="76" width="166" height="36" fill="#ebe1cd" stroke="#8b1e19" stroke-width="1.4"/>
            <rect x="234" y="76" width="166" height="36" fill="#ebe1cd" stroke="#8b1e19" stroke-width="1.4"/>
            ${bpLabel(121, 98, t.at1, { size: 10.2, fill: "#8b1e19", weight: "600" })}
            ${bpLabel(317, 98, t.at2, { size: 10.2, fill: "#8b1e19", weight: "600" })}
            <rect x="64" y="128" width="310" height="40" fill="#d5c6ac" stroke="#191714" stroke-width="1.5"/>
            <line x1="88" y1="154" x2="350" y2="154" stroke="#191714" stroke-width="1.6" stroke-dasharray="8,4"/>
            ${bpLabel(219, 146, t.lvl2, { size: 10.2, fill: "#191714", weight: "600" })}
            ${bpLabel(219, 188, t.lvlNote, { size: 10, fill: "#5e5241" })}
          </g>

          <g transform="translate(514, 322)">
            <rect x="0" y="0" width="438" height="202" fill="#f6efe0" stroke="#191714" stroke-width="1.2"/>
            <rect x="0" y="0" width="438" height="3" fill="#8b1e19"/>
            <text x="16" y="24" fill="#8b1e19" font-size="11" font-weight="700" font-family="IBM Plex Mono, monospace">${t.p3Head}</text>
            <g transform="translate(219, 114)">
              <circle cx="0" cy="0" r="64" fill="none" stroke="#c7b89c" stroke-width="6"/>
              <circle cx="0" cy="0" r="64" fill="none" stroke="#8b1e19" stroke-width="1.8" stroke-dasharray="8,4"/>
              <circle cx="0" cy="0" r="24" fill="#d5c6ac" stroke="#191714" stroke-width="1.3"/>
              <line x1="-112" y1="0" x2="112" y2="0" stroke="#191714" stroke-opacity="0.65" stroke-width="1.3"/>
              <line x1="0" y1="-78" x2="0" y2="78" stroke="#191714" stroke-opacity="0.65" stroke-width="1.3"/>
              ${bpLabel(0, 4, t.center, { size: 8.8, fill: "#191714", mono: true, weight: "700" })}
              ${bpLabel(126, -24, t.ring1, { size: 10, fill: "#8b1e19", anchor: "start", weight: "600" })}
              ${bpLabel(126, -10, t.ring2, { size: 10, fill: "#8b1e19", anchor: "start", weight: "600" })}
              ${bpLabel(-126, 20, t.a10_1, { size: 10, fill: "#36505e", anchor: "end" })}
              ${bpLabel(-126, 34, t.a10_2, { size: 10, fill: "#36505e", anchor: "end" })}
            </g>
          </g>
        `
      });
    },

    /* ── XI. REALIZED VS UNBUILT ── */
    realized: (lang) => {
      const { ui, t } = getLangPack(lang, "realized");
      const meta = [
        { pct: 85, col: "#3f5d38" },
        { pct: 100, col: "#3f5d38" },
        { pct: 100, col: "#9a7432" },
        { pct: 100, col: "#3f5d38" },
        { pct: 22, col: "#9a7432" },
        { pct: 0, col: "#8b1e19" },
        { pct: 0, col: "#8b1e19" }
      ];
      return bpFrame({
        ui, sheet: "XI / XI", title: t.title, subtitle: t.subtitle,
        stampTitle: t.stampTitle, stampSub: t.stampSub, scale: t.scale,
        body: `
          <g transform="translate(48, 108)">
            <rect x="0" y="0" width="430" height="412" fill="#f6efe0" stroke="#191714" stroke-width="1.2"/>
            <rect x="0" y="0" width="430" height="3" fill="#8b1e19"/>
            <text x="18" y="28" fill="#8b1e19" font-size="11.2" font-weight="700" font-family="IBM Plex Mono, monospace">${t.p1Head}</text>

            ${t.items.map((pair, idx) => {
              const y = 66 + idx * 50;
              const m = meta[idx];
              return `
                <text x="18" y="${y}" fill="#191714" font-size="11" font-weight="600" font-family="Jost, sans-serif">${pair[0]}</text>
                <text x="412" y="${y}" text-anchor="end" fill="${m.col}" font-size="10" font-weight="600" font-family="IBM Plex Mono, monospace">${pair[1]}</text>
                <rect x="18" y="${y + 8}" width="394" height="10" fill="#e5dac4" stroke="#5e5241" stroke-width="0.8"/>
                <rect x="18" y="${y + 8}" width="${m.pct > 0 ? Math.max(6, m.pct * 3.94) : 0}" height="10" fill="${m.col}"/>`;
            }).join("")}
          </g>

          <g transform="translate(506, 108)">
            <rect x="0" y="0" width="446" height="412" fill="#f6efe0" stroke="#191714" stroke-width="1.2"/>
            <rect x="0" y="0" width="446" height="3" fill="#8b1e19"/>
            <text x="18" y="28" fill="#8b1e19" font-size="11.2" font-weight="700" font-family="IBM Plex Mono, monospace">${t.p2Head}</text>

            <rect x="210" y="54" width="26" height="316" fill="none" stroke="#8b1e19" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="5,4"/>
            <circle cx="223" cy="112" r="24" fill="none" stroke="#8b1e19" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="5,4"/>
            ${bpLabel(223, 74, t.unbuilt, { size: 9.6, fill: "#8b1e19", mono: true, weight: "700" })}

            <line x1="28" y1="184" x2="418" y2="184" stroke="#3f5d38" stroke-width="10" stroke-opacity="0.34"/>
            <line x1="28" y1="184" x2="418" y2="184" stroke="#3f5d38" stroke-width="2.2"/>
            ${bpLabel(104, 168, t.ew, { size: 10.2, fill: "#2f4729", weight: "600" })}

            <circle cx="148" cy="184" r="11" fill="#f6efe0" stroke="#3f5d38" stroke-width="2.2"/>
            <circle cx="148" cy="184" r="4" fill="#3f5d38"/>
            ${bpLabel(148, 214, t.vc, { size: 10.2, fill: "#2f4729", weight: "600" })}

            <rect x="268" y="216" width="84" height="24" fill="#9a7432" fill-opacity="0.28" stroke="#9a7432" stroke-width="1.8"/>
            ${bpLabel(310, 256, t.rc1, { size: 9.8, fill: "#6e5120", weight: "600" })}
            ${bpLabel(310, 270, t.rc2, { size: 9.4, fill: "#6e5120" })}

            <rect x="211" y="324" width="24" height="24" fill="#f6efe0" stroke="#3f5d38" stroke-width="2.2"/>
            <rect x="218" y="331" width="10" height="10" fill="#3f5d38"/>
            ${bpLabel(223, 368, t.cyl1, { size: 10.2, fill: "#2f4729", weight: "600" })}
            ${bpLabel(223, 382, t.cyl2, { size: 9.4, fill: "#3f5d38" })}

            <g transform="translate(18, 398)">
              <rect x="2" y="-8" width="8" height="8" fill="#3f5d38"/>
              <text x="16" y="0" fill="#2f4729" font-size="9.5" font-family="IBM Plex Mono, monospace">${t.leg1}</text>
              <rect x="112" y="-8" width="8" height="8" fill="#9a7432"/>
              <text x="126" y="0" fill="#6e5120" font-size="9.5" font-family="IBM Plex Mono, monospace">${t.leg2}</text>
              <rect x="268" y="-8" width="8" height="8" fill="#8b1e19"/>
              <text x="282" y="0" fill="#8b1e19" font-size="9.5" font-family="IBM Plex Mono, monospace">${t.leg3}</text>
            </g>
          </g>
        `
      });
    }
  };

  window.GERMANIA_BLUEPRINTS = blueprints;
})();
