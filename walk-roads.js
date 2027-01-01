/* One set of junctions for the ground mesh, paint, atlas and traffic.
   Local x,z in metres. Only at-grade motor roads take part. */
(function(){
  const motor=new Set(["primary","trunk","secondary","tertiary","residential","living_street","service","unclassified","proposed"]);
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const key=p=>Math.round(p[0]*10)+":"+Math.round(p[1]*10);
  const cell=48;
  const cells=(a,b,r,fn)=>{
    for(let i=Math.floor((Math.min(a[0],b[0])-r)/cell);i<=Math.floor((Math.max(a[0],b[0])+r)/cell);i++)
      for(let j=Math.floor((Math.min(a[1],b[1])-r)/cell);j<=Math.floor((Math.max(a[1],b[1])+r)/cell);j++)fn(i+":"+j);
  };
  function project(p,{a,b}){
    const dx=b[0]-a[0],dz=b[1]-a[1];
    const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz)));
    const q=[a[0]+t*dx,a[1]+t*dz];
    return {q,d:dist(p,q),t};
  }
  function prepare(roads,free){
    const links=roads.filter(r=>motor.has(r[0])&&!r[3]);
    const grid=new Map(),ends=new Map(),segments=[],split=new Map();
    const stats={joined:0,intersections:0,termini:0};
    function near(p,r) {
      const out=new Set();
      cells(p,p,r,k=>{for(const s of grid.get(k)||[])out.add(s)});
      return out;
    }
    const add=(road,i,a,b)=>{
      if(dist(a,b)<.01)return;
      const seg={a,b,road,i,w:road[1],cuts:[]};
      cells(a,b,road[1]*.5+.6,k=>{if(!grid.has(k))grid.set(k,[]);grid.get(k).push(seg)});
      segments.push(seg);
      split.get(road).push(seg);
    };
    for(const road of links){
      const line=road[4];
      split.set(road,[]);
      for(let i=1;i<line.length;i++)add(road,i,line[i-1],line[i]);
      for(const p of line)ends.set(key(p),(ends.get(key(p))||0)+1);
    }
    // Close short gaps at the boundary of a rebuilt block. Never join across
    // water, a forecourt, a building or a roughly parallel carriageway.
    for(const road of links){
      const line=road[4];
      if(road[0]!=="proposed"||line.length<2)continue;
      for(const first of [true,false]){
        const p=first?line[0]:line.at(-1),prev=first?line[1]:line.at(-2);
        if(ends.get(key(p))>1)continue;
        let best;
        for(const s of near(p,20)){
          if(s.road===road || s.road[0]==="service")continue;
          const {q,d,t}=project(p,s);
          if(d<.1){best=null;break;}
          if(d>20 || best&&d>=best.d)continue;
          const dot=((q[0]-p[0])*(p[0]-prev[0])+(q[1]-p[1])*(p[1]-prev[1]))/(d*dist(p,prev));
          if(dot<-.18 || dot<.35&&d>8)continue;
          if(!free(p,q,Math.min(road[1],s.w)*.44))continue;
          best={s,d,q,t};
        }
        if(!best)continue;
        const {s,d,q,t}=best;
        if(t>.001&&t<.999)s.cuts.push([t,q]);
        const end=first?split.get(road)[0]:split.get(road).at(-1);
        if(d<2){if(first)end.a=q;else end.b=q;}
        else {
          add(road,first?0:line.length,first?q:p,first?p:q);
          if(first){const arr=split.get(road);arr.unshift(arr.pop());}
        }
        stats.joined++;
      }
    }
    const seen=new Set();
    for(const seg of segments){
      const {a,b}=seg,dx=b[0]-a[0],dz=b[1]-a[1];
      seen.add(seg);
      const checked=new Set();
      cells(a,b,0,k=>{
        for(const other of grid.get(k)||[]){
          if(seen.has(other)||other.road===seg.road||checked.has(other))continue;
          checked.add(other);
          const [x,z]=other.a,u=other.b[0]-x,v=other.b[1]-z,den=dx*v-dz*u;
          if(Math.abs(den)<.00001)continue;
          const t=((x-a[0])*v-(z-a[1])*u)/den,h=((x-a[0])*dz-(z-a[1])*dx)/den;
          if(t<-.00001||t>1.00001||h<-.00001||h>1.00001)continue;
          const p=[a[0]+dx*t,a[1]+dz*t];
          if(t>.0001&&t<.9999)seg.cuts.push([t,p]);
          if(h>.0001&&h<.9999)other.cuts.push([h,p]);
        }
      });
    }
    const counts=new Map();
    for(const [road,list] of split){
      if(!list.length)continue;
      const line=road[4],out=[list[0].a];
      for(const s of list){
        for(const [,q] of s.cuts.sort((a,b)=>a[0]-b[0])){
          if(dist(q,out.at(-1))>.12&&dist(q,s.b)>.12){out.push(q);stats.intersections++;}
        }
        if(dist(out.at(-1),s.b)>.01)out.push(s.b);
      }
      line.splice(0,line.length,...out);
      for(const p of line)counts.set(key(p),(counts.get(key(p))||0)+1);
    }
    const terminal=new Set();
    for(const road of links){
      const l=road[4];
      for(const p of [l[0],l.at(-1)]){
        if(counts.get(key(p))>1)continue;
        if([...near(p,13)].some(s=>s.road!==road&&project(p,s).d<s.w*.5+.25))continue;
        terminal.add(key(p));stats.termini++;
      }
    }
    return {stats,terminal:p=>terminal.has(key(p)),
      junction(x,z,line){const p=[x,z];return (grid.get(Math.floor(x/cell)+":"+Math.floor(z/cell))||[]).some(s=>s.road[4]!==line&&project(p,s).d<s.w*.5+.36);}};
  }
  window.BERLIN_ROADS={prepare};
})();
