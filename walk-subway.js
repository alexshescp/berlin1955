/* Local metres. +Z leads towards the connecting concourse. Track positions,
   clearances and train timings are approximations for a walkable reconstruction. */
window.BERLIN_SUBWAY = (() => {
  const T=window.THREE;
  const stations={
    wittenberg:{name:"Wittenbergplatz",platforms:[[-15.2,-11],[-7.8,-1.8],[5,11]],tracks:[-9.4,-.14,3.3,12.7,16],wall:"#c1a159",column:0x684d70,turn:1.24,style:"grenander",dest:"Ruhleben",portal:[0,0]},
    fehrbelliner:{name:"Fehrbelliner Platz",platforms:[[-3.9,3.9]],tracks:[-5.62,5.62],wall:"#a29e65",column:0x702e26,turn:1.14,bend:.00078,style:"octagonal",dest:"Krumme Lanke",portal:[0,0]},
    westendU:{name:"Adolf-Hitler-Platz",platforms:[[-7.1,-3.3],[3.3,7.1]],tracks:[-1.64,1.64],wall:"#76909a",column:0x405354,turn:1.45,style:"grenander",dest:"Ruhleben",portal:[0,0]},
    stationZoo:{name:"Zoologischer Garten",platforms:[[-7.4,-3.2],[3.2,7.4]],tracks:[-1.64,1.64],wall:"#d8c78e",trim:"#2d5a43",column:0x2c3431,turn:1.12,style:"stammstrecke",dest:"Warschauer Brücke",transfer:"Übergang zur Stadt- u. Fernbahn",portal:[-27,37]},
    gate:{name:"Brandenburger Tor",platforms:[[-4.4,4.4]],tracks:[-6.12,6.12],wall:"#dad4c5",trim:"#354958",column:0x354958,turn:0,style:"brademann",dest:"Stettiner Bahnhof",transfer:"Unter den Linden · Pariser Platz",portal:[-24,39]},
    "11":{name:"Kaiserhof",platforms:[[-3.85,3.85]],tracks:[-5.56,5.56],wall:"#e6e1d3",trim:"#282a2c",column:0x2b2d2f,turn:.116,style:"octagonal",dest:"Pankow (Vinetastraße)",transfer:"Wilhelmplatz · Voßstraße",portal:[-194,51]},
    "03":{name:"Runder Platz",platforms:[[-5.1,5.1]],tracks:[-6.88,6.88],wall:"#cebea2",trim:"#8c7b63",column:0x9b8b73,turn:0,style:"monumental",height:5.4,dest:"Südbahnhof",profile:"grossprofil",transfer:"Nord-Süd-Achse · Potsdamer Straße",portal:[-68,-28]}
  };
  function material(color,roughness=.74){
    return new T.MeshStandardMaterial({color,roughness});
  }
  function ceramic(color,columns,rows,roughness) {
    const canvas=document.createElement("canvas");canvas.width=canvas.height=256;
    const c=canvas.getContext("2d");c.fillStyle="#837e70";c.fillRect(0,0,256,256);
    for(let i=0;i<columns;i++)for(let j=0;j<rows;j++){
      const x=i*256/columns,y=j*256/rows,w=256/columns,h=256/rows;
      c.fillStyle=color;c.fillRect(x+1,y+1,w-1,h-1);
      const gradient=c.createLinearGradient(x,y,x+w,y+h);
      gradient.addColorStop(0,"rgba(255,249,230,.22)");
      gradient.addColorStop(.18,"rgba(255,255,255,.04)");
      gradient.addColorStop(1,"rgba(43,32,28,"+(.08+.06*Math.cos(i*13+j*3))+")");
      c.fillStyle=gradient;c.fillRect(x+1,y+1,w-1,h-1);
    }
    const map=new T.CanvasTexture(canvas);map.wrapS=map.wrapT=T.RepeatWrapping;
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    const tile=material(0xffffff,roughness);tile.map=map;tile.userData.surface="paving";return tile;
  }

  function train(name,grossprofil=false){
    const group=new T.Group();group.name=grossprofil?"Großprofil":"Kleinprofil";
    const lower=grossprofil?0x8c2d29:0xb78a40;
    const upper=grossprofil?0xe6d6b0:0xd0ab65;
    const w=grossprofil?2.52:2.27;
    const hw=w/2;
    const roofC=grossprofil?0x3e3a36:0x4e514a;
    window.BERLIN_STREET.bake(group,m=>{
      for(const mid of [-6.6,6.6]){
        m.box(0x282e2d,0,.60,mid,w-.17,.42,12.45);
        m.box(lower,0,1.24,mid,w,.99,12.67);
        m.box(upper,0,2.21,mid,w+.02,1.25,12.65);
        m.box(roofC,0,2.94,mid,w+.05,.24,12.79);
        m.box(0x676863,0,3.10,mid,w-.35,.17,12.56);
        for(const z of [-3.6,0,3.6])m.box(0x454947,0,3.22,mid+z,.62,.14,.82);
        for(const s of [-1,1]){
          for(let j=0;j<9;j++){
            const z=mid+(j-4)*1.34,door=[1,4,7].includes(j);
            m.box(door?0x815e34:0x5e4930,s*(hw+.017),door?1.77:2.22,z,.047,door?1.94:.94,1.19);
            m.box(0x3e555a,s*(hw+.049),2.24,z,.021,.77,.99);
            m.box(0x9ca9a2,s*(hw+.063),2.53,z,.018,.033,.96);
            if(door){
              m.box(grossprofil?0x76221e:0xc9a25d,s*(hw+.067),1.82,z,.029,1.83,.043);
              m.box(0xdfc38c,s*(hw+.075),1.62,z+.14,.035,.16,.03);
            }
          }
          m.box(0x54432e,s*(hw+.022),1.72,mid,.031,.067,12.63);
          for(const j of [-5.25,-3.8,3.8,5.25])m.box(0x252928,s*.88,.34,mid+j,.19,.53,.59);
          m.box(0x3f5154,s*.51,2.23,mid+6.347,.79,.73,.027);
          m.oval(0xf7df9d,s*.79,1.29,mid+6.40,.12,.12,.09);
        }
      }
    });
    window.BERLIN_STREET.sign(group,name,0,2.78,12.94,1.48,.24,"#242b29","#f4e3bf");
    return group;
  }

  function create(id,position){
    const spec=stations[id],curvature=spec.bend||0,ceilingY=spec.height||4.52;
    const style=spec.style||"grenander";
    const scene=new T.Scene(),root=new T.Group();
    root.name=spec.name;root.position.copy(position);root.position.y=-6;root.rotation.y=spec.turn;scene.add(root);
    scene.background=new T.Color(0x292a27);scene.fog=new T.FogExp2(0x343632,.012);
    scene.add(new T.HemisphereLight(0xffefcf,0x939c9e,1.4));
    const key=new T.DirectionalLight(0xffe6bc,1.3);key.position.set(-4,7,5);scene.add(key);
    const m=new window.BERLIN_HISTORIC.Masonry(root);
    const iron=material(0x474a44),wood=material(0x815031),brass=material(0x997e50,.39);
    const rail=material(0x9fa19d,.32),soot=material(0x383936),stone=material(0xbcaf98);
    const ceiling=new T.MeshStandardMaterial({color:style==="monumental"?0xd4cab5:0xc8beac,emissive:0x4a4337,emissiveIntensity:0.48,roughness:0.86});
    const tile=style==="monumental"?ceramic(spec.wall,6,8,.55):ceramic(spec.wall,15,12,.31);
    const trimBand=material(spec.trim||spec.column,.38);
    const column=material(spec.column,.42),floor=ceramic("#ada596",7,7,.82);
    const opal=new T.MeshStandardMaterial({color:0xfff0cf,emissive:0xffdd9b,emissiveIntensity:1.25});
    const left=Math.min(...spec.platforms.map(p=>p[0]),...spec.tracks.map(x=>x-1.56));
    const right=Math.max(...spec.platforms.map(p=>p[1]),...spec.tracks.map(x=>x+1.56));
    const width=right-left,mid=(right+left)/2,obstacles=[];
    const girderY=ceilingY-.51;
    const signs=[];
    function sign(label,x,y,z,w,h,bg,fg,angle=0) {
      window.BERLIN_STREET.sign(root,label,x+curvature*z*z,y,z,w,h,bg,fg,angle);
      signs.push(root.children[root.children.length-1]);
    }
    // Short bays let the Fehrbelliner tracks, tile courses and platform edges follow the same curve.
    for(let z=-49;z<=49;z+=2){
      m.box(soot,mid,-.98,z,width,.28,2.01);
      if(z<33)m.box(ceiling,mid,ceilingY,z,width,.3,2.01);
      else m.box(ceiling,mid,ceilingY+2.82,z,width,.30,2.01);
      for(const x of [left,right]){
        m.box(tile,x,2.5+(ceilingY-4.52)*.5,z,.29,ceilingY+2.93,2.01);
        m.box(trimBand,x+(x===left?.16:-.16),style==="stammstrecke"?1.15:2.88,z,.09,style==="stammstrecke"?.24:.16,2.01);
        if(style==="stammstrecke")m.box(trimBand,x+(x===left?.16:-.16),ceilingY-.92,z,.10,.18,2.01);
        m.box(iron,x,girderY+.04,z,.46,.22,2.01);
      }
      for(const [a,b] of spec.platforms){
        m.box(floor,(a+b)/2,-.12,z,b-a,.24,2.01);
        m.box(iron,(a+b)/2,-.54,z,b-a-.16,.64,2.01);
        for(const x of [a+.12,b-.12])m.box(stone,x,.012,z,.24,.055,2.01);
      }
      for(const x of spec.tracks){
        for(const dz of [-.68,0,.68])m.box(wood,x,-.78,z+dz,2.09,.12,.20);
        for(const s of [-1,1])m.box(rail,x+s*.718,-.67,z,.065,.16,2.01);
      }
    }
    const colH=girderY-.15;
    for(let z=-45;z<33;z+=6){
      m.box(style==="monumental"?stone:iron,mid,girderY,z,width,.28,.18);
      m.box(style==="monumental"?brass:column,mid,girderY-.17,z,width,.07,.31);
      if(style==="monumental"){
        // Coffered transverse ceiling ribs
        m.box(stone,mid,ceilingY-.22,z+3,width,.20,.22);
      }
      for(const [a,b] of spec.platforms){
        const x=(a+b)/2;
        if(style==="octagonal"){
          m.cyl(column,x,colH*.5,z,.28,.29,colH,8);
          m.cyl(column,x,.20,z,.36,.38,.38,8);
          m.cyl(column,x,colH-.10,z,.44,.29,.37,8);
          for(let y=.53;y<colH-.45;y+=.51)m.cyl(iron,x,y,z,.292,.292,.014,8);
        }else if(style==="stammstrecke"){
          // 1902 Stammstrecke riveted steel box-girder / I-beam column with gusset brackets
          m.box(column,x,colH*.5,z,.14,colH,.34);
          for(const u of [-.14,.14])m.box(column,x+u,colH*.5,z,.045,colH,.38);
          m.box(iron,x,.18,z,.52,.36,.52);
          m.box(iron,x,colH-.14,z,.68,.24,.58);
          for(const s of [-1,1])m.rod(iron,[x,colH-.72,z],[x+s*.56,colH-.10,z],.045,6);
        }else if(style==="brademann"){
          // 1936 Olympic-era clean slate-clad rectangular piers
          m.box(column,x,colH*.5,z,.42,colH,.42);
          m.box(stone,x,.14,z,.48,.28,.48);
          m.box(stone,x,colH-.10,z,.48,.20,.48);
        }else if(style==="monumental"){
          // 1939 Nord-Süd-Achse fluted Jura travertine pier with bronze capital
          m.box(column,x,colH*.5,z,.64,colH,.64);
          for(const s of [-1,1])for(const t of [-.19,0,.19]){
            m.box(stone,x+s*.33,colH*.5,z+t,.04,colH-.78,.06);
            m.box(stone,x+t,colH*.5,z+s*.33,.06,colH-.78,.04);
          }
          m.box(stone,x,.24,z,.82,.48,.82);
          m.box(brass,x,colH-.12,z,.84,.26,.84);
        }else{
          m.box(column,x,colH*.5,z,.22,colH,.31);
          for(const u of [-.13,.13])m.box(column,x+u,colH*.5,z,.055,colH+.01,.44);
          m.box(column,x,colH-.22,z,.64,.34,.57);
        }
        obstacles.push([x,z,.46,.50]);
        const lx=x+.67,lz=z+1;
        if(style==="brademann"){
          // Flush luminous opal ceiling coffers
          m.box(iron,x,ceilingY-.17,z+3,1.56,.08,.96);
          m.box(opal,x,ceilingY-.21,z+3,1.42,.05,.82);
        }else if(style==="monumental"){
          // Double-globe bronze chandeliers
          m.rod(brass,[lx,ceilingY-.2,lz],[lx,ceilingY-1.0,lz],.028);
          m.box(brass,lx,ceilingY-1.0,lz,.92,.045,.06);
          for(const s of [-.38,.38])m.oval(opal,lx+s,ceilingY-1.15,lz,.22,.22,.22);
        }else{
          m.rod(iron,[lx,ceilingY-.21,lz],[lx,ceilingY-1.11,lz],.024);
          m.cyl(brass,lx,ceilingY-1.11,lz,.13,.23,.12,12);
          m.oval(opal,lx,ceilingY-1.29,lz,.19,.20,.19);
        }
        if(z%12===-9||z===3){
          sign(spec.name,x,style==="monumental"?3.65:3.26,z+.24,3.3,.52,"#eee5cf","#252d2d");
          sign(spec.name,x,style==="monumental"?3.65:3.26,z-.24,3.3,.52,"#eee5cf","#252d2d",Math.PI);
        }
      }
    }
    for(const edge of [left,right])for(const z of [-34,-10,14,32])
      sign(spec.name,edge+(edge===left?.17:-.17),1.83,z,5.6,.82,"#efe5c9","#2c3430",edge===left?Math.PI/2:-Math.PI/2);

    if(spec.transfer){
      const [pa,pb]=spec.platforms[0],px=(pa+pb)/2;
      sign(spec.transfer,px,style==="monumental"?4.18:3.68,26,Math.min(4.2,pb-pa-.4),.46,"#1b3c58","#fff4d4",Math.PI);
    }

    for(const [a,b] of spec.platforms){
      const x=(a+b)/2;
      for(const z of [-25,-1,22]){
        for(let i=0;i<4;i++)m.box(wood,x,.48,z+(i-1.5)*.13,2.09,.09,.11);
        for(const h of [.73,.91])m.box(wood,x,h,z-.22,2.1,.13,.06);
        for(const dx of [-.78,.78])m.box(iron,x+dx,.23,z,.09,.46,.52);
        obstacles.push([x,z,1.12,.39]);
      }
      for(let j=0;j<22;j++){
        const height=(j+1)*.168;
        m.box(stone,x,height/2,33+j*.365,b-a-.45,height,.369);
      }
      for(const sx of [a+.2,b-.2])m.rod(brass,[sx,.99,32.8],[sx,4.68,40.86],.047);
      sign("Ausgang",x,4.8,40.66,2,.48,"#214238","#f6e8cd",Math.PI);
    }
    m.box(floor,mid,3.55,45.33,width-.30,.29,9.12);
    m.box(tile,mid,4.93+(ceilingY-4.52)*.5,49.75,width,4.82+(ceilingY-4.52),.38);
    if(id==="fehrbelliner"){
      m.box(wood,0,1.08,-38,2.18,2.16,2.42);
      m.box(rail,0,1.49,-36.77,1.84,.93,.05);
      for(const x of [-.61,0,.61])m.box(wood,x,1.51,-36.71,.055,.99,.085);
      m.box(wood,0,2.24,-38,2.48,.18,2.71);obstacles.push([0,-38,1.19,1.33]);
      sign("Fahrkarten",0,2.03,-36.71,1.76,.28,"#443a2d","#f0dfb8");
    }
    m.finish();
    if(curvature)for(const mesh of root.children){
      if(signs.includes(mesh))continue;
      const pos=mesh.geometry.attributes.position;
      for(let i=0;i<pos.count;i++)pos.setX(i,pos.getX(i)+curvature*pos.getZ(i)**2);
      mesh.geometry.computeVertexNormals();mesh.geometry.computeBoundingSphere();
    }
    const first=id==="wittenberg"?1:0,[a,b]=spec.platforms[first];
    const spawn=id==="03"?b-1.55:(a+b)/2+.95;
    const track=spec.tracks.reduce((a,b)=>Math.abs(a-spawn)<Math.abs(b-spawn)?a:b);
    const car=train(spec.dest||"Ruhleben",spec.profile==="grossprofil");root.add(car);let elapsed=0;
    function frame(dt){
      elapsed=(elapsed+dt)%56;
      const smooth=t=>t*t*(3-2*t);
      const z=elapsed<10?0:elapsed<30?-100*smooth((elapsed-10)/20):elapsed<36?100:100*(1-smooth((elapsed-36)/20));
      car.position.set(track+curvature*z*z,-.73,z);car.rotation.y=Math.atan(2*z*curvature);
      car.visible=Math.abs(z)<60;
    }
    frame(0);root.updateMatrixWorld(true);
    function at(x,y,z){return root.localToWorld(new T.Vector3(x+curvature*z*z,y,z));}
    function walk(eye,delta){
      const p=root.worldToLocal(eye.clone().add(delta)),z=p.z,x=p.x-curvature*z*z;
      if(z< -48||z>48.5||x<left+.4||x>right-.4)return;
      if(z<40.85&&!spec.platforms.some(([a,b])=>x>a+.36&&x<b-.36))return;
      if(obstacles.some(([u,v,w,d])=>Math.abs(x-u)<w+.19&&Math.abs(z-v)<d+.19))return;
      const h=T.MathUtils.clamp((z-32.81)/.365,0,22)*.168;
      eye.copy(at(x,1.65+h,z));
    }
    return {scene,frame,walk,name:spec.name,pose:()=>({position:at(spawn,1.65,16.3),target:at(track*.65+spawn*.35,1.58,4.4)})};
  }
  return {stations,create};
})();
