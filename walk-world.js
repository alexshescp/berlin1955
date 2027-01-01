/* First-person controls and cartography for the existing Berlin scene. */
(function () {
  const ui = {
    ru: {
      enter:"Войти в город", exit:"Выйти", mouse:"Осмотр мышью", release:"Отпустить мышь", map:"Карта",
      title:"Карта прогулки", resume:"Продолжить прогулку", stops:"Остановки", north:"С",
      legend:"Синяя отметка — вы. Выберите цель поблизости или перенеситесь в другой район.",
      guide:"Отметить цель", travel:"Перейти", local:"Рядом", record:"Карточка ↗",
      help:"WASD или стрелки · перетаскивание для осмотра · M — карта",
      touch:"Стик — идти · перетаскивание — оглядеться", lockedHelp:"WASD — идти · M — карта · Esc — освободить мышь",
      edge:"Здесь заканчивается детализированный район. Продолжите через карту.",
      noLock:"Захват мыши недоступен. Перетаскивайте сцену для осмотра.",
      berlin:"Берлин", metres:"м", kilometres:"км",
    },
    de: {
      enter:"Stadt betreten", exit:"Verlassen", mouse:"Mausblick", release:"Maus freigeben", map:"Karte",
      title:"Karte des Rundgangs", resume:"Weitergehen", stops:"Stationen", north:"N",
      legend:"Blau markiert Ihren Standort. Wählen Sie ein nahes Ziel oder wechseln Sie den Stadtteil.",
      guide:"Ziel markieren", travel:"Dorthin wechseln", local:"In der Nähe", record:"Projekttafel ↗",
      help:"WASD oder Pfeile · ziehen zum Umsehen · M für die Karte",
      touch:"Stick zum Gehen · ziehen zum Umsehen", lockedHelp:"WASD zum Gehen · M für die Karte · Esc gibt die Maus frei",
      edge:"Der detaillierte Bereich endet hier. Über die Karte geht es weiter.",
      noLock:"Mausfang ist hier nicht verfügbar. Zum Umsehen die Szene ziehen.",
      berlin:"Berlin", metres:"m", kilometres:"km",
    },
    en: {
      enter:"Enter the city", exit:"Exit walk", mouse:"Mouse look", release:"Release mouse", map:"Map",
      title:"Walking map", resume:"Resume walk", stops:"Stops", north:"N",
      legend:"Blue marks your position. Set a nearby destination or travel to another district.",
      guide:"Set destination", travel:"Travel there", local:"Nearby", record:"Project record ↗",
      help:"WASD or arrows · drag to look · M for map",
      touch:"Stick to walk · drag to look", lockedHelp:"WASD to walk · M for map · Esc releases the mouse",
      edge:"The detailed district ends here. Continue from the map.",
      noLock:"Mouse lock is unavailable here. Drag the scene to look around.",
      berlin:"Berlin", metres:"m", kilometres:"km",
    },
  };
  const names = {
    zoo:["Тиргартен · Зоопарк","Tiergarten · Zoo","Tiergarten · Zoo"],
    westend:["Вестенд","Westend","Westend"],
    wilmersdorf:["Вильмерсдорф","Wilmersdorf","Wilmersdorf"],
    badensche:["Шёнеберг","Schöneberg","Schöneberg"],
    potsdamer:["Шёнеберг","Schöneberg","Schöneberg"],
    mcnair:["Лихтерфельде","Lichterfelde","Lichterfelde"],
    siemensstadt:["Сименсштадт","Siemensstadt","Siemensstadt"],
    spreebogen:["Шпребоген","Spreebogen","Spreebogen"],
    kulturforum:["Тиргартен","Tiergarten","Tiergarten"],
    arch:["Темпельхоф","Tempelhof","Tempelhof"],
    sudkreuz:["Зюдкройц","Südkreuz","Südkreuz"],
    mitte:["Митте","Mitte","Mitte"],
    school:["Ной-Темпельхоф","Neu-Tempelhof","Neu-Tempelhof"],
  };
  const index = {ru:0,de:1,en:2};
  const coarse=matchMedia("(any-pointer: coarse)");

  function create({atlas,stops,viewport,canvas,leave,travel,record,wake,clear}) {
    const byId=(id)=>document.getElementById(id);
    const hud=byId("world-hud");
    const location=byId("world-location");
    const mouse=byId("world-mouse");
    const open=byId("world-open-map");
    const mini=byId("world-minimap");
    const modal=byId("world-map");
    const map=byId("world-map-canvas");
    const list=byId("world-stop-list");
    const stick=byId("world-stick");
    const target=byId("world-target");
    const bearing=byId("world-bearing");
    const distanceLabel=byId("world-target-distance");
    const recordLink=byId("world-record");
    const message=byId("world-message");
    const aerialYear=byId("world-aerial"),sheets=new Map();
    const coverage1938=new Set(["westend","siemensstadt","badensche"]);
    aerialYear.addEventListener("change",()=>{if(currentPose)update(currentPose.position,currentPose.yaw,true);});
    function aerial(view,position){
      const year=aerialYear.value;
      if(!year)return;
      const {c,w,h,k}=view;
      for(const {name,bounds:[x,z,X,Z]} of window.BERLIN_GEODATA){
        if(year==="1938"&&!coverage1938.has(name))continue;
        const u=w/2+(x-position.x)*k,v=h/2+(z-position.z)*k,dw=(X-x)*k,dh=(Z-z)*k;
        if(u>w||v>h||u+dw<0||v+dh<0)continue;
        const file=name+(year==="1928"?"-1928":"");
        if(!sheets.has(file)){
          const sheet=new Image();
          sheets.set(file,sheet);
          sheet.onload=()=>{if(modal.open&&currentPose)update(currentPose.position,currentPose.yaw,true);};
          sheet.src="assets/historical/aerial/"+file+".webp";
        }
        const sheet=sheets.get(file);
        if(sheet.complete&&sheet.naturalWidth)c.drawImage(sheet,u,v,dw,dh);
      }
    }
    const motion={side:0,ahead:0};
    const panels=[...document.querySelectorAll(".topbar, .walk-heading, .walk-caption, .walk-sidebar")];
    let lang="ru", active=false, destination=null, currentPose=null;
    let numberFormat=new Intl.NumberFormat(lang,{maximumFractionDigits:1});
    let touch=null, noticeTimer=0, lockReleasedAt=-Infinity, lastMapFrame=-Infinity, pins=[];
    const strings=()=>ui[lang];
    const label=(item)=>item.title[lang];
    const heading=(item)=>item.shortTitle?.[lang] || label(item);
    const near=(a,b)=>a&&b&&a.area===b.area;

    function setLanguage(next) {
      lang=next;
      numberFormat=new Intl.NumberFormat(lang,{maximumFractionDigits:1});
      const t=strings();
      const transit=byId("transit-links");
      const labels={ru:["Транспорт","Трамвай","Автобус","S-Bahn · перрон","Северный вокзал","Южный вокзал"],
        de:["Verkehr","Straßenbahn","Bus","S-Bahn · Bahnsteig","Nordbahnhof","Südbahnhof"],
        en:["Transport","Tram","Bus","S-Bahn · platform","North station","South station"]}[lang];
      transit.setAttribute("aria-label",labels[0]);
      transit.replaceChildren(...["01","19","stationZoo","northRail","southRail"].map((id,i)=>{
        const b=document.createElement("button");
        b.type="button";b.dataset.transit=id;b.textContent=labels[i+1];
        b.onclick=()=>choose(stops.find(s=>s.id===id),true,["tram","bus","platform",null,null][i]);
        return b;
      }));
      const layers={ru:["Подложка карты","Схема прогулки","Аэрофотосъёмка 1928","Аэрофотосъёмка 1938"],de:["Kartengrundlage","Stadtplan","Luftbilder 1928","Luftbilder 1938"],en:["Map background","Walking map","Aerial survey 1928","Aerial survey 1938"]}[lang];
      aerialYear.setAttribute("aria-label",layers[0]);
      Array.from(aerialYear.options).forEach((opt,i)=>opt.textContent=layers[i+1]);
      byId("world-plan").textContent={ru:"Генплан Берлина, 1939 ↗",en:"Berlin master plan, 1939 ↗",de:"Berlin, Generalplanung 1939 ↗"}[lang];
      for(const id of Object.keys(window.BERLIN_SUBWAY.stations)){
        const stop=stops.find(stop=>stop.id===id);
        const b=document.createElement("button");b.type="button";b.dataset.transit=id;
        b.textContent="U · "+(id==="westendU"?"Reichskanzlerplatz":window.BERLIN_SUBWAY.stations[id].name);
        b.onclick=()=>choose(stop,true,"ubahn");transit.append(b);
      }
      for(const [id,value] of [
        ["world-exit",t.exit],["world-map-label",t.map],["world-map-title",t.title],
        ["world-close-map",t.resume],["world-stops-title",t.stops],["world-north",t.north],
        ["world-map-north",t.north],["world-map-legend",t.legend],["world-record",t.record],
      ]) byId(id).textContent=value;
      byId("world-help").textContent=coarse.matches?t.touch:document.pointerLockElement===canvas?t.lockedHelp:t.help;
      mouse.textContent=document.pointerLockElement===canvas?t.release:t.mouse;
      if(active && currentPose) {
        if(modal.open) renderList();
        update(currentPose.position,currentPose.yaw,true);
      }
    }

    function focusView() {
      viewport.focus({preventScroll:true});
    }

    function unlock() {
      if(document.pointerLockElement===canvas) document.exitPointerLock();
    }

    function resetStick() {
      touch=null;
      motion.side=motion.ahead=0;
      stick.firstElementChild.style.removeProperty("transform");
    }

    function setActive(value) {
      active=value;
      hud.hidden=!value;
      document.body.classList.toggle("world-open",value);
      panels.forEach((element)=>{element.inert=value;});
      if(value) {
        focusView();
        lastMapFrame=-Infinity;
        return;
      }
      clearTimeout(noticeTimer);
      message.hidden=true;
      destination=null;
      resetStick();
      unlock();
      if(modal.open) modal.close();
    }

    function notice(key) {
      const t=strings();
      if(!message.hidden && message.textContent===t[key]) return;
      clearTimeout(noticeTimer);
      message.textContent=t[key];
      message.hidden=false;
      noticeTimer=setTimeout(()=>{message.hidden=true;},3700);
    }

    function choose(item,go=false,view) {
      if(!currentPose || !item) return;
      const region=atlas.regionAt(currentPose.position.x,currentPose.position.z);
      const local=!go&&near(region,item.region);
      destination=local?item:null;
      modal.close();
      lastMapFrame=-Infinity;
      if(local) update(currentPose.position,currentPose.yaw,true);
      else travel(item.id,view);
      wake();
    }

    function renderList() {
      const {x,z}=currentPose.position;
      const region=atlas.regionAt(x,z);
      const items=stops.map((stop)=>({
        stop,local:near(region,stop.region),distance:Math.hypot(x-stop.x,z-stop.z)
      })).sort((a,b)=>Number(b.local)-Number(a.local)||a.distance-b.distance);
      list.replaceChildren(...items.map(({stop,local})=>{
        const row=document.createElement("li");
        const button=document.createElement("button");
        button.type="button";
        button.className="world-stop";
        button.dataset.worldStop=stop.id;
        button.dataset.travel=local?"local":"district";
        const title=document.createElement("span");
        const action=document.createElement("span");
        title.textContent=label(stop);
        if(["01","02","03","06","07","12","18","northRail","southRail","rocket"].includes(stop.id)){
          const note=document.createElement("small");
          note.textContent=stop.id==="rocket"?{ru:"Альтернативная история",en:"Alternate history",de:"Alternativgeschichte"}[lang]:
            {ru:"Проект",en:"Proposal",de:"Entwurf"}[lang];
          title.append(document.createElement("br"),note);
        }
        action.textContent=local?strings().guide:strings().travel;
        if(stop===destination) button.setAttribute("aria-current","true");
        button.append(title,action);
        button.addEventListener("click",()=>choose(stop));
        row.append(button);
        if(local){
          row.className="world-local-row";
          const jump=document.createElement("button");
          jump.type="button";jump.className="world-jump";
          jump.textContent=strings().travel;
          jump.setAttribute("aria-label",strings().travel+" · "+label(stop));
          jump.addEventListener("click",()=>choose(stop,true));
          row.append(jump);
        }
        return row;
      }));
    }

    function toggleMap() {
      if(!active || !currentPose) return;
      if(modal.open) {
        modal.close();
        return;
      }
      clear();
      resetStick();
      unlock();
      renderList();
      modal.showModal();
      update(currentPose.position,currentPose.yaw,true);
      byId("world-close-map").focus({preventScroll:true});
    }

    function onEscape() {
      if(!active || document.pointerLockElement===canvas || performance.now()-lockReleasedAt<250) return;
      if(modal.open) modal.close();
      else leave();
    }

    function scale(canvas,extent) {
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w || !h) return null;
      const density=Math.min(window.devicePixelRatio || 1,2);
      const rw=Math.round(w*density),rh=Math.round(h*density);
      if(canvas.width!==rw) canvas.width=rw;
      if(canvas.height!==rh) canvas.height=rh;
      const c=canvas.getContext("2d");
      c.setTransform(density,0,0,density,0,0);
      c.fillStyle="#f5f7f8";
      c.fillRect(0,0,w,h);
      return {c,w,h,k:Math.min(w,h)/(2*extent)};
    }

    function drawMap(canvas,extent,position,yaw,isLarge) {
      const view=scale(canvas,extent);
      if(!view) return [];
      const {c,w,h,k}=view;
      const x=position.x,z=position.z;
      const xAt=(a)=>w/2+(a-x)*k;
      const yAt=(b)=>h/2+(b-z)*k;
      const sketch=atlas.mapAt(x,z,Math.max(w,h)/2/k+12);
      function shape(line,close) {
        line.forEach(([a,b],i)=>{
          if(i) c.lineTo(xAt(a),yAt(b));
          else c.moveTo(xAt(a),yAt(b));
        });
        if(close) c.closePath();
      }
      for(const {rings,kind} of sketch.areas) {
        c.fillStyle=({
          water:"#a8babc",basin:"#abc2c4",wood:"#b5bd9e",green:"#c9ceb3",plaza:"#e5e8e9",
        })[kind] || "#ddd6c9";
        c.beginPath();
        rings.forEach((ring)=>shape(ring,true));
        c.fill("evenodd");
      }
      c.lineCap=c.lineJoin="round";
      for(const {line,kind,width} of sketch.roads) {
        if(["rail","cycleway","steps"].includes(kind)) continue;
        c.strokeStyle=["path","footway","pedestrian"].includes(kind)?"#f0f3f4":"#ffffff";
        c.lineWidth=Math.max(.65,k*(width+2.6));
        c.beginPath();
        shape(line,false);
        c.stroke();
      }
      for(const {line,tram} of sketch.roads)if(tram){
        c.strokeStyle="#943f33";c.lineWidth=Math.max(1.4,k*1.35);
        c.beginPath();shape(line,false);c.stroke();
      }
      c.fillStyle="#a9b0b4";
      for(const {rings} of sketch.buildings) {
        c.beginPath();
        rings.forEach((ring)=>shape(ring,true));
        c.fill("evenodd");
      }
      if(isLarge && aerialYear.value){
        c.save();
        c.globalAlpha=0.88;
        aerial(view,position);
        c.restore();
        // Overlay crisp Master Plan / OSM vector outlines for block-by-block comparison
        c.save();
        c.fillStyle="rgba(245, 234, 204, 0.16)";
        c.strokeStyle="rgba(255, 246, 218, 0.72)";
        c.lineWidth=0.95;
        for(const {rings} of sketch.buildings) {
          c.beginPath();
          rings.forEach((ring)=>shape(ring,true));
          c.fill("evenodd");
          c.stroke();
        }
        for(const {line,kind,tram} of sketch.roads){
          if(tram){
            c.strokeStyle="#b84a39";c.lineWidth=Math.max(1.5,k*1.4);c.setLineDash([]);
            c.beginPath();shape(line,false);c.stroke();
          } else if(kind==="proposed"){
            c.strokeStyle="rgba(255, 235, 190, 0.55)";c.lineWidth=Math.max(1.1,k*1.6);c.setLineDash([5,4]);
            c.beginPath();shape(line,false);c.stroke();
          }
        }
        c.setLineDash([]);
        // Year & source cartographic badge + 100 m scale bar
        const badge="Luftbildplan Berlin · "+aerialYear.value;
        c.font="600 11px sans-serif";
        const barW=Math.max(24,Math.round(100*k));
        const boxW=Math.max(c.measureText(badge).width+18,barW+56);
        const bx=10,by=h-42;
        c.fillStyle="rgba(28, 34, 36, 0.82)";
        c.fillRect(bx,by,boxW,32);
        c.fillStyle="#fff";
        c.textAlign="left";
        c.fillText(badge,bx+8,by+13);
        c.strokeStyle="#fff";c.lineWidth=1.5;
        c.beginPath();c.moveTo(bx+8,by+24);c.lineTo(bx+8+barW,by+24);c.moveTo(bx+8,by+21);c.lineTo(bx+8,by+27);c.moveTo(bx+8+barW,by+21);c.lineTo(bx+8+barW,by+27);c.stroke();
        c.font="10px sans-serif";
        c.fillText("100 m",bx+14+barW,by+27);
        c.restore();
      }
      const result=[];
      for(const item of stops) {
        const a=xAt(item.x), b=yAt(item.z);
        if(a<8 || a>w-8 || b<8 || b>h-8) continue;
        c.beginPath();
        const metro=Boolean(window.BERLIN_SUBWAY.stations[item.id]);
        if(metro)c.rect(a-6,b-6,12,12);
        else c.arc(a,b,item===destination?6:isLarge?4.7:3.3,0,2*Math.PI);
        c.fillStyle=metro?"#234c71":item===destination?"#386174":"#52634d";
        c.fill();
        c.strokeStyle="#fdf9ea";
        c.lineWidth=1.3;
        c.stroke();
        if(metro){c.fillStyle="#fff";c.font="bold 10px sans-serif";c.textAlign="center";c.fillText("U",a,b+3.4);}
        result.push({item,a,b});
      }
      c.save();
      c.translate(w/2,h/2);
      c.rotate(-yaw);
      c.beginPath();
      c.moveTo(0,-9);
      c.lineTo(5.5,6);
      c.lineTo(0,4);
      c.lineTo(-5.5,6);
      c.closePath();
      c.fillStyle="#2e6677";
      c.fill();
      c.lineWidth=1.05;
      c.strokeStyle="#fdfbf4";
      c.stroke();
      c.restore();
      return result;
    }

    function formatDistance(metres) {
      const t=strings();
      if(metres<26) return t.local;
      if(metres<1000) return Math.round(metres/5)*5+" "+t.metres;
      return numberFormat.format(metres/1000)+" "+t.kilometres;
    }

    function update(position,yaw,force=false) {
      if(!active) return;
      currentPose={position:position.clone(),yaw};
      const region=atlas.regionAt(position.x,position.z);
      const district=names[region?.name]?.[index[lang]] || strings().berlin;
      if(location.textContent!==district) location.textContent=district;
      let focus=destination;
      let distance=focus?Math.hypot(focus.walkX-position.x,focus.walkZ-position.z):28;
      if(!focus) {
        for(const candidate of stops) {
          const d=Math.hypot(candidate.walkX-position.x,candidate.walkZ-position.z);
          if(d>=distance || !near(region,candidate.region)) continue;
          focus=candidate;
          distance=d;
        }
      }
      target.hidden=!focus;
      if(focus) {
        const arrived=distance<28;
        const dx=focus.walkX-position.x,dz=focus.walkZ-position.z;
        bearing.style.transform="rotate("+(Math.atan2(dx,-dz)+yaw)+"rad)";
        bearing.style.visibility=arrived?"hidden":"";
        const name=heading(focus);
        if(byId("world-target-name").textContent!==name) byId("world-target-name").textContent=name;
        const detail=arrived?strings().local:formatDistance(distance);
        if(distanceLabel.textContent!==detail) distanceLabel.textContent=detail;
        recordLink.hidden=!arrived;
        if(arrived) recordLink.href=record(focus.id);
      }
      const now=performance.now();
      if(force || now-lastMapFrame>=76) {
        drawMap(mini,126,position,yaw,false);
        if(modal.open){
          const available=window.BERLIN_GEODATA.some(({name,bounds:[x,z,X,Z]})=>coverage1938.has(name)&&position.x>x-200&&position.x<X+200&&position.z>z-200&&position.z<Z+200);
          aerialYear.options[2].disabled=!available;
          if(!available&&aerialYear.value==="1938")aerialYear.value="1928";
          pins=drawMap(map,360,position,yaw,true);
        }
        lastMapFrame=now;
      }
    }

    function steer(event) {
      const rect=stick.getBoundingClientRect();
      let x=(event.clientX-rect.left-rect.width*.5)/(rect.width*.34);
      let y=(event.clientY-rect.top-rect.height*.5)/(rect.height*.34);
      const magnitude=Math.hypot(x,y);
      if(magnitude>1) { x/=magnitude; y/=magnitude; }
      motion.side=Math.abs(x)>.09?x:0;
      motion.ahead=Math.abs(y)>.09?-y:0;
      stick.firstElementChild.style.transform=`translate(${x*32}px,${y*32}px)`;
      wake();
    }

    mouse.hidden=typeof canvas.requestPointerLock!=="function";
    mouse.addEventListener("click",async()=>{
      if(document.pointerLockElement===canvas) {
        unlock();
        return;
      }
      try {
        await canvas.requestPointerLock();
      } catch {
        if(active) notice("noLock");
      }
    });
    document.addEventListener("pointerlockchange",()=>{
      const locked=document.pointerLockElement===canvas;
      if(!locked && mouse.getAttribute("aria-pressed")==="true") lockReleasedAt=performance.now();
      mouse.setAttribute("aria-pressed",String(locked));
      mouse.textContent=locked?strings().release:strings().mouse;
      byId("world-help").textContent=coarse.matches?strings().touch:locked?strings().lockedHelp:strings().help;
      viewport.dataset.mouseLocked=String(locked);
      clear();
    });
    document.addEventListener("pointerlockerror",()=>{if(active) notice("noLock");});
    byId("world-exit").addEventListener("click",leave);
    byId("world-close-map").addEventListener("click",()=>modal.close());
    open.addEventListener("click",toggleMap);
    modal.addEventListener("close",()=>{ if(active) { focusView(); wake(); } });
    map.addEventListener("click",(event)=>{
      const rect=map.getBoundingClientRect();
      const p=pins.find(({a,b})=>Math.hypot(a-(event.clientX-rect.left),b-(event.clientY-rect.top))<14);
      if(p) choose(p.item);
    });
    stick.addEventListener("pointerdown",(event)=>{
      if(!active || touch!==null || event.button!==0) return;
      event.preventDefault();
      touch=event.pointerId;
      stick.setPointerCapture(touch);
      steer(event);
    });
    stick.addEventListener("pointermove",(event)=>{
      if(touch===event.pointerId) steer(event);
    });
    for(const type of ["pointerup","pointercancel","lostpointercapture"]) {
      stick.addEventListener(type,(event)=>{ if(touch===event.pointerId) resetStick(); });
    }
    window.addEventListener("blur",resetStick);
    coarse.addEventListener("change",()=>setLanguage(lang));

    setLanguage(lang);
    return {
      setActive,setLanguage,update,toggleMap,onEscape,notice,motion,
      paused:()=>modal.open,
    };
  }

  window.BERLIN_WORLD={create,ui};
})();
