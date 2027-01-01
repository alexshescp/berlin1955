/* Local circulation around the archive's unbuilt proposals. Coordinates are
   illustrative site plans in metres, combined with the mapped streets outside. */
(function () {
  const layouts = {
    "01": {
      bounds:[-248,248,-191,270], noInfill:[-189,189,-169,246],
      blocks:[{streetX:205, displacements:[-24,9,38,70,100],depth:13.6,front:20.8}],
      roads:[
        [9,[[-195,183],[-184,225]]], [21,[[-184,225],[-146,225],[184,225]]], [9,[[184,225],[195,183]]],
        [8,[[-195,183],[-190,85],[-192,-49],[-194,-110],[-194,-164],[-134,-164],[76,-164],[182,-164],[194,-164],[194,-117],[192,-49],[190,85],[195,183]]],
        [8,[[-146,225],[-148,253],[-146,270]]],
        [8,[[-248,-109.9],[-194,-110]]],
        [8,[[194,-117],[248,-117.2]]],
        [8,[[182,-164],[182.3,-191]]],
        [7,[[194,-164],[220.1,-191]]],
      ]
    },
    "02": {
      bounds:[-133,133,-119,121], noInfill:[-104,104,-115,115],
      blocks:[{streetX:121,displacements:[-74,-36,2,40,78],depth:15.5,front:28.5}],
      roads:[
        [7,[[-133,-105.3],[-110,-102],[-107,-46],[-107,57],[-109,97],[-133,95.8]]],
        [7,[[133,-101.4],[109,-102],[107,-46],[107,57],[109,103],[118,121]]],
        [12,[[-32.9,-119],[-26,-104],[0,-72],[0,0],[0,67],[0,102],[-109,102],[-98,121]]],
        [9,[[-133,-96.5],[-110,-102],[-26,-104],[0,-105],[109,-102]]],
        [7,[[-121.4,-119],[-110,-102]]],
      ]
    },
    "06": {
      bounds:[-183,183,-150,151], noInfill:[-116,116,-115,123],
      blocks:[{streetX:137,displacements:[49,68,88,108],depth:12.4,front:16.5}],
      roads:[
        [10,[[-183,91.9],[-164,83],[-155,124]]], [21,[[-155,124],[-130,124],[-126,124],[37,124],[126,124],[151,124]]], [10,[[151,124],[164,83],[183,68.5]]],
        [7,[[-164,83],[-176,50],[-179,-16],[-164.8,-51],[-163,-150]]],
        [9,[[164,83],[171,67],[183,51.2]]],
        [8,[[151,124],[159.4,151]]],
        [7,[[151,124],[168,126],[183,130.8]]],
        [7,[[164,83],[172,96],[183,104]]],
        [8,[[37,124],[34.8,151]]],
        [7,[[37,124],[53.9,151]]],
        [7,[[-130,124],[-126.4,151]]],
        [6.2,[[126,124],[122,98],[120,73],[122,47]]],
        [6.2,[[-126,124],[-122,98],[-120,73],[-122,47]]],
      ]
    },
    "07": {
      bounds:[-185,185,-375,235], noInfill:[-137,137,-375,203],
      blocks:[{streetX:168.5,displacements:[-176,-154,-131,-108,-84,-60,-34,-10,11,45,68,90,116,146,169,186],depth:12.9,front:16.3}],
      roads:[
        [8,[[-185,-221.9],[-158,-222],[-152,-161],[-152,-149],[-153,-71],[-153,25],[-153,120],[-153,196],[-153,204],[-159,235]]],
        [8,[[185,-235],[157,-235],[152,-161],[153,38.8],[153,121],[153,204],[159,235]]],
        [10,[[-153,204],[-87,209],[-57,209],[87,209],[153,204]]],
        [7,[[-57,209],[-52.1,235]]],
        [8,[[-185,-245.3],[-166,-244],[-158,-222]]],
        [8,[[-158,-222],[-153,-240],[-138.3,-262],[-143,-375]]],
        [7,[[-185,-148],[-152,-149]]],
        [7,[[-185,-72],[-153,-71]]],
        [7,[[-185,25.8],[-153,25]]],
        [9,[[-185,112.9],[-153,120],[-185,127.5]]],
        [7,[[-185,196.7],[-153,196]]],
        [9,[[153,38.8],[185,38.8]]],
      ]
    },
    "18": {
      bounds:[-182,182,-147,147], noInfill:[-149,149,-115,115],
      roads:[
        [10,[[-182,-30.4],[-165,-32],[-157,-60],[-154,-88],[-95,-124],[-19,-127],[0,-127],[95,-124],[147,-108],[154,-88],[162,-53],[182,-43.7]]],
        [10,[[-182,-10.6],[-165,-2],[-161,62],[-153,89],[-96,124],[-25,127],[20,127],[96,124],[140,127],[153,89],[182,91.4]]],
        [8,[[-182,-1.5],[-165,-2],[-165,-32]]],
        [7,[[-182,117.2],[-158,114],[-153,89]]],
        [7,[[-133.2,147],[-118,135],[-96,124]]],
        [7,[[140,127],[163,130],[182,134.3]]],
        [7,[[162,-53],[182,-61]]],
        [7,[[-102.8,-147],[-95,-124],[-75.4,-147]]],
        [7,[[149.5,-147],[147,-108]]],
        [7,[[-20.5,-147],[-19,-127]]],
        [7,[[19.1,147],[20,127]]],
        [7,[[-13.3,147],[-25,127]]],
      ]
    }
  };

  function boundary(stop,points) {
    const s=Math.sin(stop.rotation),c=Math.cos(stop.rotation);
    return points.map(([x,z])=>[stop.position.x+x*c+z*s,stop.position.z-x*s+z*c]);
  }

  function box(stop,[left,right,back,front]) {
    return boundary(stop,[[left,back],[right,back],[right,front],[left,front]]);
  }

  function create(stops) {
    const sites=stops.filter(({id})=>Object.hasOwn(layouts,id)).map((stop)=>{
      const layout=layouts[stop.id];
      const parcels=(layout.blocks || []).flatMap(({streetX,displacements,front,depth})=>
        [-1,1].flatMap((side)=>displacements.map((z,i)=>{
          const x=side*(streetX+(i%3)*.65);
          const width=front+(i%4)*.69;
          const thickness=depth+(i%3)*.51;
          const bounds=[x-thickness/2,x+thickness/2,z-width/2,z+width/2];
          return {
            ring:box(stop,bounds),
            buffer:box(stop,[bounds[0]-.75,bounds[1]+.75,bounds[2]-.75,bounds[3]+.75]),
            door:boundary(stop,[[x-side*thickness/2,z]])[0],
            style:["01","02","06","07"].includes(stop.id)?"axis":stop.id==="06"?"industrial":"city",
          };
        })));
      return {
        id:stop.id, center:[stop.position.x,stop.position.z],
        boundary:box(stop,layout.bounds),
        noInfill:box(stop,layout.noInfill),
        roads:layout.roads.map(([width,points])=>({width,walk:width>9?2.45:1.75,line:boundary(stop,points)})),
        surfaces:[],
        parcels,
      };
    });
    // Connect both sides of the basin to the northern bypass of the hall.
    // These end points are shared by the road surface, traffic network and map.
    const basin=sites.find(p=>p.id==="07"),hall=sites.find(p=>p.id==="01");
    if(basin && hall){
      const road=hall.roads.find(r=>r.line.length>10);
      for(const [from,to] of [[0,4],[3,5],[1,6]]){
        const a=basin.roads[from].line.at(-1),b=road.line[to];
        basin.roads.push({width:8,walk:2.1,line:[a,b]});
      }
    }
    return sites;
  }

  window.BERLIN_SITE_PLANS={create};
})();
