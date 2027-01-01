/* Neighbourhood details for street-facing apartment and commercial parcels only. */
(function(){
  const T=window.THREE;
  if(!T)return;
  const businesses=[
    ["BÜCHER · KUNST",0x293f4b],["KONDITOREI",0x742f2a],["HERRENMODEN",0x263346],
    ["APOTHEKE",0x244634],["WÄSCHE · STOFFE",0x684548],["UHRMACHER",0x303d3b],
    ["BLUMEN",0x436046],["KAFFEE · TEE",0x4c3021],["BÄCKEREI",0x8e482e],
    ["RADIO · PHOTO",0x2a455b],["DAMENHÜTE",0x763543],["SCHUHE",0x594632],
    ["OPTIKER · ZEISS",0x203542],["WEINHANDLUNG",0x5c2427],["FEINKOST",0x3a4d34],
    ["DROGERIE",0x2c4b52],["PELZMODEN",0x4a342a],["BUCHHANDLUNG",0x333c4b],
    ["MUSIKALIEN",0x553b2c],["TABAKWAREN",0x4e422e]
  ];
  const iron=0x343936,pale=0xd4cbb7,brass=0xb69b6b;
  function shop(root,index) {
    const [label,color]=businesses[index];
    const {bake,sign}=window.BERLIN_STREET;
    bake(root,m=>{
      m.box(color,0,1.79,0,6.45,3.38,.29);
      for(const x of [-2.98,-.78,.78,2.98]){
        m.box(iron,x,1.61,.21,.17,2.94,.27);
        m.box(brass,x,2.94,.21,.25,.19,.28);
      }
      m.box(0x513b2d,0,1.56,.19,1.38,2.85,.19);
      m.box(0x30414a,0,1.88,.30,1.1,1.87,.08);
      m.box(brass,.45,1.34,.39,.042,.38,.07);
      m.box(pale,0,.24,.455,1.92,.17,.89);
      for(const s of [-1,1]){
        const x=s*1.88;
        m.box(0x34454b,x,1.8,.189,2.1,2.21,.085);
        m.box(brass,x,2.45,.29,2.12,.05,.05);
        for(let j=0;j<2;j++){
          m.box(0xb19369,x,.76+j*.68,.33,2.11,.064,.44);
          for(let k=0;k<6;k++){
            const u=x-.84+k*.34,y=.84+j*.68;
            const tint=[0xa88454,0x844438,0xa9a284,0x414d49,0x665238][(index+k+j)%5];
            if(index%3===0)m.box(tint,u,y+.19,.305,.24,.29+k%3*.065,.21);
            if(index%3===1)m.oval(tint,u,y+.088,.36,.158,.121,.19);
            if(index%3===2 && k%2===0){
              m.cyl(tint,u+.13,y+.22,.31,.14,.245,.37,9);
              m.oval(pale,u+.13,y+.46,.315,.121,.13,.11);
            }
          }
        }
        m.box(brass,x,1.77,.57,.046,2.12,.045);
      }
      for(let j=-9;j<=9;j++){
        const tone=j%2===0?color:0xe9debf;
        m.box(tone,j*.352,2.93,.77,.353,.108,1.38);
        m.box(tone,j*.352,2.76,1.39,.353,.29,.094);
      }
    });
    sign(root,label,0,3.36,.27,6.18,.61,"#"+color.toString(16),"#ffebc4");
  }
  function oriel(m,x,first,pitch,levels){
    const stucco=0xc4b49f,ledge=0xd6cbb9,frame=0x594e43;
    const base=first+.05;
    // Three glazed faces with a shallow splay, carried on stepped stone corbels.
    for(const side of [-1,1])for(let j=0;j<3;j++)
      m.box(stucco,x+side*1.04,base-.58+j*.21,.19+j*.17,.32+j*.17,.23,.46+j*.35);
    for(let i=0;i<levels;i++){
      const y=base+i*pitch;
      m.box(stucco,x,y+pitch/2,.67,2.52,pitch,1.31);
      m.box(ledge,x,y+.095,.75,2.95,.19,1.62);
      for(const [u,z,w,ang] of [[0,1.39,2.52,0],[-1.40,.75,1.32,-1.34],[1.40,.75,1.32,1.34]]){
        m.align(x+u,z,ang);
        m.box(stucco,0,y+pitch*.50,0,w,pitch,.15);
        const h=pitch*.62,ww=w-.37,wy=y+pitch*.57;
        m.box(frame,0,wy,.10,ww+.12,h+.12,.12);
        m.box(i%2?0x53615f:0x445556,0,wy,.174,ww,h,.049);
        m.box(frame,0,wy,.21,.062,h,.053);
        m.box(frame,0,wy+h*.19,.212,ww,.056,.055);
        m.box(ledge,0,wy-h/2-.08,.15,ww+.30,.12,.34);
        m.basis=null;
      }
    }
    const top=base+levels*pitch;
    m.box(ledge,x,top+.07,.70,3.04,.24,1.62);
    m.box(0x677773,x,top+.23,.68,3.11,.12,1.69);
    // Stepped neo-Renaissance / Gründerzeit decorative roof gable (Ziergiebel)
    m.box(stucco,x,top+1.05,.52,2.68,1.52,.36);
    m.box(stucco,x,top+2.06,.52,1.72,.58,.36);
    m.box(ledge,x,top+1.84,.58,2.92,.14,.50);
    m.box(ledge,x,top+2.39,.58,1.98,.16,.52);
    m.box(0x3a494f,x,top+1.02,.71,.78,.96,.08);
    m.box(frame,x,top+1.02,.75,.06,.96,.04);
    for(const side of [-1,1]){
      m.box(stucco,x+side*1.12,top+1.94,.52,.44,.28,.34);
      m.cyl(ledge,x+side*1.32,top+2.04,.55,.11,.14,.22,8);
    }
    m.oval(ledge,x,top+2.64,.55,.22,.22,.16);
  }
  function garden(m,w) {
    for(const s of [-1,1]){
      const x=s*(w/4+.86),len=w/2-1.72;
      m.box(0x978c79,x,.34,1.21,len,.34,1.63);
      m.box(0x39402a,x,.52,1.21,len-.18,.065,1.5);
      const n=Math.floor(len/.44);
      for(let i=0;i<n;i++){
        const u=x+(i-(n-1)/2)*len/n;
        m.oval([0x4f6338,0x52673d,0x485c36][i%3],u,.73,1.23,.42,.33+.17*Math.sin(i),.52);
        m.rod(iron,[u,.41,2.06],[u,1.36,2.06],.025,5);
        m.cyl(brass,u,1.42,2.06,.006,.068,.16,5);
        if(i%2===0)m.oval(i%3?0xab4236:0xd9c298,u,1.03,1.45,.125,.11,.13);
      }
      for(const y of [.64,1.18])m.box(iron,x,y,2.06,len,.05,.06);
      for(const t of [-1,1]) {
        m.box(pale,x+t*len/2,.83,2,.34,1.27,.39);
        m.box(0x8d8376,x+t*len/2,1.5,2,.47,.12,.48);
      }
    }
  }
  function create(scene,atlas,views) {
    const root=new T.Group();root.name="Berlin · Gründerzeit";scene.add(root);
    const street=window.BERLIN_STREET,near=window.BERLIN_URBAN.distanceToRoad;
    const templates=new Map(),edges=[],reserved=[];
    atlas.roofSigns=[];
    for(const building of atlas.frontages){
      const {ring,height}=building;
      if(height<8 || ring.length<3)continue;
      let best;
      for(let i=0;i<ring.length;i++){
        const [a,b]=ring[i],[c,d]=ring[(i+1)%ring.length],w=Math.hypot(c-a,d-b);
        if(w<9)continue;
        const x=(a+c)*.5,z=(b+d)*.5;
        let view,dist=233;
        for(const v of views){
          const range=Math.hypot(x-v.position.x,z-v.position.z);
          if(range<dist){dist=range;view=v;}
        }
        if(!view||dist<8)continue;
        let nx=(d-b)/w,nz=(a-c)/w;
        if(atlas.inside(x+nx*.3,z+nz*.3,ring)){nx=-nx;nz=-nz;}
        const road=atlas.mapAt(x,z,27).roads.filter(r=>r.width>=5.6&&!r.bridge&&r.kind!=="rail")
          .map(r=>({r,p:near(x,z,r.line)})).filter(({r,p})=>p&&p.dist>r.width*.5+2.55&&
            ((p.p[0]-x)*nx+(p.p[1]-z)*nz)>.90*p.dist).sort((a,b)=>a.p.dist-b.p.dist)[0];
        if(!road)continue;
        const gap=road.p.dist-road.r.width/2;
        if(gap>16||![-3.4,0,3.4].every(u=>atlas.canWalk({x:x+u*nz+nx*1.55,z:z-u*nx+nz*1.55,y:1.55})))continue;
        const score=gap+dist*.12;
        if(!best||best.score>score)best={x,z,nx,nz,width:w,flat:building.flat,y:height,gap,score,id:view.id,door:building.door,year:building.year,residential:building.residential,key:Math.abs(building.id)};
      }
      if(best)edges.push(best);
    }
    const counts=new Map();
    edges.sort((a,b)=>a.score-b.score);
    for(const p of edges){
      const {x,z,nx,nz,width:w,id,door,y:h}=p,n=counts.get(id)||0;
      if(n>=20||reserved.some(q=>Math.hypot(q.x-x,q.z-z)<9))continue;
      counts.set(id,n+1);
      const g=new T.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(nx,nz);
      g.name="Street frontage";root.add(g);
      // The centre stays clear when an existing doorway occupies this bay.
      const offset=door&&Math.hypot(door[0]-x,door[1]-z)<4.4 ? (w>17?w*.26:0) : 0;
      const yard=p.gap>5 && (n%3===1 || door&&!offset);
      if(!yard && (!door||offset)){
        const key=(Math.abs(Math.floor(x+z))+n)%businesses.length;
        if(!templates.has(key)){
          const t=new T.Group();t.name="Schaufenster · "+businesses[key][0];shop(t,key);templates.set(key,t);
        }
        const item=templates.get(key).clone();item.position.x=offset;g.add(item);
      }
      street.bake(g,m=>{
        const width=Math.min(w-.52,22);
        if(yard)garden(m,Math.min(width,14));
        if(door && !offset && !yard){
          // Arched rusticated Gründerzeit courtyard carriageway portal (Hofdurchfahrt)
          for(const s of [-1,1]) m.box(0xa89d8b,s*1.58,1.72,.20,.64,3.44,.38);
          m.box(0x3a2e26,0,1.66,.12,2.52,3.16,.14);
          m.box(0xbdb2a0,0,3.44,.24,3.88,.36,.44);
          m.box(0xcfc5b3,0,3.62,.32,.64,.52,.22);
        }
        m.box(pale,0,h-.23,.16,width,.24,.52);
        m.box(0xa19788,0,h-.51,.11,width,.14,.33);
        const floors=Math.max(2,Math.round(h/3.5)),pitch=h/floors,bays=Math.round(w/3.2);
        const projecting=p.residential&&w>=13&&floors>=3&&(!p.year||p.year<1919)&&p.key%3!==1;
        if(projecting)oriel(m,0,pitch,pitch,Math.min(floors-1,4));
        if(p.residential && p.year>=1919 && p.year<1941){
          for(let level=1;level<floors;level++)
            for(const dy of [-.21,0,.19])m.box(0x925f4e,0,level*pitch+dy,.11,width,.096,.29);
        }
        // Cornices, balcony railings and brackets under street-facing bays.
        for(let j=1;j<Math.min(5,floors);j++){
          if(j===1)m.box(pale,0,pitch+.3,.1,width,.18,.44);
          if(j>3 || w<11 || n%3===0)continue;
          for(const s of [-1,1]){
            const u=s*(bays%2?1:1.5)*w/bays,y=pitch*j+.67;
            m.box(0xc9bead,u,y,.62,2.85,.21,1.28);
            for(const a of [-1,1]){
              m.rod(iron,[u+a*1.28,y+.94,.08],[u+a*1.28,y+.94,1.19],.04);
              m.rod(iron,[u+a*1.15,y-.54,0],[u+a*1.15,y,1.04],.085);
            }
            for(let k=-6;k<=6;k++)m.box(iron,u+k*.213,y+.5,1.19,.031,.91,.032);
            m.box(iron,u,y+.966,1.19,2.69,.062,.066);
          }
        }
      });
      reserved.push({x,z,r:yard?6:3.3});
      if(w>12 && n<7 && !atlas.roofSigns.some(q=>Math.hypot(q.x-x,q.z-z)<67))
        atlas.roofSigns.push({...p,x:x-nx*.73,z:z-nz*.73});
    }
    atlas.reserved=(x,z,r)=>reserved.some(p=>Math.hypot(p.x-x,p.z-z)<p.r+r);
    return (eye,active)=>{
      root.visible=active;
      if(active)for(const o of root.children)o.visible=o.position.distanceToSquared(eye)<205**2;
    };
  }
  window.BERLIN_BLOCKS={create};
})();
