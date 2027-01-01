/* Reusable street furniture in metres. Bake each model once, sharing geometry
   between neighbourhoods. Local +Z looks out of a shop and along a bus. */
(function(){
  const T=window.THREE;
  if(!T) return;
  const pi=Math.PI, cream=0xf5e7c7, wood=0x9b6240, trim=0xc29862, green=0x244b44,
    glass=0x344c51, iron=0x292f2e, red=0x943e31, linen=0xfff6df, dark=0x1e2224;
  const prototypes=new Map();
  const surface=new T.MeshStandardMaterial({vertexColors:true,roughness:.72});
  function bake(root,make){
    const m=new window.BERLIN_HISTORIC.Masonry(root);
    make(m);
    const xyz=[],rgb=[],normals=[];
    for(const [color,b] of m.batches) {
      const c=new T.Color(color);
      for(let j=0;j<b.xyz.length;j+=3) {
        xyz.push(b.xyz[j],b.xyz[j+1],b.xyz[j+2]);
        rgb.push(c.r,c.g,c.b);
        normals.push(b.normals[j],b.normals[j+1],b.normals[j+2]);
      }
    }
    const geo=new T.BufferGeometry();
    for(const [key,arr] of [["position",xyz],["normal",normals],["color",rgb]])
      geo.setAttribute(key,new T.Float32BufferAttribute(arr,3));
    const mesh=new T.Mesh(geo,surface);
    mesh.castShadow=mesh.receiveShadow=true;
    root.add(mesh);
    return mesh;
  }
  function sign(root,text,x,y,z,w,h,bg,fg,angle=0) {
    const canvas=document.createElement("canvas");
    canvas.width=Math.min(2048,Math.max(512,Math.ceil(88*w/h)));
    canvas.height=Math.max(40,Math.round(canvas.width*h/w));
    const c=canvas.getContext("2d"),H=canvas.height,W=canvas.width;
    const inset=Math.min(.09*H,6);
    c.fillStyle=bg;c.fillRect(0,0,W,H);
    c.fillStyle=c.strokeStyle=fg;c.lineWidth=Math.min(H/24,4);
    c.strokeRect(inset,inset,W-2*inset,H-2*inset);
    c.textAlign="center";c.textBaseline="middle";
    c.font="bold "+Math.floor(H*.73)+"px "+(text==="H"?"Arial":"Georgia");
    c.fillText(text,W/2,H*.54,W-5*inset);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.78}));
    mesh.position.set(x,y,z);mesh.rotation.y=angle;
    root.add(mesh);
  }
  function bench(m) {
    for(const s of [-1,1]){
      const x=s*.74;
      m.rod(iron,[x,.04,.24],[x,.44,.12],.037);
      m.rod(iron,[x,.04,-.24],[x,.44,-.16],.037);
      m.rod(iron,[x,.39,-.18],[x,.91,-.32],.035);
      m.box(iron,x,.414,0,.071,.071,.57);
      m.rod(iron,[x,.44,.19],[x,.65,.15],.024);
      m.box(iron,x,.65,-.04,.061,.041,.43);
    }
    for(let i=0;i<5;i++)m.box(wood,0,.474,(i-2)*.105,1.98,.058,.094);
    for(let i=0;i<3;i++)m.box(wood,0,.63+i*.12,-.216-i*.033,1.98,.097,.058);
    const x=1.48;
    m.cyl(iron,x,.36,0,.21,.17,.72,12);
    for(let i=0;i<14;i++){
      const a=i*pi/7;
      m.box(green,x+Math.sin(a)*.2,.39,Math.cos(a)*.2,.06,.59,.032,a);
    }
    m.cyl(0x646c5c,x,.71,0,.237,.234,.06);
    m.cyl(0x181814,x,.743,0,.19,.19,.012);
  }
  function stand(m,restaurant,news,variant=0) {
    const tone=news?green:(restaurant?[red,0x263e59,0x673b2a,0x4c5536]:[0x375850,0x244961,0x86364b,0x9b6224])[variant%4];
    const w=news?2.54:5.52,offset=news?0:-1.71;
    m.align(0,offset);
    m.box(tone,0,1.4,0,w,2.77,1.68);
    m.box(iron,0,.01,0,w+.12,.5,1.8);
    if(news){
      m.box(0x918b7d,0,-.153,.29,3.15,.35,2.52);
      for(let j=0;j<6;j++)m.box(0xb7ae9c,(j-2.5)*.52,.027,1.164,.513,.03,.69);
    }
    m.box(trim,0,.9,0,w+.19,.08,1.85);
    for(let i=0;i<(news?3:6);i++){
      const n=news?3:6,step=(w-.21)/n,x=(i+.5-n/2)*step;
      m.box(cream,x,1.61,.85,step-.07,1.38,.05);
      m.box(glass,x,1.61,.88,step-.12,1.29,.04);
      m.box(trim,x,2.01,.92,step-.08,.039,.04);
      m.box(trim,x,.51,.86,step-.1,.48,.044);
      m.box(tone,x,.51,.89,step-.15,.42,.04);
      if(!news && i===2) {
        m.box(wood,x,1.19,.93,step,2.29,.09);
        m.box(glass,x,1.47,.986,step-.12,1.49,.04);
        m.box(cream,x+.27,1.04,1.02,.04,.24,.055);
      }
    }
    for(const s of [-1,1]){
      m.box(glass,s*(w/2+.011),1.64,0,.031,1.29,1.39);
      m.box(trim,s*(w/2+.04),1.64,0,.055,1.32,.05);
      for(const k of [-1,1])m.box(trim,s*(w/2-.055),1.29,k*.84,.092,2.49,.09);
    }
    m.box(iron,0,2.81,0,w+.45,.15,2.07);
    m.box(tone,0,2.93,0,w+.27,.12,1.98);
    m.box(trim,0,2.77,0,w+.5,.04,2.11);
    if(news){
      m.box(wood,0,.96,1.04,w+.18,.12,.58);
      m.box(iron,0,2.36,1.15,w+.18,.09,.83);
      for(let j=0;j<7;j++){
        const x=(j-3)*.33;
        m.box(j%2?linen:cream,x,1.03,1.13,.298,.065,.37);
        for(let i=0;i<2;i++) {
          const y=1.35+i*.46;
          m.box(j%2?cream:linen,x,y,.932,.303,.423,.04);
          m.box(j%3?iron:red,x,y+.138,.96,.272,.038,.02);
          m.box([0x72594a,0x405561,0xb0684c][(i+j)%3],x-.061,y,.96,.136,.17,.02);
          for(let k=0;k<6;k++)m.box(0x806e59,x+.075,y+.076-.038*k,.96,.104,.012,.02);
        }
      }
      const paper=document.createElement("canvas");
      paper.width=1536;paper.height=600;
      const ctx=paper.getContext("2d");
      const rng=window.BERLIN_MATERIALS.randomFrom(1955);
      const titles=["Der Tag","Zeitung","SPORT","Morgenblatt","Berliner","Woche","Die Stadt"];
      for(let i=0;i<14;i++){
        ctx.save();
        ctx.translate((i%7)*219,Math.floor(i/7)*300);
        ctx.fillStyle=i%2?"#f2e7ca":"#ede7d7";ctx.fillRect(7,6,203,286);
        ctx.textAlign="center";ctx.font="bold 34px Georgia";
        ctx.fillStyle=i%3?"#242629":"#8a301f";ctx.fillText(titles[(i*3)%7],109,43,198);
        ctx.fillRect(12,48,193,3);
        ctx.font="bold 16px Georgia";ctx.fillText(i%2?"Aus der Hauptstadt":"Berlin am Morgen",109,72,187);
        const pic=rng()>.5?0:1;
        ctx.fillStyle=["#64594c","#636e70","#927d6b"][i%3];ctx.fillRect(13+pic*65,81,125,89);
        for(let j=0;j<10;j++){
          ctx.fillStyle=j%3?"#393838":"#554d41";
          ctx.fillRect(14+pic*65+12*j,114+21*rng(),12,36);
        }
        ctx.fillStyle="#615c50";
        for(let col=0;col<3;col++)for(let j=0;j<32;j++){
          if(j<15 && col>=pic && col<=pic+1)continue;
          ctx.fillRect(13+col*65,82+j*6,49+rng()*11,2.4);
        }
        ctx.restore();
      }
      const map=new T.CanvasTexture(paper);
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
      const rack=new T.Mesh(new T.PlaneGeometry(2.31,.923),new T.MeshStandardMaterial({map,alphaTest:.5}));
      rack.position.set(0,1.58,.98);m.group.add(rack);
      sign(m.group,"ZEITUNGEN",0,2.565,.925,2.42,.34,"#213a33","#fceacc");
      return;
    }
    sign(m.group,(restaurant?["RESTAURANT   ZUM   ADLER","RATSKELLER   ·   WEINSTUBE","ZUM   GOLDENEN   HIRSCH","BERLINER   SPEISEHAUS","BÄCKEREI   ·   KONDITOREI","DELIKATESSEN   ·   WEINE","GASTHAUS   ZUR   LINDE","RHEINISCHE   WEINSTUBE"]:["CAFÉ   ·   KONDITOREI","MOKKA   ECK","CAFÉ   BELLEVUE","EISCAFÉ   ROMA","KAFFEEHAUS   AM   PARK","CAFÉ   UNION","GARTENCAFÉ","WIENER   CAFÉ"])[variant%8],0,2.565,offset+.87,5.32,.345,restaurant?["#742b25","#1e354f","#5a3324","#3c4d32","#6e3b1f","#3d2b44","#26323c","#4b3a2e"][variant%8]:["#1d3f37","#223850","#6a2d3a","#704820","#1b4c3d","#2e3133","#2c4e36","#4c3a22"][variant%8],"#ffeecb");
    for(let i=0;i<21;i++) {
      const x=(i-10)*.276,col=i%2?tone:cream;
      m.add(awning,col,x,2.197,1.41,.277,1,1,0,0);
      m.box(col,x,1.98,1.97,.277,.2,.04);
    }
    m.basis=null;
    m.box(0x9b9285,0,-.129,0,6.42,.378,5.29);
    for(let i=0;i<12;i++)for(let j=0;j<7;j++)m.box([0xbbb2a1,0xc0b7a8,0xb7ae9f][(i+j*7)%3],(i-5.5)*.53,.057,(j-3)*.74,.522,.012,.731);
    for(const x of [-1.77,0,1.77]) {
      const z=1.15;
      m.cyl(iron,x,.085,z,.18,.28,.07);
      m.cyl(iron,x,.43,z,.04,.045,.66);
      m.cyl(cream,x,.79,z,.436,.436,.065);
      m.cyl(trim,x,.754,z,.444,.444,.026);
      m.cyl(linen,x+.18,.87,z,.058,.048,.095);
      m.cyl(0x543726,x+.18,.919,z,.046,.046,.01);
      for(const s of [-1,1]){
        const a=x+s*.613;
        m.cyl(wood,a,.499,z,.207,.207,.045,12);
        for(const t of [-1,1]) {
          m.rod(iron,[a-.18,.06,z+t*.165],[a+.156,.49,z+t*.144],.018);
          m.rod(iron,[a+.18,.06,z+t*.165],[a-.156,.49,z+t*.144],.018);
          m.rod(iron,[a+s*.16,.49,z+t*.144],[a+s*.242,.92,z+t*.144],.02);
        }
        m.box(wood,a+s*.237,.87,z,.055,.134,.374);
      }
      if((restaurant && x>0)||(!restaurant && x<0)){
        for(const s of [-1,1]){
          const a=x+s*.637;
          const coat=s<0?0x47474a:0x735243;
          m.oval(coat,a,.829,z,.138,.34,.207);
          m.oval(0xc19676,a-s*.035,1.263,z,.113,.146,.11);
          m.oval(dark,a,1.36,z,.133,.085,.123);
          m.oval(dark,a,1.334,z,.182,.014,.168);
          for(const k of [-1,1]){
            m.rod(coat,[a,1,z+k*.17],[a-s*.19,.845,z+k*.214],.061);
            m.rod(coat,[a-s*.19,.845,z+k*.214],[a-s*.354,.852,z+k*.106],.048);
            m.oval(0xd0a489,a-s*.375,.86,z+k*.103,.063,.041,.045);
            m.rod(dark,[a,.57,z+k*.103],[a-s*.312,.528,z+k*.102],.086);
            m.rod(dark,[a-s*.312,.528,z+k*.102],[a-s*.332,.141,z+k*.121],.071);
            m.oval(iron,a-s*.38,.116,z+k*.121,.126,.055,.062);
          }
        }
      }
      if(x===0 || (variant===2 && x>0))continue;
      m.cyl(wood,x,1.36,z,.024,.026,2.61);
      for(let i=0;i<12;i++){
        const piece=new T.CylinderGeometry(.055,1.247,.43,1,1,true,i*pi/6,pi/6);
        m.add(piece,i%2?tone:cream,x,2.39,z);
        const a=(i+.5)*pi/6;
        m.box(i%2?tone:cream,x+Math.sin(a)*1.206,2.117,z+Math.cos(a)*1.206,.646,.13,.024,a);
        piece.dispose();
      }
      m.oval(trim,x,2.644,z,.069,.086,.069);
    }
    for(const s of [-1,1]){
      m.cyl(wood,s*2.85,.29,1.16,.265,.187,.48);
      m.oval(0x486039,s*2.85,.687,1.16,.303,.34,.31);
    }
  }
  const awning=new T.BoxGeometry(1,.052,1.19).rotateX(.21);
  function stop(m) {
    bench(m);
    m.cyl(green,-1.34,1.26,0,.042,.062,2.52);
    m.box(cream,-1.34,1.61,.031,.39,.61,.082);
    m.box(green,-1.34,2.79,0,.63,.63,.079);
    for(const s of [-1,1])sign(m.group,"H",-1.34,2.79,s*.05,.612,.612,"#eed55c","#174738",s===1?0:pi);
    for(let i=0;i<10;i++)m.box(iron,-1.34,1.81-i*.045,.081,.27,.012,.009);
  }
  function officer(m) {
    const uniform=0x34423f,skin=0xc29372;
    m.cyl(cream,0,.095,0,.55,.57,.19);
    m.cyl(iron,0,.136,0,.554,.557,.055);
    for(const s of [-1,1]){
      m.rod(uniform,[s*.102,1.09,0],[s*.17,.32,0],.09);
      m.rod(dark,[s*.15,.62,0],[s*.17,.28,0],.081);
      m.oval(dark,s*.17,.256,.052,.095,.069,.163);
      const arm=new T.Group();
      arm.position.set(s*.169,1.57,0);
      arm.name=s>0?"Signal":"Sleeve";
      m.group.add(arm);
      bake(arm,a=>{
        a.rod(uniform,[0,0,0],[s*.281,.005,.019],.08);
        a.rod(linen,[s*.281,.005,.019],[s*.508,.02,.055],.064);
        a.oval(linen,s*.541,.024,.061,.088,.048,.057);
        if(s===1)a.rod(linen,[.541,.008,.061],[.591,.37,.127],.024);
      });
    }
    m.oval(uniform,0,1.38,0,.241,.39,.159);
    m.cyl(uniform,0,1.155,0,.167,.224,.27);
    m.cyl(iron,0,1.238,0,.211,.216,.078);
    m.box(trim,0,1.236,.209,.072,.054,.021);
    m.oval(skin,0,1.805,0,.112,.156,.118);
    m.oval(iron,0,1.891,.044,.143,.021,.153);
    m.cyl(linen,0,1.938,0,.156,.114,.094,16);
    m.oval(trim,0,1.941,.138,.027,.027,.01);
  }
  function omnibus(m,variant=0) {
    if(window.BERLIN_VEHICLES?.buildOmnibus) {
      window.BERLIN_VEHICLES.buildOmnibus(m,variant);
      return;
    }
    const yellow=0xe0b75f;
    const round=(tone,x,y,z,w,h,d,r)=>{
      const geo=new window.BerlinLoaders.RoundedBoxGeometry(w,h,d,2,r);
      m.add(geo,tone,x,y,z);
      geo.dispose();
    };
    m.box(dark,0,.55,0,2.17,.54,9.52);
    round(yellow,0,2.222,0,2.43,3.55,9.72,.17);
    round(cream,0,3.962,0,2.45,.434,9.739,.215);
    round(cream,0,3.926,0,2.47,.113,9.77,.056);
    for(const y of [.6,1.1,2.51,3.93])m.box(y===2.51?red:iron,0,y,0,2.463,.066,9.79);
    for(const s of [-1,1]) {
      for(const y of [1.71,3.359]){
        for(let j=0;j<8;j++){
          const z=(j-3.5)*1.194;
          m.box(iron,s*1.225,y,z,.04,1.04,1.122);
          m.box([0x677a80,0x76868a,0x596971][j%3],s*1.25,y,z,.03,.959,1.035);
          m.box(0x96a3a6,s*1.268,y+.346,z,.01,.238,1.025);
          m.box(0x4b595c,s*1.268,y-.39,z,.012,.17,1.025);
          if((j+Math.floor(y))%3!==0){
            const pos=z+(j%2?.185:-.135);
            m.oval(0x3e494c,s*1.272,y-.139,pos,.009,.124,.105);
            m.oval(0x3e494c,s*1.272,y-.365,pos,.009,.122,.18);
          }
          m.box(0x9c9b8e,s*1.27,y+.205,z,.02,.036,1.06);
        }
        for(const k of [-1,1]){
          m.box(iron,k*.573,y,s*4.88,1.102,1.04,.046);
          m.box(0x788b91,k*.573,y,s*4.912,1.02,.952,.025);
          m.box(0x526066,k*.573,y-.346,s*4.929,1.014,.237,.015);
          m.box(0xa8aca2,k*.573,y+.31,s*4.929,1.02,.03,.016);
          if(y<2 && s>0)m.rod(iron,[k*.23,1.27,4.948],[k*.749,1.628,4.949],.016);
        }
      }
      for(const z of [-3.04,3.04]){
        m.rod(dark,[s*1.026,.524,z],[s*1.265,.524,z],.522,24);
        m.rod(0x68675f,[s*1.26,.524,z],[s*1.276,.524,z],.291,18);
        m.rod(0xaea793,[s*1.27,.524,z],[s*1.305,.524,z],.152,16);
        for(let k=0;k<8;k++)m.oval(iron,s*1.286,.524+.213*Math.sin(k*pi/4),z+.213*Math.cos(k*pi/4),.017,.026,.026);
      }
      m.box(iron,0,.458,s*4.889,2.516,.179,.161);
      m.oval(iron,s*.927,.853,4.902,.156,.151,.064);
      m.oval(linen,s*.927,.853,4.944,.119,.114,.061);
      m.oval(0xd9732c,s*1.023,1.068,4.901,.058,.043,.037);
      m.rod(iron,[s*1.03,2.217,4.868],[s*1.31,2.087,4.75],.018);
      m.oval(red,s*.94,.84,-4.906,.082,.084,.043);
      m.box(iron,s*1.306,1.949,4.75,.149,.259,.067);
    }
    m.box(dark,-1.268,1.36,-4.106,.054,2.189,1.381);
    for(let j=0;j<3;j++)m.box(0x8c8672,-1.305,.415+j*.153,-4.106,.07,.058,1.37);
    m.box(trim,-1.325,1.565,-4.23,.04,1.68,.041);
    for(let i=0;i<8;i++)m.box(iron,0,.66+i*.055,4.905,.875,.032,.066);
    sign(m.group,"B · V  725",0,.472,4.988,.647,.158,"#eee9d6","#252622");
    sign(m.group,"12   STADTMITTE",0,2.526,4.91,2.154,.438,"#1b211e","#fff1d2");
    sign(m.group,"BERLINER   KAFFEE",-1.255,2.508,0,5.321,.46,"#80352b","#ffedca",-pi/2);
    sign(m.group,"BERLINER   KAFFEE",1.255,2.508,0,5.321,.46,"#80352b","#ffedca",pi/2);
  }
  function trafficLight(m) {
    // Classic 1955 Berlin pedestal traffic light (Verkehrsampel)
    m.cyl(iron,0,.22,0,.16,.22,.44,10);
    m.cyl(iron,0,1.95,0,.055,.075,3.2,10);
    m.box(iron,0,3.62,0,.38,1.08,.34);
    m.box(cream,0,3.62,.16,.30,.98,.03);
    const lensMat=(c,e)=>new T.MeshStandardMaterial({color:c,emissive:e,emissiveIntensity:0.9,roughness:0.25});
    const lenses=[[0xbb2218,0xff2b1e,3.96,"Red"],[0xc89a1e,0xffc020,3.62,"Amber"],[0x1d7a42,0x2ee070,3.28,"Green"]];
    for(const [c,e,y,name] of lenses){
      const l=new T.Mesh(new T.CylinderGeometry(.105,.105,.06,14).rotateX(pi/2),lensMat(c,e));
      l.position.set(0,y,.19);
      l.name="Signal_"+name;
      m.group.add(l);
      const hood=new T.Mesh(new T.CylinderGeometry(.12,.12,.14,12,1,true,0,pi).rotateX(pi/2).rotateZ(pi/2),new T.MeshStandardMaterial({color:0x222625,side:T.DoubleSide}));
      hood.position.set(0,y+.02,.23);
      m.group.add(hood);
    }
    // Back signal face
    for(const [c,e,y,name] of lenses){
      const l=new T.Mesh(new T.CylinderGeometry(.105,.105,.06,14).rotateX(pi/2),lensMat(c,e));
      l.position.set(0,y,-.19);
      l.name="Signal_"+name;
      m.group.add(l);
    }
  }
  function ubahn(m) {
    // Classic Berlin U-Bahn stairwell entrance with iron balustrade & blue glowing U-cube
    m.box(0x232524,0,.04,0,2.8,.08,5.6);
    for(const s of [-1,1]){
      m.box(0x4c534d,s*1.48,.58,0,.18,.98,5.8);
      m.box(0x2b3330,s*1.48,1.10,0,.24,.09,5.9);
      for(let j=-2;j<=2;j++)m.box(0x2b3330,s*1.48,.58,j*1.25,.08,1.02,.08);
    }
    m.box(0x4c534d,0,.58,-2.84,3.12,.98,.18);
    m.cyl(0x2a445e,0,2.35,-2.65,.065,.08,3.6,10);
    for(const s of [-1,1])sign(m.group,"U",0,3.82,-2.65+s*.10,1.08,1.08,"#144a85","#ffffff",s>0?0:pi);
    m.box(0x144a85,0,3.82,-2.65,1.10,1.10,.16);
    for(let j=0;j<6;j++)m.box(0x9a9386,0,.08-j*.05,-1.6+j*.45,2.6,.08,.42);
  }
  function planter(m) {
    m.box(0x9e9584,0,.32,0,2.2,.64,1.1);
    m.box(0x504435,0,.64,0,1.98,.06,.9);
    const shrub=0x3d5d34,leaf2=0x567a42,fl1=0xb63632,fl2=0xdfb238;
    for(const x of [-.65,0,.65]){
      m.oval(x===0?leaf2:shrub,x,.88,0,.42,.34,.36);
      m.oval(x===0?fl2:fl1,x+.12,.96,.18,.11,.09,.11);
      m.oval(x===0?fl1:fl2,x-.14,.92,-.14,.10,.09,.10);
    }
  }
  const builds={bench,stop,officer,omnibus,trafficLight,ubahn,planter,news:m=>stand(m,false,true),
    restaurant:m=>stand(m,true,false),cafe:m=>stand(m,false,false)};
  function model(kind,variant=0) {
    const key=kind+variant;
    if(!prototypes.has(key)) {
      const node=new T.Group();
      node.name="Street · "+kind;
      bake(node,kind==="omnibus"?m=>omnibus(m,variant):variant?m=>stand(m,kind==="restaurant",false,variant):builds[kind]);
      prototypes.set(key,node);
    }
    return prototypes.get(key).clone();
  }
  const drive=new Set(["primary","trunk","secondary","tertiary","residential","unclassified","proposed","service"]);
  // Paint is sampled at constant distances along each polyline. Suppress
  // edge lines across connecting streets, and reserve the junction throat.
  function markings(group,roads,nodes,key,views,atlas){
    const layers=new Map(),paint=new T.MeshStandardMaterial({color:0xf3eed9,roughness:.92,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    const crossings=[];
    const stats={segments:0,trimmed:0,painted:0};
    atlas.paintStats=stats;
    for(const road of roads){
      const {line,width,kind}=road;
      if(width<6 || kind==="service" || !views.some(({position:p})=>
        road.x0<p.x+420&&road.x1>p.x-420&&road.z0<p.z+420&&road.z1>p.z-420))continue;
      const y=road.voss?.312:kind==="proposed"?.302:["primary","secondary","trunk","tertiary"].includes(kind)?.219:.21;
      let metres=0;
      for(let j=1;j<line.length;j++){
        const [x,z]=line[j-1],[u,v]=line[j],len=Math.hypot(u-x,v-z);
        if(len<.1)continue;
        const id=Math.floor(x/175)+":"+Math.floor(z/175);
        if(!layers.has(id))layers.set(id,[]);
        const arr=layers.get(id),dx=(u-x)/len,dz=(v-z)/len;
        stats.segments++;
        // Match the mitred pavement edges through bends. The dash phase is
        // measured on the entire way, including short junction segments.
        const miter=(k)=>{
          if(k<0||k>=line.length)return 0;
          const sign=k<j?-1:1,base=sign<0?line[j-1]:line[j];
          const a=(line[k][0]-base[0])*sign,b=(line[k][1]-base[1])*sign;
          const l=Math.hypot(a,b);
          if(!l||a*dx+b*dz<.1*l)return 0;
          return (dz*a-dx*b)/(l+a*dx+b*dz);
        };
        const before=-miter(j-2),after=miter(j+1);
        const pt=(t,s)=>{
          const u=t+Math.max(-len*.43,Math.min(len*.43,s*(before+(after-before)*t/len)));
          return [x+dx*u-dz*s,y,z+dz*u+dx*s];
        };
        const safe=(t,s)=>{
          const [a,,b]=pt(t,s);
          return atlas.clearLane(a,b,dz,-dx);
        };
        const stripe=(a,b,off,w)=>{
          if(b-a<.025)return;
          // Check each strip against the same solids and water as moving vehicles.
          // Long kerb lines are subdivided only where the paving is interrupted.
          if(b-a>6.001){
            const n=Math.ceil((b-a)/6);
            for(let k=0;k<n;k++)stripe(a+(b-a)*k/n,a+(b-a)*(k+1)/n,off,w);
            return;
          }
          if(!safe(a,off)||!safe(b,off)||!safe((a+b)*.5,off)){stats.trimmed++;return;}
          stats.painted++;
          const p=pt(a,off-w/2),q=pt(a,off+w/2),r=pt(b,off-w/2),s=pt(b,off+w/2);
          arr.push(...p,...q,...r,...q,...s,...r);
        };
        const ends=[nodes.get(key(x,z)),nodes.get(key(u,v))];
        // Reserve junction throats AND trim 3.5m before dead-end stubs so lines never float into nowhere!
        const pads=ends.map((n,k)=>n.directions.length>=3?n.width*.5+.65:(j===1&&k===0)||(j===line.length-1&&k===1)?(n.directions.length===1?3.2:0):0);
        const first=pads[0],last=len-pads[1];
        if(last-first<1.5){metres+=len;continue;}
        const crossing=[false,false];
        if(last-first>14 && width>=7.2)for(let k=0;k<2;k++){
          if(!ends[k] || ends[k].directions.length<3)continue;
          const t=k?last-2.25:first+2.25;
          const [a,,b]=pt(t,0);
          if(crossings.some(([e,f])=>Math.hypot(e-a,f-b)<16))continue;
          if(![-1,0,1].every(s=>{
            const [px,,pz]=pt(t,s*(width/2-.55));
            return atlas.clearLane(px,pz,-dz,dx);
          }))continue;
          crossings.push([a,b]);crossing[k]=true;
          const n=Math.floor((width-.45)/.94);
          for(let i=0;i<n;i++)stripe(t-1.65,t+1.65,(i-(n-1)/2)*.94,.52);
          const stop=t+(k?-2.72:2.72);
          stripe(stop-.20,stop+.20,(k?1:-1)*width*.246,width*.46);
        }
        const start=first+(crossing[0]?5.4:0),end=last-(crossing[1]?5.4:0);
        if(width>=15) {
          // 4- to 6-lane ceremonial avenues: crisp double solid median + multi-lane dashed stripes
          stripe(start,end,-0.16,0.14);
          stripe(start,end,0.16,0.14);
          const lanesPerSide = width >= 18 ? 3 : 2;
          const laneW = (width - 0.8) / (lanesPerSide * 2);
          for(let l=1;l<lanesPerSide;l++){
            for(const s of [-1,1]){
              const off = s * (0.28 + l * laneW);
              for(let t=-metres%7.5;t<end;t+=7.5)
                stripe(Math.max(t,start),Math.min(t+3.2,end),off,.135);
            }
          }
        } else {
          for(let t=-metres%7.5;t<end;t+=7.5)
            stripe(Math.max(t,start),Math.min(t+3.2,end),0,.145);
        }
        if(width>=7.0)for(const s of [-1,1])stripe(first,last,s*(width/2-.32),.14);
        metres+=len;
      }
    }
    for(const arr of layers.values()){
      if(!arr.length)continue;
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(arr,3));
      geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,paint);
      mesh.name="Lane paint";
      mesh.receiveShadow=true;
      group.add(mesh);
    }
    group.userData.crossings=crossings.length;
    atlas.crosswalks=crossings;
  }
  function furnish(scene,atlas,views) {
    const group=new T.Group();
    group.name="Pavement life";
    scene.add(group);
    const placed=[],occupied=[],stops=[],officers=[],panels=[],signals=[];
    const obstacles=[];
    scene.traverse(o=>{
      for(const rows of [o.userData.streetTrees,o.userData.lamps])if(rows)for(const [x,z] of rows){
        const p=new T.Vector3(x,0,z).applyMatrix4(o.matrixWorld);
        obstacles.push([p.x,p.z]);
      }
    });
    const roads=atlas.trafficRoads.filter(r=>drive.has(r.kind)&&!r.bridge);
    atlas.parked=[];
    scene.traverse(o=>{
      if(o.userData.fleetIndex===undefined)return;
      const p=o.getWorldPosition(new T.Vector3());
      atlas.parked.push([p.x,p.z]);
    });
    const nodes=new Map();
    const key=(x,z)=>Math.round(x*5)+":"+Math.round(z*5);
    for(const road of roads){
      const {line,width}=road;
      for(let j=0;j<line.length;j++) {
        const [x,z]=line[j],k=key(x,z);
        const info=nodes.get(k)||{directions:[],width};
        for(const p of [line[j-1],line[j+1]])if(p) {
          const a=Math.atan2(p[1]-z,p[0]-x);
          if(!info.directions.some(b=>Math.cos(b-a)>.96))info.directions.push(a);
        }
        info.width=Math.max(info.width,width);
        nodes.set(k,info);
      }
    }
    const paint=new T.Group();
    paint.name="Road markings";
    scene.add(paint);
    markings(paint,roads,nodes,key,views,atlas);
    const units={board:[2.6,.47],news:[1.62,1.42],cafe:[3.32,2.77],restaurant:[3.32,2.77],stop:[1.88,.5],bench:[1.8,.46],officer:[.84,.64],trafficLight:[.55,.45],ubahn:[1.65,3.0],planter:[1.2,.65]};
    const circle=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
    const covers=(p,x,z,pad=0)=>Math.abs((x-p.x)*p.nz-(z-p.z)*p.nx)<p.w+pad &&
      Math.abs((x-p.x)*p.nx+(z-p.z)*p.nz)<p.d+pad;
    function valid(p) {
      if(placed.some(q=>circle(p,q)<p.r+q.r+2.25))return false;
      if(p.trees.some(([x,z])=>covers(p,x,z,.59)))return false;
      if(p.kind!=="trafficLight"&&p.kind!=="officer"&&atlas.crosswalks.some(([x,z])=>{
        const across=Math.abs((p.x-x)*p.nz-(p.z-z)*p.nx);
        const bus=p.kind==="stop";
        return across<(bus?8.7:p.w+2.35)&&Math.hypot(p.x-x,p.z-z)<p.road.width/2+(bus?11:6);
      }))return false;
      const {x,z,nx,nz,w,d}=p;
      const local=atlas.mapAt(x,z,16).roads.filter(road=>road!==p.road && (drive.has(road.kind)||road.kind==="rail"));
      for(const a of [-w,0,w])for(const b of [-d,0,d]) {
        const u=x+a*nz+b*nx,v=z-a*nx+b*nz;
        if(!atlas.canWalk({x:u,y:1.55,z:v}))return false;
        for(const road of local) {
          if(window.BERLIN_URBAN.distanceToRoad(u,v,road.line)?.dist<road.width*.5+.32)return false;
        }
      }
      return true;
    }
    function install(p) {
      if(p.kind==="board"){
        const {x,z,nx,nz,y,id,r,kind,w,d}=p;
        panels.push({x,z,nx,nz,y,id});
        placed.push({x,z,r,kind});occupied.push({x,z,w,d,nx,nz,kind});
        return;
      }
      const variant=["cafe","restaurant"].includes(p.kind)?(views.findIndex(v=>v.id===p.id)*2+(p.kind==="cafe"?0:1)+placed.length)%8:0;
      const o=model(p.kind,variant);
      if(p.kind==="trafficLight")o.traverse(child=>{
        if(child.name.startsWith("Signal_"))child.material=child.material.clone();
      });
      o.position.set(p.x,p.y,p.z);o.rotation.y=Math.atan2(p.nx,p.nz);
      if(p.kind==="trafficLight")o.rotation.y+=pi/2;
      o.userData.district=p.id;
      group.add(o);
      const {x,z,w,d,nx,nz,kind}=p;
      placed.push({x,z,r:p.r,kind});
      occupied.push({x,z,w,d,nx,nz,kind});
      if(kind==="stop"){
        const variant=["19","20","stationZoo","church","zoo"].includes(p.id)?1:["06","rocket","07","13","18","21"].includes(p.id)?2:0;
        stops.push({x:p.cx,z:p.cz,nx,nz,road:p.road,sign:o,id:p.id,variant});
        const number=["12","29","46"][variant];
        const route=p.road.tram?number+" · "+p.road.tram.number:number;
        for(const s of [-1,1])sign(o,route,-1.34,2.29,s*.073,.65,.26,"#193a32","#fff9d8",s===1?0:pi);
      }
      if(kind==="officer")officers.push([o,o.rotation.y]);
      if(kind==="trafficLight")signals.push(o);
    }
    for(const {position:eye,target,id} of views){
      const trees=obstacles.filter(([x,z])=>Math.hypot(x-eye.x,z-eye.z)<185);
      const dir=target.clone().sub(eye).setY(0).normalize();
      const sites=[];
      for(const road of atlas.mapAt(eye.x,eye.z,158).roads) {
        const {line,width,kind}=road;
        if(!drive.has(kind)||kind==="service"||road.bridge||width<5.55)continue;
        const y=road.voss?.345:kind==="proposed"?.25:.181;
        for(let i=1;i<line.length;i++){
          const [a,b]=line[i-1],[u,v]=line[i];
          const len=Math.hypot(u-a,v-b),dx=(u-a)/len,dz=(v-b)/len;
          if(len<5)continue;
          for(let t=2.5;t<len-1.6;t+=4.4){
            const cx=a+t*dx,cz=b+t*dz;
            if(Math.hypot(cx-eye.x,cz-eye.z)>158)continue;
            const node=nodes.get(t<len/2?key(a,b):key(u,v));
            const delta=Math.min(t,len-t)-node.width/2;
            const realCross=node.directions.length>=3 && node.directions.some((d1,i1)=>
              node.directions.slice(i1+1).some(d2=>Math.abs(Math.sin(d1-d2))>.47));
            const corner=realCross && delta>=.9 && delta<=5.4;
            for(const s of [-1,1])sites.push({cx,cz,nx:dz*s,nz:-dx*s,y,id,road,trees,corner,len,delta});
          }
        }
      }
      const isGov = ["01","02","11","13","reichstag","gate","school","northRail","southRail","rocket","wittenberg","westendU","fehrbelliner"].includes(id);
      const schedule = isGov
        ? ["officer","trafficLight","stop","board","bench","planter","planter","board","bench","trafficLight","bench"]
        : ["officer","trafficLight","stop","board","cafe","ubahn","news","planter","bench","restaurant","planter","board","cafe","bench","news","planter","bench","board","restaurant","planter","bench"];
      for(const kind of schedule) {
        // Zoo has a dedicated entrance. Keep stairways out of parks and factory grounds.
        if(kind==="ubahn"&&!["03","12","14","19","20"].includes(id))continue;
        const [w,d]=units[kind],r=Math.hypot(w,d);
        const candidates=[];
        for(const p of sites) {
          if((kind==="officer"||kind==="trafficLight")&&!p.corner)continue;
          if(kind==="stop" && (p.road.width<6.1||p.len<16||p.corner))continue;
          if(kind==="ubahn" && (p.len<12||p.corner))continue;
          if(d>2 && p.len<10)continue;
          const margin=p.road.width/2+d+(kind==="officer"||kind==="trafficLight"?.27:kind==="bench"||kind==="stop"||kind==="planter"?.34:1.98);
          const x=p.cx-p.nx*margin,z=p.cz-p.nz*margin;
          const dist=Math.hypot(x-eye.x,z-eye.z);
          if(dist<r+5 || views.some(v=>Math.hypot(x-v.position.x,z-v.position.z)<r+3))continue;
          const aim=((x-eye.x)*dir.x+(z-eye.z)*dir.z)/dist;
          if(aim>.968 && d>1)continue;
          if(kind==="board" && (aim>.77||dist<12||p.corner))continue;
          if(["news","restaurant","cafe","board","ubahn"].includes(kind) && ["11","01","13","18","06","07"].includes(id) && dist<36)continue;
          if(atlas.reserved?.(x,z,r+.3))continue;
          const front=((eye.x-x)*p.nx+(eye.z-z)*p.nz)/dist;
          const score=dist+Math.max(0,.66-aim)*22+(d>1?Math.max(0,.46-front)*26:0);
          candidates.push({...p,w,d,r,kind,x,z,score});
        }
        candidates.sort((a,b)=>a.score-b.score);
        const minGap = kind==="planter"?12:kind==="bench"?18:kind==="trafficLight"?26:kind==="board"?28:kind==="ubahn"?110:42;
        const choice=candidates.find(p=>valid(p) && !placed.some(q=>q.kind===kind && circle(p,q)<minGap));
        if(choice)install(choice);
      }
    }
    const grid=new Map();
    const cell=(x,z)=>Math.floor(x/16)+":"+Math.floor(z/16);
    for(const p of occupied) {
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
        const k=cell(p.x+i*16,p.z+j*16);
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(p);
      }
    }
    atlas.furnished=(x,z,pad)=>grid.get(cell(x,z))?.some(p=>covers(p,x,z,pad))||false;
    atlas.halts=stops;atlas.adSites=panels;
    let elapsed=0;
    return (eye,active,dt)=>{
      paint.visible=group.visible=active;
      if(!active)return;
      elapsed+=dt;
      for(const o of group.children)o.visible=o.position.distanceToSquared(eye)<235**2;
      for(const [o,a] of officers)if(o.visible){
        const t=(elapsed+Math.abs(o.position.x))%18;
        o.rotation.y=a+pi*.5*T.MathUtils.smoothstep(Math.min(t,18-t),.1,1.35);
        o.getObjectByName("Signal").rotation.z=.15+.82*Math.max(0,Math.cos(t*pi/3));
        o.getObjectByName("Sleeve").rotation.z=.12+1.08*T.MathUtils.smoothstep(Math.min(t,18-t),2,3.8);
      }
      // Cycle 1955 Berlin traffic light lenses (Red -> Red/Amber -> Green -> Amber)
      for(let i=0;i<signals.length;i++){
        const sig=signals[i]; if(!sig.visible)continue;
        const phase=((elapsed+i*4.5)%14);
        const redOn=phase<6||phase>=13.5, ambOn=(phase>=5&&phase<6.5)||(phase>=11.5&&phase<13.5), grnOn=phase>=6.5&&phase<11.5;
        sig.traverse(child=>{
          if(!child.isMesh)return;
          if(child.name==="Signal_Red")child.material.emissiveIntensity=redOn?1.35:0.06;
          else if(child.name==="Signal_Amber")child.material.emissiveIntensity=ambOn?1.35:0.06;
          else if(child.name==="Signal_Green")child.material.emissiveIntensity=grnOn?1.35:0.06;
        });
      }
    };
  }
  window.BERLIN_STREET={model,furnish,bake,sign};
})();
