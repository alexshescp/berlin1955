/* Fictional 1955. All installations live in a separate, removable scene layer.
   The portrait is a still archival photograph. Only the LED readout changes. */
(function(){
  const T=window.THREE;
  if(!T) return;
  const pi=Math.PI;
  const brass=new T.MeshStandardMaterial({color:0x9d8b63,metalness:.45,roughness:.48});
  const black=new T.MeshStandardMaterial({color:0x282b2a,metalness:.3,roughness:.58});
  const unit=new T.BoxGeometry(),plane=new T.PlaneGeometry();
  function part(group,geometry,mat,x,y,z,w,h,d=1){
    const mesh=new T.Mesh(geometry,mat);
    mesh.scale.set(w,h,d);
    mesh.position.set(x,y,z);
    mesh.receiveShadow=true;
    group.add(mesh);
    return mesh;
  }
  function mount(parent,x,y,z,angle=0) {
    const node=new T.Group();
    node.position.set(x,y,z);
    node.rotation.y=angle;
    parent.add(node);
    return node;
  }
  function display() {
    const canvas=document.createElement("canvas");
    canvas.width=1024;
    canvas.height=384;
    const c=canvas.getContext("2d");
    const texture=new T.CanvasTexture(canvas);
    texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=4;
    const material=new T.MeshBasicMaterial({map:texture,toneMapped:false});
    function paint(seconds){
      c.fillStyle="#151919";
      c.fillRect(0,0,1024,384);
      c.fillStyle="#df542f";
      c.fillRect(29,29,12,326);
      c.fillStyle="#ffa05c";
      c.font="bold 44px monospace";
      c.fillText("BERLIN   /   1955",72,83);
      c.fillRect(71,110,909,3);
      c.fillStyle="#ffe2aa";
      c.font="bold 97px monospace";
      c.fillText("KONTROLLZONE",65,229);
      c.fillStyle="#ff9751";
      c.font="bold 39px monospace";
      c.fillText("AUSWEIS BEREITHALTEN",71,321);
      const time=new Date((16*3600+12*60+seconds)*1000).toISOString().slice(11,19);
      c.font="bold 51px monospace";
      c.fillText(time,725,83);
      for(let i=0;i<17;i++) {
        c.fillStyle=i===seconds%17?"#ffeac4":"#9d5336";
        c.fillRect(720+i*15,285,10,37);
      }
      c.fillStyle="rgba(20,16,14,.32)";
      for(let k=0;k<1024;k+=5) c.fillRect(k,0,1,384);
      for(let k=0;k<384;k+=5) c.fillRect(0,k,1024,1);
      texture.needsUpdate=true;
    }
    paint(0);
    return {material,paint};
  }
  // Newly drawn period-style graphics. The names, routes and slogans on these
  // fictional advertisements are not transcriptions of historical posters.
  const editions=[
    ["Volkswagen","DER WAGEN FÜR DIE REISE","vw","#e8ddbd","#202e3a"],
    ["Mercedes-Benz","KOMPRESSOR   ·   STUTTGART","star","#152b38","#ebe7d8"],
    ["BMW","BAYERISCHE MOTOREN WERKE","bmw","#f7eedc","#153858"],
    ["AUDI","AUTO UNION   ·   CHEMNITZ","audi","#812624","#fff0cb"],
    ["PORSCHE","SPORTWAGEN   ·   STUTTGART","car","#eadfbf","#92251b"],
    ["SCHINDLER","AUFZÜGE  ·  FAHRTREPPEN","lift","#193d44","#f4e3bf"],
    ["SCHNEIDER","OPTIK   ·   KREUZNACH","lens","#252525","#f5ddb0"],
    ["SIEMENS","LICHT   ·   KRAFT   ·   FUNK","bolt","#185555","#f8edcc"],
    ["BOSCH","ZÜNDKERZEN   ·   LICHT","spark","#f1e8cd","#b72221"],
    ["NOBEL","INDUSTRIE   ·   TECHNIK","n","#373630","#e9ae42"],
    ["DIE ALPEN","WINTERSPORT   ·   BERGREISEN","alp","#176079","#faf0d2"],
    ["LONDON","MIT DEM LUFTSCHIFF","airship","#dad7bf","#203949"],
    ["MOSKAU","LUFTHANSA   ·   AB BERLIN","plane","#edd594","#1a3043"],
    ["NEW YORK","LUFTHANSA   ·   TRANSATLANTIK","plane","#173859","#fbdf9d"],
    ["DEUTSCHE BAHN","SCHNELLZÜGE   ·   AB BERLIN","rail","#daae56","#1c3441"],
    ["ITALIA","ROM   ·   FLORENZ   ·   VENEDIG","italy","#8f3629","#ffefcd"],
    ["AUSREISE","VISUM   ·   PASSSTELLE BERLIN","visa","#dad4bd","#222d30"],
    ["BERLIN   1955","PERSONENKULT   ·   DIKTATUR","portrait","#27292a","#e2d7bd"],
    ["WEHRMACHT","EINBERUFUNG   ·   MELDESTELLE","file","#41463b","#ede4cc"],
    ["GENERALPLAN OST","VERTREIBUNG UND KOLONISIERUNG","file","#312e2c","#f4dccc"],
    ["ZWANGSARBEIT","VERSCHLEPPT AUS DER UKRAINE UND RUSSLAND","file","#414345","#ebe3cd"],
    ["DENUNZIATION","VERFOLGUNG DER JÜDISCHEN BEVÖLKERUNG","file","#452a26","#f1e9d8"],
    ["SIBIRIEN","FIKTION   ·   BESATZUNGSVERWALTUNG","file","#23404a","#f2debc"],
  ];
  function poster([title,caption,art,bg,ink],wake){
    const sheet=document.createElement("canvas");
    sheet.width=1024;sheet.height=448;
    const c=sheet.getContext("2d");
    const map=new T.CanvasTexture(sheet);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const mat=new T.MeshBasicMaterial({map,toneMapped:false});
    const poly=(colour,...pts)=>{
      c.fillStyle=colour;c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fill();
    };
    const oval=(x,y,w,h,colour)=>{c.fillStyle=colour;c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fill()};
    const rule=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    const lettering=(s,x,y,sz,width,serif=false)=>{
      c.fillStyle=ink;c.textAlign="center";c.font="bold "+sz+"px "+(serif?"Georgia":"Arial");c.fillText(s,x,y,width);
    };
    rule(0,0,1024,448,bg);
    c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(14,14,996,420);
    const photo=art==="portrait"||art==="italy";
    const wide=art==="file";
    const cx=wide?512:674;
    const max=wide?875:606;
    lettering(title,cx,239,art==="star"?96:114,max,["vw","star","italy"].includes(art));
    rule(cx-max/2,272,max,4,ink);lettering(caption,cx,337,36,max);
    if(wide) {
      lettering("B E R L I N     /     1 9 5 5     ·     D Y S T O P I E",512,103,23,840);
      rule(73,132,878,4,ink);
    } else if(photo || art==="vw") {
      const url=art==="portrait"?window.BERLIN_ASSETS.payload("portrait"):Promise.resolve(window.BERLIN_PRINT[art]);
      url.then(src=>new Promise((resolve,reject)=>{
        const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src;
      })).then(img=>{
        const w=photo?275:288,h=photo?361:288;
        c.drawImage(img,188-w/2,224-h/2,w,h);
        map.needsUpdate=true;wake();
      }).catch(()=>lettering("BERLIN",185,238,51,234));
    } else {
      c.save();c.translate(189,224);
      const disk=(r,col)=>oval(0,0,r,r,col);
      if(art==="alp") {
        disk(132,"#ce583c");poly(ink,[-159,118],[-50,-82],[-12,-11],[51,-146],[161,118]);
        poly(bg,[-20,112],[50,-114],[41,19],[70,6],[92,112]);
      } else if(art==="airship"||art==="plane"){
        disk(138,art==="airship"?"#af4829":"#c06632");c.rotate(-.27);
        if(art==="airship"){
          poly(ink,[-144,-66],[-64,0],[-144,62]);oval(0,0,166,53,ink);
          rule(-59,43,83,27,ink);rule(-136,-2,273,3,bg);
        } else {
          poly(ink,[-154,-56],[-119,-50],[-94,-12],[100,-20],[168,-7],[161,10],[-100,16],[-146,6]);
          poly(ink,[51,12],[-59,119],[-99,119],[-6,0],[-89,-117],[-58,-117],[54,-7]);
          oval(-123,-29,15,15,"#f8f2de");
          c.save();c.translate(-123,-29);
          c.strokeStyle="#1a3043";c.lineWidth=3.2;c.beginPath();c.arc(0,0,11,0,pi*2);c.stroke();
          poly("#1a3043",[-8,2],[8,-6],[2,0],[9,6],[-4,3]);
          c.restore();
        }
      } else if(art==="star"){
        disk(133,ink);disk(125,bg);
        for(let i=0;i<3;i++){poly(ink,[0,-127],[12,4],[-14,4]);c.rotate(pi*2/3)}
      } else if(art==="audi"){
        for(let i=-1.5;i<2;i++) {c.beginPath();c.lineWidth=11;c.arc(i*70,0,47,0,pi*2);c.stroke()}
      } else if(art==="bmw"||art==="lens"){
        disk(135,ink);disk(105,bg);disk(99,ink);disk(90,"#f4f3df");
        if(art==="bmw")for(let i=0;i<2;i++){
          c.beginPath();c.moveTo(0,0);c.arc(0,0,90,pi/2,pi);c.fillStyle="#367ca4";c.fill();c.rotate(pi);
        } else {disk(82,"#182e36");disk(49,"#101a23");oval(-23,-39,19,14,ink)}
      } else if(art==="lift") {
        for(const s of [-1,1]){poly(ink,[-55,-57],[-55,-122],[-114,-28],[3,-28]);rule(-74,-57,41,156,ink);c.rotate(pi)}
      } else if(art==="bolt")poly(ink,[2,-148],[107,-148],[23,-23],[97,-23],[-68,159],[-21,28],[-111,28]);
      else if(art==="spark"){disk(127,ink);disk(115,bg);for(const x of [-73,53])rule(x,-63,20,126,ink);rule(-63,-10,126,20,ink);rule(-32,-73,64,146,ink)}
      else if(art==="rail"||art==="car"){
        poly(ink,[-141,42],[-124,-12],[-78,-25],[-34,-87],[56,-84],[97,-27],[143,-13],[157,41]);
        for(const x of [-88,91]) {oval(x,42,37,37,ink);oval(x,42,21,21,bg)}
        poly(bg,[-52,-27],[-23,-73],[43,-73],[72,-27]);rule(3,-81,7,65,ink);
        for(let j=0;j<3;j++)rule(-147,98+j*13,284-j*43,4,ink);
        if(art==="rail"){rule(-111,-98,209,77,ink);for(let j=0;j<4;j++)rule(-91+j*46,-85,32,36,bg)}
      } else {disk(128,ink);disk(119,bg);lettering(art==="visa"?"PASS":"N",0,45,128,207,true)}
      c.restore();
    }
    return mat;
  }
  function create(scene,stops,urban,pose,wake) {
    const root=new T.Group();root.name="1955 · Alternative history";scene.add(root);
    const atlas=urban.worldAtlas(),monitor=display();
    const posters=editions.map(e=>poster(e,wake));
    const sites=new Map(stops.map(s=>{const g=new T.Group();g.name="1955 · "+s.id;root.add(g);return [s.id,g]}));
    const original=[];
    scene.traverse(o=>{if(o.name==="Olympic flag, 1936")original.push(o)});
    const banner=window.BERLIN_HISTORIC.flagTexture("vertical");
    const board=(p,index,roof)=>{
      const parent=sites.get(p.id);
      const g=mount(parent,p.x,p.y,p.z,Math.atan2(p.nx,p.nz));
      g.name=roof?"Roof sign":"City billboard";
      const w=roof?Math.min(11.8,p.width*.84):4.68,h=w*.4375;
      // Lift roof signs cleanly above parapets/ridges so buildings never occlude them
      const base=roof?(p.flat?1.85:4.85):1.15,y=base+h/2;
      for(const s of [-1,1]){
        part(g,unit,black,s*w*.362,(base-.32)*.5,0,.118,base+.46,.17);
        part(g,unit,black,s*w*.362,.015,0,.48,.19,roof?1.69:.74);
        if(roof){
          const brace=part(g,unit,black,s*w*.362,base*.5,-.61,.086,Math.hypot(base,1.22),.09);
          brace.rotation.x=Math.atan2(1.22,base);
        }
      }
      part(g,unit,black,0,y,0,w+.17,h+.21,.196);
      part(g,unit,brass,0,y,0,w+.072,h+.085,.218);
      const image=(s,mat,name)=>{
        const panel=part(g,plane,mat,0,y,s*.117,w,h);
        panel.rotation.y=s<0?pi:0;panel.name=name;
      };
      image(1,posters[index],editions[index][0]);
      const j=(index+11)%editions.length;
      if(!roof && p.electronic){
        image(-1,monitor.material,"LED · Berlin 1955");
        part(g,plane,banner,0,base*.55,.125,.31,.62);
      }else image(-1,posters[j],editions[j][0]);
      return g;
    };
    const counts=new Map();
    for(const p of atlas.adSites||[]){
      const n=counts.get(p.id)||0;counts.set(p.id,n+1);
      const k=stops.findIndex(s=>s.id===p.id);
      const idx=n===0?(k*5)%17:n===1?17+(k%6):(k*3+9)%17;
      board({...p,electronic:n===1},idx,false);
    }
    for(const [i,p] of (atlas.roofSigns||[]).entries())board(p,i%17,true);
    // Retain period heraldry on free-standing poles and monument plinths.
    const plaza=stops.find(s=>s.id==="03").position;
    for(let i=0;i<6;i++) {
      const a=(i+.5)*pi/3;
      const plinth=mount(sites.get("03"),plaza.x+58.2*Math.cos(a),1.2,plaza.z+58.2*Math.sin(a));
      for(let j=0;j<4;j++){
        const face=mount(plinth,0,0,0,j*pi/2);
        // The pedestal is 2.82 by 2.79 m. Keep the cloth clear of both stone faces.
        part(face,plane,banner,0,0,(j%2?1.41:1.395)+.025,.384,.77);
      }
    }
    let elapsed=0,previous=0;
    return (camera,enabled,dt)=>{
      root.visible=enabled;
      for(const flag of original)flag.visible=!enabled;
      if(!enabled)return;
      for(const site of sites.values())for(const item of site.children)
        item.visible=item.position.distanceToSquared(camera)<(item.name==="Roof sign"?390:175)**2;
      elapsed+=dt;
      if(Math.floor(elapsed)!==previous){previous=Math.floor(elapsed);monitor.paint(previous)}
    };
  }
  window.BERLIN_1955={create};
})();
