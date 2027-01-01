/* References for the physical details shown at the corresponding walk stops. */
(function () {
  const localized = (ru, de, en) => ({ ru, de, en });
  const source = (title, href) => ({ title, href });
  const gatePhoto = "https://commons.wikimedia.org/wiki/File:Bundesarchiv_B_145_Bild-P017094,_Berlin,_Olympiade,_Fahnenschmuck_Brandenburger_Tor.jpg";
  const gateMuseum = "https://encyclopedia.ushmm.org/content/en/photo/adolf-hitler-passes-through-the-brandenburg-gate-on-his-way-to-the-opening-ceremonies-of-the-olympic-games";
  const schoolMonument = "https://bildhauerei-in-berlin.de/bildwerk/hugo-gaudig-schule-und-tempelherren-grundschule-10945/";
  const schoolPhoto = "https://commons.wikimedia.org/wiki/File:09075196_Berlin_Tempelhof,_Boelckestra%C3%9Fe_58-60_001.JPG";
  const schoolRelief = "https://bildhauerei-in-berlin.de/bildwerk/relief-mit-reichsadler-10948/";
  const chancelleryPlan = "https://cybra.lodz.pl/Content/12094/NeueReichskanzlei_Plany.pdf";
  const chancelleryPortal = "https://germanhistorydocs.org/de/deutschland-nationalsozialismus-1933-1945/ghdi:image-2334";
  const museumChancellery = "https://www.dhm.de/lemo/bestand/objekt/neue-reichskanzlei-193943";
  const allianzModel = "https://commons.wikimedia.org/wiki/File:Berlin_Tiergarten_Runder_Platz_Modell_015680.jpg";
  const nordsternReliefs = "https://bildhauerei-in-berlin.de/bildwerk/reliefs-beziehung-des-menschlichen-lebens-zu-dem-wesen-der-versicherung-10858/";
  const karstadtReliefs = "https://bildhauerei-in-berlin.de/bildwerk/arbeiter-reliefs-10862/";
  const telefunkenRelief = "https://bildhauerei-in-berlin.de/bildwerk/relief-sendewellen-10764/";
  const chancelleryTitle = localized("Новая рейхсканцелярия", "Neue Reichskanzlei", "New Reich Chancellery");
  const gateTitle = localized("Бранденбургские ворота", "Brandenburger Tor", "Brandenburg Gate");
  const squareTitle = localized("Круглая площадь", "Runder Platz", "Round Square");
  const schoolTitle = localized("Школа в Ной-Темпельхофе", "Schule in Neu-Tempelhof", "School in Neu-Tempelhof");

  window.BERLIN_HISTORIC_STOPS = {
    "03": {
      title: squareTitle,
      shortTitle: squareTitle,
      thumb: "assets/business/allianz-model.webp",
      summary: localized(
        "Проект круглой площади на оси Север — Юг. Штаб-квартира Allianz должна была занять её восточную сторону.",
        "Entwurf für den Runden Platz an der Nord-Süd-Achse. Die Allianz-Hauptverwaltung war für die Ostseite vorgesehen.",
        "A proposed square on the north–south axis. The Allianz headquarters was planned for its east side."
      ),
      detail: localized(
        "На модели площади видны концентрические ступени, скульптуры и центральный фонтан. На востоке стоит Allianz, на западе реконструированы Дом туризма (Haus des Fremdenverkehrs), Солдатский зал (Soldatenhalle), высотный корпус министерства и вход в метро Runder Platz.",
        "Das Platzmodell zeigt konzentrische Stufen, Skulpturen und einen zentralen Brunnen. Im Osten steht Allianz, im Westen sind das Haus des Fremdenverkehrs, die Soldatenhalle, das Ministeriumshochhaus und der U-Bahn-Zugang Runder Platz rekonstruiert.",
        "The model shows concentric steps, sculpture and a central fountain. Allianz stands on the east side; on the west side are reconstructions of the House of Tourism (Haus des Fremdenverkehrs), Soldatenhalle, the ministry high-rise, and the Runder Platz U-Bahn entrance."
      ),
      sources: [source(localized("Архивный снимок макета", "Archivfoto des Modells", "Archival model photograph"), allianzModel)]
    },
    "11": {
      title: chancelleryTitle,
      shortTitle: chancelleryTitle,
      dates: "1939–1943",
      status: localized("Построена в 1938–1939 годах", "1938–1939 errichtet", "Built in 1938–1939"),
      address: "Voßstraße, Berlin-Mitte",
      summary: localized(
        "Ансамбль занимал северную сторону Voßstraße. В 3D восстановлены два уличных портала с рельефными орлами, крыша с флагами и садовый двор с бассейном.",
        "Der Bau besetzte die Nordseite der Voßstraße. Rekonstruiert sind die beiden Straßenportale mit Adlerreliefs, Dachflaggen und der Gartenhof mit Wasserbecken.",
        "The complex occupied the north side of Voßstraße. The model shows both street portals with eagle reliefs, roof flags and the garden court with its pool."
      ),
      detail: localized(
        "Фасад и двор основаны на чертежах. Расстановка флагов и машин приближена к архивному виду улицы.",
        "Fassade und Hof folgen den Plänen. Die Verteilung der Fahnen und Fahrzeuge ist an das historische Straßenfoto angenähert.",
        "The façade and court follow the plans. The placement of flags and cars approximates the archival street view."
      ),
      sources: [
        source(localized("Фасад и план участка", "Ansicht und Lageplan", "Elevation and site plan"), chancelleryPlan + "#page=9"),
        source(localized("Фото портала Voßstraße 4", "Foto des Portals Voßstraße 4", "Photograph of the Voßstraße 4 portal"), chancelleryPortal),
        source(localized("Вид улицы, 1939–1943", "Straßenansicht, 1939–1943", "Street view, 1939–1943"), museumChancellery)
      ]
    },
    "12": {
      detail: localized(
        "Аркады, надпись ALLIANZ VERSICHERUNG и два пустых флагштока на крыше повторяют детали макета. Перед зданием реконструирована композиция круглой площади. Проезды, дворы и задние фасады вокруг площади восстановлены условно.",
        "Arkaden, der Schriftzug ALLIANZ VERSICHERUNG und zwei leere Dachmasten folgen dem Modell. Davor liegt der rekonstruierte Runde Platz. Zufahrten, Höfe und Rückfassaden rund um den Platz sind angenähert.",
        "The arcades, ALLIANZ VERSICHERUNG lettering and two bare flagpoles follow the model. The circular plaza is reconstructed in front. The access roads, courtyards and rear façades around the square are approximate."
      ),
      sources: [source(localized("Макет, Staatsarchiv Freiburg", "Modell, Staatsarchiv Freiburg", "Model, Staatsarchiv Freiburg"), allianzModel)]
    },
    "15": {
      detail: localized(
        "На административном корпусе рядом с часовой башней воспроизведён каменный рельеф «Радиоволны» с пятью фигурами и пучком молний. Уличный ракурс открывается со стороны рельефа.",
        "Am Verwaltungsbau am Uhrturm ist das Steinrelief „Sendewellen“ mit fünf Figuren und Blitzbündel nachgebildet. Die Straßenansicht blickt auf das Relief.",
        "The administration block by the clock tower carries the stone relief Radio Waves, with five figures and a bundle of lightning bolts. Street view opens facing the relief."
      ),
      sources: [source(localized("Рельеф «Радиоволны», фото", "Relief „Sendewellen“, Foto", "Radio Waves relief, photograph"), telefunkenRelief)]
    },
    "16": {
      detail: localized(
        "На торце корпуса у Hohenzollerndamm воспроизведены три сохранившихся рельефа Вальдемара Ремиша. Четвёртый находится над боковым проходом. Фигуры в 3D упрощены.",
        "Drei erhaltene Reliefs von Waldemar Raemisch sitzen am Stirnbau am Hohenzollerndamm, das vierte über dem seitlichen Durchgang. Die Figuren sind vereinfacht.",
        "Three surviving reliefs by Waldemar Raemisch are on the end wall at Hohenzollerndamm. The fourth is over the side passage. The figures are simplified."
      ),
      sources: [source(localized("Рельефы Nordstern, фото", "Nordstern-Reliefs, Fotos", "Nordstern reliefs, photographs"), nordsternReliefs)]
    },
    "17": {
      detail: localized(
        "Два каменных рельефа рабочих Иоганнеса Кнубеля, 1936 год, расположены по сторонам тройного входа. Размеры взяты из каталога, фигуры упрощены.",
        "Die beiden Arbeiterreliefs von Johannes Knubel aus dem Jahr 1936 flankieren den dreiteiligen Eingang. Die Maße folgen dem Katalog, die Figuren sind vereinfacht.",
        "Johannes Knubel’s two stone worker reliefs from 1936 flank the three-part entrance. The dimensions follow the catalogue and the figures are simplified."
      ),
      sources: [source(localized("Рельефы Karstadt, фото", "Karstadt-Reliefs, Fotos", "Karstadt reliefs, photographs"), karstadtReliefs)]
    },
    gate: {
      id: "gate", title: gateTitle, shortTitle: gateTitle, address: "Pariser Platz, Berlin-Mitte",
      status: localized("Олимпийское оформление", "Olympischer Festschmuck", "Olympic decorations"),
      dates: "01.08.1936", thumb: "assets/historical/brandenburg-1936.jpg",
      primary: gateMuseum,
      summary: localized(
        "Пять проездов, дорические колонны и квадрига с прусским орлом. В западных пролётах чередуются временные олимпийские и нацистские полотнища, видимые на снимке 1 августа 1936 года.",
        "Fünf Durchfahrten, dorische Säulen und die Quadriga mit dem preußischen Adler. In den westlichen Durchfahrten hängen olympische und NS-Banner im Wechsel, wie auf der Aufnahme vom 1. August 1936.",
        "Five passages, Doric columns and the Quadriga with the Prussian eagle. Temporary Olympic and Nazi banners alternate on the west side, as seen in the photograph from 1 August 1936."
      ),
      detail: localized(
        "Фото в карточке показывает детали оформления во время Олимпиады. Bundesarchiv, B 145 Bild-P017094, автор неизвестен, CC BY-SA 3.0 DE.",
        "Das Foto zeigt Details des olympischen Festschmucks. Bundesarchiv, B 145 Bild-P017094, Fotograf unbekannt, CC BY-SA 3.0 DE.",
        "The thumbnail shows details of the Olympic decorations. Bundesarchiv, B 145 Bild-P017094, photographer unknown, CC BY-SA 3.0 DE."
      ),
      sources: [
        source(localized("Западный фасад, 1 августа 1936", "Westfassade, 1. August 1936", "West front, 1 August 1936"), gateMuseum),
        source(localized("Памятник и квадрига", "Denkmal und Quadriga", "Monument and Quadriga"), "https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=09065019"),
        source(localized("Фото из Bundesarchiv и лицензия", "Bundesarchiv-Foto und Lizenz", "Bundesarchiv photo and licence"), gatePhoto)
      ]
    },
    school: {
      id: "school", title: schoolTitle, shortTitle: schoolTitle, address: "Boelckestraße 58–60, Berlin-Tempelhof",
      status: localized("Сохранившееся здание", "Erhaltener Bau", "Surviving building"),
      primary: schoolMonument, thumb: "assets/historical/tempelhof-school.jpg",
      summary: localized(
        "Над колоннами заднего фасада сохранился каменный фриз. Слева герб Темпельхофа, в середине орёл, справа берлинский медведь. В 3D воспроизведено состояние рельефа, зафиксированное в каталоге.",
        "Über der rückwärtigen Säulenhalle ist das Steinband erhalten. Links das Tempelhofer Wappen, in der Mitte der Adler, rechts der Berliner Bär. Die 3D-Fassung folgt dem im Katalog dokumentierten Zustand.",
        "The stone frieze survives above the rear colonnade. It has Tempelhof’s shield on the left, an eagle in the centre and the Berlin bear on the right. The model follows its documented surviving condition."
      ),
      sources: [
        source(localized("Фото и описание гербового рельефа", "Fotos und Beschreibung des Wappenreliefs", "Photographs and description of the heraldic relief"), schoolRelief),
        source(localized("Архитектура школы", "Architektur der Schule", "School architecture"), schoolMonument),
        source(localized("Фото 2011 года, Sekamor, CC BY-SA 3.0", "Foto von 2011, Sekamor, CC BY-SA 3.0", "2011 photograph, Sekamor, CC BY-SA 3.0"), schoolPhoto)
      ]
    }
  };
})();

Object.assign(window.BERLIN_HISTORIC_STOPS,{
  "reichstag": {
    "id": "reichstag",
    "title": {
      "ru": "Рейхстаг",
      "de": "Reichstag",
      "en": "Reichstag"
    },
    "shortTitle": {
      "ru": "Рейхстаг",
      "de": "Reichstag",
      "en": "Reichstag"
    },
    "address": "Königsplatz",
    "dates": "1894",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://www.bundestag.de/dokumente/textarchiv/2024/kw33-rtg-beschreibung-383518",
    "summary": {
      "ru": "Довоенный силуэт здания Пауля Валлота с четырьмя башнями и металлическим куполом. Взаимное положение здания и проектного зала условно.",
      "de": "Paul Wallots Bau vor dem Krieg. Die Lage zur geplanten Halle ist eine Annäherung.",
      "en": "Paul Wallot’s building before the war. Its relation to the proposed hall is approximate."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Рейхстаг",
          "de": "Reichstag",
          "en": "Reichstag"
        },
        "href": "https://www.bundestag.de/dokumente/textarchiv/2024/kw33-rtg-beschreibung-383518"
      }
    ],
    "thumb": "assets/historical/reichstag.jpg"
  },
  "victory": {
    "id": "victory",
    "title": {
      "ru": "Колонна Победы",
      "de": "Siegessäule",
      "en": "Victory Column"
    },
    "shortTitle": {
      "ru": "Колонна Победы",
      "de": "Siegessäule",
      "en": "Victory Column"
    },
    "address": "Großer Stern",
    "dates": "1939",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://www.berlin.de/sehenswuerdigkeiten/3560266-3558930-siegessaeule.html",
    "summary": {
      "ru": "Колонна на Большой Звезде после переноса. Крылатая фигура воссоздана условно.",
      "de": "Am Großen Stern nach der Versetzung. Die Figur ist frei interpretiert.",
      "en": "At Großer Stern after relocation. The winged figure is an interpretation."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Колонна Победы",
          "de": "Siegessäule",
          "en": "Victory Column"
        },
        "href": "https://www.berlin.de/sehenswuerdigkeiten/3560266-3558930-siegessaeule.html"
      }
    ]
  },
  "church": {
    "id": "church",
    "title": {
      "ru": "Мемориальная церковь кайзера Вильгельма",
      "de": "Kaiser-Wilhelm-Gedächtniskirche",
      "en": "Kaiser Wilhelm Memorial Church"
    },
    "shortTitle": {
      "ru": "Мемориальная церковь кайзера Вильгельма",
      "de": "Kaiser-Wilhelm-Gedächtniskirche",
      "en": "Kaiser Wilhelm Memorial Church"
    },
    "address": "Breitscheidplatz",
    "dates": "1895",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://www.gedaechtniskirche-berlin.de/",
    "summary": {
      "ru": "Довоенная неороманская церковь с главным шпилем и башнями у трансепта.",
      "de": "Neoromanischer Vorkriegsbau mit Hauptturm und Querhaus.",
      "en": "Pre-war Romanesque Revival church with a central spire and transept towers."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Мемориальная церковь кайзера Вильгельма",
          "de": "Kaiser-Wilhelm-Gedächtniskirche",
          "en": "Kaiser Wilhelm Memorial Church"
        },
        "href": "https://www.gedaechtniskirche-berlin.de/"
      }
    ]
  },
  "stationZoo": {
    "id": "stationZoo",
    "title": {
      "ru": "Вокзал Зоологический сад",
      "de": "Bahnhof Zoologischer Garten",
      "en": "Zoologischer Garten station"
    },
    "shortTitle": {
      "ru": "Вокзал Зоологический сад",
      "de": "Bahnhof Zoologischer Garten",
      "en": "Zoologischer Garten station"
    },
    "address": "Hardenbergplatz",
    "dates": "1936",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://commons.wikimedia.org/wiki/File:Berlin_Bahnhof_Berlin_Zoologischer_Garten_008914.jpg",
    "summary": {
      "ru": "Городская железная дорога на кирпичной эстакаде и вход в метро. Фото Вилли Прагера, CC BY 3.0.",
      "de": "Stadtbahn auf Backsteinbögen und U-Bahn-Zugang. Willy Pragher, CC BY 3.0.",
      "en": "Elevated Stadtbahn and underground entrance. Willy Pragher, CC BY 3.0."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Вокзал Зоологический сад",
          "de": "Bahnhof Zoologischer Garten",
          "en": "Zoologischer Garten station"
        },
        "href": "https://commons.wikimedia.org/wiki/File:Berlin_Bahnhof_Berlin_Zoologischer_Garten_008914.jpg"
      }
    ],
    "thumb": "assets/historical/station.jpg"
  },
  "zoo": {
    "id": "zoo",
    "title": {
      "ru": "Зоопарк · Слоновьи ворота",
      "de": "Zoo · Elefantentor",
      "en": "Zoo · Elephant Gate"
    },
    "shortTitle": {
      "ru": "Зоопарк · Слоновьи ворота",
      "de": "Zoo · Elefantentor",
      "en": "Zoo · Elephant Gate"
    },
    "address": "Budapester Straße",
    "dates": "1912",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://commons.wikimedia.org/wiki/File:Berlin-Charlottenburg_Postkarte_091.jpg",
    "summary": {
      "ru": "Вход по открытке 1912 года. Аллеи, пруды и деревья нанесены по современной карте OpenStreetMap.",
      "de": "Tor nach einer Postkarte von 1912. Heutige Wege, Teiche und Bäume nach OpenStreetMap.",
      "en": "Entrance based on a 1912 postcard. Paths, ponds and trees follow present-day OpenStreetMap."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Зоопарк · Слоновьи ворота",
          "de": "Zoo · Elefantentor",
          "en": "Zoo · Elephant Gate"
        },
        "href": "https://commons.wikimedia.org/wiki/File:Berlin-Charlottenburg_Postkarte_091.jpg"
      }
    ],
    "thumb": "assets/historical/zoo.jpg"
  },
  "fountain": {
    "id": "fountain",
    "title": {
      "ru": "Зоопарк · фонтан Нептуна",
      "de": "Zoo · Neptunbrunnen",
      "en": "Zoo · Neptune Fountain"
    },
    "shortTitle": {
      "ru": "Зоопарк · фонтан Нептуна",
      "de": "Zoo · Neptunbrunnen",
      "en": "Zoo · Neptune Fountain"
    },
    "address": "Zoologischer Garten",
    "dates": "",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://www.zoo-berlin.de/",
    "summary": {
      "ru": "Свободная реконструкция фонтана. Дорожки ведут к прудам и павильонам.",
      "de": "Freie Interpretation des Brunnens an den Wegen zu den Teichen.",
      "en": "An interpretation of the fountain on the paths to the ponds."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Зоопарк · фонтан Нептуна",
          "de": "Zoo · Neptunbrunnen",
          "en": "Zoo · Neptune Fountain"
        },
        "href": "https://www.zoo-berlin.de/"
      }
    ]
  },
  "northRail": {
    "id": "northRail",
    "title": {
      "ru": "Северный вокзал · перроны",
      "de": "Nordbahnhof · Bahnsteige",
      "en": "North station · platforms"
    },
    "shortTitle": {
      "ru": "Северный вокзал · перроны",
      "de": "Nordbahnhof · Bahnsteige",
      "en": "North station · platforms"
    },
    "address": "Breitspurbahn",
    "dates": "1942–1945",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://de.wikipedia.org/wiki/Breitspurbahn_(Nationalsozialismus)",
    "summary": {
      "ru": "Нереализованный проект сверхширокой колеи. Двухэтажные составы и перроны показаны в авторской интерпретации.",
      "de": "Nicht verwirklichte Breitspurbahn. Die Doppelstockzüge und Bahnsteige sind Entwurfsinterpretationen.",
      "en": "Unbuilt broad-gauge railway. The double-deck trains and platforms are speculative models."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Северный вокзал · перроны",
          "de": "Nordbahnhof · Bahnsteige",
          "en": "North station · platforms"
        },
        "href": "https://de.wikipedia.org/wiki/Breitspurbahn_(Nationalsozialismus)"
      }
    ]
  },
  "southRail": {
    "id": "southRail",
    "title": {
      "ru": "Южный вокзал · перроны",
      "de": "Südbahnhof · Bahnsteige",
      "en": "South station · platforms"
    },
    "shortTitle": {
      "ru": "Южный вокзал · перроны",
      "de": "Südbahnhof · Bahnsteige",
      "en": "South station · platforms"
    },
    "address": "Breitspurbahn",
    "dates": "1942–1945",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://de.wikipedia.org/wiki/Breitspurbahn_(Nationalsozialismus)",
    "summary": {
      "ru": "Нереализованный проект сверхширокой колеи. Двухэтажные составы и перроны показаны в авторской интерпретации.",
      "de": "Nicht verwirklichte Breitspurbahn. Die Doppelstockzüge und Bahnsteige sind Entwurfsinterpretationen.",
      "en": "Unbuilt broad-gauge railway. The double-deck trains and platforms are speculative models."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Южный вокзал · перроны",
          "de": "Südbahnhof · Bahnsteige",
          "en": "South station · platforms"
        },
        "href": "https://de.wikipedia.org/wiki/Breitspurbahn_(Nationalsozialismus)"
      }
    ]
  },
  "rocket": {
    "id": "rocket",
    "title": {
      "ru": "Фау-2 · Вернер фон Браун",
      "de": "V2 · Wernher von Braun",
      "en": "V-2 · Wernher von Braun"
    },
    "shortTitle": {
      "ru": "Фау-2 · Вернер фон Браун",
      "de": "V2 · Wernher von Braun",
      "en": "V-2 · Wernher von Braun"
    },
    "address": "Südbahnhof",
    "dates": "1955 / 1960",
    "status": {
      "ru": "Реконструкция",
      "de": "Rekonstruktion",
      "en": "Reconstruction"
    },
    "primary": "https://encyclopedia.ushmm.org/content/en/article/the-104th-infantry-division",
    "summary": {
      "ru": "Вымышленная экспозиция. Фон Браун руководил разработкой ракеты. На производстве в Миттельверке использовали принудительный труд узников Миттельбау-Дора. Портрет NASA 1960 года.",
      "de": "Fiktive Ausstellung. Von Braun leitete die Entwicklung. Im Mittelwerk mussten Häftlinge aus Mittelbau-Dora Zwangsarbeit leisten. NASA, 1960.",
      "en": "Fictional exhibit. Von Braun led development. Mittelbau-Dora prisoners were forced to work at the Mittelwerk factory. NASA portrait, 1960."
    },
    "detail": {
      "ru": "Геометрия и материалы приблизительны.",
      "de": "Geometrie und Materialien sind angenähert.",
      "en": "Geometry and materials are approximate."
    },
    "sources": [
      {
        "title": {
          "ru": "Фау-2 · Вернер фон Браун",
          "de": "V2 · Wernher von Braun",
          "en": "V-2 · Wernher von Braun"
        },
        "href": "https://encyclopedia.ushmm.org/content/en/article/the-104th-infantry-division"
      }
    ],
    "thumb": "assets/historical/braun.jpg"
  }
});

(() => {
  const text=(ru,de,en)=>({ru,de,en});
  const plates="https://epilog.de/strecke-wittenbergplatz-westend.die-architektur-der-hoch-und-untergrundbahn-in-berlin.1922";
  const ldb="https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=";
  const built=text("Историческая застройка","Historischer Bestand","Historical building");
  const plate={title:text("Фотографии и чертежи, издание 1922 года","Tafeln und Grundrisse von 1922","Photographs and drawings published in 1922"),href:plates};
  function record(id,title,address,dates,summary,detail,primary,sources,thumb){
    window.BERLIN_HISTORIC_STOPS[id]={id,title,shortTitle:title,address,dates,summary,detail,primary,status:built,thumb,
      sources:[{title:text("История здания","Baugeschichte","Building history"),href:primary},...sources]};
  }
  record("wittenberg",text("Метро Wittenbergplatz","U-Bahnhof Wittenbergplatz","Wittenbergplatz underground station"),"Wittenbergplatz · Schöneberg","1911–1913",
    text("Альфред Гренандер объединил пять путей под площадью одним наземным павильоном. Свет в зал попадал через окна верхнего яруса.",
    "Alfred Grenander verband fünf Gleise unter dem Platz mit einer gemeinsamen Eingangshalle. Oberlichter erhellten den Innenraum.",
    "Alfred Grenander gave the five tracks beneath the square a shared entrance hall lit by clerestory windows."),
    text("Контур павильона взят с карты. Пропорции фронтонов, окон и крыльев восстановлены по старым видам. В метро доступны три платформы.",
    "Umriss nach Kartendaten, Giebel und Fenster nach historischen Ansichten. Drei Bahnsteige sind begehbar.",
    "The mapped outline and archival views guide the gables, windows and wings. All three platforms are accessible."),
    ldb+"09066746",[plate],"assets/historical/wittenberg.webp");
  record("westendU",text("Метро на Reichskanzlerplatz","U-Bahnhof Reichskanzlerplatz","Reichskanzlerplatz underground station"),"Theodor-Heuss-Platz · Westend","1908",
    text("Каменный портал Гренандера ведёт к боковым платформам. Название на станционных табличках соответствует 1933–1945 годам.",
    "Grenanders Steinportal führt zu den Seitenbahnsteigen. Die Stationsschilder zeigen den Namen der Jahre 1933–1945.",
    "Grenander’s stone portal leads to side platforms. The signs carry the station name used in 1933–1945."),
    text("Облик восточного портала взят из издания 1922 года. Расстояния под землёй и оттенки майолики приблизительны.",
    "Das Ostportal folgt der Tafel von 1922. Abstände und Majolikafarben sind angenähert.",
    "The eastern portal follows a plate published in 1922. Underground dimensions and glaze colours are approximate."),
    ldb+"09096468",[plate],"assets/historical/westend-portal.webp");
  record("fehrbelliner",text("Метро Fehrbelliner Platz","U-Bahnhof Fehrbelliner Platz","Fehrbelliner Platz underground station"),"Hohenzollerndamm · Wilmersdorf","1913",
    text("У платформы Вильгельма Лейтгебеля небольшой изгиб. Восьмигранные опоры покрыты тёмно-красной керамикой, стены — оливковой глазурованной плиткой.",
    "Leitgebels Mittelbahnsteig liegt in einer leichten Kurve. Dunkelrote achteckige Stützen stehen vor olivfarbenen Wandfliesen.",
    "Leitgebel’s island platform curves gently between the tracks. Dark red octagonal columns stand against olive-glazed walls."),
    text("Показана довоенная станция с островной платформой. Расстановка мебели и движение поездов воссозданы для прогулки.",
    "Dargestellt ist der Vorkriegsbahnsteig. Möblierung und Zugverkehr sind für den Rundgang rekonstruiert.",
    "The scene shows the pre-war island platform. Furnishings and train movements are reconstructed for the walk."),
    "https://www.berliner-untergrundbahn.de/met-b-fpo.html",[{title:text("Архивные виды","Historische Ansichten","Archival views"),href:"https://u-bahn-archiv.de/aufnahmen/fehrbellinerplatz.html"}]);
  record("romanCafe",text("Romanisches Café · Второй Романский дом","Romanisches Café · Zweites Romanisches Haus","Romanisches Café · Second Romanesque House"),
    "Auguste-Viktoria-Platz · Charlottenburg","1900–1901",
    text("Второй Романский дом Франца Швехтена стоял на восточной стороне площади напротив Мемориальной церкви. Внизу работало кафе с террасой. Здание погибло в 1943 году.",
    "Franz Schwechtens Zweites Romanisches Haus stand östlich der Gedächtniskirche. Unten lag das Café mit Terrasse. Das Haus wurde 1943 zerstört.",
    "Franz Schwechten’s Second Romanesque House stood east of the Memorial Church. The ground-floor café opened onto a terrace. The house was destroyed in 1943."),
    text("Башни, полуциркульные проёмы и силуэт крыши восстановлены по фотографии. Глубина корпуса и дворовый фасад условны.",
    "Türme, Rundbogenfenster und Dach folgen einem historischen Foto. Gebäudetiefe und Hofseite sind angenähert.",
    "The towers, round-headed windows and roofline follow a period photograph. The depth and courtyard elevation are approximate."),
    "https://www.berlin.de/ba-charlottenburg-wilmersdorf/ueber-den-bezirk/bauwerke/artikel.1368304.php",
    [{title:text("Фотография дома, около 1900 года","Ansicht um 1900","Photograph, circa 1900"),href:"https://commons.wikimedia.org/wiki/File:Romanisches_Haus_in_Berlin.jpg"}],"assets/historical/romanisches-haus.webp");
})();
