/* Business buildings documented in the Berlin heritage register and period plans. */
(function () {
  const local = ([ru, de, en]) => ({ ru, de, en });
  const register = (id) => "https://denkmaldatenbank.berlin.de/daobj.php?obj_dok_nr=" + id;
  const westAxis = "https://immermodern.de/strassen-von-heute/westachse";
  const pictureInfo = window.BERLIN_PICTURES || {};

  const labels = {
    architect: local(["Архитектор", "Architektur", "Architect"]),
    date: local(["Даты проекта", "Projektzeit", "Project dates"]),
    use: local(["Назначение", "Nutzung", "Use"]),
    plan: local(["Градостроительная связь", "Städtebaulicher Zusammenhang", "Planning context"]),
    modern: local(["Фотография здания", "Gebäudefoto", "Building photograph"]),
    archive: local(["Архивное фото", "Archivfoto", "Archive photograph"]),
    model: local(["Фото макета", "Modellfoto", "Model photograph"]),
    detail: local(["Деталь фасада", "Fassadendetail", "Façade detail"]),
    drawing: local(["Проектный чертёж", "Entwurfszeichnung", "Design drawing"]),
    incomplete: local(["Не завершено", "Unvollendet", "Unfinished"]),
    built: local(["Построено", "Errichtet", "Built"]),
    unbuilt: local(["Не построено", "Nicht gebaut", "Unbuilt"])
  };

  const records = [
    {
      id: "12", name: "Allianz", address: "Runder Platz · Tiergarten", dates: "1937–1939",
      source: "https://utopie-kulturforum.berlin/sammlung/die-dystopie-germania/", geo: [52.5102, 13.3711],
      incomplete: true,
      title: ["Проект штаб-квартиры Allianz", "Geplante Allianz-Hauptverwaltung", "Proposed Allianz headquarters"],
      use: ["Страховая компания", "Versicherungsverwaltung", "Insurance company"],
      text: [
        "Новый офис Allianz проектировали на Круглой площади напротив Дома туризма. На макете 1939 года видны изогнутый фасад, аркада и боковые крылья. К августу 1939 года площадку расчистили, но штаб-квартиру так и не завершили.",
        "Der neue Verwaltungssitz der Allianz war am Runden Platz gegenüber dem Haus des Fremdenverkehrs geplant. Das Modell von 1939 zeigt die gekrümmte Fassade mit Arkaden und Seitenflügeln. Im August 1939 war das Baufeld geräumt. Die Zentrale wurde nie fertiggestellt.",
        "Allianz planned its new headquarters opposite the House of Tourism on the Round Square. The 1939 model shows the curved façade, arcade and side wings. The site had been cleared by August 1939. The headquarters was never completed."
      ],
      context: [
        "Круглая площадь была узлом оси Север — Юг. Под её застройку в Тиргартене сносили кварталы. Нацистские власти экспроприировали имущество и выселяли еврейских жителей.",
        "Der Runde Platz war ein Knotenpunkt der Nord-Süd-Achse. Für den Bau wurden im Tiergartenviertel Häuser abgerissen. Die NS-Behörden enteigneten jüdische Eigentümer und vertrieben jüdische Bewohner.",
        "The Round Square was a hub of the north–south axis. Its development involved demolitions in Tiergarten. Nazi authorities expropriated Jewish property and expelled Jewish residents."
      ],
      images: [["allianz-model", "model", ["Макет с предполагаемой штаб-квартирой Allianz, 1939.", "Modell mit der geplanten Allianz-Hauptverwaltung, 1939.", "Model showing the proposed Allianz headquarters, 1939."]], ["allianz-site", "archive", ["Расчищенная площадка будущего офиса, август 1939 года.", "Freigeräumter Bauplatz des geplanten Büros, August 1939.", "Cleared site for the proposed offices, August 1939."]]]
    },
    {
      id: "13", name: "Potsdamer Straße 188–192", address: "Potsdamer Straße 188–192 · Schöneberg", dates: "1938–1939",
      architect: "Seidel & Lorenz", source: register("09066668"), geo: [52.49135, 13.3603],
      title: ["Офисы Автобанов и молочной отрасли", "Reichsautobahnen und Milchwirtschaft", "Motorway and dairy offices"],
      use: ["Две администрации", "Zwei Verwaltungen", "Two administrations"],
      text: [
        "Северный корпус заняло главное строительное управление имперских автобанов. Южный, под № 192, проектировали для объединения немецкой молочной промышленности. Оба корпуса образуют единый фасад с регулярным рядом окон.",
        "Den Nordbau bezog die Oberste Bauleitung der Reichsautobahnen. Der Südbau, Hausnummer 192, entstand für die Hauptvereinigung der Deutschen Milchwirtschaft. Beide Teile bilden eine gemeinsame Fassade mit regelmäßigen Fensterachsen.",
        "The Reich motorway construction authority occupied the north wing. The south wing, number 192, was designed for the German dairy industry association. The two parts share a continuous façade with regularly spaced windows."
      ],
      context: [
        "При расширении Großgörschenstraße здание оказалось бы в конце поперечной перспективы от планируемой оси Север — Юг. Проект согласовывало ведомство генерального строительного инспектора.",
        "Bei einer Verbreiterung der Großgörschenstraße hätte der Bau eine Querachse zur geplanten Nord-Süd-Achse abgeschlossen. Der Entwurf wurde mit dem Generalbauinspektor abgestimmt.",
        "Had Großgörschenstraße been widened, the building would have closed a sightline from the proposed north–south axis. The General Building Inspector’s office reviewed the design."
      ],
      images: [["dairy-autobahn", "modern", ["Оба административных корпуса на Potsdamer Straße.", "Die beiden Verwaltungsbauten an der Potsdamer Straße.", "The two office wings on Potsdamer Straße."]]]
    },
    {
      id: "14", name: "Brauwirtschaft", address: "Badensche Straße 52 · Schöneberg", dates: "1938–1939",
      architect: "Kurt Bornemann", source: register("09066377"), geo: [52.48530, 13.33904],
      title: ["Дом пивоваренной промышленности", "Haus der Deutschen Brauwirtschaft", "German Brewing Industry House"],
      use: ["Штаб-квартира отраслевого союза", "Verbandssitz", "Trade association headquarters"],
      text: [
        "Курт Борнеман спроектировал пятиэтажное здание с тремя крыльями. Вход устроен во внутреннем углу на пересечении Badensche Straße и Meraner Straße. Директорский этаж выделен более высокими окнами.",
        "Kurt Bornemann entwarf einen fünfgeschossigen Bau mit drei Flügeln. Der Eingang liegt in der einspringenden Ecke an Badenscher und Meraner Straße. Höhere Fenster kennzeichnen das Direktionsgeschoss.",
        "Kurt Bornemann designed a five-storey building with three wings. Its entrance sits in the recessed corner of Badensche Straße and Meraner Straße. Taller windows distinguish the directors’ floor."
      ],
      context: [
        "Прежний адрес союза в Тиргартене попал под снос для проекта Шпеера. Новый штаб возвели с согласия его ведомства. Сейчас здание занимает Высшая школа экономики и права Берлина.",
        "Der frühere Verbandssitz im Tiergartenviertel wurde für Speers Planungen abgerissen. Seine Behörde stimmte dem Ersatzbau zu. Heute nutzt die Hochschule für Wirtschaft und Recht das Gebäude.",
        "The association’s previous premises in Tiergarten were demolished for Speer’s plans. His office approved the replacement. The building now houses part of the Berlin School of Economics and Law."
      ],
      images: [["brauwirtschaft", "modern", ["Бывший отраслевой офис на Badensche Straße.", "Ehemaliger Verbandssitz an der Badenschen Straße.", "The former trade association office on Badensche Straße."]]]
    },
    {
      id: "15", name: "Telefunken", address: "Goerzallee · Lichterfelde", dates: "1937–1940",
      architect: "Hans C. Hertlein", source: "https://www.gedenktafeln-in-berlin.de/gedenktafeln/detail/telefunken-werk/3259", geo: [52.42043, 13.28656],
      title: ["Штаб-квартира Telefunken", "Telefunken-Hauptverwaltung", "Telefunken headquarters"],
      use: ["Офисы, исследования и производство", "Büros, Forschung und Produktion", "Offices, research and manufacturing"],
      text: [
        "В 1937 году Telefunken выбрала площадку в Лихтерфельде для объединения берлинских подразделений. Ганс Хертляйн разместил кабинеты управления и исследовательские помещения в комплексе с парадным двором и девятиэтажной часовой башней.",
        "1937 wählte Telefunken ein Gelände in Lichterfelde, um die Berliner Standorte zu bündeln. Hans Hertlein ordnete Verwaltung und Forschung in einer Anlage mit Ehrenhof und neungeschossigem Uhrenturm an.",
        "In 1937, Telefunken selected a Lichterfelde site to consolidate its Berlin operations. Hans Hertlein grouped offices and research facilities in a complex with a forecourt and a nine-storey clock tower."
      ],
      context: [
        "На расширение предприятия повлияли военные заказы и поддержка ведомства строительного инспектора. Во время войны на заводе использовали принудительный труд.",
        "Rüstungsaufträge und die Unterstützung des Generalbauinspektors begünstigten den Ausbau. Während des Kriegs wurde im Werk Zwangsarbeit eingesetzt.",
        "Military orders and backing from the General Building Inspector helped drive the expansion. The factory used forced labour during the war."
      ],
      images: [["telefunken", "modern", ["Комплекс Telefunken на Goerzallee. В кадре часовая башня.", "Telefunken-Komplex an der Goerzallee mit Uhrenturm.", "The Telefunken complex on Goerzallee, including its clock tower."]]]
    },
    {
      id: "16", name: "Nordstern", address: "Fehrbelliner Platz 2 · Wilmersdorf", dates: "1935–1936",
      architect: "Otto Firle", source: register("09011440"), geo: [52.49016, 13.31560],
      title: ["Штаб-квартира Nordstern", "Hauptverwaltung Nordstern", "Nordstern headquarters"],
      use: ["Страховая компания", "Versicherungsverwaltung", "Insurance company"],
      text: [
        "Офис страховой компании Nordstern спроектировал Отто Фирле. Корпус следует изгибу площади, а ритм оконных проёмов подчёркивает её дугу. Представительную часть обозначают входной портал и скульптуры Вальдемара Ремиша.",
        "Otto Firle entwarf den Verwaltungssitz der Nordstern-Versicherung. Der Bau folgt der Rundung des Platzes, die durch das Fensterraster betont wird. Portal und Bildwerke von Waldemar Raemisch markieren den repräsentativen Eingang.",
        "Otto Firle designed the Nordstern insurance offices. The building follows the curve of the square, emphasised by the window rhythm. Its entrance is marked by a portal and sculpture by Waldemar Raemisch."
      ],
      context: [
        "Fehrbelliner Platz задумывали как новый деловой центр вокруг существующей станции метро. Фирле выиграл конкурс на планировку площади в 1934 году.",
        "Der Fehrbelliner Platz war als Geschäftszentrum um die bestehende U-Bahn-Station gedacht. Firle gewann 1934 den Wettbewerb zur Platzgestaltung.",
        "Fehrbelliner Platz was conceived as a business centre around the existing U-Bahn station. Firle won the competition for the square’s layout in 1934."
      ],
      images: [["nordstern", "modern", ["Изогнутый фасад страховой компании со стороны площади.", "Die geschwungene Versicherungsfassade vom Platz aus.", "The curved insurance headquarters seen from the square."]]]
    },
    {
      id: "17", name: "Karstadt", address: "Fehrbelliner Platz 1 · Wilmersdorf", dates: "1934–1936",
      architect: "Philipp Schaefer", source: "https://www.berlin.de/landesdenkmalamt/denkmale/highlight-denkmale-der-alliierten/grossbritannien/charlottenburg-wilmersdorf/hauptquartier-am-fehrbelliner-platz-647951.php", geo: [52.4912236, 13.3150557],
      title: ["Конторский дом Karstadt", "Rudolph-Karstadt-Kontorhaus", "Karstadt offices"],
      use: ["Управление розничной сети", "Einzelhandelsverwaltung", "Retail company offices"],
      text: [
        "Компания Rudolph Karstadt AG объявила конкурс на планировку площади в 1934 году. Её собственный конторский корпус по проекту Филиппа Шефера построили в 1935–1936 годах на ромбовидном участке у Hohenzollerndamm.",
        "Die Rudolph Karstadt AG schrieb 1934 den Wettbewerb zur Platzgestaltung aus. Ihr eigenes Kontorhaus nach Entwurf von Philipp Schaefer entstand 1935–1936 auf einem rautenförmigen Grundstück am Hohenzollerndamm.",
        "Rudolph Karstadt AG launched the competition for the square in 1934. Philipp Schaefer designed its own office building, constructed in 1935–1936 on a diamond-shaped plot at Hohenzollerndamm."
      ],
      context: [
        "Вместе с Nordstern это один из первых офисных корпусов на площади. После войны британские войска использовали здание под штаб.",
        "Zusammen mit Nordstern zählt es zu den ersten Bürobauten am Platz. Nach dem Krieg diente das Gebäude den britischen Streitkräften als Hauptquartier.",
        "Alongside Nordstern it was among the first office buildings on the square. After the war, British forces used it as a headquarters."
      ],
      images: [["karstadt", "modern", ["Бывший конторский дом Karstadt со стороны Hohenzollerndamm.", "Ehemaliges Karstadt-Kontorhaus am Hohenzollerndamm.", "The former Karstadt office building from Hohenzollerndamm."]]]
    },
    {
      id: "18", name: "Reichsrundfunkhaus", address: "Theodor-Heuss-Platz · Westend", dates: "1940",
      architect: "Hanns Dustmann", source: westAxis, geo: [52.50907, 13.27205], unbuilt: true,
      title: ["Проект Дома радиовещания", "Entwurf Reichsrundfunkhaus", "Proposed Reich broadcasting house"],
      use: ["Радиовещательный комплекс", "Rundfunkkomplex", "Broadcasting complex"],
      text: [
        "По проекту Ханнса Дустмана новый радиокомплекс должен был войти в ансамбль нынешней Theodor-Heuss-Platz. План 1940 года показывает два полукруглых крыла, обрамляющих центральную площадь.",
        "Das Reichsrundfunkhaus von Hanns Dustmann sollte Teil des Ensembles am heutigen Theodor-Heuss-Platz werden. Der Entwurf von 1940 zeigt zwei halbkreisförmige Flügel, die den zentralen Platz fassen.",
        "Hanns Dustmann’s broadcast complex was to form part of the remodelling of today’s Theodor-Heuss-Platz. The 1940 design shows two semicircular wings framing the central square."
      ],
      context: [
        "Проект относился к западному продолжению оси Восток — Запад. Площадь и новый радиокомплекс остались на бумаге. Сохранившийся Дом радио на Masurenallee относится к другому проекту.",
        "Der Entwurf gehörte zur westlichen Verlängerung der Ost-West-Achse. Platz und Rundfunkkomplex blieben unausgeführt. Das erhaltene Haus des Rundfunks an der Masurenallee gehört zu einem anderen Projekt.",
        "The proposal was part of the western extension of the east–west axis. Both the square and the new broadcasting complex remained unbuilt. The surviving Haus des Rundfunks on Masurenallee is a separate project."
      ],
      images: [["radio", "drawing", ["План площади и Дома радиовещания, 1940. Проектная графика.", "Platz und Reichsrundfunkhaus, 1940. Entwurfszeichnung.", "Square and broadcasting house, 1940. Design drawing."]]]
    },
    {
      id: "19", name: "Philipp Holzmann", address: "Heerstraße 16 · Westend", dates: "1938–1941",
      architect: "Paul Emmerich, Paul Baumgarten", source: register("09020673"), geo: [52.50950, 13.26715],
      title: ["Офис Philipp Holzmann", "Bürohaus Philipp Holzmann", "Philipp Holzmann offices"],
      use: ["Берлинский филиал строительного концерна", "Berliner Niederlassung des Baukonzerns", "Construction company’s Berlin branch"],
      text: [
        "Строительный концерн заказал и возвёл комплекс по проекту Пауля Эммериха и Пауля Баумгартена. Его берлинское отделение заняло западную часть. Более крупный восточный корпус с 1941 года использовало руководство гитлерюгенда.",
        "Der Baukonzern beauftragte und errichtete den Komplex nach Plänen von Paul Emmerich und Paul Baumgarten. Die Berliner Niederlassung bezog den Westteil. Den größeren Ostteil nutzte ab 1941 die Reichsjugendführung.",
        "The construction company commissioned and built the complex designed by Paul Emmerich and Paul Baumgarten. Its Berlin branch occupied the west wing. The Hitler Youth leadership used the larger east wing from 1941."
      ],
      context: [
        "Здание на Heerstraße входило в застройку западной оси. Регулярные ряды окон объединяли оба корпуса, несмотря на разное назначение.",
        "Der Bau an der Heerstraße gehörte zur Bebauung der Westachse. Regelmäßige Fensterreihen verbinden die unterschiedlich genutzten Gebäudeteile.",
        "The Heerstraße building formed part of the west axis development. Regular rows of windows tied together the two wings with their different uses."
      ],
      images: [["holzmann", "modern", ["Комплекс Heerstraße 12–16. Офисы Holzmann находились в западном корпусе.", "Ensemble Heerstraße 12–16. Holzmann nutzte den Westteil.", "Heerstraße 12–16. Holzmann occupied the west wing."]]]
    },
    {
      id: "20", name: "Schultheiss", address: "Heerstraße 18–20 · Westend", dates: "1938–1940",
      architect: "Werner Lattermann", source: register("09020673"), geo: [52.50939, 13.26577],
      title: ["Штаб-квартира Schultheiss", "Hauptverwaltung Schultheiss", "Schultheiss headquarters"],
      use: ["Управление пивоваренной компании", "Brauereiverwaltung", "Brewery offices"],
      text: [
        "Вернер Латтерман спроектировал управление Schultheiss на углу Heerstraße и Württembergallee. Нижний этаж выделен крупными каменными плитами. В вестибюле сохранились витражи с изображением этапов пивоварения.",
        "Werner Lattermann entwarf die Schultheiss-Verwaltung an der Ecke Heerstraße und Württembergallee. Großformatige Steinplatten betonen das Erdgeschoss. Im Foyer sind Glasfenster mit Szenen des Bierbrauens erhalten.",
        "Werner Lattermann designed the Schultheiss offices at Heerstraße and Württembergallee. Large stone panels mark the ground floor. Stained glass in the foyer depicts stages of the brewing process."
      ],
      context: [
        "Администрация пивоварни и соседний корпус Philipp Holzmann образовали единый фронт застройки на западной оси.",
        "Die Brauereiverwaltung und der benachbarte Philipp-Holzmann-Bau bildeten eine zusammenhängende Bebauung an der Westachse.",
        "The brewery offices and the adjoining Philipp Holzmann building formed a continuous frontage along the west axis."
      ],
      images: [["schultheiss", "modern", ["Административное здание Schultheiss со стороны Heerstraße.", "Schultheiss-Verwaltung von der Heerstraße aus.", "The Schultheiss administration building from Heerstraße."]]]
    },
    {
      id: "21", name: "Siemens", address: "Siemensdamm 50–54 · Siemensstadt", dates: "1936–1937",
      architect: "Hans C. Hertlein", source: register("09085804"), geo: [52.53510, 13.27419],
      title: ["Расширение Wernerwerk Siemens", "Erweiterung des Wernerwerk-Hochbaus", "Siemens Wernerwerk extension"],
      use: ["Административный корпус Siemens & Halske", "Verwaltung Siemens & Halske", "Siemens & Halske administration"],
      text: [
        "Ганс Хертляйн расширил существующий административный корпус Wernerwerk. К южному крылу добавили восьмиэтажное продолжение на восток и примыкающий к нему пятиэтажный блок.",
        "Hans Hertlein erweiterte den bestehenden Wernerwerk-Hochbau. Der Südflügel wurde nach Osten um einen achtgeschossigen Abschnitt mit anschließendem fünfgeschossigem Baukörper ergänzt.",
        "Hans Hertlein enlarged the existing Wernerwerk administration building. An eight-storey extension carried the south wing eastwards, where it met an angled five-storey wing."
      ],
      context: [
        "Проект продолжал собственную застройку Siemensstadt. Чёткая геометрия объёмов и полосы кирпича показывают иной подход к офисной архитектуре тех лет.",
        "Das Vorhaben setzte den Ausbau der Siemensstadt fort. Klare Baukörper und Backsteinbänder zeigen einen weiteren Ansatz des damaligen Verwaltungsbaus.",
        "The project continued the development of Siemensstadt. Its sharply defined volumes and brick bands show another approach to office architecture in the period."
      ],
      images: [["siemens", "modern", ["Wernerwerk Siemens на Siemensdamm. Здание включает несколько строительных очередей.", "Wernerwerk-Hochbau am Siemensdamm. Das Gebäude entstand in mehreren Bauabschnitten.", "The Siemens Wernerwerk on Siemensdamm. The building was constructed in several phases."]], ["siemens-detail", "detail", ["Деталь кирпичного фасада административного корпуса.", "Backsteinfassade des Verwaltungsgebäudes im Detail.", "Detail of the administration building’s brick façade."]]]
    }
  ];

  window.BERLIN_BUSINESS = records.map((project) => ({
    ...project,
    roman: ["XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"][Number(project.id) - 12],
    thumb: "assets/business/" + project.images[0][0] + ".webp",
    shortTitle: project.name,
    title: local(project.title),
    subtitle: project.address,
    category: local(["Деловой Берлин", "Geschäftsbauten", "Business Berlin"]),
    status: project.unbuilt ? labels.unbuilt : project.incomplete ? labels.incomplete : labels.built,
    statusKind: project.unbuilt ? "unbuilt" : project.incomplete ? "partial" : "built",
    summary: local(project.text),
    sourceUrl: project.source,
    metrics: [
      { label: labels.date, value: project.dates },
      ...(project.architect ? [{ label: labels.architect, value: project.architect }] : []),
      { label: labels.use, value: local(project.use) }
    ],
    callouts: [{ title: labels.plan, text: local(project.context) }],
    views: project.images.map(([file, type, caption]) => ({
      type: "image",
      tabLabel: labels[type],
      caption: local(caption),
      src: "assets/business/" + file + ".webp",
      ...pictureInfo[file]
    }))
  }));
})();
