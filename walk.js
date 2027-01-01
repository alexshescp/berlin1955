(function () {
  const ui = {
    ru: {
      title: "3D-прогулка по Берлину", view: "Ракурс", model: "Макет", street: "С улицы", map: "Карта",
      route: "Маршрут", business: "Деловой Берлин · 10 остановок", axis: "Генплан и исторический Берлин",
      play: "Автопрогулка", pause: "Пауза", link: "Карточка проекта ↗", archive: "Историческая справка ↗", sources: "Источники реконструкции", scene: "Интерактивная 3D-сцена",
      prev: "Предыдущая остановка", next: "Следующая остановка", forward: "Шаг вперёд", back: "Шаг назад",
      modelHelp: "Перетаскивайте, чтобы повернуть макет. Колесо меняет масштаб.",
      streetHelp: "WASD или стрелки — движение. Перетаскивайте, чтобы оглядеться.",
      mapHelp: "Выберите точку на карте или остановку в списке.",
      method: "Современные контуры улиц и кварталов служат основой. Остановки показывают разные годы или проекты. Рядовые дома, проезды и часть фасадов воссозданы приблизительно.",
      fallback: "Для 3D-сцены нужен WebGL. Фотографии и карточки остановок доступны в списке."
    },
    de: {
      title: "3D-Rundgang durch Berlin", view: "Ansicht", model: "Modell", street: "Straße", map: "Karte",
      route: "Route", business: "Geschäftsbauten · 10 Stationen", axis: "Stadtplanung und historisches Berlin",
      play: "Automatischer Rundgang", pause: "Pause", link: "Zur Projekttafel ↗", archive: "Historische Quelle ↗", sources: "Quellen zur Rekonstruktion", scene: "Interaktive 3D-Szene",
      prev: "Vorherige Station", next: "Nächste Station", forward: "Schritt vor", back: "Schritt zurück",
      modelHelp: "Ziehen dreht das Modell. Das Mausrad ändert den Maßstab.",
      streetHelp: "WASD oder Pfeiltasten zum Gehen. Ziehen, um sich umzusehen.",
      mapHelp: "Eine Markierung auf der Karte oder eine Station in der Liste auswählen.",
      method: "Heutige Straßen und Grundrisse bilden die Grundlage. Die Stationen zeigen verschiedene Jahre oder Entwürfe. Wohnhäuser, Zufahrten und Teile der Fassaden sind angenähert.",
      fallback: "Für die 3D-Szene ist WebGL erforderlich. Fotos und Projekttafeln sind über die Liste erreichbar."
    },
    en: {
      title: "A 3D walk through Berlin", view: "View", model: "Model", street: "Street", map: "Map",
      route: "Route", business: "Business Berlin · 10 stops", axis: "Master Plan and Historic Berlin",
      play: "Automatic walk", pause: "Pause", link: "Open project plate ↗", archive: "Historical record ↗", sources: "Reconstruction sources", scene: "Interactive 3D scene",
      prev: "Previous stop", next: "Next stop", forward: "Step forward", back: "Step back",
      modelHelp: "Drag to rotate the model. Scroll to zoom.",
      streetHelp: "Use WASD or the arrow keys to walk. Drag to look around.",
      mapHelp: "Choose a map marker or a stop in the list.",
      method: "Present-day street and building outlines provide the base. Stops show different years or proposals. Street-front buildings, access roads and parts of the façades are approximate.",
      fallback: "The 3D scene requires WebGL. Photos and project plates are still available in the stop list."
    }
  };

  const worldModule = window.BERLIN_WORLD;
  const T = window.THREE;
  const geometry = window.BERLIN_MODEL;
  const papers = window.GERMANIA_SLIDES;
  const officeStops = window.BERLIN_BUSINESS;
  const historic = window.BERLIN_HISTORIC_STOPS;
  const params = new URLSearchParams(location.search);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const langButtons = document.querySelectorAll("[data-lang]");
  const modeButtons = document.querySelectorAll("[data-mode]");
  const movement = document.getElementById("walk-movement");
  const viewport = document.getElementById("walk-viewport");
  const stopList = document.getElementById("walk-stops");
  const markerList = document.getElementById("walk-markers");
  const routeSelect = document.getElementById("walk-route");
  const previous = document.getElementById("walk-prev");
  const next = document.getElementById("walk-next");
  const play = document.getElementById("walk-play");
  const fallback = document.getElementById("walk-fallback");

  const routeDesigns = {
    wittenberg: [[52.50182,13.34298],49,-.33,0],
    romanCafe: [[52.50474,13.33697],60,-1.72,0],
    westendU: [[52.5096622,13.2733413],18,-1.18,0],
    fehrbelliner: [[52.4911291,13.3164544],18,1.08,0],
    "07": [[52.52448, 13.3697], 480, .12, Math.PI],
    "01": [[52.5203, 13.37133], 320, -.05, 0],
    "03": [[52.5102, 13.3693], 182, 0, 0],
    "02": [[52.4843, 13.3651], 174, -.10, 0],
    "06": [[52.4739, 13.3646], 350, Math.PI - .07, 0],
    "11": [[52.51136, 13.38006], 340, .116, 0],
    gate: [[52.516282, 13.377710], 73, -Math.PI / 2 + .09, 0],
    school: [[52.47817, 13.37605], 135, -Math.PI / 2 + .02, 0],
    "12": [null, 173, -Math.PI / 2, 0],
    "13": [null, 112, Math.PI / 2, 0],
    "14": [null, 76, -.05, Math.PI],
    "15": [null, 185, Math.PI / 2, 0],
    "16": [null, 105, -2.15, 0],
    "17": [null, 110, .1, 0],
    "18": [null, 300, 0, 0],
    "19": [null, 124, -.13, Math.PI],
    "20": [null, 87, -.15, Math.PI],
    "21": [null, 150, -.20, Math.PI]
  };

  const streetPoses = {
    wittenberg: [[33,1.7,26],[0,5.1,0]],
    romanCafe: [[19,1.7,41],[0,10,9]],
    westendU: [[-5,1.7,10],[0,2.1,2.7]],
    fehrbelliner: [[3.5,1.7,9],[0,1.9,1.2]],
    "07": [[127.5, 1.7, -27], [0, 12.5, -207]],
    "01": [[52, 1.7, 244], [0, 42, 138]],
    "02": [[61, 1.7, 112], [0, 41, 12]],
    "03": [[-65, 1.7, -46], [29, 4.8, 2]],
    "06": [[54, 1.7, 110], [0, 10.4, 29]],
    "18": [[-16, 1.7, 102], [64, 8.6, -34]],
    "11": [[-179, 1.7, 49.5], [-148.5, 10.3, 30]],
    "12": [[-32, 1.7, 147], [0, 13.3, 25]],
    "19": [[8, 1.7, 49], [-2, 10.2, 16]],
    gate: [[-5, 1.7, 65], [0, 10.4, 1]],
    school: [[-3, 1.7, 57], [0, 6.2, 29.4]]
  };
  Object.assign(routeDesigns,{"reichstag": [[52.518597122302154, 13.376100443131461], 144, -1.5707963267948966, 0],
    "victory": [[52.51450539568345, 13.350118168389955], 78, 0, 0],
    "church": [[52.504793165467625, 13.335081240768094], 106, -1.84, 0],
    "stationZoo": [[52.50769784172662, 13.332644017725258], 225, 1.12, 0],
    "zoo": [[52.50562050359712, 13.339763663220088], 56, 0.29, 0],
    "fountain": [[52.5101743705036, 13.335555096011817], 29, 0, 0],
    "northRail": [[52.52681024329098, 13.369238480264366], 104, 0.12, 0],
    "southRail": [[52.473460431663554, 13.364549376668839], 104, 3.0715926535897933, 0],
    "rocket": [[52.47464878165568, 13.363531263871087], 32, 3.0715926535897933, 0]});
  Object.assign(streetPoses,{"reichstag": [[-30, 1.7, 124], [0, 18, 42]],
    "victory": [[24, 1.7, 87], [0, 29, 0]],
    "church": [[6, 1.7, 68], [0, 22, 16]],
    "stationZoo": [[-11, 1.7, 59], [-6, 6, 24]],
    "zoo": [[9, 1.7, 28], [0, 4.2, 0]],
    "fountain": [[6, 1.7, 14], [0, 2, 0]],
    "northRail": [[3.6, 2.03, 9], [7, 3.55, -8]],
    "southRail": [[3.6, 2.03, 9], [7, 3.55, -8]],
    "rocket": [[-9, 1.7, 23], [0, 6, 0]]});
  const worldEntrances = { "12": [[-60,1.7,136],[-27,11,25]] };
  const replacedParcels = {
    "03": [-88, 88, -88, 88],
    "11": [-212, 213, -133, 34],
    "12": [-123, 123, -43, 42],
    gate: [-34, 34, -9, 9],
    school: [-57, 57, -61, 43]
  };

  function routeStop(paper) {
    const [coords, size, rotation, direction] = routeDesigns[paper.id];
    return {
      ...paper,
      ...historic[paper.id],
      size, rotation, direction,
      replacement: replacedParcels[paper.id],
      streetPose: streetPoses[paper.id],
      position: geometry?.point(coords || paper.geo)
    };
  }

  const routes = {
    axis: ["07", "northRail", "01", "reichstag", "gate", "victory", "fountain", "zoo", "stationZoo", "church", "romanCafe", "wittenberg", "fehrbelliner", "westendU", "11", "03", "02", "school", "06", "southRail", "rocket"].map((id) =>
      routeStop(papers.find((paper) => paper.id === id) || historic[id])),
    business: ["12", "13", "14", "15", "16", "17", "18", "19", "20", "21"].map((id) => routeStop(officeStops.find((paper) => paper.id === id)))
  };
  const initialId = params.get("stop");
  let route = routes.axis.some((stop) => stop.id === initialId) ? "axis" : "business";
  let index = Math.max(0, routes[route].findIndex((stop) => stop.id === initialId));
  let lang = params.get("lang");
  if (!(lang in ui)) {
    try { lang = localStorage.getItem("germania_lang"); } catch (error) {}
  }
  if (!Object.hasOwn(ui, lang)) lang = "ru";
  let mode = ["model","street","map","world"].includes(params.get("view")) ? params.get("view") : "model";
  let future=params.get("era")!=="archive", installations;
  let dusk=params.get("time")==="dusk",lighting,blocks;
  const timeButton=document.getElementById("walk-time");
  timeButton.addEventListener("click",()=>{
    dusk=!dusk;
    if(dusk)params.set("time","dusk");else params.delete("time");
    eraLabel();updateUrl();requestFrame();
  });
  const eraButton=document.getElementById("walk-era");
  function eraLabel(){
    const labels={
      ru:["Архив","1955 · Антиутопия","Сменить эпоху"],
      en:["Archive","1955 · Dystopia","Switch setting"],
      de:["Archiv","1955 · Dystopie","Zeitebene wechseln"]
    }[lang];
    eraButton.textContent=labels[Number(future)]+" ⇄";
    eraButton.title=labels[2]+" · "+labels[Number(!future)];
    eraButton.setAttribute("aria-label",labels[Number(future)]+". "+eraButton.title);
    eraButton.setAttribute("aria-pressed",String(future));
    timeButton.hidden=eraButton.hidden=!renderer || mode==="map";
    timeButton.textContent={ru:["День","Сумерки"],en:["Day","Dusk"],de:["Tag","Dämmerung"]}[lang][+dusk]+" ⇄";
    timeButton.title={ru:"Сменить время суток",en:"Change time of day",de:"Tageszeit wechseln"}[lang];
    timeButton.setAttribute("aria-pressed",String(dusk));
  }
  eraButton.addEventListener("click",()=>{
    future=!future;
    params.set("era",future?"1955":"archive");
    eraLabel();updateUrl();requestFrame();
  });
  let transitView=mode==="world"?params.get("transit"):null;
  let platform=(transitView==="platform"||params.get("platform")==="zoo") && currentIdIsZoo();
  function currentIdIsZoo(){return mode==="world"&&routes[route][index].id==="stationZoo"}
  let world, worldReturnMode="model", savedWorld=null;
  let worldLight=null, sprint=false;
  let autoTimer = null;
  let renderer, scene, camera, environment, sunlight, sky, streetLife, pavementLife;
  let frame = 0, ambientTimer = 0;
  let shadowStop;
  let lastFrame = 0;
  let transition = null;
  let orbitAngle = 0;
  let orbitHeight = 0;
  let zoom = 1;
  let yaw = 0;
  let pitch = 0;
  let drag = null;

  const keys = new Set();
  const streetAnchors = new Map();
  const current = () => routes[route][index];
  const walking=()=>mode==="street"||mode==="world";
  const moving=()=>["forward","back","left","right"].some((key)=>keys.has(key)) ||
    Boolean(mode==="world" && (world?.motion.ahead || world?.motion.side));
  const text = (value) => typeof value === "object" ? value[lang] : value;
  const write = (id, value) => { document.getElementById(id).textContent = value; };
  const translation = () => ui[lang];

  const subwayRooms=new Map();
  const subwayStops=[...routes.axis,...routes.business].filter(stop=>window.BERLIN_SUBWAY.stations[stop.id]);
  const subwayButton=document.getElementById("world-subway");
  let nearbySubway=null;
  function portalPos(stop){
    const [px,pz]=window.BERLIN_SUBWAY.stations[stop.id]?.portal||[0,0];
    return new T.Vector3(px,0,pz).applyAxisAngle(new T.Vector3(0,1,0),stop.rotation).add(stop.position);
  }
  function underground(){
    return mode==="world" && transitView==="ubahn" && window.BERLIN_SUBWAY.stations[current().id];
  }
  function subwayRoom(){
    const stop=current();
    if(!subwayRooms.has(stop.id))subwayRooms.set(stop.id,window.BERLIN_SUBWAY.create(stop.id,stop.position));
    return subwayRooms.get(stop.id);
  }
  function subwayAction(){
    const below=Boolean(underground());
    const camFlat=new T.Vector3(camera.position.x,0,camera.position.z);
    nearbySubway=below?current():subwayStops.find(stop=>{
      const p=portalPos(stop);p.y=0;
      if(camFlat.distanceToSquared(p)<54**2)return true;
      const w=stop.streetPose?new T.Vector3(stop.streetPose[0][0],0,stop.streetPose[0][2]).applyAxisAngle(new T.Vector3(0,1,0),stop.rotation).add(stop.position):stop.position;
      w.y=0;
      return camFlat.distanceToSquared(w)<46**2;
    });
    subwayButton.hidden=!nearbySubway;
    if(nearbySubway)subwayButton.textContent=below?{ru:"↑ На площадь",de:"↑ Zum Platz",en:"↑ To the square"}[lang]:"↓ U-Bahn";
    document.body.classList.toggle("in-subway",below);
  }
  subwayButton.onclick=()=>{
    if(!nearbySubway)return;
    const enter=!underground();
    route=routes.axis.includes(nearbySubway)?"axis":"business";
    index=routes[route].indexOf(nearbySubway);
    transitView=enter?"ubahn":null;platform=false;
    clearControls();renderPanel();placeCamera(false);updateUrl();viewport.focus({preventScroll:true});
  };

  function urlForSlide(id) {
    return `index.html?lang=${lang}#slide-${id}`;
  }

  function updateUrl() {
    params.set("lang", lang);
    params.delete("platform");
    if(transitView&&mode==="world")params.set("transit",transitView);else params.delete("transit");
    params.set("stop", current().id);
    if (mode === "model") params.delete("view");
    else params.set("view", mode);
    history.replaceState(null, "", "?" + params.toString());
  }

  function translate() {
    const t = translation();
    const chrome = window.GERMANIA_I18N.ui[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    write("walk-brand", chrome.brandTitle);
    write("walk-sub", chrome.brandSub);
    document.getElementById("archive-eagle").setAttribute("aria-label", chrome.archiveEagle);
    write("walk-coat-label", chrome.historicCoat);
    write("nav-archive", chrome.navArchive);
    write("nav-business", chrome.navBusiness);
    write("nav-walk", chrome.navWalk);
    document.getElementById("walk-nav").setAttribute("aria-label", chrome.sections);
    document.getElementById("nav-archive").href = urlForSlide("00");
    document.getElementById("nav-business").href = urlForSlide("12");
    document.getElementById("nav-walk").href = `walk.html?lang=${lang}&stop=${current().id}`;
    write("walk-title", t.title);
    write("mode-model", t.model);
    write("mode-street", t.street);
    write("mode-map", t.map);
    write("mode-world",worldModule.ui[lang].enter);
    world?.setLanguage(lang);
    write("route-label", t.route);
    write("route-business", t.business);
    write("route-axis", t.axis);
    write("walk-method", t.method);
    write("walk-credits", {ru:"Модели и лицензии ↗",de:"Modelle und Lizenzen ↗",en:"Models and licenses ↗"}[lang]);
    viewport.setAttribute("aria-label", t.scene);
    document.getElementById("walk-modes").setAttribute("aria-label", t.view);
    previous.setAttribute("aria-label", t.prev);
    next.setAttribute("aria-label", t.next);
    movement.firstElementChild.setAttribute("aria-label", t.forward);
    movement.lastElementChild.setAttribute("aria-label", t.back);
    langButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.lang === lang);
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    write("walk-fallback", t.fallback);
    renderPanel();
  }

  function renderPanel() {
    const stop = current();
    eraLabel();
    const t = translation();
    routeSelect.value = route;
    viewport.dataset.route = route;
    previous.disabled = index === 0;
    next.disabled = index === routes[route].length - 1;
    play.disabled = !renderer;
    play.textContent = autoTimer ? t.pause : t.play;
    play.setAttribute("aria-pressed", String(Boolean(autoTimer)));
    write("walk-status", [text(stop.status), stop.dates].filter(Boolean).join(" · "));
    write("walk-project-title", text(stop.title));
    write("walk-address", stop.address || text(stop.subtitle));
    write("walk-description", text(stop.summary));
    const photo = document.getElementById("walk-photo");
    photo.parentElement.hidden = !stop.thumb;
    if (stop.thumb) photo.src = stop.thumb;
    else photo.removeAttribute("src");
    const photoView = stop.views?.find((view) => view.src === stop.thumb);
    photo.alt = text(photoView?.caption || stop.title);
    photo.classList.toggle("walk-photo-drawing", stop.id === "18");
    const link = document.getElementById("walk-project-link");
    link.href = stop.primary || urlForSlide(stop.id);
    link.textContent = stop.primary ? t.archive : t.link;
    if (stop.primary) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }

    const evidence = document.getElementById("walk-evidence");
    evidence.hidden = !stop.sources;
    write("walk-evidence-title", t.sources);
    write("walk-evidence-detail", stop.detail ? text(stop.detail) : "");
    document.getElementById("walk-evidence-detail").hidden = !stop.detail;
    document.getElementById("walk-sources").replaceChildren(...(stop.sources || []).map(({title,href}) => {
      const row = document.createElement("li");
      const source = document.createElement("a");
      source.href = href;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.textContent = text(title) + " ↗";
      row.append(source);
      return row;
    }));
    write("walk-step", `${index + 1} / ${routes[route].length} · ${text(stop.shortTitle)}`);
    write("walk-instructions",renderer ? t[(mode==="world"?"street":mode)+"Help"] : "");
    viewport.setAttribute("aria-describedby",mode==="world"?"world-help":"walk-instructions");
    document.getElementById("walk-step").hidden=mode==="world";

    modeButtons.forEach((button) => {
      button.disabled = !renderer;
      button.setAttribute("aria-pressed", String(mode === button.dataset.mode));
    });

    const list = routes[route];
    const markers = list.map((item, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "walk-marker";
      button.textContent = i + 1;
      button.title = text(item.title);
      button.setAttribute("aria-label", text(item.title));
      fixSelection(button, i);
      button.addEventListener("click", () => {
        selectStop(i, true);
        viewport.focus({ preventScroll: true });
      });
      return button;
    });
    markerList.replaceChildren(...markers);
    markerList.hidden = !renderer || mode !== "map";
    movement.hidden = !renderer || mode !== "street";

    const buttons = list.map((item, i) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      const number = document.createElement("span");
      const caption = document.createElement("span");
      button.type = "button";
      button.dataset.stop = item.id;
      number.textContent = String(i + 1).padStart(2, "0");
      caption.textContent = text(item.title);
      button.append(number, caption);
      fixSelection(button, i);
      button.addEventListener("click", () => {
        selectStop(i, mode === "map");
        stopList.querySelector(`[data-stop="${item.id}"]`).focus({ preventScroll: true });
      });
      li.append(button);
      return li;
    });
    stopList.replaceChildren(...buttons);
  }

  function fixSelection(button, i) {
    if (i === index) button.setAttribute("aria-current", "step");
  }

  function getPose() {
    const stop = current();
    const p = stop.position;
    if (mode === "map") {
      const bounds = new T.Box3().setFromPoints(routes[route].map((item) => item.position));
      const size = bounds.getSize(new T.Vector3());
      const center = bounds.getCenter(new T.Vector3());
      const fov = Math.tan(T.MathUtils.degToRad(54 / 2));
      const h = Math.max(size.z, size.x / camera.aspect) / (1.60 * fov);
      return { position: center.clone().add(new T.Vector3(0, h, h * .11)), target: center };
    }
    if(underground())return subwayRoom().pose();
    if(platform&&currentIdIsZoo()){
      const at=(x,y,z)=>new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),stop.rotation).add(stop.position);
      return {position:at(46.4,10.54,6.32),target:at(36.5,10.02,11.54)};
    }
    if(mode==="world"&&transitView==="tram"&&stop.id==="01"){
      const at=(x,y,z)=>new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),stop.rotation).add(stop.position);
      const target=at(-17,2.09,225);
      return {position:resolveStreetEye(at(-1.6,1.75,237.6),target,true),target};
    }
    if(mode==="world"&&transitView==="bus"&&stop.id==="19"){
      const target=new T.Vector3(-6962,2.04,100.95);
      return {position:resolveStreetEye(new T.Vector3(-6974.6,1.7,99.02),target,true),target};
    }
    if(walking()) return streetPoseFor(stop,mode==="world");
    const anchor=streetAnchor(stop);
    const streetAngle=stop.streetPose
      ?stop.rotation+Math.atan2(stop.streetPose[0][0],stop.streetPose[0][2])
      :anchor?Math.atan2(anchor.x-p.x,anchor.z-p.z):stop.rotation+stop.direction;
    const angle=streetAngle+.38+orbitAngle;
    const tall=stop.id==="01";
    const distance=stop.size*(camera.aspect<1?1.5:1.06)*(tall?1.55:1)*zoom;
    const elevation=(tall?.68:.48)+orbitHeight;
    const height=Math.max(stop.size*.17,stop.size*elevation*zoom);
    const eye=p.clone().add(new T.Vector3(Math.sin(angle)*distance,height,Math.cos(angle)*distance));
    if(environment.urban.blocked(eye,2)) {
      for(const lift of [8,16,30,58,98,160,250]) {
        const raised=eye.clone().setY(height+lift);
        if(environment.urban.blocked(raised,2)) continue;
        eye.y=raised.y;
        break;
      }
    }
    return {position:eye,target:p.clone().setY(stop.size*(tall?.25:.10))};
  }

  function streetAnchor(stop) {
    if(!streetAnchors.has(stop.id)) streetAnchors.set(stop.id,environment.urban.cameraAnchor(stop));
    return streetAnchors.get(stop.id);
  }

  function streetPoseFor(stop,continuous=false) {
    const p=stop.position;
    if(stop.id==="14"){
      const target=new T.Vector3(-2100.6,4.35,2749.7);
      return {position:resolveStreetEye(new T.Vector3(-2084.25,1.7,2741.5),target,continuous),target};
    }
    const pose=(continuous && worldEntrances[stop.id]) || stop.streetPose;
    if(pose) {
      const [eye,target]=pose.map((offset)=>new T.Vector3(...offset)
        .applyAxisAngle(new T.Vector3(0,1,0),stop.rotation).add(p));
      return {position:resolveStreetEye(eye,target,continuous),target};
    }
    const feature=environment.streetFeatures.get(stop.id);
    if(feature) {
      const target=feature.position.clone().setY(feature.userData.focus);
      const eye=target.clone().add(new T.Vector3(0,0,feature.userData.distance)
        .applyAxisAngle(new T.Vector3(0,1,0),feature.rotation.y)).setY(1.7);
      return {position:resolveStreetEye(eye,target,continuous),target};
    }
    const anchor=streetAnchor(stop);
    const angle=stop.rotation+stop.direction-.21;
    const distance=stop.size*.54+13;
    const eye=anchor || p.clone().add(new T.Vector3(Math.sin(angle)*distance,1.7,Math.cos(angle)*distance));
    const target=p.clone().setY(3.8);
    return {position:resolveStreetEye(eye,target,continuous),target};
  }

  function resolveStreetEye(eye,target,continuous) {
    const urban=environment.urban;
    const canStand=(point)=>continuous?urban.worldAtlas().canWalk(point):!urban.blocked(point,.8);
    if(canStand(eye)) return eye;
    const away=eye.clone().sub(target).setY(0).normalize();
    const side=new T.Vector3(away.z,0,-away.x);
    for(const step of [3,6,9,13,18,26,38,53,70,95,130]) {
      for(const [a,b] of [[1,0],[1,.55],[1,-.55],[0,1],[0,-1],[-1,0]]) {
        const candidate=eye.clone().addScaledVector(away,a*step).addScaledVector(side,b*step);
        if(canStand(candidate)) return candidate;
      }
    }
    return eye;
  }

  function lightAt(center,extent) {
    const shadow=sunlight.shadow;
    sunlight.target.position.copy(center);
    sunlight.position.copy(center).add(new T.Vector3(-extent,extent*1.5,extent*.65));
    Object.assign(shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,near:1,far:extent*5});
    shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate=true;
  }

  function placeCamera(animated) {
    if(!renderer) return;
    const stop=current();
    if(mode!=="map" && mode!=="world" && shadowStop!==stop.id) {
      shadowStop=stop.id;
      lightAt(stop.position,Math.max(140,stop.size*1.35));
    }
    const {position,target}=getPose();
    const desired=camera.clone();
    desired.position.copy(position);
    desired.lookAt(target);
    if(animated && !reducedMotion) {
      const distance=camera.position.distanceTo(position);
      transition={
        start:performance.now(),duration:distance>280?1250:650,
        from:camera.position.clone(),to:position,
        fromRotation:camera.quaternion.clone(),toRotation:desired.quaternion,
        lift:distance>280 && mode!=="map"?Math.min(distance*.17,750):0,
      };
    } else {
      transition=null;
      camera.position.copy(position);
      camera.quaternion.copy(desired.quaternion);
      syncLook();
    }
    requestFrame();
  }

  function syncLook() {
    const look = new T.Euler().setFromQuaternion(camera.quaternion, "YXZ");
    yaw = look.y;
    pitch = look.x;
  }

  function clearControls() {
    keys.clear();
    sprint=false;
    drag=null;
  }

  function activateWorld() {
    if(!world) {
      const atlas=environment.urban.worldAtlas();
      const stops=Object.values(routes).flat().map((stop)=>{
        const entrance=streetPoseFor(stop,true).position;
        return {
          ...stop,x:stop.position.x,z:stop.position.z,
          walkX:entrance.x,walkZ:entrance.z,region:atlas.regionAt(entrance.x,entrance.z),
        };
      });
      world=worldModule.create({
        atlas,stops,viewport,canvas:renderer.domElement,clear:clearControls,wake:requestFrame,
        record:(id)=>stops.find((stop)=>stop.id===id)?.primary || urlForSlide(id),
        leave:()=>setMode(worldReturnMode),
        travel:(id,view)=>{
          transitView=view||null;
          platform=view==="platform";
          const destinationRoute=Object.keys(routes).find((key)=>routes[key].some((stop)=>stop.id===id));
          if(!destinationRoute) return;
          route=destinationRoute;
          index=routes[route].findIndex((stop)=>stop.id===id);
          clearControls();
          worldLight=null;
          renderPanel();
          placeCamera(false);
          updateUrl();
        },
      });
      world.setLanguage(lang);
    }
    worldLight=null;
    shadowStop=null;
    world.setActive(true);
  }

  function setMode(newMode) {
    const leavingSubway=Boolean(underground());
    if(newMode!=="world"){platform=false;transitView=null;document.body.classList.remove("in-subway");}
    if(!renderer || mode===newMode) return;
    const previousMode=mode;
    const position=camera.position.clone();
    const rotation=camera.quaternion.clone();
    const wasWalking=previousMode==="street" && !transition;
    stopAuto();
    clearControls();
    if(previousMode==="world") {
      savedWorld=leavingSubway?null:{id:current().id,position,rotation};
      world.setActive(false);
    }
    mode=newMode;
    if(mode==="world") {
      worldReturnMode=previousMode;
      activateWorld();
      const atlas=environment.urban.worldAtlas();
      const resume=wasWalking && atlas.canWalk(position) ? {position,rotation}
        : savedWorld?.id===current().id && atlas.canWalk(savedWorld.position) ? savedWorld : null;
      if(resume) {
        transition=null;
        camera.position.copy(resume.position);
        camera.quaternion.copy(resume.rotation);
        syncLook();
      } else placeCamera(false);
      resize();
      world.update(camera.position,yaw,true);
    } else {
      placeCamera(previousMode!=="world");
      if(previousMode==="world") document.getElementById("mode-world").focus({preventScroll:true});
    }
    renderPanel();
    updateUrl();
  }

  function selectStop(nextIndex, enterStreet = false) {
    stopAuto();
    if (!routes[route][nextIndex]) return;
    transitView=null;platform=false;
    index = nextIndex;
    zoom = 1;
    orbitAngle = 0;
    orbitHeight = 0;
    keys.clear();
    if (enterStreet) mode = "street";
    renderPanel();
    placeCamera(true);
    updateUrl();
  }

  function changeRoute() {
    const selected = routeSelect.value;
    if (selected === route) return;
    route = selected;
    selectStop(0);
  }

  function stopAuto() {
    if (!autoTimer) return;
    clearTimeout(autoTimer);
    autoTimer = null;
    play.textContent = translation().play;
    play.setAttribute("aria-pressed", "false");
  }

  function startAuto() {
    if (autoTimer) {
      stopAuto();
      return;
    }
    if (!renderer) return;
    if (index >= routes[route].length - 1) index = 0;
    mode = "street";
    keys.clear();
    const schedule = () => {
      autoTimer = setTimeout(() => {
        index += 1;
        if (!routes[route][index]) {
          index -= 1;
          stopAuto();
          return;
        }
        schedule();
        renderPanel();
        placeCamera(true);
        updateUrl();
      }, 7500);
    };
    schedule();
    renderPanel();
    placeCamera(true);
    updateUrl();
  }

  function updateMarkers() {
    const marks = [...markerList.children];
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    const positions = [];
    routes[route].forEach((stop, i) => {
      const p = stop.position.clone().project(camera);
      const x = (p.x + 1) * w / 2;
      const y = (1 - p.y) * h / 2;
      const neighbors = positions.filter((placed) => Math.abs(placed.x - x) < 27 && Math.abs(placed.y - y) < 28).length;
      positions.push({ x, y });
      marks[i].hidden = p.z < -1 || p.z > 1 || x < 12 || y < 12 || x > w - 12 || y > h - 12;
      marks[i].style.left = `${x}px`;
      marks[i].style.top = `${Math.max(14, y - neighbors * 26)}px`;
    });
  }

  function requestFrame() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    clearTimeout(ambientTimer);
    const delta=Math.min((now-lastFrame)/1000,mode==="world"?.20:.05);
    lastFrame = now;
    if (transition) {
      const t = T.MathUtils.clamp((now - transition.start) / transition.duration, 0, 1);
      const ease = t * t * (3 - 2 * t);
      camera.position.lerpVectors(transition.from, transition.to, ease);
      camera.position.y += Math.sin(Math.PI * ease) * transition.lift;
      camera.quaternion.slerpQuaternions(transition.fromRotation, transition.toRotation, ease);
      if (t === 1) {
        transition = null;
        syncLook();
      }
    } else if (walking() && (mode!=="world" || !world.paused())) {
      const previousY=camera.position.y;
      advanceCamera(delta);
      if(!underground())for(const [id,bx,bz] of [["01",-66,225],["06",-36,124]]){
        const stop=routes.axis.find(s=>s.id===id);
        const local=camera.position.clone().sub(stop.position).applyAxisAngle(new T.Vector3(0,1,0),-stop.rotation);
        const x=local.x-bx,z=Math.abs(local.z-bz);
        if(id==="01" && Math.abs(local.x)<97 && local.z>157.47 && local.z<179.4){
          camera.position.y=1.7+(179.4-local.z)*.348;
          break;
        }
        const deck=Math.abs(x)<=1.8 && z<14.95 && previousY>6;
        const stairs=x>=1.8 && x<=13.82 && Math.abs(z-13.4)<1.53;
        const height=deck?5.86:stairs?(13.82-x)*5.86/12.02:0;
        if(height>0 && Math.abs(previousY-1.7-height)<.85)camera.position.y=1.7+height;
      }
    }
    if(mode==="world") {
      subwayAction();
      if(underground()){
        const station=subwayRoom(),animate=!reducedMotion&&!document.hidden&&!world.paused();
        world.update(camera.position,yaw);
        write("world-location","U · "+station.name);
        camera.near=.08;camera.fov=67;camera.updateProjectionMatrix();
        station.frame(animate?delta:0);
        renderer.render(station.scene,camera);
        if(moving()&&!world.paused())requestFrame();
        else if(animate)ambientTimer=setTimeout(requestFrame,40);
        return;
      }
      if(!worldLight || worldLight.distanceToSquared(camera.position)>52**2) {
        worldLight=camera.position.clone().setY(0);
        lightAt(worldLight,170);
      }
      world.update(camera.position,yaw);
    }

    const streetView = mode !== "map" && !transition;
    scene.fog.near = streetView ? 175 : 18000;
    scene.fog.far = streetView ? 1200 : 42000;
    sky.visible = mode !== "map";
    sky.position.copy(camera.position);
    environment.urban.update(camera.position, mode);
    renderer.shadowMap.enabled = mode !== "map";
    camera.near = mode === "map" ? Math.max(.35, camera.position.y * .3) : mode === "model" ? 5 : .35;
    camera.fov=mode==="world"?67:mode==="street"?62:54;
    camera.updateProjectionMatrix();
    environment.routePaths.axis.visible = mode === "map" && route === "axis";
    environment.routePaths.business.visible = mode === "map" && route === "business";
    const active=walking() && !transition;
    if(!pavementLife && mode!=="map") {
      const views=Object.values(routes).flat().map(stop=>({...streetPoseFor(stop,true),id:stop.id}));
      blocks=window.BERLIN_BLOCKS.create(scene,environment.urban.worldAtlas(),views);
      pavementLife=window.BERLIN_STREET.furnish(scene,environment.urban.worldAtlas(),views);
      renderer.shadowMap.needsUpdate=true;
    }
    if(active && !streetLife) {
      streetLife=window.BERLIN_LIFE?.create(scene,environment.urban,Object.values(routes).flat());
    }
    const animate=active && !reducedMotion && !document.hidden && (mode!=="world" || !world.paused());
    blocks?.(camera.position,mode!=="map");
    pavementLife?.(camera.position,mode!=="map",animate?Math.min(delta,.12):0);
    if(active&&!environment.transit)environment.transit=window.BERLIN_TRANSIT.create(scene,environment.urban.worldAtlas());
    const railActive=environment.transit?.frame(camera.position,active,animate?Math.min(delta,.12):0);
    const populated=streetLife?.(camera.position,active,animate?Math.min(delta,.12):0,future);
    if(future && mode!=="map" && !installations)
      installations=window.BERLIN_1955.create(scene,Object.values(routes).flat(),environment.urban,streetPoseFor,requestFrame);
    installations?.(camera.position,future && mode!=="map",animate?Math.min(delta,.12):0);
    if(animate && environment?.fountains?.length) {
      const ft = now * 0.00155;
      for(const obj of environment.fountains) {
        if(obj.userData.fountainJet) {
          const {phase, baseY} = obj.userData.fountainJet;
          const pulse = 1 + 0.041 * Math.sin(ft * 2.1 + phase);
          obj.scale.set(1, pulse, 1);
          if(baseY) obj.position.y = baseY + 0.08 * Math.sin(ft * 2.5 + phase);
        } else if(obj.userData.fountainRipple) {
          const r = 0.72 + 0.55 * (((ft * 0.35 + obj.userData.fountainRipple.phase) % 1));
          obj.scale.set(r, 1, r);
          if(obj.material?.opacity !== undefined) obj.material.opacity = 0.78 - (r - 0.72) * 0.6;
        }
      }
      environment.updateSpray(ft,camera.position);
    }
    lighting(camera.position,dusk && mode!=="map");
    renderer.render(scene, camera);
    if (mode === "map") updateMarkers();
    if(transition || (walking() && moving() && !(mode==="world" && world.paused())) ||
      (autoTimer && !reducedMotion)) requestFrame();
    else if(animate && (railActive || populated || ["fountain","03","zoo"].includes(current().id))) {
      // Cap ambient motion while stationary. Input still wakes the next frame.
      ambientTimer=setTimeout(requestFrame,Math.max(0,32-(performance.now()-now)));
    }
  }

  function advanceCamera(delta) {
    const continuous=mode==="world";
    const motion=continuous?world.motion:null;
    const forward=Number(keys.has("forward"))-Number(keys.has("back"))+(motion?.ahead || 0);
    const ahead=forward || (autoTimer && !reducedMotion ? .45 : 0);
    const side=Number(keys.has("right"))-Number(keys.has("left"))+(motion?.side || 0);
    if(!ahead && !side) return;
    const direction=new T.Vector3(-Math.sin(yaw)*ahead+Math.cos(yaw)*side,0,-Math.cos(yaw)*ahead-Math.sin(yaw)*side);
    if(direction.lengthSq()>1) direction.normalize();
    direction.multiplyScalar(delta*(continuous?(sprint?6.8:3.55):6));
    if(underground()){subwayRoom().walk(camera.position,direction);return;}
    if(platform&&currentIdIsZoo()) {
      const stop=current();
      const p=camera.position.clone().add(direction).sub(stop.position).applyAxisAngle(new T.Vector3(0,1,0),-stop.rotation);
      p.x=T.MathUtils.clamp(p.x,-107.5,107.5);
      p.z=T.MathUtils.clamp(p.z,-8.92,8.92);
      if(Math.abs(p.x-19*Math.round(p.x/19))<.42&&Math.abs(Math.abs(p.z)-3.22)<.42)return;
      camera.position.copy(p.applyAxisAngle(new T.Vector3(0,1,0),stop.rotation).add(stop.position));
      return;
    }
    const proposed=camera.position.clone().add(direction).setY(1.7);
    if(!continuous) {
      const center=current().position;
      const radius=current().size*1.7;
      const offset=proposed.clone().sub(center);
      if(offset.length()>radius) proposed.copy(center).add(offset.setLength(radius)).setY(1.7);
      if(!environment.urban.blocked(proposed,.43) && !environment.urban.worldAtlas().furnished?.(proposed.x,proposed.z,.24)) camera.position.copy(proposed);
      return;
    }
    const atlas=environment.urban.worldAtlas();
    const steps=Math.max(1,Math.ceil(direction.length()/.28));
    direction.multiplyScalar(1/steps);
    for(let i=0;i<steps;i++) {
      const next=camera.position.clone().add(direction).setY(1.7);
      if(atlas.canWalk(next)) {
        camera.position.copy(next);
        continue;
      }
      // Slide along a facade or kerb when diagonal movement hits it.
      for(const axis of ["x","z"]) {
        const slide=camera.position.clone().setY(1.7);
        slide[axis]=next[axis];
        if(atlas.canWalk(slide)) camera.position[axis]=slide[axis];
      }
      if(!atlas.regionAt(next.x,next.z)) world.notice("edge");
    }
  }

  function resize() {
    if (!renderer || !viewport.clientWidth || !viewport.clientHeight) return;
    renderer.setSize(viewport.clientWidth, viewport.clientHeight, false);
    camera.aspect = viewport.clientWidth / viewport.clientHeight;
    camera.updateProjectionMatrix();
    if(mode==="world") {
      world?.update(camera.position,yaw,true);
      requestFrame();
    } else placeCamera(false);
  }

  function init() {
    if (!T || !geometry) {
      fallback.hidden = false;
      return;
    }
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: false, stencil: true });
    } catch (error) {
      fallback.hidden = false;
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.setClearColor(0xe3e8e8);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.10;
    renderer.domElement.setAttribute("aria-hidden", "true");
    viewport.prepend(renderer.domElement);
    scene = new T.Scene();
    scene.fog = new T.Fog(0xe2e7e8, 170, 1200);
    sky = window.BERLIN_MATERIALS.sky();
    scene.add(sky);
    camera = new T.PerspectiveCamera(54, 1, .32, 46000);
    scene.add(new T.HemisphereLight(0xe1ecfc, 0xb1a28e, 1.39));
    sunlight = new T.DirectionalLight(0xffedda, 3.04);
    sunlight.castShadow = true;
    sunlight.shadow.mapSize.set(2048, 2048);
    sunlight.shadow.normalBias = .056;
    sunlight.shadow.bias = -.00012;
    scene.add(sunlight, sunlight.target);
    const stops = [...routes.axis, ...routes.business];
    environment = geometry.landscape(scene, stops, routes);
    lighting=window.BERLIN_LIGHTING.create(scene,sky,sunlight);
    window.BERLIN_ASSETS?.start(renderer,scene,requestFrame);
    if(mode==="world") {
      activateWorld();
      placeCamera(false);
    }
    window.addEventListener("berlin-material",requestFrame);
    document.addEventListener("visibilitychange",requestFrame);
    new ResizeObserver(resize).observe(viewport);
    resize();
  }

  const directions = {
    KeyW: "forward", ArrowUp: "forward", KeyS: "back", ArrowDown: "back",
    KeyA: "left", ArrowLeft: "left", KeyD: "right", ArrowRight: "right"
  };

  window.addEventListener("keydown",(event)=>{
    if(!renderer || !walking() || event.metaKey || event.ctrlKey || event.altKey
      || event.target.closest?.("input, textarea, select")) return;
    if(mode==="world") {
      if(event.code==="KeyM") {
        event.preventDefault();
        if(!event.repeat) world.toggleMap();
        return;
      }
      if(event.code==="Escape" && !world.paused()) {
        world.onEscape();
        return;
      }
      if(world.paused()) return;
      sprint=event.shiftKey;
    }
    const direction=directions[event.code];
    if(!direction) return;
    event.preventDefault();
    stopAuto();
    keys.add(direction);
    requestFrame();
  });
  window.addEventListener("keyup",(event)=>{
    keys.delete(directions[event.code]);
    sprint=event.shiftKey;
  });
  window.addEventListener("blur",clearControls);
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden) clearControls();
  });

  function lookAround(dx,dy) {
    yaw-=dx*.005;
    pitch=T.MathUtils.clamp(pitch-dy*.005,-1.32,1.32);
    camera.quaternion.setFromEuler(new T.Euler(pitch,yaw,0,"YXZ"));
    requestFrame();
  }

  document.addEventListener("mousemove",(event)=>{
    if(mode==="world" && renderer && document.pointerLockElement===renderer.domElement && !world.paused())
      lookAround(event.movementX,event.movementY);
  });
  viewport.addEventListener("wheel", (event) => {
    if (!renderer || mode !== "model") return;
    event.preventDefault();
    zoom = T.MathUtils.clamp(zoom * Math.exp(event.deltaY * .0014), .48, 2.45);
    placeCamera(false);
  }, { passive: false });
  viewport.addEventListener("pointerdown", (event) => {
    if(event.target!==renderer?.domElement || mode==="map" || event.button!==0 ||
      document.pointerLockElement===renderer.domElement || drag) return;
    stopAuto();
    viewport.focus({ preventScroll: true });
    viewport.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  viewport.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (mode === "model") {
      orbitAngle -= dx * .009;
      orbitHeight = T.MathUtils.clamp(orbitHeight + dy * .004, -.36, .8);
      placeCamera(false);
    } else if(walking() && !transition) {
      lookAround(dx,dy);
    }
  });
  viewport.addEventListener("lostpointercapture",(event)=>{
    if(drag?.id===event.pointerId) drag=null;
  });
  movement.querySelectorAll("button").forEach((button) => {
    const direction = button.dataset.move;
    button.addEventListener("pointerdown", (event) => {
      stopAuto();
      button.setPointerCapture(event.pointerId);
      keys.add(direction);
      requestFrame();
    });
    button.addEventListener("lostpointercapture", () => keys.delete(direction));
    button.addEventListener("click", (event) => {
      if (event.detail === 0) {
        keys.add(direction);
        requestFrame();
        setTimeout(() => keys.delete(direction), 175);
      }
    });
  });
  langButtons.forEach((button) => button.addEventListener("click", () => {
    lang = button.dataset.lang;
    try { localStorage.setItem("germania_lang", lang); } catch (error) {}
    translate();
    updateUrl();
    if (renderer) requestFrame();
  }));
  modeButtons.forEach((button) => button.addEventListener("click", () => {
    setMode(button.dataset.mode);
    if(walking()) viewport.focus({preventScroll:true});
  }));
  routeSelect.addEventListener("change", changeRoute);
  previous.addEventListener("click", () => selectStop(index - 1));
  next.addEventListener("click", () => selectStop(index + 1));
  play.addEventListener("click", startAuto);

  init();
  translate();
})();
