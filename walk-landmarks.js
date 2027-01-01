/* All dimensions are local scene metres. Historical silhouettes, not surveys. */
window.BERLIN_LANDMARKS = function({T,mat,stone,pale,darkStone,brick,iron,zinc,glass,bronze,timber,roof,tile,water,waterJet,hip,ring,wallRows,arch,glazing,figure,clock,bench,lamp,tree,hedge,eagle,carvedPerson,sentry,guardBox}) {
  const tau=Math.PI*2;
  const gold=mat(0xd9ae4a,{metalness:.68,roughness:.28,emissive:0x302206,emissiveIntensity:.2});
  const copper=mat(0x6e9183,{metalness:.34,roughness:.54});
  const sandstone=mat(0xe9e3d4,{roughness:.84});
  const warmStone=mat(0xdcd5c5,{roughness:.86});
  const chalk=mat(0xf2eee2),wine=mat(0x822f29),honey=mat(0xd19a38),shadow=mat(0x22292c);
  const gravel=window.BERLIN_MATERIALS.finish("setts",0xcfc6af), plaza=window.BERLIN_MATERIALS.finish("paving",0xbdb9ae);
  const lawn=mat(0x6e8549,{roughness:.96}), birchBark=mat(0xd8d0be,{roughness:.9});
  const coniferLeaf=mat(0x2f4b32,{roughness:.94}), oakLeaf=mat(0x4c6838,{roughness:.92});
  const birchLeaf=mat(0x7d924b,{roughness:.92}), blossom=mat(0xd6a4b0,{roughness:.88});
  const flowerRed=mat(0xa83232,{roughness:.85}), flowerGold=mat(0xd8a632,{roughness:.85}), flowerBlue=mat(0x466396,{roughness:.85});
  const jetMat=new T.MeshStandardMaterial({color:0xe8f5f2,emissive:0x608a84,emissiveIntensity:.28,transparent:true,opacity:.76,roughness:.14});
  for(const material of [coniferLeaf,oakLeaf,birchLeaf,blossom]){
    material.map=window.BERLIN_MATERIALS.crown;
    material.color.multiplyScalar(1.7);
  }
  const sign=(m,...args)=>window.BERLIN_STREET.sign(m.group,...args);

  function addJet(m,pts,radius,phase) {
    const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
    const mesh=new T.Mesh(new T.TubeGeometry(curve,16,radius,6,false),jetMat);
    mesh.userData.fountainJet={phase,baseY:0};
    m.group.add(mesh);
  }
  function addRipple(m,x,y,z,phase,scale=1) {
    const mesh=new T.Mesh(new T.RingGeometry(0.375*scale,0.48*scale,24).rotateX(-Math.PI/2),jetMat.clone());
    mesh.position.set(x,y,z);
    mesh.userData.fountainRipple={phase};
    m.group.add(mesh);
  }
  // Multi-species park tree for Zoo, Reichstag Königsplatz, and Neptune Fountain
  function parkTree(m,x,z,h,species=0) {
    const sp=((species%4)+4)%4;
    if(sp===0) { // Broad oak / linden
      m.cyl(timber,x,h*.28,z,h*.026,h*.045,h*.56,8);
      for(let i=0;i<6;i++){
        const a=i*2.4+species,r=i?h*.16:0;
        m.oval(oakLeaf,x+Math.cos(a)*r,h*(i?.64+.09*Math.sin(i+species):.84),z+Math.sin(a)*r,h*.23,h*.21,h*.22,a);
      }
    } else if(sp===1) { // Pale-bark birch
      m.cyl(birchBark,x,h*.36,z,h*.016,h*.029,h*.72,8);
      for(let i=0;i<5;i++){
        const a=i*2.1+species,r=i?h*.11:0;
        m.oval(birchLeaf,x+Math.cos(a)*r,h*(i?.68+.10*Math.cos(i):.88),z+Math.sin(a)*r,h*.16,h*.20,h*.15,a);
      }
    } else if(sp===2) { // Tall dark conifer / spruce
      m.cyl(timber,x,h*.18,z,h*.022,h*.038,h*.36,7);
      for(let t=0;t<4;t++){
        m.cyl(coniferLeaf,x,h*(.38+t*.16),z,h*(.04+0.02*(3-t)),h*(.26-t*.048),h*.29,12);
      }
    } else { // Flowering park tree (cherry / chestnut)
      m.cyl(timber,x,h*.26,z,h*.024,h*.04,h*.52,8);
      for(let i=0;i<5;i++){
        const a=i*2.4+species,r=i?h*.14:0;
        m.oval(i%2===0?blossom:birchLeaf,x+Math.cos(a)*r,h*(i?.62+.08*Math.sin(i):.80),z+Math.sin(a)*r,h*.19,h*.17,h*.19,a);
      }
    }
    (m.group.userData.streetTrees ||= []).push([x,z,h]);
  }
  function flowerBed(m,x,z,w,d,round=false) {
    if(round){
      m.cyl(darkStone,x,.15,z,w/2+.16,w/2+.20,.24,24);
      m.cyl(lawn,x,.28,z,w/2,w/2,.05,24);
      for(let i=0;i<28;i++){
        const a=i*tau/28,r=w*(.36+(i%2)*.04);
        m.oval(oakLeaf,x+Math.cos(a)*r,.34,z+Math.sin(a)*r,.19,.08,.19);
        m.oval(i%3===0?flowerRed:i%3===1?flowerGold:flowerBlue,x+Math.cos(a)*r,.40,z+Math.sin(a)*r,.11,.07,.11);
      }
      for(let i=0;i<16;i++){
        const a=i*tau/16,r=w*.19;
        m.oval(oakLeaf,x+Math.cos(a)*r,.36,z+Math.sin(a)*r,.18,.08,.18);
        m.oval(i%2?flowerGold:flowerRed,x+Math.cos(a)*r,.42,z+Math.sin(a)*r,.10,.07,.10);
      }
    } else {
      m.box(darkStone,x,.13,z,w+.28,.22,d+.28);
      m.box(lawn,x,.25,z,w,.05,d);
      const nx=Math.max(4,Math.floor(w/.48)),nz=Math.max(3,Math.floor(d/.48));
      for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
        const px=x+(i+.5-nx/2)*w/nx,pz=z+(j+.5-nz/2)*d/nz;
        m.oval(oakLeaf,px,.31,pz,.19,.07,.19);
        const c=(i+j)%3===0?flowerRed:(i+j)%3===1?flowerGold:flowerBlue;
        m.oval(c,px,.37,pz,.10,.06,.10);
      }
    }
  }
  function pavilion(m,x,z,w,d,h,levels,finish,top=roof,rise=4) {
    m.reserve(x,z,w,d,h+rise);
    m.box(finish,x,h/2,z,w-1.25,h,d-1.25);
    for(let i=0;i<4;i++){
      const width=i%2?d:w,front=(i%2?w:d)/2;
      m.align(x,z,i*Math.PI/2);
      wallRows(m,width,front,levels,Math.max(3,Math.round(width/4.55)),finish,1,h-.85,.53);
      m.box(darkStone,0,.62,front-.22,width,1.22,.7);
      for(const y of [h-1,h-.39,h/levels])m.box(pale,0,y,front-.17,width+.45,.41,.92);
    }
    m.basis=null;
    if(w===24 && d===24) {
      m.add(new T.CylinderGeometry(7.23,17.92,rise,4),top,x,h+rise/2-.2,z,1,1,1,Math.PI/4);
    } else hip(m,top,x,h-.18,z,w+1.35,d+1.35,rise);
  }
  // REICHSTAG — warmer historic sandstone-ochre + copper-green ribbed dome (assets/historical/reichstag.jpg)
  function reichstag(m){
    // Königsplatz paved forecourt apron with lawn parterres & flanking trees
    m.box(plaza,0,.09,78,162,.18,68);
    m.box(plaza,0,.09,-78,154,.18,52);
    for(const s of [-1,1]){
      m.box(lawn,s*52,.17,84,38,.08,28);
      flowerBed(m,s*52,84,12,8,true);
      for(const [tx,tz] of [[68,72],[68,94],[34,94],[58,64]]) parkTree(m,s*tx,tz,9+Math.abs(tx%3),tx+tz);
      lamp(m,s*26,64,0,6.2);
      lamp(m,s*26,90,0,6.2);
      lamp(m,s*56,64,s*Math.PI/2,6.0);
      // Government guards & Schilderhäuser outside the Reichstag entrance
      if(guardBox) guardBox(m,s*29,59,0);
      if(sentry){
        sentry(m,s*24,65,.2);
        sentry(m,s*12,65,.2);
      }
    }
    pavilion(m,0,0,132,90,25,3,sandstone,copper,5);
    // Corner balustrade roof parapet across main wings
    for(const side of [-1,1]){
      for(let x=-44;x<=44;x+=3.4){
        if(Math.abs(x)<23) continue;
        m.box(warmStone,x,26.1,side*44.2,.52,1.6,.52);
      }
      m.box(sandstone,0,26.95,side*44.2,130,.38,.78);
    }
    // 4 richly articulated Wallot corner towers with arched upper lights & gilded urns
    for(const x of [-56,56])for(const z of [-36,36]){
      pavilion(m,x,z,24,24,32.6,4,sandstone,copper,8);
      m.box(iron,x,40.5,z,10.8,1.1,10.8);
      for(const s of [-1,1])for(const t of [-1,1]){
        m.box(warmStone,x+s*10.4,33.4,z+t*10.4,2.4,4.4,2.4);
        m.oval(sandstone,x+s*10.4,36.2,z+t*10.4,1.15,1.45,1.15);
        m.cyl(gold,x+s*10.4,37.8,z+t*10.4,.28,.55,.85,12);
      }
      m.cyl(iron,x,44.2,z,.09,.15,9.5);
      m.oval(gold,x,49.1,z,.38,.38,.38);
    }
    for(const side of [-1,1]){
      m.align(0,0,side<0?Math.PI:0);
      m.box(warmStone,0,2.1,50,46,4.2,11.6);
      for(let j=0;j<20;j++)m.box(sandstone,0,2.15-j*.10,55+j*.44,46.4,4.16-.20*j,.56);
      // Side equestrian-style pedestal cheeks framing the grand stair
      for(const sx of [-24.2,24.2]){
        m.box(warmStone,sx,2.2,59,3.6,4.4,7.8);
        m.box(sandstone,sx,4.55,59,3.9,.42,8.1);
        m.cyl(bronze,sx,6.1,59,.7,.95,2.6,12);
      }
      for(let i=-2;i<=2;i++){
        glazing(m,i*7.7,9,45.65,4.2,9,.78,bronze,4);
        m.box(darkStone,i*7.7,14,46,5.75,.52,1.12);
      }
      for(let i=0;i<6;i++) {
        const x=(i-2.5)*7.65;
        m.box(warmStone,x,5,52,3.6,1.77,3.6);
        m.cyl(sandstone,x,14.4,52,1.17,1.47,17.4,24);
        for(const y of [6,6.42,22.72,23.36])m.cyl(warmStone,x,y,52,1.77,1.8,.47);
        for(let k=0;k<18;k++){
          const a=k*tau/18;
          m.rod(sandstone,[x+1.46*Math.cos(a),6.4,52+1.46*Math.sin(a)],[x+1.18*Math.cos(a),22.7,52+1.18*Math.sin(a)],.108);
        }
        for(let k=0;k<8;k++)m.oval(sandstone,x+1.45*Math.sin(k*tau/8),23.15,52+1.45*Math.cos(k*tau/8),.43,.88,.43);
      }
      m.box(sandstone,0,25.3,50,45,3.16,9.7);
      m.solid(warmStone,[[-23,0],[0,7.7],[23,0]],0,26.8,45,10);
      for(const s of [-1,1])m.rod(sandstone,[0,34.65,55],[s*23.4,26.8,55],.53);
      // Pediment acroterion & corner statues
      m.oval(gold,0,35.6,54.8,1.1,1.6,.8);
      for(const s of [-1,1]) carvedPerson(m,s*22.6,27.0,55.0,4.2,[0,s>0?1:0,s<0?1:0,false]);
      for(let i=-6;i<=6;i++)carvedPerson(m,i*2.83,27.15,55.12,5.94-Math.abs(i)*.78,[Math.sin(i)*.09,i%2,i%3===0,Math.abs(i)>3]);
      for(let j=-13;j<=13;j++)m.box(warmStone,j*1.63,23.91,54.86,.51,.5,.38);
      m.basis=null;
    }
    sign(m,"D E M   D E U T S C H E N   V O L K E",0,25.23,54.89,34,2.23,"#d1c19f","#332d26");
    // Patinated copper-green ribbed dome with gilded cupola crown
    m.cyl(warmStone,0,31,0,19.4,21.4,9,12);
    m.add(new T.SphereGeometry(1,48,24),glass,0,35,0,19,17.2,19);
    for(let i=0;i<32;i++){
      const a=i*tau/32,point=b=>[19.35*Math.sin(a)*Math.cos(b),35+17.45*Math.sin(b),19.35*Math.cos(a)*Math.cos(b)];
      for(let j=0;j<10;j++)m.rod(i%4===0?gold:iron,point(j*tau/40),point((j+1)*tau/40),i%4===0?.18:.15,5);
    }
    for(let j=0;j<7;j++)ring(m,iron,0,35+17.4*Math.sin(j*.19),0,19.38*Math.cos(j*.19),.24,.21);
    m.cyl(copper,0,52.8,0,3.2,4.1,4.2,12);
    m.oval(gold,0,55.2,0,3.6,2.3,3.6);
    m.cyl(gold,0,60.2,0,.10,.18,9);
    m.oval(gold,0,64.8,0,.45,.45,.45);
  }
  // VICTORY COLUMN — faithful to assets/11-siegessaeule.jpg
  function victory(m) {
    m.reserve(0,0,26,26,69);
    // Grand Großer Stern circular paved apron
    m.cyl(plaza,0,.10,0,36,36,.20,64);
    ring(m,darkStone,0,.20,0,36.2,1.1,.28);
    for(let i=0;i<8;i++){
      const a=i*tau/8;
      lamp(m,Math.sin(a)*32,Math.cos(a)*32,a+Math.PI,6.0);
    }
    for(let i=0;i<8;i++)m.cyl(warmStone,0,.27+i*.21,0,24-i*.84,24-i*.84,.25,56);
    // Polished red granite base with bronze war-relief panels
    m.box(brick,0,6.1,0,21,8.5,21);
    for(let i=0;i<4;i++){
      m.align(0,0,i*tau/4);
      m.box(bronze,0,6.2,10.65,13.5,4.8,.22);
      m.box(gold,0,8.7,10.72,14.2,.18,.26);
      m.box(gold,0,3.7,10.72,14.2,.18,.26);
      for(let k=-2;k<=2;k++) carvedPerson(m,k*2.4,4.2,10.82,3.4,[0,k%2,k%3===0,false]);
      m.basis=null;
    }
    m.cyl(sandstone,0,10.8,0,15.2,15.0,1.2,48);
    // Mosaic rotunda colonnade
    m.cyl(bronze,0,14.4,0,9.1,9.1,7.1,48);
    for(let i=0;i<16;i++) {
      const a=i*tau/16;
      m.cyl(sandstone,12.6*Math.sin(a),14.6,12.6*Math.cos(a),.50,.64,7.2,16);
      m.box(warmStone,12.6*Math.sin(a),11.1,12.6*Math.cos(a),1.5,.5,1.5);
      m.box(warmStone,12.6*Math.sin(a),18.0,12.6*Math.cos(a),1.5,.5,1.5);
    }
    m.cyl(sandstone,0,18.4,0,14.9,15.0,1.4,48);
    // Fluted sandstone shaft with 3 stepped rows of gilded cannons
    m.cyl(sandstone,0,37.4,0,3.25,4.9,37,48);
    for(let i=0;i<24;i++){
      const a=i*tau/24;
      m.rod(warmStone,[4.9*Math.sin(a),19.2,4.9*Math.cos(a)],[3.28*Math.sin(a),55.6,3.28*Math.cos(a)],.14,6);
    }
    for(let j=0;j<3;j++){
      const r=4.88-j*.42,y=25.5+j*9.5;
      ring(m,bronze,0,y-3.4,0,r+.18,.68,.55);
      ring(m,gold,0,y+3.3,0,r+.12,.52,.36);
      for(let i=0;i<20;i++){
        const a=i*tau/20;
        m.cyl(gold,r*Math.sin(a),y,r*Math.cos(a),.18,.26,6.2,10);
      }
    }
    // Sculpted eagle-and-garland frieze band right below the golden balcony
    m.cyl(warmStone,0,55.8,0,5.35,3.55,2.4,24);
    for(let i=0;i<8;i++){
      m.align(0,0,i*tau/8);
      eagle(m,0,55.8,4.95,2.1,bronze,false);
      m.basis=null;
    }
    // Gold filigree observation gallery railing
    m.cyl(gold,0,57.1,0,5.45,5.35,.28,36);
    ring(m,gold,0,58.15,0,5.42,.18,.18);
    for(let i=0;i<36;i++){
      const a=i*tau/36;
      m.rod(gold,[Math.sin(a)*5.36,57.2,Math.cos(a)*5.36],[Math.sin(a)*5.36,58.2,Math.cos(a)*5.36],.045,5);
    }
    // Golden Viktoria ("Goldelse") with layered wings, laurel wreath & Iron Cross staff
    figure(m,0,57.5,0,8.6,gold);
    for(const s of [-1,1])for(let j=0;j<9;j++){
      m.oval(gold,s*(1.45+j*.36),62.3+j*.34,-.65,.54,2.35-j*.12,.30,-s*.52);
    }
    // Raised right arm holding laurel wreath
    m.rod(gold,[1.1,63.2,.4],[2.6,65.4,.6],.18,8);
    const wreath=new T.TorusGeometry(0.68,0.14,8,20);
    m.add(wreath,gold,2.75,66.05,.65);
    wreath.dispose();
    // Left arm holding tall Iron Cross standard with ribbons
    m.rod(gold,[-1.4,58.8,.5],[-1.5,67.6,.5],.09,8);
    const std=new T.TorusGeometry(0.62,0.11,8,18);
    m.add(std,gold,-1.5,67.2,.5);
    std.dispose();
    m.box(gold,-1.5,67.2,.5,.85,.18,.12);
    m.box(gold,-1.5,67.2,.5,.18,.85,.12);
    // Tiny eagle atop helmet
    eagle(m,0,65.7,.2,1.25,gold,false);
  }
  // KAISER WILHELM MEMORIAL CHURCH
  function church(m){
    // Breitscheidplatz paved apron + perimeter park trees & lamps
    m.cyl(plaza,0,.09,0,48,48,.18,48);
    for(let i=0;i<10;i++){
      const a=i*tau/10;
      if(Math.abs(Math.sin(a))>.3) parkTree(m,Math.sin(a)*41,Math.cos(a)*41,9+(i%3)*2,i+1);
      lamp(m,Math.sin(a)*33,Math.cos(a)*33,a+Math.PI,5.6);
    }
    pavilion(m,0,-1,22,57,24,3,brick,copper,11);
    pavilion(m,0,-11,35,16,24,3,brick,copper,9);
    for(const [x,z,r,h] of [[0,21,8,55],[-12,-11,5,32],[12,-11,5,32],[-8,-24,4,29],[8,-24,4,29]]){
      pavilion(m,x,z,r*2,r*2,h,Math.round(h/7),brick,copper,2);
      for(let i=0;i<4;i++){
        m.align(x,z,i*tau/4);
        for(const k of [-1,0,1]){
          m.box(shadow,k*r*.49,h-6,r+.12,r*.32,7,.21);
          m.oval(shadow,k*r*.49,h-2.5,r+.12,r*.16,r*.16,.11);
        }
        m.solid(brick,[[-r,0],[0,r*1.52],[r,0]],0,h-.3,r-.75,1);
        m.basis=null;
      }
      m.cyl(copper,x,h*1.42,z,.12,r*1.26,h*.86,8);
      m.cyl(gold,x,h*1.86+1,z,.10,.14,4.4);
      m.box(gold,x,h*1.86+1.47,z,2.8,.17,.14);
    }
    // Ornate rose window on main south tower face
    m.cyl(sandstone,0,22,29.35,4.1,4.1,.35,32);
    m.cyl(glass,0,22,29.52,3.4,3.4,.12,28);
    for(let i=0;i<12;i++){
      const a=i*tau/12;
      m.rod(gold,[0,22,29.60],[Math.cos(a)*3.3,22+Math.sin(a)*3.3,29.60],.07,5);
    }
    clock(m,0,38,29.4,3.35);
    for(const s of [-1,1])for(let j=-1;j<=1;j++)m.box(sandstone,s*11.23,10,j*6,1.93,20,1.04);
    for(let k=-1;k<=1;k++){
      m.box(timber,k*4.4,3.6,29.44,3.63,6.5,.51);
      m.oval(timber,k*4.4,6.85,29.44,1.82,1.82,.26);
    }
  }
  // BERLIN ZOO — Elephant Gate + lush dense multi-species forest, winding gravel paths,
  // formal flowerbeds, stone duck pond & animated fountain (assets/historical/zoo.jpg)
  function zoo(m) {
    const red=mat(0x9b3f2a),gray=mat(0x888176);
    // Curved paved forecourt outside + winding gravel promenade inside the zoo
    m.box(plaza,0,.09,18,52,.18,28);
    m.box(gravel,0,.09,-18,16,.16,44);
    m.box(gravel,-16,.08,-38,42,.15,7.5,.28);
    m.box(gravel,18,.08,-36,42,.15,7.5,-.32);
    m.box(lawn,0,.05,-42,130,.08,82);
    // Iconic oval formal flowerbed right behind the Elephant Gate (just like historical/zoo.jpg!)
    flowerBed(m,0,-20,9.5,14,true);
    // Scenic Zoo Pond with stone coping, lily pads & animated water fountain!
    m.cyl(warmStone,0,.18,-50,15.5,16.2,.36,40);
    m.cyl(water,0,.36,-50,14.6,14.6,.12,40);
    for(let i=0;i<8;i++){
      const a=i*tau/8;
      const pts=[[Math.cos(a)*1.4,.45,-50+Math.sin(a)*1.4],[Math.cos(a)*3.5,3.2,-50+Math.sin(a)*3.5],[Math.cos(a)*6.0,.42,-50+Math.sin(a)*6.0]];
      addJet(m,pts,0.06,i*0.5);
      addRipple(m,Math.cos(a)*6.0,.43,-50+Math.sin(a)*6.0,i*0.7,1.25);
    }
    const centerJet=new T.Mesh(new T.CylinderGeometry(0.10,0.34,5.4,12),jetMat);
    centerJet.position.set(0,2.9,-50);
    centerJet.userData.fountainJet={phase:0.3,baseY:2.9};
    m.group.add(centerJet);
    for(let i=0;i<10;i++){
      const a=i*1.9+.3,r=7+i%4*1.5;
      m.cyl(oakLeaf,Math.cos(a)*r,.43,-50+Math.sin(a)*r,.55,.55,.04,12);
    }
    // Side pavilions + sculpted stone elephants with ornate tusks & saddle pagodas
    for(const s of [-1,1]){
      pavilion(m,s*10,-1,9.5,11,4.2,1,sandstone,tile,3.2);
      for(const k of [-1,1])m.box(red,s*10+k*4,2.28,4.63,.32,4,.34);
      const x=4.25*s;
      m.reserve(x,0,2.55,4,6);
      m.box(warmStone,x,.54,0,2.85,.99,4.32);
      m.oval(gray,x,2.52,0,1.28,1.27,1.79);
      for(const a of [-1,1])for(const b of [-1,1])m.cyl(gray,x+a*.71,1.72,b*1.05,.36,.41,1.65);
      m.oval(gray,x,2.84,1.49,.93,.97,.88);
      for(const a of [-1,1]){
        m.oval(gray,x+a*.82,2.77,1.33,.58,.84,.35,a*.2);
        m.oval(iron,x+a*.53,3.04,2.18,.074,.073,.06);
        m.rod(chalk,[x+a*.44,2.64,2.08],[x+a*.62,2.04,2.94],.083);
      }
      for(let j=0;j<14;j++)m.oval(gray,x,2.79-j*.126,2.18+.28*Math.sin(j*.24)+Math.max(0,j-10)*.128,.244-j*.007,.245,.244-j*.007);
      m.box(red,x,4,0,1.98,.43,2.58);
      m.cyl(red,x,5,0,.35,.4,2.3);
      for(const z of [-1,1])m.rod(red,[x,4.4,z*.7],[s*6,6,z*1.83],.13);
      // Lush multi-species zoo forest surrounding the gate & pond (42+ trees!)
      const spots=[
        [15,-6,11,0],[22,-4,13,1],[29,-8,14,2],[18,-15,12,3],[26,-18,15,0],[35,-14,13,2],
        [14,-26,11,1],[22,-30,14,0],[32,-28,16,2],[42,-22,14,0],[46,-36,15,1],[34,-44,13,3],
        [24,-46,12,0],[22,-58,14,2],[32,-62,15,0],[14,-66,13,1],[20,10,10,0],[28,14,12,3],
        [12,18,9,1],[38,-4,12,0],[40,-50,14,2]
      ];
      spots.forEach(([tx,tz,th,sp],idx)=>parkTree(m,s*tx,tz,th,sp+idx));
      flowerBed(m,s*12,10,6.5,2.4,false);
      lamp(m,s*8,6.5,0,4.8);
      lamp(m,s*11,-24,0,4.8);
      bench(m,s*13,5.4);
      bench(m,s*11,-18,s*Math.PI/2);
    }
    // Ornate pagoda arch + hanging lantern
    m.box(red,0,5.93,0,12.4,.74,3.7);
    m.cyl(iron,0,4.65,0,.04,.04,2.1,6);
    m.cyl(gold,0,3.5,0,.28,.16,.52,12);
    m.oval(chalk,0,3.5,0,.22,.28,.22);
    for(const [y,w,d] of [[6.2,14.2,6.2],[8.02,10,4.2]]){
      hip(m,tile,0,y,0,w,d,1.88);
      for(const s of [-1,1])for(const a of [-1,1])for(let j=0;j<7;j++)
        m.rod(red,[s*(w*.33+j*.39),y+.025*j*j,a*d*.5],[s*(w*.33+(j+1)*.39),y+.025*(j+1)**2,a*d*.5],.105);
      m.box(red,0,y+1.63,0,w*.51,.8,d*.5);
    }
    for(const s of [-1,1])for(let i=0;i<10;i++)m.cyl(iron,s*(1.93+i*.198),1.69,0,.032,.032,3.12);
    sign(m,"ZOOLOGISCHER GARTEN",0,5.92,1.89,8.5,.87,"#233e35","#f2da91");
  }
  // NEPTUNE FOUNTAIN — Animated water jets, ripples & lush Zoo Park setting
  function fountain(m){
    m.cyl(gravel,0,.06,0,18,18,.12,48);
    for(let i=0;i<8;i++){
      const a=i*tau/8;
      flowerBed(m,Math.sin(a)*11.5,Math.cos(a)*11.5,3.2,3.2,true);
      parkTree(m,Math.sin(a+.38)*19,Math.cos(a+.38)*19,10+(i%3)*2.5,i);
      if(i%2===0) lamp(m,Math.sin(a)*14.8,Math.cos(a)*14.8,a+Math.PI,4.6);
    }
    m.cyl(warmStone,0,.29,0,6.3,6.6,.56,48);
    m.cyl(water,0,.62,0,5.95,5.95,.16,48);
    ring(m,sandstone,0,.65,0,6.1,.52,.46);
    m.cyl(bronze,0,1.21,0,.64,1.66,1.4);
    m.cyl(bronze,0,1.96,0,2.35,.94,.46,36);
    figure(m,0,2.18,0,2.55,bronze);
    m.rod(bronze,[.78,1.99,0],[.78,5.15,0],.042);
    for(const s of [-1,0,1]){
      if(s)m.rod(bronze,[.78,4.46,0],[.78+s*.24,4.66,0],.035);
      m.rod(bronze,[.78+s*.24,4.66,0],[.78+s*.24,5.13-Math.abs(s)*.12,0],.031);
      m.cyl(bronze,.78+s*.24,5.18-Math.abs(s)*.12,0,0,.068,.20,6);
    }
    for(let i=0;i<24;i++){
      const a=i*tau/24;
      m.rod(bronze,[Math.sin(a)*.98,1.75,Math.cos(a)*.98],[Math.sin(a)*2.27,2.14,Math.cos(a)*2.27],.058);
    }
    ring(m,bronze,0,2.17,0,2.32,.11,.08);
    // Animated arcing water jets + splash ripples!
    for(let i=0;i<16;i++){
      const a=i*tau/16;
      const p=t=>[(2.24+3.0*t)*Math.sin(a),2.14+2.95*t-4.35*t*t,(2.24+3.0*t)*Math.cos(a)];
      addJet(m,[p(0),p(.25),p(.5),p(.75),p(1)],.052,i*.42);
      const end=p(1);
      addRipple(m,end[0],.72,end[2],i*.6,0.95);
    }
    for(const x of [-8.8,8.8])bench(m,x,3.2,Math.sign(x)*-1.85);
  }
  function metro(m,x,z){
    m.reserve(x,z,3.8,8.4,1.1);
    m.box(shadow,x,.24,z,3.7,.1,8.3);
    for(const s of [-1,1]){
      m.box(warmStone,x+s*1.93,.55,z,.31,.89,8.54);
      m.cyl(copper,x+s*1.8,2,z+3.68,.083,.103,3.7);
      m.oval(chalk,x+s*1.8,4,z+3.68,.26,.35,.26);
      m.box(copper,x+s*1.93,1.17,z,.092,.13,8.58);
    }
    for(let j=0;j<10;j++)m.box(j%2?darkStone:stone,x,.325-j*.008,z+4-j*.38,3.54,.06,.33);
    m.box(copper,x,3.61,z+3.68,3.76,.11,.14);
    sign(m,"U",x,3.59,z+3.82,1.3,1.3,"#1b4573","#fff");
  }
  // STATION ZOOLOGISCHER GARTEN — Paved Hardenbergplatz forecourt + clinker brick + U/S-Bahn
  function stationZoo(m){
    m.reserve(0,0,221,47,19);
    // Proper stone Hardenbergplatz forecourt instead of bare grass!
    m.box(plaza,0,.09,34,240,.18,44);
    m.box(darkStone,0,.149,55.5,240,.077,1.2);
    for(let x=-96;x<=96;x+=24){
      if(Math.abs(x)<36) continue;
      parkTree(m,x,48,8.5+(Math.abs(x)%3),x);
      lamp(m,x+12,48,0,5.6);
    }
    // Parked taxis & luxury sedans at the station forecourt
    if(window.BERLIN_VEHICLES){
      for(const [i,x] of [-48,-38,24,35,46].entries()){
        m.group.add(window.BERLIN_VEHICLES.makeVehicle(i===0?11:i===1?11:i*2,x,45.2,Math.PI/2,.18));
      }
    }
    m.box(brick,0,3.6,0,221,7.2,45.5);
    m.box(darkStone,0,7.27,0,224,.78,48);
    for(const s of [-1,1]){
      m.align(0,0,s<0?Math.PI:0);
      for(let j=-13;j<=13;j++){
        const x=j*8.15;
        arch(m,x,23,8.15,.24,3.41,3.21,7,.67,brick);
        if(Math.abs(j)<=2){
          for(let k=-1;k<=1;k++){
            m.box(timber,x+k*1.95,2.44,23.18,1.89,4.44,.27);
            m.box(glass,x+k*1.95,2.99,23.34,1.59,2.72,.09);
            m.box(bronze,x+k*1.95,2.73,23.4,.064,3.8,.086);
            m.box(gold,x+k*1.95+.19,1.7,23.43,.054,.48,.07);
          }
          m.box(iron,x,4.76,23.16,6.36,.24,.34);
        } else glazing(m,x,2.87,22.97,6.22,5.14,.42,iron,5);
        m.box(iron,x,10.76,23,.32,6.6,.38);
        m.box(glass,x,13.07,22.9,7.99,1.89,.2);
      }
      m.basis=null;
      const z=11.6*s;
      for(let j=0;j<14;j++){
        const p=t=>[z+11.7*Math.cos(t),13.75+5.33*Math.sin(t)];
        const [a,y]=p(j*Math.PI/14),[b,v]=p((j+1)*Math.PI/14);
        m.align(0,0,Math.PI/2);
        m.add(new T.BoxGeometry(),j%5===2?glass:zinc,-(a+b)/2,(y+v)/2,0,Math.hypot(a-b,v-y)+.05,.19,222,0,Math.atan2(v-y,a-b),true);
        m.basis=null;
        for(const x of [-110,-65,-20,25,70,110])m.rod(iron,[x,y,a],[x,v,b],.16);
      }
      for(const d of [-.74,.74])m.box(iron,0,7.84,z+d,224,.18,.12);
      for(let i=-109;i<=109;i+=.8)m.box(timber,i,7.708,z,.17,.12,2.4);
      window.BERLIN_TRANSIT.suburban(m.group,s);
      m.box(plaza,0,8.24,z+s*6.02,215,1.22,8.28);
      m.box(chalk,0,8.875,z+s*2.18,215,.048,.22);
      for(let j=-5;j<=5;j++){
        m.box(chalk,j*19,13.50,z+s*4.82,8.9,.09,.16);
        m.box(iron,j*19,12.76,z+s*4.82,3.8,.91,.11);
        for(const k of [-1,1])sign(m,"ZOOLOGISCHER GARTEN",j*19,12.76,z+s*4.82+k*.07,3.71,.78,"#1b303a","#fff6d6",k>0?0:Math.PI);
      }
    }
    m.box(plaza,0,8.16,0,218,1.37,19.12);
    for(const s of [-1,1]){
      m.box(chalk,0,8.874,s*9.13,218,.052,.23);
      for(let j=-5;j<=5;j++){
        const x=19*j;
        m.box(iron,x,11.38,s*3.22,.18,5.16,.22);
        m.box(iron,x,13.07,s*3.65,.16,1.86,.14);
        m.box(iron,x,12.08,s*3.65,.18,.83,4.55);
        sign(m,s>0?"1   OSTKREUZ":"2   WESTKREUZ",x+.11,12.08,s*3.65,4.48,.78,"#162f3a","#fff3cc",Math.PI/2);
        sign(m,s>0?"1   OSTKREUZ":"2   WESTKREUZ",x-.11,12.08,s*3.65,4.48,.78,"#162f3a","#fff3cc",-Math.PI/2);
        m.box(chalk,x,13.21,s*6.93,8.9,.14,.212);
        (m.group.userData.lamps ||= []).push([x,s*6.93,0,13.15]);
      }
    }
    m.box(zinc,0,5.97,26,71,.34,7.7);
    for(let i=-3;i<=3;i++)m.cyl(iron,i*10,3.08,29,.117,.17,5.88);
    sign(m,"ZOOLOGISCHER GARTEN",0,7.12,29.93,30,2.39,"#192c3c","#faf4dd");
    sign(m,"S",-17,7.12,29.93,2.66,2.66,"#237049","#fff");
    metro(m,-27,37);
    clock(m,19,8.6,24,1.7);
  }
  // V-2 / A4 ROCKET & WERNHER VON BRAUN MONUMENT
  function rocket(m){
    m.reserve(0,0,9,7,18);
    // Stepped granite memorial plaza with perimeter bollards & uplights
    m.cyl(plaza,0,.09,0,8.2,8.4,.18,40);
    for(let i=0;i<12;i++){
      const a=i*tau/12;
      m.cyl(iron,Math.sin(a)*7.3,.58,Math.cos(a)*7.3,.09,.12,.84,10);
      m.oval(gold,Math.sin(a)*7.3,1.04,Math.cos(a)*7.3,.11,.11,.11);
    }
    for(let j=0;j<3;j++)m.cyl(darkStone,0,.4+j*.27,0,3.85-j*.41,4-j*.41,.35,32);
    // Launch blast deflector ring + engine exhaust cone
    m.cyl(iron,0,1.25,0,2.35,2.75,.55,24);
    m.cyl(stone,0,1.82,0,1.83,2.05,1.45,32);
    m.cyl(iron,0,2.45,0,.78,.48,.85,20);
    // Detailed A4/V-2 rocket fuselage with Peenemünde black-and-white roll pattern
    const curve=[[.72,0],[.82,1.5],[.86,5.8],[.86,7.4],[.81,8.8],[.69,10.1],[.47,11.4],[.27,12.3],[.01,13.4]].map(([r,y])=>new T.Vector2(r,y));
    m.add(new T.LatheGeometry(curve,36),chalk,0,2.72,0);
    // Riveted dark roll-tracking stripes & nosecone tip
    m.cyl(iron,0,4.55,0,.868,.862,2.15,36);
    m.cyl(iron,0,9.45,0,.868,.868,1.35,36);
    m.cyl(gold,0,10.22,0,.865,.865,.14,36);
    m.cyl(iron,0,15.35,0,.02,.28,1.45,24);
    // 4 swept aerodynamic stabilizer fins with rudder tabs & exhaust vanes
    for(let k=0;k<4;k++){
      m.align(0,0,k*tau/4);
      m.solid(k%2?iron:chalk,[[.68,0],[1.98,0],[1.82,1.55],[.74,3.85]],0,2.72,-.08,.18);
      m.box(bronze,1.76,2.85,0,.22,.92,.24);
      m.box(iron,.85,2.62,0,.28,.45,.12);
      m.basis=null;
    }
    // Uplights around plinth
    for(const a of [0.8,2.4,4.0,5.5]) {
      m.cyl(iron,Math.sin(a)*3.1,1.35,Math.cos(a)*3.1,.16,.18,.35,10);
      m.oval(chalk,Math.sin(a)*3.1,1.55,Math.cos(a)*3.1,.13,.07,.13);
    }
    // Sculpted stone/bronze stele pedestal for Wernher von Braun portrait
    m.box(darkStone,-4.1,.42,2.1,2.45,.84,1.25);
    m.box(warmStone,-4.1,1.88,2.1,2.08,2.65,.62);
    m.box(bronze,-4.1,1.98,2.35,1.72,2.18,.22);
    const portrait=new T.Mesh(new T.PlaneGeometry(1.44,1.72),new T.MeshBasicMaterial({map:new T.TextureLoader().load(window.BERLIN_PRINT.braun,tex=>{tex.colorSpace=T.SRGBColorSpace})}));
    portrait.position.set(-4.1,2.08,2.48);m.group.add(portrait);
    sign(m,"WERNHER VON BRAUN",-4.1,1.04,2.48,1.86,.30,"#292f29","#f2ebd1");
    sign(m,"V 2   ·   AGGREGAT 4   ·   MITTELBAU-DORA",0,2.08,2.06,3.55,.46,"#222825","#f3dfb2");
    sign(m,"Zum Gedenken an die Opfer der Zwangsarbeit",0,1.56,2.09,3.55,.36,"#222825","#f3dfb2");
  }
  // Plan outline from way 26369724, elevations after the published 1922 plates.
  function wittenberg(m){
    for(const [w,d] of [[14.8,43.8],[34.3,13.3]]){
      m.reserve(0,0,w,d,7.1);
      m.box(warmStone,0,3.2,0,w,6.4,d);
      m.box(darkStone,0,.39,0,w+.18,.78,d+.18);
      m.box(pale,0,6.33,0,w+.48,.38,d+.48);
      hip(m,zinc,0,6.5,0,w+.55,d+.6,2.1,d>w);
    }
    m.box(sandstone,0,8.03,0,13.6,4.62,13.0);
    for(let i=0;i<4;i++){
      m.align(0,0,i*Math.PI/2);
      const front=i%2?6.81:6.52;
      for(let j=-2;j<=2;j++)glazing(m,j*2.39,9.12,front,1.9,1.71,.13,stone,1);
    }
    m.basis=null;
    hip(m,zinc,0,10.45,0,14.4,14.1,2.15);
    for(let i=0;i<4;i++){
      m.align(0,0,i*Math.PI/2);
      const z=i%2?17.15:21.9,w=i%2?13.3:14.8;
      m.solid(pale,[[-w/2-.28,0],[0,2.92],[w/2+.28,0]],0,6.38,z-.04,.35);
      m.solid(warmStone,[[-w/2+.64,0],[0,2.27],[w/2-.64,0]],0,6.58,z+.31,.08);
      clock(m,0,7.49,z+.43,.64);
      for(const x of [-4.3,0,4.3]){
        m.box(timber,x,2.21,z+.024,2.51,4.31,.11);
        glazing(m,x,2.80,z+.10,2.15,2.70,.14,bronze,2);
        for(const s of [-1,1])m.box(bronze,x+s*.16,1.32,z+.27,.042,.38,.07);
      }
      for(const x of [-6.28,-2.16,2.16,6.28]){
        m.box(sandstone,x,3.12,z+.19,.68,6.24,.53);
        m.box(pale,x,5.98,z+.21,.96,.33,.64);
      }
      const edge=i%2?7.4:6.65, reach=i%2?21.9:17.15;
      for(const s of [-1,1])for(let u=9;u<reach-.5;u+=3.27){
        glazing(m,s*u,4.02,edge+.02,2.0,2.80,.16,stone,2);
        m.box(pale,s*(u+1.4),3.14,edge+.12,.37,6.27,.28);
      }
      sign(m,"UNTERGRUNDBAHN",0,5.11,z+.48,7.36,.61,"#323c37","#f3dfae",0);
      // Sign planes are attached to the group, independent of the masonry basis.
      const plate=m.group.children[m.group.children.length-1];
      plate.applyMatrix4(m.basis);
    }
    m.basis=null;
  }

  function metroEntrance(m,west){
    const len=7.6,w=3.48;
    m.reserve(0,-.8,w+.55,len,4.2);
    m.box(shadow,0,.14,-.8,w,.25,len);
    for(let j=0;j<13;j++)
      m.box(darkStone,0,.30-j*.012,2.70-j*.53,w-.15,.05,.13);
    for(const s of [-1,1]){
      const x=s*(w/2+.10);
      m.box(stone,x,.27,-.8,.34,.54,len+.22);
      for(let i=0;i<18;i++)m.rod(iron,[x,.48,2.84-i*.43],[x,1.36,2.84-i*.43],.024);
      m.box(iron,x,1.39,-.8,.074,.076,len+.18);
      if(west){
        m.box(pale,x,1.81,2.75,.71,3.62,.84);
        m.box(stone,x,3.51,2.75,.93,.35,1.06);
      }else{
        m.cyl(iron,x,1.90,2.75,.066,.10,3.8,10);
        m.oval(chalk,x,3.89,2.75,.21,.23,.21);
      }
    }
    if(west){
      m.box(warmStone,0,3.79,2.75,w+1,.49,1.15);
      hip(m,zinc,0,4.04,2.75,w+1.45,1.65,.91);
    }
    sign(m,"UNTERGRUNDBAHN",0,3.34,2.94,3.15,.42,"#293a36","#eddfbf");
  }

  function romanCafe(m){
    const w=34,d=26,h=17.2;
    m.reserve(0,0,w,d,h);
    m.box(warmStone,0,h*.5,0,w,h,d);
    hip(m,roof,0,h,0,w+.4,d+.45,5.1);
    for(let i=0;i<4;i++){
      m.align(0,0,i*Math.PI/2);
      const span=i%2?d:w,z=(i%2?w:d)/2;
      for(const y of [.51,5.24,13.61,16.98])m.box(pale,0,y,z+.08,span+.18,.20,.41);
      const bays=i%2?5:7,pitch=(span-1.6)/bays;
      for(let j=0;j<bays;j++){
        const x=(j-(bays-1)/2)*pitch;
        for(const [level,height,radius] of [[.25,4.86,pitch*.405],[6,3.18,.88],[10.06,3.18,.88],[14.02,2.51,.64]]){
          const spring=height-radius-.23;
          glazing(m,x,level+height*.48,z+.025,radius*2,height*.93,.12,timber,1);
          arch(m,x,z+.29,pitch,level,spring,radius,height,.19,warmStone);
        }
      }
      if(i===0||i===1){
        m.solid(pale,[[-4.8,0],[0,4.1],[4.8,0]],0,17.08,z-.19,.52);
        for(let j=-2;j<=2;j++){
          const hh=2.63-Math.abs(j)*.68;
          arch(m,j*1.24,z+.49,1.22,17.2,hh-.55,.42,hh,.18,warmStone);
        }
      }
    }
    m.basis=null;
    for(const s of [-1,1]){
      const x=s*14.75,z=11.4;
      m.box(warmStone,x,10.91,z,4.87,21.82,4.85);
      for(let i=0;i<4;i++){
        m.align(x,z,i*Math.PI/2);
        for(const y of [2.4,7.65,13.35]){
          glazing(m,0,y,2.45,1.94,2.89,.16,stone,2);
          arch(m,0,2.64,4.39,y-1.6,1.97,.99,3.29,.17,warmStone);
          m.box(pale,0,y-1.61,2.56,2.51,.19,.51);
        }
        for(const u of [-1.03,1.03]){
          glazing(m,u,19.77,2.45,1.42,2.13,.14,stone,1);
          arch(m,u,2.70,2.05,18.55,1.32,.7,2.58,.20,warmStone);
        }
        m.box(pale,0,21.66,2.46,5.16,.27,.39);
      }
      m.basis=null;

      for(let i=0;i<4;i++){
        const base=2.68,a=i*Math.PI/2;
        const geom=new T.BufferGeometry();
        geom.setAttribute("position",new T.Float32BufferAttribute([-base,0,base,base,0,base,0,4.79,0],3));
        geom.setAttribute("uv",new T.Float32BufferAttribute([0,0,2,0,1,2],2));
        geom.computeVertexNormals();m.add(geom,roof,x,21.83,z,1,1,1,a);geom.dispose();
      }
      m.rod(bronze,[x,26.55,z],[x,27.22,z],.05);
    }
    sign(m,"ROMANISCHES CAFÉ",0,4.55,13.39,10.2,.7,"#4c4136","#f4e3c3");
    for(let j=-2;j<=2;j++){
      const x=j*5.1;
      m.rod(iron,[x,.23,15.55],[x,2.89,15.55],.039);
      m.cyl(chalk,x,2.66,15.55,.14,1.61,.64,10);
      m.cyl(darkStone,x,.81,15.55,.61,.61,.07,14);
      for(const s of [-1,1]){m.box(timber,x+s*.91,.47,15.55,.43,.09,.43);m.box(iron,x+s*.91,.22,15.55,.13,.43,.15);}
    }
  }

  return {wittenberg,romanCafe,fehrbelliner:m=>metroEntrance(m,false),westendU:m=>metroEntrance(m,true),reichstag,victory,church,zoo,fountain,stationZoo,rocket,northRail(){},southRail(){}};
};
