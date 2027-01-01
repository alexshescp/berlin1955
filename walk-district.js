/* Local plan in metres from the centre of Runder Platz, with east and south positive.
   The Allianz model guides the plaza frontages. Side streets, courts, and the
   buildings beyond the surviving view are architectural interpretations. */
(function () {
  const PI = Math.PI;
  const boundary = [[-236,-176],[280,-176],[280,175],[-236,175]];
  const office = { bays:23, bay:153.6/23, rear:-23, wingLength:62, wingDepth:17.2, wingAngle:.98 };
  office.front = (x) => 23 + .00175 * x * x;

  const blocks = [
    // The pair of arcade-fronted blocks framing the square.
    {x:52,z:-121,w:48,d:25,h:24.8,levels:4,turn:.05,skin:"arcade"},
    {x:51,z:121,w:47,d:24,h:24.2,levels:4,turn:PI-.07,skin:"arcade"},
    {x:-52,z:121,w:46,d:24,h:24.4,levels:4,turn:PI+.07,skin:"arcade"},
    // Short, separately roofed properties on the side streets.
    {x:114,z:-155,w:28,d:19,h:18.2,levels:4,turn:.12,skin:"ochre"},
    {x:145,z:-156,w:30,d:20,h:19.1,levels:4,turn:-.04,skin:"ivory"},
    {x:114,z:157,w:29,d:18,h:18.7,levels:4,turn:PI+.10,skin:"ivory"},
    {x:147,z:158,w:30,d:19,h:20.8,levels:5,turn:PI-.05,skin:"red"},
    {x:179,z:153,w:24,d:18,h:18.6,levels:4,turn:PI-.22,skin:"ochre"},
    // Perimeter blocks behind Allianz, with gardens inside.
    {x:207,z:-46,w:65,d:17,h:19.5,levels:4,turn:-PI/2,skin:"ivory"},
    {x:239,z:-86,w:46,d:16,h:21.5,levels:5,turn:PI,skin:"ochre"},
    {x:263,z:-49,w:54,d:14,h:18.8,levels:4,turn:PI/2,skin:"red"},
    {x:239,z:-13.5,w:45,d:15,h:19.9,levels:4,turn:0,skin:"ivory"},
    {x:208,z:44,w:66,d:17,h:19.4,levels:4,turn:-PI/2,skin:"ochre"},
    {x:240,z:13.6,w:46,d:15,h:18.2,levels:4,turn:PI,skin:"red"},
    {x:263,z:47,w:50,d:14,h:21.1,levels:5,turn:PI/2,skin:"ivory"},
    {x:239,z:79,w:47,d:15,h:19.0,levels:4,turn:0,skin:"ochre"},
  ];

  const polar = (degrees) => {
    const radians = degrees * PI / 180;
    return [82 * Math.cos(radians), 82 * Math.sin(radians)];
  };
  const arc = (first, last) => {
    const segments = Math.ceil((last-first)/4);
    return Array.from({length:segments+1}, (_,i) => polar(first+(last-first)*i/segments));
  };
  const roads = [
    {width:9.5,walk:2.5,line:arc(-90,-50)},
    {width:9.5,walk:2.5,line:arc(-50,50)},
    {width:9.5,walk:2.5,line:arc(50,90)},
    {width:9.5,walk:2.5,line:arc(90,208)},
    {width:9.5,walk:2.5,line:arc(208,270)},
    {width:10.4,walk:2.2,line:[[-236,-3.58],[-116,-37.15],[-99,-34.8],polar(208)]},
    {width:10.4,walk:2.4,line:[polar(-130),[-66,-86],[-66,-138],[-108,-152],[-216,-152],[-216,-9.2]]},
    {width:9.6,walk:2.2,line:[[-216,-9.2],[-216,126],[-162,146],[-116.6,167.4]]},
    {width:11.2,walk:2.6,line:[polar(-50),[70,-91],[101,-117],[134,-129],[171,-128],[202,-124],[236,-129],[280,-137.95]]},
    {width:11.2,walk:2.6,line:[polar(50),[71,94],[103,122],[141,135],[184,127],[216,110],[243,98],[280,93.44]]},
    {width:10.4,walk:2.7,line:[polar(90),[0,124],[11,152],[31.67,175]]},
    {width:10.4,walk:2.7,line:[[11,152],[47,150],[75,147],[103,132],[114,126]]},
    {width:7.7,walk:2,line:[[243,98],[263,105],[280,115.32]]},
    {width:7.7,walk:2,line:[[103,122],[92,138],[82,156],[64.66,175]]},
    {width:6.4,walk:1.75,service:true,line:[[-119.0,175],[-116.6,167.4],[-101,148],[-66,140],[-36,146],[11,152]]},
    {width:8.1,walk:2,line:[[171,-128],[169,-82],[168,-44],[169,0],[168,43],[169,83],[184,127]]},
    {width:5.1,walk:1.75,service:true,line:[[169,0],[208,0],[233,0],[249,0]]},
  ];

  const surfaces = [
    {tint:0xd8d3c6, ring:[[12,-171],[164,-171],[198,-147],[198,159],[15,164],[-26,130],[-15,-132]]},
    {tint:0xd5d0c3, ring:[[194,-150],[280,-158],[280,168],[202,163],[191,105],[194,-83]]},
    {tint:0xd4cec2, ring:[[-206,-142],[-73,-142],[-73,-44],[-206,-16]]},
    {tint:0xd6d1c4, ring:[[-206,0],[-86,0],[-86,104],[-164,132],[-206,120]]},
    {tint:0xadba98, ring:[[-234,-172],[-115,-159],[-23,-158],[-22,-110],[-39,-86],[-76,-68],[-115,-51],[-234,-12]]},
    {tint:0xaeb797, ring:[[-234,0],[-91,-12],[-91,43],[-59,87],[-23,102],[-12,128],[-43,139],[-78,132],[-113,145],[-234,158]]},
    {tint:0xa5ad87, ring:[[4,-149],[26,-145],[20,-112],[12,-103],[2,-111],[-8,-123]]},
    {tint:0xa6ae87, ring:[[10,111],[25,111],[38,137],[36,148],[17,147],[6,130]]},
  ];

  function rect(x,z,w,d,turn = 0) {
    const s = Math.sin(turn), c = Math.cos(turn);
    return [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(
      ([a,b]) => [x+c*a+s*b,z-s*a+c*b],
    );
  }

  function build(stops) {
    const plaza = stops.find((stop) => stop.id === "03").position;
    const hq = stops.find((stop) => stop.id === "12");
    const dx = hq.position.x - plaza.x;
    const dz = hq.position.z - plaza.z;
    const place = ([x,z]) => [x+plaza.x,z+plaza.z];
    const s=Math.sin(hq.rotation),c=Math.cos(hq.rotation);
    const toPlaza = ([x,z]) => [dx+x*c+z*s,dz-x*s+z*c];
    const end = office.bays*office.bay/2;
    const main = Array.from({length:office.bays+1}, (_,i) => {
      const x = -end+i*office.bay;
      return [x,office.front(x)];
    });
    main.push([end,office.rear],[-end,office.rear]);
    const rings = [main.map(toPlaza)];
    for (const sign of [-1,1]) {
      const turn = sign*office.wingAngle;
      const a = sign*office.wingLength/2;
      const b = -office.wingDepth/2;
      rings.push(rect(sign*end+Math.cos(turn)*a+Math.sin(turn)*b,
        office.front(end)-Math.sin(turn)*a+Math.cos(turn)*b,
        office.wingLength,office.wingDepth,turn).map(toPlaza));
    }
    rings.push(...blocks.map(({x,z,w,d,turn})=>rect(x,z,w,d,turn)));
    // Western Runder Platz Master Plan monuments: Haus des Fremdenverkehrs, Soldatenhalle & Ministry High-Rise
    rings.push(rect(-116,-96,78,46,0));
    rings.push(rect(-186,-58,32,18,0));
    rings.push(rect(-186,48,16,76,0));
    rings.push(rect(-148,10,76,16,0));
    rings.push(rect(-140,86,92,16,0));
    rings.push([[-114,4],[-98,0],[-94,20],[-86,48],[-76,72],[-60,82],[-74,94],[-94,88],[-108,76],[-114,48],[-114,16]]);
    return {
      center: [plaza.x,plaza.z],
      boundary: boundary.map(place),
      footprints: rings.map((ring) => [ring.map(place)]),
      roads: roads.map((road) => ({...road,line:road.line.map(place)})),
      surfaces: surfaces.map(({tint,ring})=>({tint,ring:ring.map(place)})),
    };
  }

  window.BERLIN_DISTRICT = { build, office, blocks };
})();
