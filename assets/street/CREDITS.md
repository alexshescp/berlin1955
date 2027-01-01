# Уличная сцена

Движение моделирует [Yuka 0.7.8](https://github.com/Mugen87/yuka/tree/v0.7.8). В каталоге vendor лежат автономная сборка из пакета yuka и [лицензия MIT](../../vendor/yuka-LICENSE.txt). Расстановка, маршруты и модели автомобилей и прохожих созданы для этой сцены.

## Покрытия

В materials.js встроены пары карт цвета и нормалей OpenGL в разрешении 1024 × 1024. Исходные текстуры Poly Haven распространяются по [CC0](https://polyhaven.com/license). JPEG повторно сжаты и закодированы в Base64 для локального запуска через file://.

* [Cobblestone Pavement](https://polyhaven.com/a/cobblestone_pavement)
* [Pavement 01](https://polyhaven.com/a/pavement_01)
* [Clean Asphalt](https://polyhaven.com/a/clean_asphalt)
* [Leafy Grass](https://polyhaven.com/a/leafy_grass)

## Исторические ориентиры

* Форма тумбы и расположение наклеенных объявлений опираются на [фотографию Берлина в апреле 1932 года, Bundesarchiv, Bild 183-R99205](https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-R99205,_Berlin,_Wahlwerbung_Landtagswahl_an_Litfa%C3%9Fs%C3%A4ule.jpg). Тумбы расставлены условно. Театральные и концертные афиши нарисованы для модели.
* Ограда и вход на территорию Siemens созданы по мотивам [современного снимка Wernerwerk](../business/siemens.webp). Размеры, положение и детали проходной предположительны.

Натурные материалы поверхностей имитируют фактуру. Маршруты людей, движение на кольце и уличное оформление служат для передачи масштаба и атмосферы и не документируют конкретный день в Берлине 1930-х.

## Новые модели и освещение

* [1930s Black Sedan](https://mint.gg/free-3d-models/1930s-black-sedan) и [1930s Luxury Limousine](https://mint.gg/free-3d-models/1930s-luxury-limousine) от Mint, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Это сгенерированные модели автомобилей в стиле 1930-х. Масштаб, положение и свойства материалов адаптированы к сцене.
* [Leading Man, 1930s Costume](https://polyfork.dev/asset/leading-man-d3366a) и [Leading Lady, 1930s Costume](https://polyfork.dev/asset/leading-lady-196f04) от [Polyfork](https://polyfork.dev), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Использованы исходные GLB. Для прохожих меняются масштаб, положение, фаза и темп встроенного цикла Walk.
* [Dresden Square](https://polyhaven.com/a/dresden_square), Greg Zaal, Poly Haven, [CC0](https://polyhaven.com/license). Панорама используется только для отражений, видимой застройкой остаётся модель Берлина.
* [White Plaster 02](https://polyhaven.com/a/white_plaster_02) и [Red Brick 03](https://polyhaven.com/a/red_brick_03), Poly Haven, [CC0](https://polyhaven.com/license). Изменены сжатие, масштаб, тон и интенсивность рельефа. Швы на камне рассчитываются при отрисовке.
* Дополнения Three.js r159, GLTFLoader, RGBELoader, RoundedBoxGeometry и SkeletonUtils.clone, собраны в vendor/loaders.js с использованием глобальной THREE. [Лицензия MIT](../../vendor/three-LICENSE.txt).

## «1955 · Антиутопия»

Вымышленный сценарий победы нацистской Германии отделён от исторических материалов. На обороте части городских щитов работают вымышленные электронные табло. Плакаты находятся на щитах и над кровлями. Уличные объявления о преследованиях, оккупации и принудительном труде служат историческим комментарием. Переключатель «Архив» скрывает эти элементы. Размеры окон, предполагаемые входы и фасады на недокументированных сторонах зданий остаются интерпретацией фотографий, макетов и планов.

Статичная фотография на плакатах — [Heinrich Hoffmann, Bundesarchiv, Bild 183-H1216-0500-002](https://commons.wikimedia.org/wiki/File:1938_portrait_photograph_of_Adolf_Hitler.jpg), [CC BY-SA 3.0 DE](https://creativecommons.org/licenses/by-sa/3.0/de/). Файл JPEG из Wikimedia Commons встроен без изменений. Фотомонтаж на плакате распространяется по той же лицензии.

## Силуэты кварталов и улицы

Для сложных крыш по контурам OpenStreetMap заранее построены плоскости скатов. [Скрипт расчёта](../../scripts/roof-planes.cjs) использует [straight-skeleton 3.0.0](https://github.com/StrandedKitty/straight-skeleton) и алгоритм [CGAL](https://doc.cgal.org/latest/Straight_skeleton_2/index.html). Браузер загружает только результат. Контуры и дворы основаны на данных [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. Уклон, дымоходы и выбор скатной кровли для части недатированных жилых домов условны. Профиль Allianz интерпретирует [фотографию макета](https://commons.wikimedia.org/wiki/File:Berlin_Tiergarten_Runder_Platz_Modell_015680.jpg).

Двухэтажный автобус смоделирован для сцены по мотивам берлинского Büssing D2U начала 1950-х. Описание прототипа есть в [каталоге музейного собрания BVG](https://www.berliner-verkehrsseiten.de/museum/Fahrzeuge/museum_bus/museum_bus.html) и [Berliner Linienchronik](https://www.berliner-linienchronik.de/fuhrpark-bus.html). Номер и маршрут вымышлены. Машины движутся по локальным участкам улиц. У остановок предусмотрены замедление и стоянка. Регулировщики показывают жесты, которые не управляют приоритетом проезда.

Кафе, террасы, газетные киоски, скамьи, урны, остановочные знаки, разметка и регулировщики смоделированы для прогулки. Их расстановка учитывает геометрию улиц и свободное место на тротуарах. Она не документирует исторические адреса заведений.

## Источники и пределы реконструкции

В западном районе улицы, дорожки зоопарка, растительность и вода основаны на [выгрузке Geofabrik](https://download.geofabrik.de/europe/germany/berlin.html) из [OpenStreetMap](https://www.openstreetmap.org/copyright). Координаты в walk-west.js выражены в метрах относительно 52,51° с. ш. и 13,37° в. д. Сокращённая база геометрии распространяется по [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Это современная основа. Довоенная застройка, аллеи, палисадники и отделка частично восстановлены по аналогам. Положение проектного бассейна и вокзала скорректировано для сопряжения с обходной улицей у Большого зала.

* Для западного фасада Рейхстага использованы [фото около 1900 года](https://commons.wikimedia.org/wiki/File:Reichstag,_Berlin_1900.png) и [описание Бундестага](https://www.bundestag.de/dokumente/textarchiv/2024/kw33-rtg-beschreibung-383518). Для входа в зоопарк использована [открытка 1912 года](https://commons.wikimedia.org/wiki/File:Berlin-Charlottenburg_Postkarte_091.jpg).
* [Вокзал Зоологический сад, 1936](https://commons.wikimedia.org/wiki/File:Berlin_Bahnhof_Berlin_Zoologischer_Garten_008914.jpg), Willy Pragher, Landesarchiv Baden-Württemberg, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Изображение для карточки уменьшено.
* Форма парных уличных фонарей основана на [снимке у Шарлоттенбургских ворот](../11-speerleuchte-axis.jpg). Расстановка светильников и вечерняя подсветка условны.
* Скульптурный аналог для ряда памятников — [Минерва из Ареццо, Three D Scans](https://threedscans.com/museo-archeologico-nazionale/athena/), Oliver Laric. Сетка упрощена и приведена к единому масштабу.
* [Проект Breitspurbahn](https://de.wikipedia.org/wiki/Breitspurbahn_(Nationalsozialismus)) не был реализован. Лобовые части, интерьеры перронов, окраска вагонов и номера путей вымышлены. Модели U-Bahn показывают наземные входы. Городская железная дорога представлена на вокзале Zoo.
* Вымышленная экспозиция у Южного вокзала использует [портрет Вернера фон Брауна, NASA, 1960](https://commons.wikimedia.org/wiki/File:Wernher_von_Braun_1960.jpg). Памятная надпись посвящена жертвам [принудительного труда в Миттельбау-Дора](https://encyclopedia.ushmm.org/content/en/article/the-104th-infantry-division).
* На стилизованных плакатах использованы [знак Volkswagen 1937–1939 годов](https://commons.wikimedia.org/wiki/File:VW_logo_1937_to_1939.svg) и [снимок Муссолини агентства Keystone](https://commons.wikimedia.org/wiki/File:Benito_Mussolini_1930_(3x4_cropped).jpg). Макеты, надписи, маршруты и датировки условны.
* 25 вариантов автопарка используют две базовые модели Mint и дополнительные процедурные кузова. Размеры, отделка и палитра варьируются. Движение локальное, с повторением маршрутов. Смена сигналов и жесты регулировщиков визуальные. Полноценная симуляция приоритетов на перекрёстках отсутствует.

## Аэрофотоснимки, метро и реконструкция ансамблей 1930–1940-х годов

* Исторические ортофотопланы Берлина 1928 и 1938 годов в `assets/historical/aerial/*.webp` подготовлены на основе материалов **Geoportal Berlin / FIS-Broker** (*Luftbilder 1928*, *Luftbilder 1938*), Senatsverwaltung für Stadtentwicklung, Bauen und Wohnen Berlin, лицензия **[Datenlizenz Deutschland – Namensnennung – Version 2.0 (dl-de/by-2-0)](https://www.govdata.de/dl-de/by-2-0)**.
* Семь доступных для прогулки подземных станций U-Bahn (`Wittenbergplatz`, `Fehrbelliner Platz`, `Reichskanzlerplatz`, `Zoologischer Garten`, `Brandenburger Tor`, `Kaiserhof`, `Runder Platz`) и наземный павильон `Wittenbergplatz` опираются на проекты Альфреда Гренандера, Вильгельма Лейтгебеля и Рихарда Брадеманна, а также издание *Die Architektur der Hoch- und Untergrundbahn in Berlin* (1922). Размеры залов, глазурь и движение поездов приближены для прогулки.
* Восстановленные и проектные здания ансамблей: Второй Романский дом / *Romanisches Café* (Франц Швехтен, 1900–1901; по архивным фото), *Haus des Fremdenverkehrs* (Теодор Дирксмайер, 1938–1942), *Soldatenhalle* и высотный корпус министерства у Круглой площади (Вильгельм Крайс, 1939; по макету из Bundesarchiv), а также обрамление *Großer Platz* (*Führerpalast*, *Großdeutscher Reichstag*, северные крылья *OKW* и рейхсканцелярии) интерпретированы по сохранившимся моделям и фотографиям.
