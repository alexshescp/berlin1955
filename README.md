# berlin1955

An interactive, zero-build, offline-capable **3D architectural archive and historical walkthrough of 1930s–1940s Berlin** — uniting the unbuilt *Generalbauinspektor* (GBI) **1937–1943 Master Plan**, documented **1930s Business Berlin** office buildings, **prewar and lost historic Berlin landmarks**, **7 walkable period U-Bahn stations**, moving S-Bahn and tram lines, **historical 1928 & 1938 aerial survey overlays**, and an optional toggleable **"1955 · Dystopia"** speculative layer.

The entire application is **trilingual (`EN` / `DE` / `RU`)** and runs purely on classic browser scripts (`Three.js r159` + `Yuka 0.7.8`) with **no bundler, no `npm install`, and no internet connection required**.

---

## Project Overview

This project combines two connected applications:

1. **Exhibition & Blueprints Monograph (`index.html`)**
   - 22 archival exhibition plates covering the *Nord-Süd-Achse* master plan, *Große Halle (Volkshalle)*, *Großer Platz*, *Triumphbogen*, *Runder Platz*, *Breitspurbahn* terminals, *Neue Reichskanzlei*, *Olympiastadion / Reichssportfeld*, and 10 real 1930s Berlin corporate headquarters (*Allianz*, *Telefunken*, *Nordstern*, *Karstadt*, *Philipp Holzmann*, *Siemens*, *Brauwirtschaft*, and more).
   - Custom inline SVG architectural blueprints, zoom/pan lightbox (`Z`), grid catalogue (`G`), and direct links into any corresponding 3D street stop.

2. **Interactive 3D City & Walkthrough (`walk.html`)**
   - **Master Plan Ensembles (1930–1940)**:
     - **Großer Platz**: *Große Halle / Volkshalle* with twin *Ehrenhof* flanking colonnades, monumental stone parterre, *Führerpalast* (west giant-order colonnade & throne-hall attic), *Großdeutscher Reichstag* (east hall), and *OKW / Reichskanzlei* ceremonial north wings framing the *Nord-Süd-Achse* vista.
     - **Runder Platz**: *Allianz Versicherung* on the east mirrored by *Haus des Fremdenverkehrs* (curved double-height colonnaded front, recessed vertical bays, open attic loggia, inner courtyard), *Soldatenhalle* with memorial obelisk, and the 14-storey ministry high-rise tower on the west.
     - **Triumphbogen & Nord-Süd-Achse**: Coffered barrel vault with rooftop quadriga, pedestrian underpasses, and neoclassical limestone avenue courtyard blocks with recessed ground-floor arcades, giant pilasters, dentil cornices, and setback attic storeys.
     - **Breitspurbahn Terminals**: *Nordbahnhof* & *Südbahnhof* broad-gauge vaulted train sheds with double-deck streamlined trains, platform canopies, luggage trolleys, and the critical-historical V-2 / Wernher von Braun exhibit.
   - **Prewar & Historic Berlin**:
     - *Reichstag* (Wallot silhouette with copper-green ribbed dome), *Brandenburg Gate* (with Olympic decorations), *Victory Column (Siegessäule)*, *Kaiser Wilhelm Memorial Church*, *Romanisches Haus II / Romanisches Café* (lost 1943), *Berlin Zoo* (*Elephant Gate*, multi-species trees, paths, pond & animated *Neptune Fountain*), *Bahnhof Zoologischer Garten*, *Tempelhof School*, and enriched *Gründerzeit* street frontages with 20 period shopfronts, *Erker* bay windows, neo-Renaissance gables (*Ziergiebel*), triangular *piano nobile* pediments, and octagonal corner cupolas (*Eckkuppeln*).
   - **Public Transit & Vehicle Fleet**:
     - **7 Walkable Period U-Bahn Stations** (`↓ U-Bahn`):
       - *Wittenbergplatz* (cruciform Grenander pavilion, 3 platforms, 5 tracks)
       - *Fehrbelliner Platz* (curved island platform, red octagonal ceramic piers, ticket booth)
       - *Reichskanzlerplatz / Adolf-Hitler-Platz* (Westend stone portal, side platforms)
       - *Zoologischer Garten* (1902 *Stammstrecke* yellow-cream majolica, steel I-beam columns)
       - *Brandenburger Tor* (1936 Brademann functionalist limestone slabs, slate-blue piers, flush ceiling coffers)
       - *Kaiserhof* (white glazed majolica with black framing bands near *Voßstraße*)
       - *Runder Platz* (1939 monumental *Nord-Süd-Achse* Jura travertine hall, bronze chandeliers, wider *Großprofil* train)
     - **Elevated S-Bahn** (`ET 165` train at *Bahnhof Zoo* with walkable upper platform) & **3 moving *Straßenbahn* tram lines** with overhead catenary.
     - **25-vehicle 1930s–1950s fleet** (PBR sedans, limousines, elite diplomatic cars outside ministries, and curved *Büssing D2U* double-decker omnibuses) driven by `Yuka` steering + custom road junction network.
   - **Historical Aerial Survey Map Comparison**:
     - Open the walking map (`M`) and toggle between the reconstructed vector walking plan and real **1928** or **1938 Berlin aerial orthophotos** (*Geoportal Berlin*), overlaid with semi-transparent building outlines, proposed axis alignments, tramways, and a dynamic `100 m` scale bar.
   - **Lighting & Era Switches**:
     - **Day / Dusk** (`Сумерки`): blue-hour sky, lit facade windows, glowing *Speerleuchte* twin-lantern pools, and dynamic street lights.
     - **Archive / 1955 · Dystopia**: cleanly separates the architectural reconstruction from the toggleable speculative 1955 documentary layer (advertising columns, roof billboards, critical-historical exhibits).

---

## Quick Start / How to Run

No build step or package installation is needed.

### Option A — Local HTTP Server (Recommended)

From the repository root, start any static HTTP server:

```bash
# Python 3 (pre-installed on macOS and most Linux distributions)
python3 -m http.server 8000
```

Or with Node.js:

```bash
npx serve .
```

Then open in your browser:
- **Exhibition & Blueprints**: `http://localhost:8000/index.html`
- **Interactive 3D Walkthrough**: `http://localhost:8000/walk.html`

### Option B — Offline `file://` Mode

Because all scripts are classic IIFEs attached to `window.*` with embedded textures and offline assets, you can simply double-click or open `index.html` or `walk.html` directly in any modern WebGL-capable browser (Chrome, Firefox, Edge, Safari).

> **Tip**: A local HTTP server is slightly faster and avoids strict browser `file://` restrictions on certain APIs.

---

## Controls & Modes

### 2D Exhibition (`index.html`)
| Key / Control | Action |
|---|---|
| `←` / `→` | Previous / Next exhibition plate |
| `G` | Open / Close plate catalogue grid |
| `Z` | Open zoom/pan lightbox |
| `F` | Toggle fullscreen |
| `DE` / `RU` / `EN` | Switch language |

### 3D City Walkthrough (`walk.html`)
| Mode / Control | Description |
|---|---|
| **Model** | Orbital architectural maquette around the selected stop (drag to rotate, scroll to zoom) |
| **Street** | Street-level inspection (`WASD` / arrow keys to walk, drag to look around) |
| **Map** | Top-down route overview with clickable stop markers |
| **Enter the city** | Continuous first-person exploration (`WASD`, pointer-lock mouse look, touch joystick on mobile) |
| `M` | Toggle interactive walking map (with **1928 / 1938 aerial survey overlays** & transit quick-jumps) |
| `↓ U-Bahn` / `↑` | Descend into or exit the nearest walkable underground station |
| `Day ⇄ Dusk` | Toggle blue-hour street lighting |
| `Archive ⇄ 1955` | Toggle the optional speculative 1955 documentary layer |

### Direct URL Parameters (`walk.html`)
You can link directly to any stop, mode, language, lighting, or underground station:
```text
walk.html?lang=en&view=world&stop=03&era=archive
walk.html?lang=en&view=street&stop=01&time=dusk
walk.html?lang=en&view=world&stop=stationZoo&transit=platform
walk.html?lang=en&view=world&stop=03&transit=ubahn
```

---

## Project Structure

| File / Directory | Purpose |
|---|---|
| `index.html`, `app.js`, `styles.css`, `blueprints.js` | 2D monograph exhibition, SVG blueprints, lightbox & grid UI |
| `slides-data.js`, `business-projects.js`, `pictures.js`, `i18n.js` | Trilingual (`DE`/`RU`/`EN`) archival metadata & image catalogue |
| `walk.html`, `walk.js`, `walk.css`, `walk-world.css` | 3D viewer shell, camera modes, HUD & world map dialog |
| `walk-world.js` | First-person navigation, minimap, walking map & 1928/1938 aerial orthophoto overlay |
| `walk-geodata.js`, `walk-west.js`, `walk-roofs.js` | Precomputed OpenStreetMap footprints, roads, trees & straight-skeleton roof planes |
| `walk-urban.js`, `walk-roads.js`, `walk-site-plans.js`, `walk-district.js` | City builder, road network welding, Master Plan avenue blocks, *Runder Platz* plan, corner cupolas |
| `walk-blocks.js`, `walk-street.js`, `walk-materials.js` | *Gründerzeit* street frontages, 20 shopfronts, *Erker* gables, cafés, kiosks, lamps & PBR textures |
| `walk-historic.js`, `walk-historic-data.js`, `walk-landmarks.js`, `walk-models.js` | *Volkshalle*, *Großer Platz*, *Haus des Fremdenverkehrs*, *Soldatenhalle*, *Reichstag*, *Zoo*, *Romanisches Café*, *Wittenbergplatz* |
| `walk-subway.js` | 7 walkable period U-Bahn station interiors with animated `Kleinprofil` / `Großprofil` trains |
| `walk-transit.js`, `walk-traffic.js`, `walk-life.js`, `walk-vehicles.js` | Elevated S-Bahn, 3 tram lines, `Yuka` traffic/pedestrians, 25-model vehicle fleet & *Büssing D2U* buses |
| `walk-lighting.js`, `walk-1955.js`, `walk-assets.js` | Day/Dusk blue-hour system, toggleable 1955 documentary layer, HDR reflection & GLB loader |
| `vendor/` | Bundled `Three.js r159`, `Yuka 0.7.8`, loaders & MIT licenses |
| `assets/` | Archival photographs, 1928/1938 aerial survey WebPs, embedded PBR/GLB assets & `assets/street/CREDITS.md` |
| `scripts/` | Offline verification suite (`check-city.cjs`) and roof-plane generator (`roof-planes.cjs`) |

---

## Verification

Syntax check all JavaScript files:
```bash
for f in *.js scripts/*.cjs; do node --check "$f" || exit 1; done
```

Run the offline Playwright verification script (requires `playwright-core` on `NODE_PATH` and a local Chrome binary):
```bash
NODE_PATH=/path/to/node_modules node scripts/check-city.cjs
```

The test suite verifies all 31 stops, walkable camera poses, proposed road clearances, road junction welding, UV/texture integrity, trams, elevated S-Bahn, 7 U-Bahn stations (including entering/exiting underground mode), 1928 aerial survey map switching, buses, the 20+ vehicle body fleet, animated fountains, dusk lighting, and Archive/1955 toggling.

---

## Historical Methodology, Credits & Licenses

Present-day OpenStreetMap alignments provide the spatial base; heights without mapped values, undocumented rear elevations, interior finishes, and speculative Master Plan blocks are architectural interpretations guided by surviving models, photographs, and drawings. The optional **"1955 · Dystopia"** layer is strictly separated from historical records via the `Archive ⇄ 1955` switch and includes critical-historical context.

Key third-party data and assets (full attributions in [`assets/street/CREDITS.md`](assets/street/CREDITS.md)):

- **Map Geometry**: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) (Geofabrik Berlin extract), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- **Aerial Orthophotos (1928 / 1938)**: Geoportal Berlin / FIS-Broker (*Luftbilder 1928*, *Luftbilder 1938*), [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0)
- **Textures & HDR Reflections**: [Poly Haven](https://polyhaven.com/license) (`CC0`)
- **Vehicle Base Models**: [Mint](https://mint.gg/free-3d-models/1930s-black-sedan) (`CC0 1.0`)
- **Pedestrian Rigged Models**: [Polyfork](https://polyfork.dev) (`CC BY 4.0`)
- **Sculpture Reference**: *Minerva of Arezzo* via [Three D Scans](https://threedscans.com/museo-archeologico-nazionale/athena/) (Oliver Laric)
- **Archival Photography**: Bundesarchiv (`CC BY-SA 3.0 DE`), Landesarchiv Baden-Württemberg / Willy Pragher (`CC BY 3.0`), NASA (public domain)
- **Libraries**: [Three.js r159](https://threejs.org/) (`MIT`), [Yuka 0.7.8](https://github.com/Mugen87/yuka) (`MIT`)
