/* Trilingual Curated Slide Data (DE / RU / EN) for Welthauptstadt Germania
 * Preserves 100% of the user's Russian facts, figures, and descriptions.
 * Classic script (no ESM) for full offline file:// compatibility.
 * Exposes window.GERMANIA_SLIDES
 */
(function () {
  window.GERMANIA_SLIDES = [
    {
      id: "00",
      number: "00",
      roman: "0",
      thumb: "assets/archive/master-model.webp",
      statusKind: "muted",
      shortTitle: { de: "Gesamtplan", ru: "Обзор плана", en: "Master Plan" },
      category: { de: "GESAMTPLANUNG", ru: "ГЕНЕРАЛЬНЫЙ ПЛАН", en: "MASTER PLAN" },
      title: {
        de: "Welthauptstadt Germania",
        ru: "Столица мира Германия",
        en: "World Capital Germania"
      },
      subtitle: {
        de: "Überblick der Neugestaltung Berlins (1937–1943)",
        ru: "Welthauptstadt Germania · Обзор перестройки Берлина (1937–1943)",
        en: "Overview of the Berlin Redevelopment (1937–1943)"
      },
      status: {
        de: "BAUSTOPP 1943",
        ru: "ПРОЕКТ ОСТАНОВЛЕН В 1943",
        en: "HALTED IN 1943"
      },
      metrics: [
        {
          label: { de: "Prachtachse", ru: "Парадная ось", en: "Main Axis" },
          value: { de: "~40 km", ru: "~40 км", en: "~40 km" }
        },
        {
          label: { de: "Prachtallee", ru: "Ядро Prachtallee", en: "Prachtallee" },
          value: { de: "7 km × 120 m", ru: "7 км × 120 м", en: "7 km × 120 m" }
        },
        {
          label: { de: "Bauprojekte", ru: "Объектов в обзоре", en: "Projects" },
          value: { de: "10 Entwürfe", ru: "10 проектов", en: "10 projects" }
        },
        {
          label: { de: "Ausgeführt", ru: "Реализовано", en: "Realized" },
          value: { de: "< 5 %", ru: "< 5 %", en: "< 5%" }
        }
      ],
      summary: {
        de: "Ab 1937 plante die nationalsozialistische Führung den Umbau Berlins. Die Nord-Süd-Achse sollte Bahnhöfe, Regierungsbauten und Firmensitze verbinden. Modelle, Pläne und Fotografien zeigen die Entwürfe und die Eingriffe in die bestehende Stadt.",
        ru: "С 1937 года нацистское руководство планировало перестройку Берлина. Ось Север — Юг должна была связать вокзалы, правительственные здания и штаб-квартиры компаний. Макеты, планы и фотографии показывают замысел и его последствия для города.",
        en: "From 1937 the Nazi leadership planned to rebuild Berlin. A north–south axis was to link railway stations, government buildings and company headquarters. Models, plans and photographs show what was proposed and what it meant for the existing city."
      },
      callouts: [{
        title: { de: "Eingriffe in die Stadt", ru: "Что успели изменить", en: "What was set in motion" },
        text: {
          de: "Für die geplanten Bauten ließ die Generalbauinspektion Häuser räumen und abreißen. Die NS-Behörden vertrieben jüdische Bewohnerinnen und Bewohner aus ihren Wohnungen. Die Planungen wurden 1943 eingestellt.",
          ru: "Для строительства ведомство генерального инспектора освобождало и сносило дома. Нацистские власти выселяли еврейских жителей из их квартир. В 1943 году работы над планом остановили.",
          en: "The General Building Inspector’s office cleared and demolished homes for the proposed works. Nazi authorities expelled Jewish residents from their apartments. Planning stopped in 1943."
        }
      }],
      views: [
        {
          type: "blueprint",
          blueprintKey: "masterplan",
          tabLabel: { de: "Interaktiver Gesamtplan", ru: "Интерактивный генплан", en: "Interactive Master Plan" },
          caption: {
            de: "Schema des Gesamtplans „Germania“ mit Nord-Süd-Achse, Ost-West-Achse, Autobahnring und Lage aller 10 Projekte (Nummern 1–10 anklickbar).",
            ru: "Схема генерального плана «Германия» с осью «Север — Юг», осью «Восток — Запад», кольцом автобанов и расположением всех 10 объектов (нажмите на любой номер 1–10).",
            en: "Schematic master plan of “Germania” showing the North–South Axis, East–West Axis, Ring Autobahn, and all 10 projects (click any number 1–10)."
          },
          source: { de: "Schematische Rekonstruktion", ru: "Схематическая реконструкция", en: "Schematic reconstruction" }
        },
        {
          type: "image",
          src: "assets/archive/master-model.webp",
          tabLabel: { de: "Bundesarchiv", ru: "Макет (Bundesarchiv)", en: "Model (Bundesarchiv)" },
          caption: {
            de: "Historisches Gipsmodell der Neugestaltung Berlins („Germania“) mit Zentralachse, Triumphbogen und gewaltiger Kuppel der Großen Halle.",
            ru: "Исторический масштабный макет перестройки Берлина («Germania») с центральной осью, Триумфальной аркой и гигантским куполом Зала Народа.",
            en: "Historical scale model of the Berlin redevelopment (“Germania”) showing the central axis, Triumphal Arch, and colossal dome of the People's Hall."
          },
          source: "Bundesarchiv · Bild 146III-373",
          sourceUrl: "https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Mitteilungen_2010-1.pdf#page=57"
        },
        {
          type: "image",
          src: "assets/00-axis-model-03.jpg",
          tabLabel: { de: "Modell Nord-Süd-Achse", ru: "Модель оси С—Ю", en: "N–S Axis Model" },
          caption: {
            de: "Panorama des Modells: schnurgerade Prachtallee vom Triumphbogen bis zur Kuppel der Großen Halle am Horizont.",
            ru: "Панорама центральной части макета: прямая парадная аллея от Триумфальной арки до Зала Народа на горизонте.",
            en: "Panorama of the central model: the straight ceremonial avenue running from the Triumphal Arch to the People's Hall on the horizon."
          },
          source: { de: "Wikimedia Commons · Germania 03", ru: "Wikimedia Commons · Welthauptstadt germania 03", en: "Wikimedia Commons · Welthauptstadt germania 03" }
        }
      ]
    },

    {
      id: "01",
      number: "01",
      roman: "I",
      thumb: "assets/01-volkshalle-bundesarchiv.jpg",
      statusKind: "unbuilt",
      shortTitle: { de: "Volkshalle", ru: "Зал Народа", en: "People's Hall" },
      category: { de: "HAUPTDOMINANTE", ru: "ДОМИНАНТА АРХИТЕКТУРЫ", en: "CENTRAL LANDMARK" },
      title: {
        de: "Große Halle / Volkshalle",
        ru: "Зал Народа",
        en: "People's Hall (Volkshalle)"
      },
      subtitle: {
        de: "Volkshalle / Große Halle · Vorbild Pantheon",
        ru: "Volkshalle / Große Halle",
        en: "Große Halle / Volkshalle"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Bauhöhe", ru: "Высота здания", en: "Building Height" },
          value: { de: "~290 m", ru: "~290 м", en: "~290 m" }
        },
        {
          label: { de: "Mit Adlerbekrönung", ru: "Со шпилем и орлом", en: "With Spire & Eagle" },
          value: { de: "bis ~320 m", ru: "до ~320 м", en: "up to ~320 m" }
        },
        {
          label: { de: "Kuppeldurchmesser", ru: "Диаметр купола", en: "Dome Diameter" },
          value: { de: "~250 m", ru: "~250 м", en: "~250 m" }
        },
        {
          label: { de: "Fassungsvermögen", ru: "Вместимость", en: "Capacity" },
          value: { de: "150–180 Tsd.", ru: "150–180 тыс.", en: "150–180k" }
        }
      ],
      summary: {
        de: "Zentrale Dominante der gesamten Neugestaltung, inspiriert vom römischen Pantheon. Der gigantische Kuppelbau sollte etwa 150 000 bis 180 000 Menschen fassen.",
        ru: "Центральная доминанта всей перестройки, вдохновлённая римским Пантеоном. Гигантское купольное здание должно было вмещать около 150–180 тысяч человек.",
        en: "The central focal point of the entire redevelopment, inspired by the Roman Pantheon. The colossal domed hall was designed to hold roughly 150,000 to 180,000 people."
      },
      callouts: [
        {
          title: { de: "Maßstab", ru: "Масштаб", en: "Scale" },
          text: {
            de: "Höhe ~290 m (mit dem Adler auf der Laterne bis ~320 m), Kuppeldurchmesser ~250 m. Zum Vergleich: Das römische Pantheon (43 m) und der Petersdom (136 m) treten dahinter weit zurück.",
            ru: "Высота ~290 м (с орлом на шпиле — до ~320 м), диаметр купола ~250 м. Для сравнения: римский Пантеон (43 м) и собор Святого Петра (136 м) многократно уступают этому объёму.",
            en: "Height ~290 m (up to ~320 m with the spire and eagle), dome diameter ~250 m. By comparison, the Roman Pantheon (43 m) and St. Peter's Basilica (136 m) are dwarfed by its volume."
          }
        },
        {
          title: { de: "Besonderheit: Eigenklima", ru: "Особенность микроклимата", en: "Microclimate Phenomenon" },
          text: {
            de: "Die Architekten befürchteten, dass Atem und Ausdünstungen der Menschenmenge in einem derart riesigen Raum ein eigenes Mikroklima mit Wolkenbildung und leichtem Regen erzeugen würden.",
            ru: "Архитекторы опасались, что при таком объёме помещения дыхание и испарения толпы создадут внутри собственный микроклимат с образованием облаков и даже мелкого дождя.",
            en: "Architects feared that the breath and perspiration of such a huge crowd inside the vast dome would create an internal microclimate with cloud formation and even light rain."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/01-volkshalle-bundesarchiv.jpg",
          tabLabel: { de: "Bundesarchiv", ru: "Макет (Bundesarchiv)", en: "Model (Bundesarchiv)" },
          caption: {
            de: "Offizielle Archivaufnahme des Modells der Großen Halle im Ensemble des Großen Platzes.",
            ru: "Официальный архивный снимок макета Зала Народа (Große Halle) в ансамбле площади.",
            en: "Official archival photograph of the People's Hall (Große Halle) scale model fronting the plaza."
          },
          source: { de: "Bundesarchiv Bild 146-1986-029-02", ru: "Bundesarchiv Bild 146-1986-029-02", en: "Bundesarchiv Bild 146-1986-029-02" }
        },
        {
          type: "blueprint",
          blueprintKey: "volkshalle",
          tabLabel: { de: "Schnitt & Maßstab", ru: "Разрез и масштаб", en: "Section & Scale" },
          caption: {
            de: "Längsschnitt der Kuppel (Ø 250 m, Höhe 290/320 m) mit Kondensationszone und Vergleich zu Pantheon, Petersdom und Brandenburger Tor.",
            ru: "Продольный разрез купола (Ø 250 м, высота 290/320 м) с зоной конденсации облаков и сравнением с Пантеоном, собором Св. Петра и Бранденбургскими воротами.",
            en: "Longitudinal dome section (Ø 250 m, 290/320 m high) showing the condensation zone alongside the Pantheon, St. Peter's Basilica, and Brandenburg Gate."
          },
          source: { de: "Bauzeichnung · Maßstab 1:3500", ru: "Технический чертёж · Масштаб 1:3500", en: "Drafting plate · Scale 1:3500" }
        },
        {
          type: "image",
          src: "assets/01-volkshalle-model-01.jpg",
          tabLabel: { de: "Modell", ru: "Макет в цвете", en: "Color Model Photo" },
          caption: {
            de: "Aufnahme des erhaltenen Modells der Großen Halle mit Granitsockel, Säulenportikus und riesiger Kuppel.",
            ru: "Современная фотография сохранившейся модели Зала Народа: видны гранитный стилобат, портик и монументальный купол.",
            en: "Modern photograph of the preserved People's Hall model showing its granite plinth, portico, and monumental dome."
          },
          source: { de: "Wikimedia Commons · Germania 01", ru: "Wikimedia Commons · Welthauptstadt germania 01", en: "Wikimedia Commons · Welthauptstadt germania 01" }
        },
        {
          type: "image",
          src: "assets/01-volkshalle-sketch.jpg",
          tabLabel: { de: "Skizze", ru: "Исходный эскиз", en: "Original Sketch" },
          caption: {
            de: "Tuschskizze der Großen Halle aus den Mitte der 1920er Jahre als frühes Grundkonzept des Kuppelbaus.",
            ru: "Чернильный эскиз Зала Народа (Große Halle), выполненный в середине 1920-х годов как ранняя концепция купольного зала.",
            en: "Mid-1920s ink sketch representing the early concept for the colossal domed People's Hall."
          },
          source: { de: "Archivzeichnung · Wikimedia Commons", ru: "Архивный рисунок · Wikimedia Commons", en: "Archival drawing · Wikimedia Commons" }
        },
        {
          type: "image",
          src: "assets/01-volkshalle-scale-schloss.jpg",
          tabLabel: { de: "Stadtschloss", ru: "Сравнение с дворцом", en: "Berlin Palace Scale" },
          caption: {
            de: "Anschaulicher Höhenvergleich der Großen Halle mit dem historischen Berliner Stadtschloss.",
            ru: "Наглядное сопоставление высоты Зала Народа с историческим Городским дворцом Берлина (Berliner Schloss).",
            en: "Height comparison juxtaposing the People's Hall against the historic Berlin City Palace."
          },
          source: { de: "Wikimedia Commons · Größenvergleich", ru: "Wikimedia Commons · Größenvergleich", en: "Wikimedia Commons · Scale comparison" }
        }
      ]
    },

    {
      id: "02",
      number: "02",
      roman: "II",
      thumb: "assets/02-triumphbogen-model-15.jpg",
      statusKind: "partial",
      shortTitle: { de: "Triumphbogen", ru: "Триумфальная арка", en: "Triumphal Arch" },
      category: { de: "DENKMAL & GEOTECHNIK", ru: "МОНУМЕНТ И ГЕОТЕХНИКА", en: "MONUMENT & SOILS" },
      title: {
        de: "Triumphbogen",
        ru: "Триумфальная арка",
        en: "Triumphal Arch"
      },
      subtitle: {
        de: "Südtor & Schwerbelastungskörper",
        ru: "Triumphbogen",
        en: "Triumphbogen"
      },
      status: {
        de: "TESTKÖRPER ERBAUT",
        ru: "ПОСТРОЕН ТЕСТОВЫЙ ЦИЛИНДР",
        en: "TEST CYLINDER BUILT"
      },
      metrics: [
        {
          label: { de: "Höhe", ru: "Высота", en: "Height" },
          value: { de: "~117 m", ru: "~117 м", en: "~117 m" }
        },
        {
          label: { de: "Breite / Tiefe", ru: "Ширина / глубина", en: "Width / Depth" },
          value: { de: "~170 × 119 m", ru: "~170 × 119 м", en: "~170 × 119 m" }
        },
        {
          label: { de: "Namen im Stein", ru: "Имена на стенах", en: "Inscribed Names" },
          value: { de: "~1,8 Mio.", ru: "~1,8 млн", en: "~1.8 million" }
        },
        {
          label: { de: "Testzylinder", ru: "Вес тест-цилиндра", en: "Test Cylinder" },
          value: { de: "~12 650 t", ru: "~12 650 т", en: "~12,650 t" }
        }
      ],
      summary: {
        de: "Er sollte das südliche Stadttor und ein Mahnmal für die Gefallenen des Ersten Weltkriegs werden — auf seinen Wänden sollten die Namen von ~1,8 Mio. Soldaten eingemeißelt werden.",
        ru: "Должна была стать южными воротами города и символом памяти павших в Первой мировой войне — на её стенах планировалось высечь имена ~1,8 млн погибших солдат.",
        en: "Intended as the southern gateway of the capital and a memorial to those killed in World War I, its walls were to be inscribed with the names of roughly 1.8 million fallen soldiers."
      },
      callouts: [
        {
          title: { de: "Maßstab", ru: "Масштаб", en: "Scale" },
          text: {
            de: "Höhe ~117 m, Breite ~170 m, Tiefe ~119 m. Der Pariser Arc de Triomphe (50 × 45 m) hätte vollständig unter seinem Gewölbe Platz gefunden.",
            ru: "Высота ~117 м, ширина ~170 м, глубина ~119 м. Парижская Триумфальная арка (50 × 45 м) целиком поместилась бы под её сводом.",
            en: "Height ~117 m, width ~170 m, depth ~119 m. The entire Arc de Triomphe in Paris (50 × 45 m) would have fit inside its main arch vault."
          }
        },
        {
          title: { de: "Ingenieurtechnisches Problem", ru: "Инженерный тупик", en: "Engineering Dead End" },
          text: {
            de: "Der sumpfige Berliner Baugrund hätte dieses Gewicht nicht getragen. Zur Prüfung errichteten Ingenieure einen realen Betonzylinder (Schwerbelastungskörper, ~12 650 t) — er sank deutlich stärker als zulässig ein und steht noch heute in Tempelhof.",
            ru: "Болотистые почвы Берлина не выдержали бы такой вес. Для проверки грунта немцы построили реальный испытательный бетонный цилиндр (Schwerbelastungskörper) весом ~12 650 тонн — он просел значительно сильнее нормы, но до сих пор стоит в берлинском районе Темпельхоф.",
            en: "Berlin's marshy soil could not bear the colossal weight. Engineers erected a real ~12,650-tonne concrete test cylinder (Schwerbelastungskörper) to measure subsidence — it sank far past permissible limits, and still stands today in Tempelhof."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/02-triumphbogen-model-15.jpg",
          tabLabel: { de: "Modell", ru: "Макет арки", en: "Arch Model" },
          caption: {
            de: "Modell von Speers Triumphbogen am südlichen Ende der Prachtachse zwischen Südbahnhof und Volkshalle.",
            ru: "Макет Триумфальной арки Шпеера на южном конце парадной оси между Южным вокзалом и Залом Народа.",
            en: "Scale model of Speer's Triumphal Arch positioned between South Station and the People's Hall."
          },
          source: { de: "Wikimedia Commons · Germania 15", ru: "Wikimedia Commons · Welthauptstadt germania 15", en: "Wikimedia Commons · Welthauptstadt germania 15" }
        },
        {
          type: "blueprint",
          blueprintKey: "triumphbogen",
          tabLabel: { de: "Schnitt & Bodentest", ru: "Чертёж и грунты", en: "Plate & Soil Test" },
          caption: {
            de: "Fassade des Bogens mit eingeschriebenem Pariser Triumphbogen sowie geotechnischer Schnitt durch den Schwerbelastungskörper.",
            ru: "Фасад арки с вписанной в свод парижской Триумфальной аркой и геотехнический разрез испытательного цилиндра Schwerbelastungskörper.",
            en: "Front elevation with the Paris Arc de Triomphe nested to scale alongside a geotechnical cutaway of the Schwerbelastungskörper cylinder."
          },
          source: { de: "Bauzeichnung · Maßstab 1:1800", ru: "Технический чертёж · Масштаб 1:1800", en: "Drafting plate · Scale 1:1800" }
        },
        {
          type: "image",
          src: "assets/02-arches-comparison.png",
          tabLabel: { de: "Bogenvergleich", ru: "Сравнение арок", en: "Arch Comparison" },
          caption: {
            de: "Maßstabsgenauer Vergleich zwischen dem geplanten Berliner Triumphbogen (117 m) und dem Pariser Arc de Triomphe (50 m).",
            ru: "Точное сравнение высоты и пропорций берлинской Триумфальной арки (117 м) и Триумфальной арки в Париже (50 м).",
            en: "Proportional height comparison between the projected Berlin Triumphal Arch (117 m) and the Arc de Triomphe in Paris (50 m)."
          },
          source: { de: "Wikimedia Commons · Arches Comparison", ru: "Wikimedia Commons · Arches Height Comparison", en: "Wikimedia Commons · Arches Height Comparison" }
        },
        {
          type: "image",
          src: "assets/02-schwerbelastungskoerper.jpg",
          tabLabel: { de: "Tempelhof", ru: "Цилиндр в Темпельхофе", en: "Tempelhof Cylinder" },
          caption: {
            de: "Der reale Betonzylinder Schwerbelastungskörper (~12 650 t), der bis heute im Berliner Bezirk Tempelhof steht.",
            ru: "Реальный испытательный бетонный цилиндр Schwerbelastungskörper (~12 650 т), сохранившийся в берлинском районе Темпельхоф.",
            en: "The actual ~12,650-tonne concrete Schwerbelastungskörper test cylinder still standing in Berlin-Tempelhof."
          },
          source: { de: "Wikimedia Commons · Belastungskörper", ru: "Wikimedia Commons · Berlin belastungskoerper", en: "Wikimedia Commons · Berlin belastungskoerper" }
        },
        {
          type: "image",
          src: "assets/02-triumphbogen-sketch.jpg",
          tabLabel: { de: "Skizze", ru: "Исходный эскиз", en: "Original Sketch" },
          caption: {
            de: "Frühe Entwurfsskizze des monumentalen Triumphbogens für die künftige Reichshauptstadt.",
            ru: "Ранний эскиз гигантской Триумфальной арки для будущей перестройки Берлина.",
            en: "Early ink sketch of the monumental Triumphal Arch prepared for the Berlin master plan."
          },
          source: { de: "Archivzeichnung · Wikimedia Commons", ru: "Архивный рисунок · Wikimedia Commons", en: "Archival drawing · Wikimedia Commons" }
        }
      ]
    },

    {
      id: "03",
      number: "03",
      roman: "III",
      thumb: "assets/archive/round-square.webp",
      defaultView: 3,
      statusKind: "unbuilt",
      shortTitle: { de: "Nord-Süd-Achse", ru: "Ось «Север — Юг»", en: "North–South Axis" },
      category: { de: "STÄDTEBAUACHSE", ru: "ГРАДОСТРОИТЕЛЬНАЯ ОСЬ", en: "URBAN AXIS" },
      title: {
        de: "Nord-Süd-Achse",
        ru: "Ось «Север — Юг»",
        en: "North–South Axis"
      },
      subtitle: {
        de: "Nord-Süd-Achse / Prachtallee",
        ru: "Nord-Süd-Achse / Prachtallee",
        en: "Nord-Süd-Achse / Prachtallee"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Gesamtlänge", ru: "Общая длина", en: "Total Length" },
          value: { de: "~40 km", ru: "~40 км", en: "~40 km" }
        },
        {
          label: { de: "Kernabschnitt", ru: "Центральный отрезок", en: "Central Core" },
          value: { de: "7 km", ru: "7 км", en: "7 km" }
        },
        {
          label: { de: "Breite Prachtallee", ru: "Ширина Prachtallee", en: "Avenue Width" },
          value: { de: "~120 m", ru: "~120 м", en: "~120 m" }
        },
        {
          label: { de: "Spree", ru: "Река Шпрее", en: "Spree River" },
          value: { de: "in Tunneln", ru: "в туннелях", en: "in tunnels" }
        }
      ],
      summary: {
        de: "Die rund 40 km lange Hauptprachtachse (samt 7 km langem und ~120 m breitem Kernabschnitt Prachtallee), für die ganze historische Stadtviertel abgerissen und die Spree teils in Tunnel verlegt werden sollten.",
        ru: "Главный парадный проспект длиной ~40 км (включая центральный 7-километровый отрезок Prachtallee шириной ~120 м), ради которого планировалось снести целые исторические кварталы, а реку Шпрее частично загнать в подземные туннели.",
        en: "The ~40 km ceremonial grand avenue (including a central 7 km, ~120 m wide Prachtallee), requiring the demolition of entire historic neighborhoods and rerouting stretches of the River Spree underground."
      },
      callouts: [
        {
          title: { de: "Randbebauung der Allee", ru: "Ансамбль вдоль аллеи", en: "Avenue Ensemble" },
          text: {
            de: "Entlang der Allee sollten Ministerien, Konzernzentralen und Paläste eine kilometerlange, geschlossene Natursteinfront bilden.",
            ru: "По краям аллеи должны были выстроиться министерства, штаб-квартиры концернов и дворцы, образуя непрерывный каменный коридор длиной в несколько километров.",
            en: "Ministries, corporate headquarters, and palaces were to line both sides, forming an unbroken stone corridor several kilometers long."
          }
        },
        {
          title: { de: "Breitenvergleich", ru: "Сравнение ширины", en: "Width Comparison" },
          text: {
            de: "Mit 120 m Breite wäre die Allee fast doppelt so breit wie die Pariser Champs-Élysées (~70 m), unterfahrbar durch Straßen-, Bahn- und Spreetunnel.",
            ru: "Профиль в 120 метров почти вдвое шире парижских Елисейских Полей (~70 м), а под мостовой планировались подземные авто-, ж/д туннели и перекрытые участки реки Шпрее.",
            en: "At 120 m wide it was nearly double the width of the Champs-Élysées (~70 m), carrying underground road, rail, and river tunnels beneath its pavement."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/03-axis-model-12.jpg",
          tabLabel: { de: "Modell der Allee", ru: "Макет проспекта", en: "Avenue Model" },
          caption: {
            de: "Perspektive der Nord-Süd-Achse im Modell: strenge neoklassizistische Ministerialbauten mit Blickachse zur Volkshalle.",
            ru: "Перспектива центральной оси «Север — Юг» на модели: плотная неоклассическая застройка министерств и дворцов с видом на купол Зала Народа.",
            en: "Model perspective down the North–South Axis lined with ministries and palaces terminating at the dome of the People's Hall."
          },
          source: { de: "Wikimedia Commons · Germania 12", ru: "Wikimedia Commons · Welthauptstadt germania 12", en: "Wikimedia Commons · Welthauptstadt germania 12" }
        },
        {
          type: "blueprint",
          blueprintKey: "axis",
          tabLabel: { de: "Profil & Querschnitt", ru: "Профиль и разрез", en: "Profile & Section" },
          caption: {
            de: "Übersicht des 7-km-Kerns Prachtallee sowie Querschnitt (120 m) mit unterirdischer Spree, Auto- und Bahntunneln.",
            ru: "План 7-километрового ядра Prachtallee и поперечный разрез проспекта шириной 120 м с подземными туннелями и участком реки Шпрее.",
            en: "Plan of the 7 km Prachtallee core and a 120 m cross-section revealing subterranean road, rail, and Spree river tunnels."
          },
          source: { de: "Bauzeichnung · Maßstab 1:1200", ru: "Технический чертёж · Масштаб 1:1200", en: "Drafting plate · Scale 1:1200" }
        },
        {
          type: "image",
          src: "assets/03-axis-model-05.jpg",
          tabLabel: { de: "Modellpanorama", ru: "Панорама модели", en: "Model Panorama" },
          caption: {
            de: "Steile Axialansicht zur Betonung der Fluchtlinie zwischen Triumphbogen und Große-Halle-Kuppel.",
            ru: "Вертикальный ракурс вдоль оси, подчёркивающий строгое осевое выравнивание Триумфальной арки и купола Зала Народа.",
            en: "Elevated axial view emphasizing the rigid geometric alignment of the Triumphal Arch and the People's Hall dome."
          },
          source: { de: "Wikimedia Commons · Germania 05", ru: "Wikimedia Commons · Welthauptstadt germania 05", en: "Wikimedia Commons · Welthauptstadt germania 05" }
        },
        {
          type: "image",
          src: "assets/archive/round-square.webp",
          tabLabel: { de: "Runder Platz", ru: "Круглая площадь", en: "Round Square" },
          caption: { de: "Modellfoto der Nord-Süd-Achse am Runden Platz. Planungsstand 1940.", ru: "Фотография макета оси Север — Юг в районе Круглой площади. Состояние проекта на 1940 год.", en: "Model photograph of the North–South Axis at the Round Square, showing the 1940 proposal." },
          source: "Archiv Jörn Düwel · Utopie Kulturforum",
          sourceUrl: "https://utopie-kulturforum.berlin/sammlung/die-dystopie-germania/"
        },
        {
          type: "image",
          src: "assets/03-spree-durchstich-1939.jpg",
          tabLabel: { de: "Abriss 1939", ru: "Снос 1939", en: "Demolition 1939" },
          caption: {
            de: "Archivaufnahme 1939: Abrissarbeiten und Spree-Durchstich am Königsplatz für die Vorbereitung der Nord-Süd-Achse.",
            ru: "Архивная фотография 1939 года: снос кварталов и прокладка нового русла Шпрее на площади Кёнигсплац для оси «Север — Юг».",
            en: "1939 archival photograph: demolition works and Spree river cut at Königsplatz preparing the North–South Axis."
          },
          source: { de: "Staatsarchiv Freiburg · 1939", ru: "Государственный архив Фрайбурга · 1939", en: "State Archives Freiburg · 1939" }
        }
      ]
    },

    {
      id: "04",
      number: "04",
      roman: "IV",
      thumb: "assets/04-grosser-platz-fuehrerpalast.jpg",
      statusKind: "unbuilt",
      shortTitle: { de: "Führerpalast", ru: "Дворец фюрера", en: "Führer Palace" },
      category: { de: "RESIDENZ & STAAT", ru: "РЕЗИДЕНЦИЯ И ВЛАСТЬ", en: "STATE RESIDENCE" },
      title: {
        de: "Führerpalast",
        ru: "Дворец фюрера",
        en: "Führer Palace"
      },
      subtitle: {
        de: "Residenz & Arbeitssitz am Großen Platz",
        ru: "Führerpalast",
        en: "Führerpalast"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Standort", ru: "Расположение", en: "Location" },
          value: { de: "Großer Platz", ru: "Großer Platz", en: "Großer Platz" }
        },
        {
          label: { de: "Nachbarn", ru: "Соседство", en: "Adjacent" },
          value: { de: "Halle & Reichstag", ru: "Зал Народа, Рейхстаг", en: "Hall & Reichstag" }
        },
        {
          label: { de: "Enfilade", ru: "Длина анфилады", en: "Enfilade Length" },
          value: { de: "~500 m", ru: "~500 м", en: "~500 m" }
        },
        {
          label: { de: "Speisesaal", ru: "Столовая", en: "Dining Hall" },
          value: { de: "Tausende Gäste", ru: "тысячи чел.", en: "thousands" }
        }
      ],
      summary: {
        de: "Neue persönliche Residenz und Arbeitsbereich Hitlers am Hauptplatz (Großer Platz) unmittelbar neben der Großen Halle und dem Reichstag.",
        ru: "Новая личная резиденция и рабочее пространство Гитлера на главной площади (Großer Platz) рядом с Залом Народа и Рейхстагом.",
        en: "Planned as Hitler's new personal residence and working complex on the main forum (Großer Platz), immediately beside the People's Hall and the Reichstag."
      },
      callouts: [
        {
          title: { de: "Anlagenkomposition", ru: "Композиция комплекса", en: "Complex Layout" },
          text: {
            de: "Entworfen als monumentales Ensemble mit weitläufigen Innenhöfen, Empfangssälen und einem Speisesaal für mehrere tausend Personen.",
            ru: "Комплекс задумывался как гигантский ансамбль с огромными внутренними дворами, приёмными залами и столовой на несколько тысяч человек.",
            en: "Conceived as a gigantic three-winged ensemble containing vast interior courtyards, grand reception halls, and a dining hall sized for several thousand guests."
          }
        },
        {
          title: { de: "Städtebauliche Rolle", ru: "Политический контекст", en: "Civic Setting" },
          text: {
            de: "Fassade und Paradebalkon sollten sich direkt zum Großen Platz öffnen und die Residenz mit Massenaufmärschen und Volkshalle verbinden.",
            ru: "Фасад и парадный балкон должны были выходить непосредственно на Большую площадь, связывая личную резиденцию с массовыми парадами и куполом Зала Народа.",
            en: "Its facade and ceremonial balcony were meant to face directly onto Großer Platz, linking the residence to mass parades and the towering dome of the People's Hall."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/04-grosser-platz-fuehrerpalast.jpg",
          tabLabel: { de: "Grafik Großer Platz", ru: "Графика площади", en: "Plaza Illustration" },
          caption: {
            de: "Rekonstruktion des Großen Platzes mit dem Führerpalast und der dahinter aufragenden Volkshalle.",
            ru: "Реконструкция Большой площади (Großer Platz) с Дворцом фюрера и доминирующим над ним Залом Народа.",
            en: "Illustration of Großer Platz showing the Führer Palace framed beside the soaring dome of the People's Hall."
          },
          source: { de: "Wikimedia Commons · Clio Berlin", ru: "Wikimedia Commons · Clio Berlin", en: "Wikimedia Commons · Clio Berlin" }
        },
        {
          type: "blueprint",
          blueprintKey: "fuehrerpalast",
          tabLabel: { de: "Plan & Fassade", ru: "План и фасад", en: "Plan & Facade" },
          caption: {
            de: "Dreiflügelige Grundrisszeichnung mit Innengarten, Ehrenhof, ~500 m langer Enfilade und Platzfassade.",
            ru: "Схема трёхкрылого комплекса с внутренним садом, почётным двором, парадной анфиладой залов (~500 м) и фасадом со стороны площади.",
            en: "Three-wing plan featuring the inner garden, court of honor, ~500 m processional enfilade, and square-facing elevation."
          },
          source: { de: "Bauzeichnung · Maßstab 1:2800", ru: "Технический чертёж · Масштаб 1:2800", en: "Drafting plate · Scale 1:2800" }
        },
        {
          type: "image",
          src: "assets/04-west-view-model-14.jpg",
          tabLabel: { de: "Westansicht Modell", ru: "Западный вид макета", en: "West Model View" },
          caption: {
            de: "Modellansicht vom westlichen Spreeufer: Größenverhältnis zwischen Kuppelbau und angrenzenden Palastflügeln.",
            ru: "Макет центральной части комплекса со стороны западного берега Шпрее: масштабное соотношение купола и прилегающих дворцовых корпусов.",
            en: "Scale model viewed from the west bank of the Spree illustrating the proportion between the dome and adjoining palace wings."
          },
          source: { de: "Wikimedia Commons · Germania 14", ru: "Wikimedia Commons · Welthauptstadt germania 14", en: "Wikimedia Commons · Welthauptstadt germania 14" }
        }
      ]
    },

    {
      id: "05",
      number: "05",
      roman: "V",
      thumb: "assets/05-plaza-model-02.jpg",
      statusKind: "unbuilt",
      shortTitle: { de: "OKW-Zentrale", ru: "Штаб вермахта (OKW)", en: "OKW HQ" },
      category: { de: "MILITÄRFÜHRUNG", ru: "ВОЕННОЕ УПРАВЛЕНИЕ", en: "MILITARY COMMAND" },
      title: {
        de: "Oberkommando der Wehrmacht",
        ru: "Здание Верховного командования вермахта",
        en: "Armed Forces High Command (OKW)"
      },
      subtitle: {
        de: "OKW · Monumentales Hauptquartier",
        ru: "Oberkommando der Wehrmacht (OKW)",
        en: "Oberkommando der Wehrmacht (OKW)"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Lage", ru: "Положение", en: "Position" },
          value: { de: "gegenüber Palast", ru: "напротив Дворца", en: "opposite Palace" }
        },
        {
          label: { de: "Platzkante", ru: "Граница площади", en: "Plaza Edge" },
          value: { de: "Großer Platz", ru: "Großer Platz", en: "Großer Platz" }
        },
        {
          label: { de: "Stil", ru: "Стиль", en: "Style" },
          value: { de: "Neoklassizismus", ru: "неоклассицизм", en: "neoclassical" }
        },
        {
          label: { de: "Zweck", ru: "Задача", en: "Purpose" },
          value: { de: "Zentralstab", ru: "единый штаб", en: "unified HQ" }
        }
      ],
      summary: {
        de: "Monumentales Hauptquartier der Streitkräfte gegenüber dem Führerpalast als begrenzender Bau der Westseite des Hauptplatzes.",
        ru: "Монументальная штаб-квартира армии, которая должна была располагаться напротив Дворца фюрера и формировать границу главной площади.",
        en: "A monumental military headquarters intended to stand directly across from the Führer Palace and frame the border of the main square."
      },
      callouts: [
        {
          title: { de: "Zentralisierung", ru: "Функция и централизация", en: "Centralized Command" },
          text: {
            de: "Im Gebäude sollten sämtliche Militärbehörden zusammengefasst werden, um die zentrale Führung der Wehrmacht zu vereinfachen.",
            ru: "Внутри планировалось объединить все военные ведомства, чтобы упростить централизованное управление вооружёнными силами.",
            en: "All branches and military departments were to be consolidated inside to streamline centralized command over the armed forces."
          }
        },
        {
          title: { de: "Architektonisches Gegenstück", ru: "Архитектурный диалог", en: "Architectural Counterpart" },
          text: {
            de: "Der strenge Steinblock sollte als architektonisches Gegengewicht zum Führerpalast den Großen Platz vor Volkshalle und Reichstag rahmen.",
            ru: "Здание OKW задумывалось как строгий каменный противовес Дворцу фюрера по другую сторону Großer Platz, замыкая осевой ансамбль перед Залом Народа и Рейхстагом.",
            en: "The austere stone block served as the architectural counterweight to the Führer Palace across Großer Platz, closing the ensemble facing the People's Hall and Reichstag."
          }
        }
      ],
      views: [
        {
          type: "blueprint",
          blueprintKey: "okw",
          tabLabel: { de: "Fassade & Gliederung", ru: "Фасад и зонирование", en: "Facade & Zoning" },
          caption: {
            de: "Monumentale Hauptfassade des OKW, Hofschema der vereinten Kommandostellen und Spiegelachse gegenüber dem Führerpalast.",
            ru: "Монументальный фасад здания OKW, схема внутренних дворов объединённых военных ведомств и его зеркальная позиция напротив Дворца фюрера.",
            en: "Monumental OKW elevation, internal courtyard plan uniting military branches, and mirrored relationship opposite the Führer Palace."
          },
          source: { de: "Bauzeichnung · Maßstab 1:2000", ru: "Технический чертёж · Масштаб 1:2000", en: "Drafting plate · Scale 1:2000" }
        },
        {
          type: "image",
          src: "assets/05-plaza-model-02.jpg",
          tabLabel: { de: "Platzmodell", ru: "Макет площади", en: "Plaza Model" },
          caption: {
            de: "Ausschnitt des Modells vom Großen Platz mit Volkshalle, Reichstag und den flankierenden Regierungs- und Militärbauten.",
            ru: "Фрагмент макета Большой площади (Großer Platz) с Залом Народа, зданием Рейхстага и фланкирующими правительственно-военными корпусами.",
            en: "Section of the Großer Platz model displaying the People's Hall, Reichstag, and flanking governmental and military blocks."
          },
          source: { de: "Wikimedia Commons · Germania 02", ru: "Wikimedia Commons · Welthauptstadt germania 02", en: "Wikimedia Commons · Welthauptstadt germania 02" }
        },
        {
          type: "image",
          src: "assets/05-model-plaza-06.jpg",
          tabLabel: { de: "Seitenansicht", ru: "Боковой ракурс", en: "Side Model View" },
          caption: {
            de: "Weiterer Blickwinkel des historischen Modells: Größenverhältnis der Großen Halle zu den angrenzenden Platzbauten und OKW-Flügeln.",
            ru: "Дополнительный ракурс исторического макета: соотношение Зала Народа с прилегающими корпусами площади и крылом OKW.",
            en: "Alternate angle of the scale model showing the proportion between the People's Hall and adjacent plaza blocks including the OKW wing."
          },
          source: { de: "Wikimedia Commons · Germania 06", ru: "Wikimedia Commons · Welthauptstadt germania 06", en: "Wikimedia Commons · Welthauptstadt germania 06" }
        }
      ]
    },

    {
      id: "06",
      number: "06",
      roman: "VI",
      thumb: "assets/06-south-axis-model-13.jpg",
      statusKind: "unbuilt",
      shortTitle: { de: "Südbahnhof", ru: "Южный вокзал", en: "South Station" },
      category: { de: "VERKEHRSKNOTEN", ru: "ТРАНСПОРТНЫЙ УЗЕЛ", en: "TRANSPORT HUB" },
      title: {
        de: "Südbahnhof",
        ru: "Южный вокзал",
        en: "South Station"
      },
      subtitle: {
        de: "Südlicher Fernbahnhof der Achse",
        ru: "Südbahnhof",
        en: "Südbahnhof"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Position", ru: "Позиция", en: "Position" },
          value: { de: "Südende der Achse", ru: "южный конец оси", en: "south end of axis" }
        },
        {
          label: { de: "Fassade", ru: "Облицовка", en: "Cladding" },
          value: { de: "Naturstein", ru: "натуральный камень", en: "natural stone" }
        },
        {
          label: { de: "Gleisanlage", ru: "Пути", en: "Tracks" },
          value: { de: "teils unter Tage", ru: "часть под землёй", en: "partly underground" }
        },
        {
          label: { de: "Blickachse", ru: "Осевой вид", en: "Sightline" },
          value: { de: "Triumphbogen", ru: "Триумфальная арка", en: "Triumphal Arch" }
        }
      ],
      summary: {
        de: "Gigantischer Verkehrsknoten am Südende der Prachtachse. Ausländische Delegationen und Reisende sollten hier ankommen, den weiten Vorplatz betreten und in der Ferne den Triumphbogen erblicken.",
        ru: "Гигантский транспортный узел на южном конце парадной оси. Предполагалось, что именно сюда будут прибывать иностранные делегации и туристы, чтобы сразу выйти на широкую площадь и увидеть вдали Триумфальную арку.",
        en: "A massive transport terminal anchoring the southern end of the ceremonial axis. Foreign delegations and visitors were to step directly out onto a vast forecourt framing the distant Triumphal Arch."
      },
      callouts: [
        {
          title: { de: "Architektonisches Bild", ru: "Архитектурный образ", en: "Architectural Character" },
          text: {
            de: "Die Fassade sollte mit Naturstein verkleidet und durch gewaltige Bogenportale gegliedert werden, die den monumentalen Auftakt der Hauptstadt markierten.",
            ru: "Фасад вокзала должен был быть облицован камнем и украшен огромными арочными порталами, задающими монументальный входной ритм «Столицы мира».",
            en: "The facade was to be clad in natural stone and punctuated by colossal arched portals setting the monumental entry rhythm of the capital."
          }
        },
        {
          title: { de: "Bahntechnik", ru: "Инженерное решение", en: "Engineering Solution" },
          text: {
            de: "Ein wesentlicher Teil der Gleise sollte unter die Erde verlegt werden, um das Stadtzentrum von offenen Dämmen und Viadukten zu befreien.",
            ru: "Значительную часть железнодорожных путей планировалось укрыть под землёй, чтобы избавить центр столицы от открытых эстакад и насыпей.",
            en: "Much of the trackage was planned to be tucked underground so the city center could be cleared of elevated viaducts and rail embankments."
          }
        }
      ],
      views: [
        {
          type: "blueprint",
          blueprintKey: "suedbahnhof",
          tabLabel: { de: "Fassade & Schnitt", ru: "Фасад и разрез", en: "Facade & Section" },
          caption: {
            de: "Steinfassade mit riesigen Bogenportalen sowie Längsschnitt mit überdeckten Tiefgleisen und Sichtachse zum Triumphbogen.",
            ru: "Каменный фасад с гигантскими арочными порталами и продольный разрез с укрытыми подземными путями и линией обзора к Триумфальной арке.",
            en: "Stone facade with towering arched portals and a longitudinal section illustrating covered underground tracks and the sightline toward the Arch."
          },
          source: { de: "Bauzeichnung · Maßstab 1:2000", ru: "Технический чертёж · Масштаб 1:2000", en: "Drafting plate · Scale 1:2000" }
        },
        {
          type: "image",
          src: "assets/06-south-axis-model-13.jpg",
          tabLabel: { de: "Südachse (Modell)", ru: "Южная ось (макет)", en: "South Axis Model" },
          caption: {
            de: "Südabschnitt des Achsenmodells: Annäherung vom Südbahnhof über den Triumphbogen zur Kuppel der Großen Halle.",
            ru: "Южный участок макета оси «Север — Юг»: перспектива подхода от Южного вокзала через Триумфальную арку к куполу Зала Народа.",
            en: "Southern segment of the model axis showing the ceremonial approach from South Station through the Triumphal Arch toward the dome."
          },
          source: { de: "Wikimedia Commons · Germania 13", ru: "Wikimedia Commons · Welthauptstadt germania 13", en: "Wikimedia Commons · Welthauptstadt germania 13" }
        }
      ]
    },

    {
      id: "07",
      number: "07",
      roman: "VII",
      thumb: "assets/07-nordbahnhof-basin-08.jpg",
      statusKind: "unbuilt",
      shortTitle: { de: "Nordbahnhof", ru: "Северный вокзал", en: "North Station" },
      category: { de: "BAHN & PANORAMA", ru: "ТРАНСПОРТ И ПАНОРАМА", en: "RAIL & PANORAMA" },
      title: {
        de: "Nordbahnhof",
        ru: "Северный вокзал",
        en: "North Station"
      },
      subtitle: {
        de: "Nördlicher Spiegelbau & Wasserbecken",
        ru: "Nordbahnhof",
        en: "Nordbahnhof"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Position", ru: "Позиция", en: "Position" },
          value: { de: "Nordende der Achse", ru: "северный конец оси", en: "north end of axis" }
        },
        {
          label: { de: "Spiegelbecken", ru: "Бассейн перед ним", en: "Reflecting Basin" },
          value: { de: "~1200 × 400 m", ru: "~1200 × 400 м", en: "~1200 × 400 m" }
        },
        {
          label: { de: "Innenstadtgleise", ru: "Ж/д пути в центре", en: "Central Tracks" },
          value: { de: "vollständiger Abbau", ru: "вывод под землю", en: "routed underground" }
        },
        {
          label: { de: "Wirkung", ru: "Композиция", en: "Effect" },
          value: { de: "Kuppelspiegelung", ru: "зеркало купола", en: "dome reflection" }
        }
      ],
      summary: {
        de: "Spiegelbildliches Pendant am entgegengesetzten Ende der Zentralachse. Teil einer umfassenden Neuordnung des Berliner Bahnnetzes mit vollständiger Verlegung der Hochgleise aus der Innenstadt.",
        ru: "Зеркальный проект на противоположном конце центральной оси. Вокзал должен был стать частью масштабного переустройства железнодорожной сети Берлина с полным выводом надземных путей из центра города.",
        en: "The mirror counterpart at the opposite end of the central axis, anchoring a sweeping overhaul of Berlin's rail network that would remove all elevated lines from the city center."
      },
      callouts: [
        {
          title: { de: "Künstliches Spiegelbecken", ru: "Отражающий бассейн", en: "Reflecting Basin" },
          text: {
            de: "Vor dem Bahnhof war ein großes künstliches Wasserbecken geplant, in dem sich die gewaltige Silhouette der Volkshalle spiegeln sollte.",
            ru: "Перед ним проектировался большой искусственный бассейн (пруд), в котором должна была отражаться грандиозная панорама Зала Народа.",
            en: "A massive artificial reflecting basin was planned directly in front of the station to mirror the monumental panorama of the People's Hall."
          }
        },
        {
          title: { de: "Bahnreform", ru: "Транспортная реформа", en: "Rail Network Reform" },
          text: {
            de: "Nord- und Südbahnhof sollten die alten Kopfbahnhöfe ersetzen und das historische Zentrum von offenen Bahntrassen befreien.",
            ru: "Северный и Южный вокзалы должны были заменить старые тупиковые вокзалы Берлина и разгрузить исторический центр от открытых железных дорог.",
            en: "Together, North and South Stations were to replace Berlin's older terminus stations and clear open rail yards from the historic core."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/07-nordbahnhof-basin-08.jpg",
          tabLabel: { de: "Modell & Becken", ru: "Макет и бассейн", en: "Model & Basin" },
          caption: {
            de: "Modellausschnitt des Nordbahnhofs mit dem langgestreckten künstlichen Wasserbecken.",
            ru: "Фрагмент макета Северного вокзала (Nordbahnhof) и примыкающего к нему длинного искусственного бассейна.",
            en: "Model detail showing North Station (Nordbahnhof) bordering the long artificial reflecting basin."
          },
          source: { de: "Wikimedia Commons · Germania 08", ru: "Wikimedia Commons · Welthauptstadt germania 08", en: "Wikimedia Commons · Welthauptstadt germania 08" }
        },
        {
          type: "blueprint",
          blueprintKey: "nordbahnhof",
          tabLabel: { de: "Schnitt & Spiegelung", ru: "Разрез и отражение", en: "Section & Reflection" },
          caption: {
            de: "Längsschnitt vom Nordbahnhof über das Wasserbecken zur Großen Halle mit optischer Spiegelachse.",
            ru: "Продольный разрез от Северного вокзала через искусственный бассейн к Залу Народа с оптической схемой отражения купола в воде.",
            en: "Longitudinal section from North Station across the basin to the People's Hall depicting the reflected dome geometry."
          },
          source: { de: "Bauzeichnung · Maßstab 1:5000", ru: "Технический чертёж · Масштаб 1:5000", en: "Drafting plate · Scale 1:5000" }
        },
        {
          type: "image",
          src: "assets/07-volkshalle-basin-07.jpg",
          tabLabel: { de: "Kuppel am Wasser", ru: "Вид на купол у воды", en: "Dome Over Basin" },
          caption: {
            de: "Modellpanorama über die Wasserfläche: die monumentale Kuppel der Volkshalle über dem Ufer des Beckens.",
            ru: "Панорама модели со стороны водного зеркала: гигантский масштаб купола Зала Народа над береговой линией бассейна.",
            en: "Model panorama across the water basin highlighting the immense scale of the People's Hall dome above the shoreline."
          },
          source: { de: "Wikimedia Commons · Germania 07", ru: "Wikimedia Commons · Welthauptstadt germania 07", en: "Wikimedia Commons · Welthauptstadt germania 07" }
        },
        {
          type: "image",
          src: "assets/07-basin-axis-09.jpg",
          tabLabel: { de: "Achse am Becken", ru: "Ось над бассейном", en: "Basin Axis View" },
          caption: {
            de: "Axiale Sicht entlang des künstlichen Spiegelbeckens vom Nordbahnhof direkt auf die Fassade der Volkshalle.",
            ru: "Осевой вид вдоль искусственного зеркального бассейна от Северного вокзала прямо на купол Зала Народа.",
            en: "Axial view down the artificial reflecting basin from North Station directly toward the facade of the People's Hall."
          },
          source: { de: "Wikimedia Commons · Germania 09", ru: "Wikimedia Commons · Welthauptstadt germania 09", en: "Wikimedia Commons · Welthauptstadt germania 09" }
        }
      ]
    },

    {
      id: "08",
      number: "08",
      roman: "VIII",
      thumb: "assets/08-olympiastadion-1936.jpg",
      defaultView: 3,
      statusKind: "partial",
      shortTitle: { de: "Stadionanlagen", ru: "Стадионы и кластер", en: "Stadiums" },
      category: { de: "SPORT & MASSENARENEN", ru: "СПОРТ И МАССОВЫЕ АРЕНЫ", en: "SPORTS & ARENAS" },
      title: {
        de: "Olympiastadion & „Deutsches Stadion“",
        ru: "Новый комплекс Олимпийского стадиона и «Немецкий стадион»",
        en: "Olympic Stadium Complex & German Stadium"
      },
      subtitle: {
        de: "Olympiastadion (1936) & Deutsches Stadion",
        ru: "Olympiastadion & Deutsches Stadion",
        en: "Olympiastadion & Deutsches Stadion"
      },
      status: {
        de: "OLYMPIASTADION ERHALTEN",
        ru: "ОЛИМПИЙСКИЙ СУЩЕСТВУЕТ",
        en: "OLYMPIC ARENA EXTANT"
      },
      metrics: [
        {
          label: { de: "Olympiastadion (1936)", ru: "Олимпийский (1936)", en: "Olympic (1936)" },
          value: { de: "~100 000 Plätze", ru: "~100 000 мест", en: "~100,000 seats" }
        },
        {
          label: { de: "Deutsches Stadion", ru: "«Немецкий стадион»", en: "German Stadium" },
          value: { de: "~400 000 Plätze", ru: "~400 000 мест", en: "~400,000 seats" }
        },
        {
          label: { de: "Hufeisenmaße", ru: "Размеры подковы", en: "Horseshoe Size" },
          value: { de: "540 × 445 m", ru: "540 × 445 м", en: "540 × 445 m" }
        },
        {
          label: { de: "Tribünenhöhe", ru: "Высота трибун", en: "Wall Height" },
          value: { de: "bis 90 m", ru: "до 90 м", en: "up to 90 m" }
        }
      ],
      summary: {
        de: "Obwohl das Olympiastadion von 1936 bereits bestand, waren seine Erweiterung sowie der Bau neuer gigantischer Arenen in Berlin und Nürnberg geplant.",
        ru: "Несмотря на то что Олимпийский стадион 1936 года уже существовал, планировалось его расширение, а также возведение в Берлине и Нюрнберге новых гигантских спортивных арен.",
        en: "Even though the 1936 Olympic Stadium already existed, plans called for expanding it and building new colossal sports arenas in both Berlin and Nuremberg."
      },
      callouts: [
        {
          title: { de: "Sport- & Ausstellungsbezirk", ru: "Спортивно-выставочный кластер", en: "Sports & Exhibition Cluster" },
          text: {
            de: "Der Hauptstadtplan sah einen geschlossenen Sport- und Ausstellungspark für politische und sportliche Großveranstaltungen vor.",
            ru: "В столичном плане предусматривалось создание целого спортивно-выставочного кластера для массовых политических и спортивных мероприятий.",
            en: "The capital master plan envisioned an entire sports and exhibition district dedicated to mass political rallies and athletic events."
          }
        },
        {
          title: { de: "Ausmaß des Deutschen Stadions", ru: "Масштаб «Немецкого стадиона»", en: "Scale of the German Stadium" },
          text: {
            de: "Die hufeisenförmige Arena (in Nürnberg wurde die Baugrube begonnen, dann kriegsbedingt gestoppt) war für rund 400 000 Zuschauer bei bis zu 90 m Höhe vorgesehen.",
            ru: "Проект арены в виде гигантской подковы (в Нюрнберге начался котлован, но стройку остановила война) был рассчитан примерно на 400 000 зрителей при высоте стен до 90 метров.",
            en: "The gigantic horseshoe-shaped arena (excavation began in Nuremberg before war halted work) was designed for roughly 400,000 spectators with walls rising up to 90 meters."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/08-deutsches-stadion-model.jpg",
          tabLabel: { de: "Vergleich: Nürnberg", ru: "Сравнение: Нюрнберг", en: "Comparison: Nuremberg" },
          caption: {
            de: "Arbeiten am Projekt Deutsches Stadion in Nürnberg, März 1938. Die Aufnahme dient dem Vergleich mit dem Berliner Olympiastadion.",
            ru: "Работы по проекту «Немецкого стадиона» в Нюрнберге, март 1938 года. Снимок приведён для сравнения с берлинским Олимпийским стадионом.",
            en: "Work on the German Stadium project in Nuremberg, March 1938. The image is included for comparison with Berlin’s Olympic Stadium."
          },
          source: "Bundesarchiv · Bild 183-2004-1103-501",
          sourceUrl: "https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-2004-1103-501,_N%C3%BCrnberg,_deutsches_Stadion,_Hitler.jpg"
        },
        {
          type: "blueprint",
          blueprintKey: "stadiums",
          tabLabel: { de: "Grundrissvergleich", ru: "Сравнение планов", en: "Plan Comparison" },
          caption: {
            de: "Grundrisse im gleichen Maßstab: das bestehende Olympiastadion 1936 (~100 Tsd. Plätze) und das Deutsche Stadion (~400 Tsd. Plätze).",
            ru: "Сравнение планов в едином масштабе: существующий Олимпийский стадион 1936 года (~100 тыс. мест) и проект «Немецкого стадиона» (~400 тыс. мест).",
            en: "Equal-scale plan comparison between the 1936 Olympic Stadium (~100,000 seats) and the projected German Stadium (~400,000 seats)."
          },
          source: { de: "Bauzeichnung · Maßstab 1:5500", ru: "Технический чертёж · Масштаб 1:5500", en: "Drafting plate · Scale 1:5500" }
        },
        {
          type: "image",
          src: "assets/08-reichssportfeld-map.jpg",
          tabLabel: { de: "Karte Reichssportfeld", ru: "Карта Reichssportfeld", en: "Reichssportfeld Map" },
          caption: {
            de: "Historischer Lageplan des Berliner Reichssportfeldes von 1936 als Ausgangspunkt der Erweiterungspläne.",
            ru: "Историческая карта берлинского олимпийского комплекса 1936 года (Reichssportfeld), на базе которого планировалось дальнейшее расширение.",
            en: "Historic map of the 1936 Berlin Olympic complex (Reichssportfeld) slated for further expansion."
          },
          source: { de: "Wikimedia Commons · Reichssportfeld 1936", ru: "Wikimedia Commons · 1936 Reichssportfeld", en: "Wikimedia Commons · 1936 Reichssportfeld" }
        },
        {
          type: "image",
          src: "assets/08-olympiastadion-1936.jpg",
          tabLabel: { de: "Olympiastadion 1936", ru: "Олимпийский стадион 1936", en: "Olympic Stadium 1936" },
          caption: {
            de: "Archivaufnahme des erbauten Berliner Olympiastadions während der Spiele 1936.",
            ru: "Архивная фотография построенного Олимпийского стадиона в Берлине во время Игр 1936 года.",
            en: "Archival photograph of Berlin's built Olympic Stadium during the 1936 Games."
          },
          source: "Bundesarchiv · B 145 Bild-P017184",
          sourceUrl: "https://www.bild.bundesarchiv.de/dba/de/search/?query=B+145+Bild-P017184"
        }
      ]
    },

    {
      id: "09",
      number: "09",
      roman: "IX",
      thumb: "assets/archive/wehrtechnik-model.webp",
      defaultView: 1,
      statusKind: "unbuilt",
      shortTitle: { de: "Hochschulstadt", ru: "Университетский городок", en: "University City" },
      category: { de: "WISSENSCHAFT & LEHRE", ru: "НАУКА И ОБРАЗОВАНИЕ", en: "SCIENCE & EDUCATION" },
      title: {
        de: "Hochschulstadt",
        ru: "Университетский городок",
        en: "University City"
      },
      subtitle: {
        de: "Hochschulstadt im Grunewald",
        ru: "Hochschulstadt (Grunewald)",
        en: "Hochschulstadt (Grunewald)"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Bezirk", ru: "Район", en: "District" },
          value: { de: "Grunewald", ru: "Грюневальд", en: "Grunewald" }
        },
        {
          label: { de: "Konzept", ru: "Замысел", en: "Concept" },
          value: { de: "Ersatz der Fakultäten", ru: "замена факультетов", en: "consolidated campus" }
        },
        {
          label: { de: "Stil", ru: "Стиль", en: "Style" },
          value: { de: "Neoklassizismus", ru: "неоклассицизм", en: "neoclassical" }
        },
        {
          label: { de: "Begonnener Bau", ru: "Начатый корпус", en: "Begun Structure" },
          value: { de: "Wehrtechn. Fak.", ru: "Wehrtechnische Fak.", en: "Wehrtechnische Fak." }
        }
      ],
      summary: {
        de: "Ein großes Wissenschafts- und Bildungszentrum am Stadtrand im Grunewald als Ersatz für die verstreuten Fakultäten im Zentrum Berlins.",
        ru: "Масштабный научный и образовательный центр, который планировали построить на окраине (в районе Грюневальд) как замену разрозненным факультетам в центре города.",
        en: "A sweeping scientific and educational center planned on the western outskirts in Grunewald to replace scattered university faculties in central Berlin."
      },
      callouts: [
        {
          title: { de: "Aufbau des Campus", ru: "Состав кампуса", en: "Campus Elements" },
          text: {
            de: "Der Entwurf umfasste monumentale Lehrbauten, Bibliotheken, Laboratorien und Wohnheime in streng neoklassizistischer Formensprache entlang einer axialen Parkallee.",
            ru: "Проект включал монументальные учебные корпуса, библиотеки, лаборатории и кампусы в строгом неоклассическом стиле, объединённые вдоль осевой парковой аллеи.",
            en: "The scheme featured monumental lecture halls, libraries, laboratories, and residential campuses in austere neoclassical style aligned along a central park avenue."
          }
        },
        {
          title: { de: "Spur im heutigen Berlin", ru: "След в современном Берлине", en: "Trace in Modern Berlin" },
          text: {
            de: "Einziger begonnener Bau war die Wehrtechnische Fakultät — ihr Rohbau wurde nach dem Krieg mit Trümmern überschüttet und bildete den heutigen Teufelsberg.",
            ru: "Единственным начатым зданием комплекса стал корпус военно-технического факультета (Wehrtechnische Fakultät) — после войны его недостроенную коробку засыпали руинами, образовав холм Тойфельсберг.",
            en: "The only structure ever started was the Defense Technology Faculty (Wehrtechnische Fakultät) — buried under wartime rubble after 1945, it became the base of today's Teufelsberg hill."
          }
        }
      ],
      views: [
        {
          type: "blueprint",
          blueprintKey: "hochschulstadt",
          tabLabel: { de: "Campusplan", ru: "План кампуса", en: "Campus Plan" },
          caption: {
            de: "Lageplan der Hochschulstadt im Grunewald mit Bibliothek, Laboratorien, Wohnheimen, Regelfassade und Wehrtechnischer Fakultät.",
            ru: "Схема университетского городка Hochschulstadt в Грюневальде с библиотекой, лабораториями, общежитиями, фасадом и выделенным корпусом Wehrtechnische Fakultät.",
            en: "Campus plan of Hochschulstadt in Grunewald indicating the library, labs, dormitories, typical elevation, and Wehrtechnische Fakultät."
          },
          source: { de: "Bauzeichnung · Maßstab 1:4500", ru: "Технический чертёж · Масштаб 1:4500", en: "Drafting plate · Scale 1:4500" }
        },
        {
          type: "image",
          src: "assets/archive/wehrtechnik-model.webp",
          tabLabel: { de: "Modell der Fakultät", ru: "Макет факультета", en: "Faculty model" },
          caption: { de: "Modellaufnahme der Wehrtechnischen Fakultät nach dem Entwurf von Hans Malwitz, 1938.", ru: "Фотография макета военно-технического факультета по проекту Ганса Мальвица, 1938 год.", en: "Photograph of the model of Hans Malwitz’s military technology faculty, 1938." },
          source: "Landesarchiv Berlin · Nr. 143",
          sourceUrl: "https://www2.hu-berlin.de/architekturen-der-wissenschaft/"
        },
        {
          type: "image",
          src: "assets/09-teufelsberg-grunewald.jpg",
          tabLabel: { de: "Teufelsberg heute", ru: "Тойфельсберг сегодня", en: "Teufelsberg Today" },
          caption: {
            de: "Blick über den Grunewald und den Teufelsberg — unter dem Trümmerberg liegt der unvollendete Rohbau der Wehrtechnischen Fakultät begraben.",
            ru: "Вид на Грюневальд и холм Тойфельсберг — под ним погребён недостроенный корпус военно-технического факультета (Wehrtechnische Fakultät).",
            en: "View over Grunewald and Teufelsberg hill, under which the unfinished shell of the Wehrtechnische Fakultät lies buried."
          },
          source: { de: "Wikimedia Commons · View Berlin Teufelsberg", ru: "Wikimedia Commons · View Berlin Teufelsberg", en: "Wikimedia Commons · View Berlin Teufelsberg" }
        }
      ]
    },

    {
      id: "10",
      number: "10",
      roman: "X",
      thumb: "assets/10-berliner-ring-a10.png",
      defaultView: 1,
      statusKind: "unbuilt",
      shortTitle: { de: "Platz & Autobahnring", ru: "Площадь и автобаны", en: "Square & Ring" },
      category: { de: "INFRASTRUKTUR & FORUM", ru: "ИНФРАСТРУКТУРА И ФОРУМ", en: "INFRASTRUCTURE & FORUM" },
      title: {
        de: "Autobahnring & Großer Platz",
        ru: "Кольцевые автобаны и Большая площадь",
        en: "Ring Autobahn & Great Square"
      },
      subtitle: {
        de: "Großer Platz & Berliner Autobahnring",
        ru: "Großer Platz & Berliner Autobahnring",
        en: "Großer Platz & Berliner Autobahnring"
      },
      status: { de: "NICHT ERBAUT", ru: "НЕ ПОСТРОЕНО", en: "UNBUILT" },
      metrics: [
        {
          label: { de: "Platzfläche", ru: "Площадь форума", en: "Forum Area" },
          value: { de: "~350 000 m²", ru: "~350 000 м²", en: "~350,000 m²" }
        },
        {
          label: { de: "Kapazität", ru: "Вместимость", en: "Capacity" },
          value: { de: "bis ~1 Mio. Pers.", ru: "до ~1 млн чел.", en: "up to ~1 million" }
        },
        {
          label: { de: "Innenstadt", ru: "Разгрузка центра", en: "Downtown Relief" },
          value: { de: "Tieftunnelsystem", ru: "подземные туннели", en: "sub-level tunnels" }
        },
        {
          label: { de: "Stadtrand", ru: "Периметр города", en: "Perimeter" },
          value: { de: "Autobahnring", ru: "кольцо автобанов", en: "ring autobahn" }
        }
      ],
      summary: {
        de: "Der rund 350 000 m² große Große Platz sollte zum zentralen Aufmarschort für fast eine Million Menschen werden.",
        ru: "Großer Platz площадью ~350 000 м² должна была стать главным местом для парадов, рассчитанным почти на миллион человек.",
        en: "Covering roughly 350,000 m², Großer Platz was designed to serve as the main parade ground for nearly one million people."
      },
      callouts: [
        {
          title: { de: "Unterirdische Verkehrsführung", ru: "Подземная логистика", en: "Subterranean Logistics" },
          text: {
            de: "Zur Entlastung des Zentrums war ein mehrstöckiges System unterirdischer Straßen- und Bahntunnel direkt unter den Paradeflächen geplant.",
            ru: "Для разгрузки центра планировалось проложить многоуровневую систему подземных автомобильных и железнодорожных туннелей прямо под парадными площадями.",
            en: "To relieve the center, a multi-level system of underground road and rail tunnels was planned directly beneath the ceremonial squares."
          }
        },
        {
          title: { de: "Geschlossener Autobahnring", ru: "Кольцевой автобан", en: "Closed Ring Autobahn" },
          text: {
            de: "Um die Hauptstadt sollte ein vollständig geschlossener Schnellstraßenring entstehen (in der Nachkriegszeit als BAB A10 Berliner Ring ausgebaut).",
            ru: "Вокруг «Столицы мира» проектировалось полностью замкнутое скоростное кольцо автобанов (современная трасса A10 Berliner Ring стала его послевоенным развитием).",
            en: "A fully enclosed expressway ring was planned around the capital, later completed decades afterward as the modern BAB A10 Berliner Ring."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/10-grosser-platz-model-11.jpg",
          tabLabel: { de: "Modell Großer Platz", ru: "Макет площади", en: "Plaza Model" },
          caption: {
            de: "Der Große Platz im Modell zwischen Volkshalle, Reichstag und Brandenburger Tor.",
            ru: "Большая площадь (Großer Platz) на модели между Залом Народа, Рейхстагом и Бранденбургскими воротами.",
            en: "Großer Platz in the scale model situated between the People's Hall, Reichstag, and Brandenburg Gate."
          },
          source: { de: "Wikimedia Commons · Germania 11", ru: "Wikimedia Commons · Welthauptstadt germania 11", en: "Wikimedia Commons · Welthauptstadt germania 11" }
        },
        {
          type: "blueprint",
          blueprintKey: "grosser_platz_ring",
          tabLabel: { de: "Platz, Tunnel & Ring", ru: "План, туннели и кольцо", en: "Plan, Tunnels & Ring" },
          caption: {
            de: "Grundriss des Großen Platzes (~350 000 m²), Schnitt der mehrstöckigen Tieftunnel und Schema des geschlossenen Autobahnrings.",
            ru: "План форума Großer Platz (~350 000 м²), разрез многоуровневых подземных туннелей и схема замкнутого кольца автобанов вокруг Берлина.",
            en: "Plan of the ~350,000 m² Großer Platz forum, multi-level tunnel cutaway, and closed ring autobahn diagram."
          },
          source: { de: "Bauzeichnung · Infrastrukturschema", ru: "Технический чертёж · Инфраструктурная схема", en: "Drafting plate · Infrastructure schematic" }
        },
        {
          type: "image",
          src: "assets/10-berliner-ring-a10.png",
          tabLabel: { de: "Heutiger Ring A10", ru: "Современное кольцо A10", en: "Modern Ring A10" },
          caption: {
            de: "Karte der heutigen Bundesautobahn 10 (Berliner Ring), die erst Jahrzehnte später vollständig geschlossen wurde.",
            ru: "Карта современного берлинского кольца автобанов Bundesautobahn 10 (Berliner Ring), замкнутого десятилетиями позже.",
            en: "Map of the modern Bundesautobahn 10 (Berliner Ring), closed completely decades after the war."
          },
          source: { de: "Wikimedia Commons · Berlin BAB 10", ru: "Wikimedia Commons · Berlin BAB 10", en: "Wikimedia Commons · Berlin BAB 10" }
        }
      ]
    },

    {
      id: "11",
      number: "11",
      roman: "XI",
      thumb: "assets/11-neue-reichskanzlei.jpg",
      statusKind: "partial",
      shortTitle: { de: "Verwirklichte Teile", ru: "Что реализовано", en: "Realized Parts" },
      category: { de: "BILANZ & BESTAND", ru: "ИТОГИ И РЕАЛИИ", en: "OUTCOME & LEGACY" },
      title: {
        de: "Bis 1945 verwirklichte Teile",
        ru: "Что успели реализовать до конца войны",
        en: "What Was Realized Before 1945"
      },
      subtitle: {
        de: "Ausgeführte Fragmente des Gesamtplans (1937–1945)",
        ru: "Осуществлённые фрагменты плана (1937–1945)",
        en: "Executed Fragments of the Plan (1937–1945)"
      },
      status: {
        de: "TEILWEISE REALISIERT",
        ru: "ЧАСТИЧНО РЕАЛИЗОВАНО",
        en: "PARTIALLY REALIZED"
      },
      metrics: [
        {
          label: { de: "Ost-West-Achse", ru: "Ось В—З", en: "East–West Axis" },
          value: { de: "Str. des 17. Juni", ru: "ул. 17 Июня", en: "17 June Street" }
        },
        {
          label: { de: "Siegessäule", ru: "Колонна Победы", en: "Victory Column" },
          value: { de: "versetzt", ru: "перенесена", en: "relocated" }
        },
        {
          label: { de: "Reichskanzlei", ru: "Рейхсканцелярия", en: "Chancellery" },
          value: { de: "zerstört 1945", ru: "снесена в 1945", en: "razed 1945" }
        },
        {
          label: { de: "Testzylinder", ru: "Цилиндр (грунт)", en: "Test Cylinder" },
          value: { de: "noch erhalten", ru: "стоит до сих пор", en: "still stands" }
        }
      ],
      summary: {
        de: "Von dem gesamten Plan wurde bis Kriegsende nur ein kleiner Bruchteil umgesetzt: Abschnitte der Ost-West-Achse (heutige Straße des 17. Juni) wurden verbreitert, die Siegessäule an ihren heutigen Standort versetzt, die Neue Reichskanzlei errichtet (1945 zerstört) und jener Betonzylinder für den Bodentest gegossen.",
        ru: "Из всего этого грандиозного плана до конца войны успели реализовать лишь малую часть: расширили некоторые участки оси «Восток — Запад» (современная улица 17 Июня), перенесли Колонну Победы на её нынешнее место, построили Новую рейхсканцелярию (разрушенную в 1945 году) и тот самый бетонный испытательный цилиндр для проверки грунта.",
        en: "Of the entire vast plan, only a tiny fraction was realized before the war ended: segments of the East–West Axis (today's Straße des 17. Juni) were widened, the Victory Column was moved to its current plaza, the New Reich Chancellery was built (destroyed in 1945), and the concrete soil-test cylinder was cast in Tempelhof."
      },
      callouts: [
        {
          title: { de: "Warum der Plan stoppte", ru: "Почему остановились", en: "Why Work Stopped" },
          text: {
            de: "Schwierigkeiten des sumpfigen Berliner Untergrunds und die Eskalation des Zweiten Weltkriegs führten 1943 zur offiziellen Einstellung der meisten Arbeiten.",
            ru: "Инженерные сложности болотистых грунтов Берлина и резкая эскалация Второй мировой войны привели к официальной остановке большинства работ в 1943 году.",
            en: "Geotechnical problems with Berlin's marshy soils and the escalating demands of World War II led to the official suspension of most construction in 1943."
          }
        },
        {
          title: { de: "Erhaltene Spuren", ru: "Материальные следы", en: "Surviving Traces" },
          text: {
            de: "Heute erinnern die Breite der Straße des 17. Juni mit den Speer-Leuchten, der Große Stern mit der Siegessäule sowie der massive Betonzylinder in Tempelhof an die Größenordnung des Projekts.",
            ru: "Сегодня о масштабах замысла напоминают ширина улицы 17 Июня с фонарями Шпеера, площадь Большая Звезда с Колонной Победы и массивный бетонный цилиндр в районе Темпельхоф.",
            en: "Today the width of Straße des 17. Juni with Speer's lamps, the Großer Stern roundabout with the Victory Column, and the massive concrete cylinder in Tempelhof remain visible reminders of its scale."
          }
        }
      ],
      views: [
        {
          type: "image",
          src: "assets/11-neue-reichskanzlei.jpg",
          tabLabel: { de: "Neue Reichskanzlei", ru: "Новая рейхсканцелярия", en: "New Chancellery" },
          caption: {
            de: "Die 1939 fertiggestellte Neue Reichskanzlei — einer der wenigen realisierten Großbauten, 1945 zerstört.",
            ru: "Построенная в 1939 году Новая рейхсканцелярия (Neue Reichskanzlei) — одно из немногих крупных зданий проекта, разрушенное в 1945 году.",
            en: "The New Reich Chancellery completed in 1939 — one of the few major realized buildings, destroyed in 1945."
          },
          source: { de: "Bundesarchiv Bild 146-1988-045-28", ru: "Bundesarchiv Bild 146-1988-045-28", en: "Bundesarchiv Bild 146-1988-045-28" }
        },
        {
          type: "blueprint",
          blueprintKey: "realized",
          tabLabel: { de: "Plan vs. Bestand", ru: "План vs. Факт", en: "Plan vs. Reality" },
          caption: {
            de: "Gegenüberstellung der vier realisierten Elemente (1937–1945) mit der ungebauten Nord-Süd-Achse und den Großprojekten.",
            ru: "Сопоставление четырёх реально осуществлённых элементов плана (1937–1945) с нереализованной осью «Север — Юг» и гигантскими сооружениями.",
            en: "Comparison of the four actually executed elements (1937–1945) against the unbuilt North–South Axis and monumental structures."
          },
          source: { de: "Analytische Tafel · Bauarchiv GBI", ru: "Аналитический чертёж · Архив ГБИ", en: "Analytical plate · GBI Archive" }
        },
        {
          type: "image",
          src: "assets/11-speerleuchte-axis.jpg",
          tabLabel: { de: "Leuchten Ost-West-Achse", ru: "Фонари оси В—З", en: "Axis Lamps" },
          caption: {
            de: "Erhaltene monumentale Straßenleuchten nach Entwurf von Albert Speer am Charlottenburger Tor.",
            ru: "Сохранившиеся монументальные фонари по проекту Альберта Шпеера у Шарлоттенбургских ворот на оси «Восток — Запад».",
            en: "Surviving monumental streetlamps designed by Albert Speer beside the Charlottenburg Gate along the East–West Axis."
          },
          source: { de: "Wikimedia Commons · Charlottenburger Tor", ru: "Wikimedia Commons · Charlottenburger Tor", en: "Wikimedia Commons · Charlottenburger Tor" }
        },
        {
          type: "image",
          src: "assets/11-siegessaeule.jpg",
          tabLabel: { de: "Siegessäule", ru: "Колонна Победы", en: "Victory Column" },
          caption: {
            de: "Die 1938–1939 auf den Großen Stern versetzte Siegessäule im Zentrum der verbreiterten Ost-West-Achse.",
            ru: "Колонна Победы (Siegessäule), перенесённая в 1938–1939 годах на площадь Большая Звезда в центре расширенной оси «Восток — Запад».",
            en: "The Victory Column (Siegessäule), relocated in 1938–1939 to the Großer Stern roundabout at the center of the widened East–West Axis."
          },
          source: { de: "Wikimedia Commons · Berlin Siegessäule", ru: "Wikimedia Commons · Berlin Siegessäule", en: "Wikimedia Commons · Berlin Siegessäule" }
        },
        {
          type: "image",
          src: "assets/archive/tourism-house.webp",
          tabLabel: { de: "Haus des Fremdenverkehrs, 1943", ru: "Дом туризма, 1943", en: "House of Tourism, 1943" },
          caption: { de: "Das unvollendete Haus des Fremdenverkehrs am Runden Platz, von der Potsdamer Straße aus, 1943.", ru: "Дом туризма на Круглой площади со стороны Potsdamer Straße. В 1943 году здание оставалось недостроенным.", en: "The unfinished House of Tourism at the Round Square, seen from Potsdamer Straße in 1943." },
          source: "bpk / Arthur Grimm · Utopie Kulturforum",
          sourceUrl: "https://utopie-kulturforum.berlin/sammlung/die-dystopie-germania/"
        }
      ]
    }
  ];
})();
