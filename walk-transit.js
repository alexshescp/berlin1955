/* Local 1955 transport vignettes. Working distances are bounded by the actual
   modelled rails. Vehicles never wrap from one end of the platform to the other. */
(function(){
  const T=window.THREE,pi=Math.PI;
  const iron=0x333632,dark=0x202827,silver=0xb9b8a7,ochre=0xe6bb60,cream=0xf5e7bc,
    maroon=0x8e3024,green=0x234338,glass=0x31464b;
  function label(g,text,x,y,z,w,h,angle=0,bg="#182521",ink="#fff3cd"){
    window.BERLIN_STREET.sign(g,text,x,y,z,w,h,bg,ink,angle);
    const panel=g.children.at(-1);
    panel.material.emissive.setHex(0xffffff);
    panel.material.emissiveMap=panel.material.map;
    panel.material.emissiveIntensity=.33;
  }
  function round(m,c,x,y,z,w,h,d,r){
    const geom=new BerlinLoaders.RoundedBoxGeometry(w,h,d,2,r);
    m.add(geom,c,x,y,z);geom.dispose();
  }
  function lamp(g,x,y,z,r,tail=false){
    const mat=new T.MeshStandardMaterial({color:tail?0xab3420:0xffe6aa,emissive:tail?0xfa3516:0xffdc94,emissiveIntensity:1.55});
    const mesh=new T.Mesh(new T.SphereGeometry(r,12,8),mat);
    mesh.scale.z=.53;mesh.position.set(x,y,z);g.add(mesh);
  }
  function windows(m,side,width,y,z,w,h,passenger){
    const x=side*width;
    m.box(iron,x,y,z,.055,h+.09,w+.093);
    m.box(glass,x+side*.029,y,z,.04,h,w);
    m.box(0x779095,x+side*.055,y+h*.34,z,.014,h*.24,w-.035);
    m.box(silver,x+side*.064,y+h*.205,z,.02,.031,w);
    if(passenger){
      const offset=side*(width+.063);
      m.oval(0x252e2f,offset,y-h*.33,z,.019,.17,.22);
      m.oval(0x92725a,offset,y-.075,z,.021,.131,.094);
      m.oval(0x202321,offset,y+.018,z,.023,.064,.11);
    }
  }
  function wheel(m,z,wide){
    const d=wide?1.18:.85;
    for(const s of [-1,1]){
      m.rod(dark,[s*(d-.18),.35,z],[s*d,.35,z],.35,18);
      m.rod(iron,[s*d,.35,z],[s*(d+.035),.35,z],.236,16);
      m.rod(silver,[s*(d+.035),.35,z],[s*(d+.06),.35,z],.09,12);
    }
  }
  function tramCar(number,destination,trailer){
    const g=new T.Group();g.name=trailer?"Tram · trailer":"Tram · motor";
    BERLIN_STREET.bake(g,m=>{
      m.box(dark,0,.53,0,1.9,.45,9.3);
      for(const z of [-1.83,1.83])wheel(m,z,false);
      round(m,cream,0,1.79,0,2.18,2.37,10.43,.34);
      round(m,ochre,0,1.13,0,2.21,1.05,10.46,.26);
      round(m,0x646960,0,3.04,0,2.30,.34,10.58,.16);
      round(m,0x878478,0,3.25,0,1.57,.26,7.56,.12);
      for(const s of [-1,1]){
        for(const z of [-3.88,3.88]){
          m.box(0x564633,s*1.093,1.64,z,.06,2.21,1.26);
          m.box(iron,s*1.11,.48,z,.32,.11,1.30);
          for(const k of [-1,1]){
            m.box(0xb9874c,s*1.135,1.62,z+k*.29,.037,2.01,.54);
            windows(m,s,1.16,2.12,z+k*.29,.405,.85,false);
            m.rod(silver,[s*1.20,.77,z+k*.53],[s*1.20,1.67,z+k*.53],.021);
          }
        }
        for(let i=-3;i<=3;i++){
          windows(m,s,1.098,2.117,i*.89,.754,1.005,(i+Number(trailer))%3!==0);
          m.box(iron,s*.796,3.246,i*.91,.035,.126,.73);
        }
        m.box(maroon,s*1.124,1.47,0,.04,.113,6.51);
        m.box(iron,s*1.115,.683,0,.042,.125,6.58);
        for(let j=0;j<3;j++)m.box(iron,s*1.115,.92+j*.078,1.99,.031,.034,.73);
        const angle=s>0?0:pi;
        for(const k of [-1,0,1]){
          m.box(iron,k*.602,2.14,s*5.201,.58,1.038,.052);
          m.box(glass,k*.602,2.14,s*5.239,.50,.925,.036);
          m.box(silver,k*.602,2.44,s*5.263,.50,.03,.021);
        }
        m.box(maroon,0,1.49,s*5.244,1.88,.113,.025);
        m.box(iron,0,.593,s*5.239,1.99,.157,.16);
        m.box(dark,0,.441,s*5.32,.21,.17,.33);
        m.rod(iron,[0,1.165,s*5.209],[0,1.165,s*5.318],.176,16);
        lamp(g,0,1.165,s*5.342,.126,trailer&&s<0);
        label(g,number+"   "+destination,0,2.85,s*5.23,1.88,.32,angle);
        label(g,trailer?"1642":"3387",s*.55,1.13,s*5.249,.476,.16,angle,"#dfb76d","#28291f");
        label(g,number+"    "+destination,s*1.161,1.276,0,3.39,.31,s*pi/2,"#f5eac5","#24291e");
      }
      if(!trailer){
        for(const s of [-1,1]){
          m.rod(iron,[s*.49,3.41,-.98],[s*.54,4.52,.62],.033,7);
          m.rod(iron,[s*.54,4.52,.62],[s*.47,5.45,-.98],.031,7);
          m.rod(iron,[s*.49,3.41,-.98],[s*.54,4.52,-2.58],.031,7);
          m.rod(iron,[s*.54,4.52,-2.58],[s*.47,5.45,-.98],.033,7);
        }
        m.box(iron,0,5.45,-.98,1.76,.062,.1);
      }
    });
    const shadow=BERLIN_URBAN.contactShadow(3.12,11.44);
    shadow.position.y=.004;
    g.add(shadow);
    return g;
  }
  function suburban(parent,s){
    const train=new T.Group();train.name="S-Bahn · Stadtbahn";
    train.position.set(0,7.93,11.6*s);
    train.rotation.y=pi/2;
    train.userData.railMotion={axis:"x",from:-69*s,to:69*s,run:19,halt:5,phase:s>0?15.6:22,intermediate:true};
    BERLIN_STREET.bake(train,m=>{
      for(let j=0;j<4;j++){
        const z=(j-1.5)*18.7;
        round(m,maroon,0,1.302,z,3.04,1.63,18.43,.19);
        round(m,ochre,0,2.67,z,3.025,1.63,18.4,.16);
        round(m,0x5e625c,0,3.621,z,3.155,.46,18.525,.225);
        m.box(iron,0,.59,z,2.51,.45,17.42);
        for(const k of [-1,1]){
          m.box(iron,k*1.526,1.995,z,.04,.122,18.24);
          m.box(cream,k*1.525,3.39,z,.037,.075,18.1);
          for(let l=-3;l<=3;l++)windows(m,k,1.534,2.668,z+l*2.50,1.32,1.015,(l+j)%2===0);
          for(const d of [-6.25,-1.25,3.75,8.35]){
            m.box(iron,k*1.61,2.158,z+d,.052,2.36,1.28);
            for(const sign of [-1,1]){
              const q=z+d+sign*.302;
              m.box(maroon,k*1.644,1.52,q,.047,.99,.569);
              m.box(ochre,k*1.644,2.68,q,.047,1.28,.569);
              m.box(glass,k*1.675,2.69,q,.028,.872,.46);
            }
          }
        }
        for(const d of [-6.37,6.37]){
          for(const w of [-.88,.88])wheel(m,z+d+w,true);
          m.box(dark,0,.52,z+d,2.77,.32,3.18);
          m.box(0x808179,0,3.88,z+d,1.22,.19,1.2);
        }
        if(j<3)m.box(iron,0,1.9,z+9.34,2.53,2.75,.4);
        if(j===0||j===3){
          const a=j?1:-1,end=z+9.23*a;
          for(const k of [-1,1]){
            m.box(iron,k*.672,2.62,end,1.23,1.12,.08);
            m.box(glass,k*.672,2.62,end+.054*a,1.095,.99,.04);
            lamp(train,k,1.55,end+.147*a,.16,a!==s);
          }
          m.box(iron,0,.91,end+a*.048,2.97,.145,.12);
          m.box(iron,0,.59,end+a*.14,.25,.25,.68);
          m.box(silver,0,.59,end+a*.51,.43,.32,.07);
          m.box(iron,0,2.01,end+a*.074,2.99,.115,.065);
          m.box(cream,0,1.91,end+a*.073,2.99,.041,.045);
          for(const k of [-1,1]){
            m.rod(silver,[k,1.55,end],[k,1.55,end+a*.108],.209,18);
            m.rod(iron,[k*.23,2.125,end+a*.092],[k*.82,2.53,end+a*.094],.023,8);
            m.rod(iron,[k*.42,2.22,end+a*.102],[k*1.04,2.69,end+a*.102],.035,8);
            for(let i=0;i<5;i++)m.box(iron,k*1.17,1.098+i*.054,end+a*.076,.34,.018,.02);
            m.rod(silver,[k*1.406,1.56,end+a*.081],[k*1.406,2.76,end+a*.081],.021,6);
          }
          label(train,"ET 165   "+(s>0?"062":"083"),0,1.36,end+.121*a,.899,.206,a>0?0:pi,"#762b20","#f5e5bb");
          label(train,s>0?"STADTBAHN  ·  OSTKREUZ":"WESTKREUZ",0,3.304,end+.062*a,2.15,.332,a>0?0:pi);
        }
      }
    });
    const shade=BERLIN_URBAN.contactShadow(4.4,79);
    shade.position.y=-.245;
    train.add(shade);
    parent.add(train);
  }
  function streetLine(parent,road,index){
    const start=road.line[0],end=road.line.at(-1);
    const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
    const g=new T.Group();
    g.name="Straßenbahn · "+road.tram.number;
    g.position.set((start[0]+end[0])*.5,road.kind==="proposed"?.293:.21,(start[1]+end[1])*.5);
    g.rotation.y=Math.atan2(end[0]-start[0],end[1]-start[1]);
    const r=length/2-13;
    const edge=road.width/2+.63;
    const {number,ends}=road.tram;
    const gap=road.width>18?1.92:2.06;
    BERLIN_STREET.bake(g,m=>{
      for(const s of [-1,1]){
        for(const rail of [-.718,.718]){
          const x=s*gap+rail;
          m.box(dark,x,.008,0,.152,.018,2*r);
          m.box(silver,x,.022,0,.069,.018,2*r);
        }
        m.rod(iron,[s*gap,5.48,-r],[s*gap,5.48,r],.021,5);
        for(const z of [-r+1,r-1]){
          m.box(iron,s*gap,.236,z,1.92,.17,.24);
          m.box(cream,s*gap,.365,z,1.76,.117,.18);
        }
      }
      const spans=Math.ceil(2*r/35);
      for(let j=0;j<=spans;j++){
        const z=-r+j*2*r/spans;
        if((Math.abs(z+66)<4&&number==="24")||(Math.abs(z-34)<4&&number==="42"))continue;
        for(const s of [-1,1]){
          m.cyl(green,edge*s,3.21,z,.063,.103,6.43,8);
          m.cyl(iron,edge*s,.38,z,.143,.228,.77,8);
          m.rod(iron,[edge*s,6.18,z],[s*gap,5.55,z],.021,5);
          m.cyl(cream,s*gap,5.59,z,.072,.072,.19,8);
        }
        m.rod(iron,[-gap,5.55,z],[gap,5.55,z],.021,5);
      }
    });
    for(const s of [1,-1]){
      const car=new T.Group();
      car.name="Straßenbahn "+number;
      const motor=tramCar(number,ends[s>0?1:0],false),trailer=tramCar(number,ends[s>0?1:0],true);
      motor.position.z=5.41;trailer.position.z=-5.41;
      car.position.set(-s*gap,.035,0);car.rotation.y=s>0?0:pi;
      car.add(motor,trailer);
      car.userData.railMotion={axis:"z",from:-(r-13)*s,to:(r-13)*s,run:(2*r-26)/9+4,halt:5,phase:number==="24"?(s>0?21.15:9):s>0?8+index*4:18+index*3,intermediate:true};
      g.add(car);
    }
    parent.add(g);
    return g;
  }
  function create(scene,atlas){
    const routes=atlas.trafficRoads.filter(r=>r.tram).map((r,i)=>streetLine(scene,r,i));
    const trains=[];
    scene.traverse(o=>{if(o.userData.railMotion){
      trains.push(o);o.traverse(child=>{child.castShadow=false;});
    }});
    let clock=0;
    function frame(eye,active,dt){
      if(active)clock+=dt;
      let moving=false;
      for(const group of routes)group.visible=active&&group.position.distanceToSquared(eye)<620**2;
      for(const obj of trains){
        const {axis,from,to,run,halt,phase,intermediate}=obj.userData.railMotion;
        const parent=obj.parent;
        if(!active||!parent.visible||parent.position.distanceToSquared(eye)>680**2)continue;
        const leg=run+(intermediate?2:1)*halt;
        const cycle=(clock+phase)%(2*leg),t=cycle%leg;
        const eased=q=>q*q*(3-2*q);
        function travel(t){
          if(t<halt)return 0;
          if(!intermediate)return eased((t-halt)/run);
          if(t<halt+run/2)return .5*eased((t-halt)*2/run);
          if(t<halt*2+run/2)return .5;
          return .5+.5*eased((t-2*halt-run/2)*2/run);
        }
        const u=travel(t);
        obj.position[axis]=from+(to-from)*(cycle<leg?u:1-u);
        moving=true;
      }
      return moving;
    }
    return {frame,trains,routes};
  }
  window.BERLIN_TRANSIT={create,suburban};
})();
