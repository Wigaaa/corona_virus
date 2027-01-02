# ETO Handbook – progress and summary

Read this file first. It says what the handbook is, what is in it, how it is built, how it looks and what is decided, so nobody has to read the whole project again.

- **Kept up to date at every edit.** The parts between `auto` marks (numbers, topics) are written by `tools/progress.js` at every build. The release log gets its line from `tools/release.sh`. The other parts are written by hand in the same commit as the change they describe.
- **Not for visitors.** This file is not part of the website. The repository can be read by anyone, so no private data belongs here.
- How to work on the handbook (recipes, checks, release) is in the skill `.claude/skills/eto-handbook/` at the top of the repository.

Contents: 1 Now · 2 Headlines · 3 Project layout · 4 UI/UX · 5 Rules and decisions · 6 Open · 7 Release log · 8 All topics

## 1. Now

<!-- auto:now -->
| | |
|---|---|
| Version | **2027.07.05** |
| Pages | 306 |
| Guides | 170 in 19 topics |
| Calculators | 267 on 29 pages, 7 topics |
| 3D models | 92 in 10 groups |
| Simulators | 18 (3 of them are websites of their own) |
| Games | 1 |
| Interactive drawings | 646 |
| Quizzes / questions | 167 / 1348 |
| Glossary terms | 373 |
| Standards cited | 259 |
<!-- /auto:now -->

- Website: https://handbook.academy4eto.workers.dev/ (Cloudflare). The owner uploads the content of the release zip, with the file `_headers`.
- Same handbook in one file: `ETO-Handbook.html` (tests and the private Claude artifact).
- Branch: `claude/eto-electrical-calculations-jfcyp8`. The default branch `master` holds only an old Flutter app, not the handbook.
- Readers: Electro-Technical Officers on ships and offshore units. Language: simple English. Online only.

## 2. Headlines: what we added

| When | What |
|---|---|
| Oct 2026 | Start as “ETO Toolkit”, calculators for a jack-up barge ETO. Audit and first tests, maths and conversions, then the name **ETO Handbook**. First system guides, quick quizzes, copyright and scrambled code, LinkedIn pictures |
| Nov 2026 | Links to the DP, Jacking and Encoders training sites, header with voltmeter |
| 1–4 Dec | HV, protection relays, starters, steering gear, cyber, networks. **One guide per navigation equipment.** Hub home page, glossary, coloured top bar. **Interactive drawings** in all guides and calculators. Thruster guides, sources in all guides |
| 5–14 Dec | Search inside page sections. New topics: Electrical Fundamentals, Diesel Engines, Automation & Control, Rules & Regulations, Accommodation & Hotel, Future Smart Marine. Fire, engine room and deck topics split |
| 14–22 Dec | Marine cables, solar, tank gauging, ISM, enclosed space entry, fault investigation. **Drawings made for phones** (fit to screen, full-screen zoom), section bar on phones. CPP, diesel-electric, DP split into its own topic |
| 22–25 Dec | **3D Models** as an own section: from the brushless alternator to complete ships, switchboards, cranes, bridge equipment. Each after one real machine. Labels, scale bar, cut open, disassemble, full screen |
| 25 Dec | **New main page as a switchboard**, category pages, website in separate files, sun / moon switch, favourites, statistics page |
| 25–27 Dec | **Simulators**: synchronising, motor starters, PID, PLC, earth fault, protection, multimeter, 4–20 mA loop, AVR, UPS. Sound, then the simple screen with Easy / Normal / Expert |
| 27–29 Dec | My training, Practise it links, search by alarm or symptom, faster opening. Single-phase motors (guide and simulator). **Games** section with Dead Rig. Steering gear, blackout recovery and thermal camera simulators. Arc flash, dry dock, real accidents |
| 29–30 Dec | New topic **Testing** with six guides. Quick tips renewed. Connecting a laptop to an engine controller |
| 31 Dec | This summary, the skill `eto-handbook` and the tools for build, release and pictures in the repository |

## 3. Project layout

All paths are inside `eto-calculators/`.

| Place | What |
|---|---|
| `index.html`, `about.html` | main page (sections, search, category pages) and About / Credits |
| `<page>.html` | small frame of each page, only the script names differ |
| `assets/pages/<page>.js` | content of each page |
| `assets/common.js` | engine: list of pages `PAGES`, lists `GUIDES`, `GROUPS`, `SIMS`, `GAMES`, `VERSION`; page frame, calculators, drawings (`ETO.fig`, `ETO.D`), guide helpers (`ETO.ui`), quiz, search, top bar |
| `assets/style.css` | all styles; colours are variables at the top |
| `assets/quiz.js`, `assets/glossary.js`, `assets/sources.js` | quiz questions; glossary terms; sources and the Practise it list `ETO_LINK` |
| `assets/v3d.js`, `assets/three.min.js`, `assets/p3d.js` | 3D viewer; library; still pictures (5 MB: never print it) |
| `assets/testkit.js` | drawings of the Testing guides (test leads, meter readings) |
| `assets/simshell.js`, `assets/simeasy.js`, `assets/simroom.js`, `assets/simsound.js` | shared frame, simple screen, engine room, sound of the simulators |
| `assets/<sim>core.js`, `<sim>rig.js`, `<sim>easy.js` | calculation, 3D equipment and simple screen of one simulator (th, bo, sg, ups …) |
| `assets/searchidx.js`, `assets/faults.js`, `assets/pages/stats.js` | made or refreshed by the build, never by hand |
| `build_single_file.py` | makes `ETO-Handbook.html` and the website folder `site/` (not in git) |
| `tools/` | `build.sh`, `release.sh`, `progress.js`, `counts.js`, `lessons.js`, `look.js`, `sheet.py`, `figaudit.js`, `qa.js`, `qa3d.js`, `poster3d.js`, `og.js` |
| `tests/` | calculator tests, one test per simulator, whole-site test `site.js`; see `tests/README.md` |
| `marketing/` | release zips `eto-handbook-site-v….zip`, preview picture, LinkedIn material |
| `README.md` | long description of every topic, 3D model standard |
| `3D-MODELS-LIST.md` | 3D models done (with the real machine), chosen and proposed |

Technique: plain HTML, CSS and JavaScript without a framework. Page addresses in the website: `#motor.html`, a section `#motor.html:flc`, a topic `#topic/guide-testing`, a simulator lesson `upssim.html#sim~out`, a symptom search `troubleshoot.html#find~low%20insulation`.
Saved only in the reader's browser: theme, favourites, last pages, quiz results, simulator lessons and level (keys start with `eto:`).

## 4. UI/UX

**Look.** The main page is a switchboard: graphite panel, yellow-black hazard strip, copper busbars, a voltmeter, five cubicles as doors to the sections. Inside pages: calm cards on a warm light grey, one accent colour per page.

| Property | Value |
|---|---|
| Text | Inter, 15.5 px / 1.6; big titles of the main page Barlow Semi Condensed; both are in `assets/fonts` |
| Brand colours | indigo `#4f46e5`, emerald `#10b981`, sky `#0ea5e9`, navy `#0f172a`; copper `#b8692f`, hazard yellow `#facc15` |
| Page background / card | light `#eeece8` / `#ffffff`, dark `#0b1220` / `#111a2e` |
| Status colours | OK green, warning amber, bad red, info blue (`--ok`, `--warn`, `--bad`, `--info`) |
| Corners | 8 / 12 / 16 / 22 px |
| Screen steps | 1000 px: categories leave the top bar; 900 px: section bar at the bottom; 600 px: phone; tested at 360 px |

- **Main page**, from top: search (faults, equipment, formulas), statistics in the header, five sections (Guides, Calculators, 3D Models, Simulators, Games), row “What is the problem?”, My training, favourites, continue where you left off, contact.
- **Top bar**: My training, Glossary, Quick tips, Suggest (WhatsApp), About, sun / moon switch. Category links on wide screens.
- **Page**: sections in a side list on wide screens; on phones a bar at the bottom with the section menu. “Next section” card, “Practise it” bar, star for favourites.
- **Guides** end with a quiz of 8 questions and the references.
- **Drawings**: tap a part to read about it, steps for real sequences, full-screen zoom on phones. Green = live, red = fault, dashed = data.
- **3D view**: all controls inside the picture, boxes with 20 % background. Dock: Cut open, Disassemble / Assemble, Run, Steps (ships: Sea). Labels on / off, scale bar, arrows, quick views, single part, full screen.
- **Simulators**: full screen by itself at start, levels Easy / Normal / Expert, modes Learn / Practice / Test, camera moves to the part concerned, arrows on the picture, sound on / off, message on small screens that can be dismissed.
- **Always**: light and dark, no sideways scrolling on phones, keyboard use, reduced motion respected, print layout.

## 5. Rules and decisions of the owner

- **Nothing invented.** Real references only, cited with a link. Own arithmetic is marked “calculated”, examples are marked “Example”.
- **3D models**: after one real machine, realistic from the first version. No strong maker's data: do not draw it. No maker's or company logo; empty rating plate. Standard in `README.md`.
- **Simulators**: realistic equipment and a simple screen.
- **No repeats**: check what exists and link to it. A link text is the exact name of the target page.
- One guide per release. For a new guide whose content is not given: ask one by one for place, sections, drawings.
- Questions such as “what else”, “what do you suggest”, “show me the list” ask for a proposal only: change nothing.
- The full test runs only when the owner asks. Pictures and small checks always.
- Every release: zip for the website, artifact updated, this file updated.
- Numbers on the pages are counted by the build, never typed.
- Do not bring back: What's new page, Simulators and Popular in the top bar, the word “free” in the statistics, a “1 game” tile, cards that start dark, the suggestion line on the main page, a hint to turn the phone.

**Not to add** (declined): accommodation HVAC, shell doors, inert gas and cargo control, fin stabilisers, incinerator, cargo tank gauging and overfill, fixed gas detection on tankers, ODME, loading computer.
**Only if asked again**: shore power split, satcom split, moving Li-ion, telephones to ICT, SEEMP to Rules, VFD guide, diesel engine types guide, fuses / MCB / MCCB / RCD guide, electronic board repair guide, arc flash calculator (left out on purpose).

## 6. Open

**Waiting for the owner**
- Repository to private: only the owner can do it in the GitHub settings. After that, correct the notes that call it public.
- LinkedIn shows no preview for the website link. Offered: a small share page on GitHub, or an own domain.

**Ideas, not started** (build only when asked)
- Guides: exhaust gas scrubber (today one section in Emission Control), heat tracing and cold weather, methanol and ammonia (electrical side), offshore gangways. Proposed and not chosen yet: electrical noise and radio interference, welding sets and portable tools, gangway and pilot ladder winches, tanker inspection SIRE 2.0, carbon capture and air lubrication.
- Small additions: cargo hold water alarms, vehicle-space fire detection 2026, S-100 ECDIS / VDES / LRIT, small lithium batteries.
- Calculators: busbar rating, capacitive earth fault and earthing resistor for HV.
- 3D models: motor bearing, oil mist detector, magnetic compass, ship's horn and the open numbers in `3D-MODELS-LIST.md`; ships: ferry, tug, drillship, anchor handler, cable layer, diving support, dredger, pipelay.
- Simulators: fire detection panel, HV switching 6.6 kV, main engine remote control, boiler burner control, offshore crane, reefer container, fire and CO₂ release, VFD start-up, component tester; soft starter and VFD in the starter simulator.
- Learning: learning paths, daily question, mixed fault exam; games Alarm Watch and Find the Hazard.
- Upkeep: check of rules and standards for new editions, simpler English in older guides, repeated text, review of older quizzes, one full test.

**To know**
- Every release adds a zip of about 12 MB to the repository, so a fresh copy of it gets slower to load.

## 7. Release log

Newest first. Older releases: `git log --oneline -- eto-calculators`.

<!-- log -->
- **2027.07.05** 2027-01-02 – Guide: Hatch Covers & Cargo Hold Electrics
- **2027.07.04** 2027-01-01 – Guide: ROV & Diving Support Electrics
- **2027.07.03** 2027-01-01 – Guide: Newbuilding & Commissioning
- **2027.07.02** 2027-01-01 – Guide: Shaft Power, Torque & Fuel Flow Meters
- **2027.07.01** 2027-01-01 – Guide: Anti-Heeling System (Engine Room Systems): parts, control, start conditions, water and time, faults, Riverdance and three flooded holds
- **2027.06.30** 2027-01-01 – Guide: Electronic Inclinometer (Navigation Equipment, after VDR): which ships need it from 2026, display, connections, zero setting, faults, survey
- **2027.06.29** 2027-01-01 – Diesel Generators: new section Load bank test step by step
- **2027.06.28** 2027-01-01 – Guide: IP Protection Codes (meaning, water tests, minimum IP by location, how a box loses its rating)
- **2027.06.27** 2026-12-30 – Guide: Connecting a Laptop to an Engine Controller
- **2027.06.26** 2026-12-29 – Quick tips: all features of the handbook
- **2027.06.25** 2026-12-29 – Pictures that fail to load are asked for again
- **2027.06.24** 2026-12-29 – Guide: Testing Circuit Boards & PLC Cards
- **2027.06.23** 2026-12-29 – Guide: Testing Power Electronics
- **2027.06.22** 2026-12-29 – Guide: Testing Electronic Components
- **2027.06.21** 2026-12-29 – Guide: Testing Sensors & Field Devices; testing guides open on slow internet
- **2027.06.20** 2026-12-29 – Guide: Testing Motors, Generators & Transformers
- **2027.06.19** 2026-12-29 – Guide: Testing Switchgear & Control Parts, new Testing topic
- **2027.06.18** 2026-12-29 – Link preview uses the new website address
- **2027.06.17** 2026-12-29 – Thermal Camera Round Simulator
- **2027.06.16** 2026-12-29 – Blackout Recovery Simulator
- **2027.06.15** 2026-12-29 – Spring-Clamp Terminal 3D model
- **2027.06.14** 2026-12-29 – Real Accidents for the ETO guide
- **2027.06.13** 2026-12-29 – Cruise Ship 3D model
- **2027.06.12** 2026-12-29 – Electrical Work in Dry Dock guide
- **2027.06.11** 2026-12-29 – Arc Flash guide
- **2027.06.10** 2026-12-29 – Steering Gear Simulator
- **2027.06.09** 2026-12-28 – Car Carrier 3D model
- **2027.06.08** 2026-12-28 – IGBT Module 3D model
- **2027.06.07** 2026-12-28 – Emergency generator calculator: load hour by hour and fuel
- **2027.06.06** 2026-12-28 – Games section with Dead Rig
- **2027.06.05** 2026-12-28 – Main sections always come back after the logo

## 8. All topics

<!-- auto:topics -->
The word in `code` is the page: `acbasics` = `acbasics.html` + `assets/pages/acbasics.js`.

### Guides (170)
- **Electrical Fundamentals** (11): DC Circuits `dcbasics` · AC Fundamentals `acbasics` · Three-Phase Systems `threephase` · Power & Power Factor `pfbasics` · Magnetism & Machines `magbasics` · Electronics Basics `elecbasics` · Earthing & System Types `earthbasics` · Protection Basics `protbasics` · IP Protection Codes `ipcodes` · Glossary & Abbreviations `glossary` · Electrical Drawings & Symbols `drawings`
- **Power & Electrical** (15): Power Management System `pmsguide` · Diesel Generators `dieselgen` · Shaft Generators `shaftgen` · Main & Emergency Switchboards `switchboards` · Transformers `trafoguide` · Harmonics & Power Quality `harmguide` · Electric Motors `motorguide` · Single-Phase Motors `singlephase` · Slip Rings & Brushes `slipringguide` · High-Voltage Systems `hvsystems` · Protection Relays & Coordination `protrelays` · Motor Starters `starters` · Battery & UPS Systems `upsguide` · Lighting Systems `lightingguide` · Marine Cables & Cable Installation `cableguide`
- **Automation & Control** (9): IAS, PLC & Alarms `iasplc` · Unmanned Machinery Space – UMS `ums` · PID & Closed-Loop Control `pidcontrol` · Control Valves & Positioners `ctrlvalves` · Control Components & Relays `ctrlcomp` · Position & Proximity Sensors `proxsensors` · Level & Flow Measurement `levelflow` · Tank Gauging & Remote Sounding `tankgauge` · Industrial Communications `indcomms`
- **Diesel Engines** (12): Diesel Engine Basics `dieselbasics` · Main Engine Remote Control `meremote` · Engine Safety & Alarm System `mesafety` · Engine Sensors & Instrumentation `mesensors` · Shaft Power, Torque & Fuel Flow Meters `shaftpower` · Oil Mist Detection & Crankcase Safety `meomd` · Electronically Controlled Engines `meelec` · Connecting a Laptop to an Engine Controller `enginelaptop` · Engine Starting & Auxiliaries `mestart` · Dual-Fuel & Gas Engines `medf` · Emission Control – Electrical Side `meemis` · Engine Troubleshooting `metrouble`
- **Propulsion & Steering** (8): Diesel-Electric Propulsion `dieselelectric` · Controllable Pitch Propeller – CPP `cpp` · Steering Gear `steering` · Thruster Systems – Overview `thrusterguide` · Tunnel Thrusters `thrustertunnel` · Azimuth & Retractable Thrusters `thrusterazimuth` · Pods & Rim-Driven Thrusters `thrusterpod` · Voith-Schneider Propellers `thrustervsp`
- **Dynamic Positioning** (7): Dynamic Positioning – DP `dpsystem` · DP Control System, Networks & UPS `dpcontrol` · DP Sensors & Position Reference Systems `dpsensors` · DP Reference Equipment `dprefs` · DP Power, Thrusters & Redundancy `dppower` · DP FMEA, Trials & ASOG `dpfmea` · DP Emergencies & Drills `dpdrills`
- **Navigation Equipment** (22): Gyrocompass & Heading Systems `gyro` · Magnetic Compass & THD `magcompass` · GNSS Receivers `gnss` · Speed Log `speedlog` · Anemometer & Wind Sensors `anemometer` · Echo Sounder `echosounder` · Radar & ARPA `radar` · ECDIS `ecdis` · AIS `ais` · Autopilot – Heading & Track Control `autopilot` · BNWAS – Bridge Watch Alarm `bnwas` · Bridge Alert Management `bam` · VDR / S-VDR `vdr` · Electronic Inclinometer `inclinometer` · Ship’s Master Clock System `masterclock` · Navigation Lights `navlights` · Bridge Windows, Wipers & Clear-View Screens `bridgewin` · Ship’s Whistle & Sound Signals `whistle` · Lightning Protection & Antenna Earthing `lightning` · NAVTEX `navtex` · VHF & MF/HF Radio `vhfmfhf` · EPIRB, SART & Portable VHF `epirbsart`
- **ICT & Communications** (4): Cyber & OT Security `cyber` · GMDSS & Radio Equipment `gmdss` · Ship Security Alert System – SSAS `ssas` · Onboard Networks & Satcom `shipnet`
- **Jack-up & Offshore Systems** (7): Jacking Systems `jackingguide` · Raw Water Pumps – Jack-ups `rawwater` · Jetting System – Jack-ups `jetting` · Drilling Rig Electrical Systems `drilling` · Helideck Lighting & Monitoring `helideck` · Obstruction & Offshore Marking Lights `offmark` · ROV & Diving Support Electrics `rovdive`
- **Engine Room Systems** (14): Pumps `pumps` · Remote Control Valve Systems `valves` · Air Compressors & Air System `aircomp` · Engine Room Ventilation & Fans `ervent` · Fuel Oil System & Purifiers `fuelpurifier` · Boiler & Burner Management `boiler` · Fresh Water Maker `watermaker` · Sewage Treatment Plant `sewage` · Oily Water Separator & 15 ppm Alarm `owsguide` · Ballast Water Management System `bwms` · Anti-Heeling System `antiheel` · Chiller & Refrigeration Plant `chiller` · Provision Refrigeration `provref` · Cathodic Protection & Antifouling `cathodic`
- **Deck & Hull Systems** (5): Deck Machinery & Hydraulics `deckmach` · Cranes `craneguide` · Hatch Covers & Cargo Hold Electrics `hatchhold` · Watertight Doors `wtdoors` · Reefer Containers `reefer`
- **Accommodation & Hotel Systems** (8): Galley Equipment `galley` · Laundry Equipment `laundry` · Telephones & Talk-back `telephones` · TV, Entertainment & CCTV `entertainment` · Hot Water, Heating & Legionella `hotwater` · Cabin & Accommodation Electrical `cabinelec` · Hospital Call System `hospcall` · Lifts on Ships `shiplift`
- **Fire & Gas Protection** (6): Fire Detection – Ships `firedet` · Fire & Gas Systems – Offshore `firegas` · Water Mist Fire Protection `watermist` · Fixed CO₂ Fire-Extinguishing `co2fixed` · Fire Pumps & Emergency Fire Pump `firepumps` · Fire Doors, Dampers & Ventilation Shutdown `firedoors`
- **Safety & Emergency Systems** (7): Emergency Shutdown – ESD `esd` · General Alarm & Public Address `gapa` · Lifeboat & Rescue Boat Launching `lsadavit` · Electrical Safety & Isolation `safety` · Arc Flash `arcflash` · Hazardous Areas & Ex Equipment `hazardous` · Gas Detectors & Enclosed Space Entry `gasentry`
- **Operations** (11): Troubleshooting Assistant `troubleshoot` · Fault Investigation & Root Cause `faultrca` · Real Accidents for the ETO `accidents` · Emergency First Actions `emergency` · Earth Fault Hunting `earthfault` · Insulation Resistance Testing `irtesting` · Cable Fault Location `cablefault` · Preventive Maintenance & Spares `maintenance` · Electrical Work in Dry Dock `drydock` · Newbuilding & Commissioning `newbuild` · Thermography & Condition Monitoring `condition`
- **Testing** (6): Testing Switchgear & Control Parts `testsw` · Testing Motors, Generators & Transformers `testmot` · Testing Sensors & Field Devices `testsens` · Testing Electronic Components `testcomp` · Testing Power Electronics `testpow` · Testing Circuit Boards & PLC Cards `testpcb`
- **Future Smart Marine Technologies** (8): Autonomous Ships – MASS `mass` · Wind-Assisted Propulsion `waps` · Hybrid Power, Batteries & Shore Power `hybrid` · Solar PV on Ships & Offshore `solarpv` · Fully Electric Ships & Charging `eship` · Lithium-ion Battery Systems `liion` · Fuel Cells & DC Grids `fuelcell` · SEEMP & Energy Efficiency `energyeff`
- **Rules & Regulations** (5): SOLAS Electrical Rules `solasel` · Port State Control `psc` · ISM Code & SMS for the ETO `ismcode` · STCW ETO Competences `stcw` · Surveys, Audits & Class `survey`
- **Practical Skills & Career** (5): Workshop Tools `workshop` · Test Instruments & How to Use Them `instruments` · Multimeter & Clamp-Meter Tricks `metertricks` · Handover & Documentation `handover` · ETO Interview Preparation – Offshore `interview`

### Calculator pages (29)
- **Power & Distribution** (6): Electrical Power `power` · Power Factor `powerfactor` · Cables `cable` · Generators `generator` · Transformers `transformer` · Battery & UPS `battery`
- **Machines & Drives** (5): Motors `motor` · VFDs & Drives `vfd` · Thrusters `thruster` · Jacking System `jacking` · Cranes `crane`
- **Protection & Power Quality** (4): Short-circuit & Protection `protection` · Earthing & Insulation `insulation` · Harmonics & THD `harmonics` · Lighting `lighting`
- **Power Plant & DP** (2): Power Plant & Load Balance `plant` · PMS / DP / Blackout Simulator `pmssim`
- **Instrumentation & Networks** (5): Signals & Loops `signals` · Temperature Sensors `tempsensors` · Process Measurement `process` · Calibration & Loop Check `calibration` · Networks & Serial Links `network`
- **Testing & Commissioning** (1): Testing & Commissioning `testing`
- **Maths & Conversions** (6): Unit Converter – Mechanical `unitsmech` · Unit Converter – Electrical & Marine `unitselec` · Mathematics `mathbasic` · Geometry & Tanks `geometry` · Circuit Theory Formulas `circuits` · Mechanical, Fluid & Thermal `mechthermal`

### 3D models (92)
The real machine behind each model is in `3D-MODELS-LIST.md`.

- **Full Vessels** (10): Supply Vessel `psv3d` · LNG Carrier `lng3d` · Lattice-Leg Jack-Up `liftboat3d` · Container Ship `container3d` · Car Carrier `carcarrier3d` · Cruise Ship `cruise3d` · Oil Tanker `tanker3d` · Jack-up Barge `jackup3d` · Bulk Carrier `bulk3d` · Accommodation Barge `barge3d`
- **Switchgear & Power** (20): Main Switchboard `msb3d` · Air Circuit Breaker `acb3d` · Shore Connection Box `shorebox3d` · HV Vacuum Breaker `vcb3d` · MCCB `mccb3d` · MCB `mcb3d` · Emergency Switchboard `esb3d` · MCC Drawer `mccdrawer3d` · Contactor `contactor3d` · Overload Relay `overload3d` · Relay & Timer `relay3d` · Transformer `trafo3d` · CT & VT `ctvt3d` · Brushless Alternator `alternator3d` · AVR `avr3d` · UPS `ups3d` · Sealed Lead-Acid Battery `vrla3d` · Lithium Battery Pack `lithium3d` · Ex d Cable Gland `gland3d` · Spring-Clamp Terminal `springterm3d`
- **Motors & Drives** (8): Induction Motor `motor3d` · Variable Frequency Drive `vfd3d` · IGBT Module `igbt3d` · Slip Rings & Brushes `slipring3d` · DC Motor `dcmotor3d` · Soft Starter `softstarter3d` · Motor Brake `brake3d` · Encoder `encoder3d`
- **Engines & Fuel** (5): Two-Stroke Main Engine `mainengine3d` · Four-Stroke Diesel Engine `engine3d` · Engine Governor `governor3d` · Fuel Oil Purifier `purifier3d` · Quick-Closing Fuel Valve `quickvalve3d`
- **Pumps & Hydraulics** (17): Centrifugal Pump `pump3d` · Jockey Pump `jockeypump3d` · Submersible Pump `subpump3d` · Starting Air Compressor `compressor3d` · Screw Compressor `screwcomp3d` · Refrigeration Compressor `refcomp3d` · Reefer Container `reefer3d` · Hydraulic Cylinder `hydcyl3d` · Hydraulic Piston Pump `hydpump3d` · Proportional Valve `propvalve3d` · Solenoid Valve `solenoid3d` · Valve Actuator `valveactuator3d` · Hydrophore System `hydrophore3d` · Hot Water Calorifier `calorifier3d` · Fresh Water Maker `freshwater3d` · Sewage Treatment Plant `stp3d` · Oily Water Separator `ows3d`
- **Propulsion & Steering** (7): Azimuth Thruster `azimuth3d` · Z-Drive Thruster `zdrive3d` · Bow Thruster `bowthruster3d` · CPP `cpp3d` · Voith-Schneider Propeller `vsp3d` · Ram Type Steering Gear `steergear3d` · DP 2 System `dp2sys3d`
- **Navigation & Radio** (10): Radar Scanner Unit `radarscan3d` · Gyro Repeater `gyrorepeater3d` · GPS Receiver & Antenna `gpsnav3d` · AIS Transponder `ais3d` · Voyage Data Recorder `vdrec3d` · Navigation Lights Panel `navpanel3d` · VHF Radio & Antenna `vhfradio3d` · PA & General Alarm `paga3d` · Talk-Back System `talkback3d` · Telephone Exchange `telexchange3d`
- **Sensors & Testing** (5): Pressure Transmitter `transmitter3d` · Pressure Switch `pressuresw3d` · Level Switch `levelsw3d` · Limit & Proximity Switch `limitprox3d` · Multimeter `multimeter3d`
- **Safety & Fire** (4): Fire Detectors `detectors3d` · CO₂ Fire-Fighting System `co23d` · Watertight Door `wtdoor3d` · Lifeboat Davit `davit3d`
- **Cranes & Deck** (6): Offshore Pedestal Crane `pedestal3d` · Hoisting Winch `winch3d` · Slewing Bearing & Drive `slew3d` · Crane Load Pin `loadpin3d` · Anti-Two-Block & Boom Angle Switches `twoblock3d` · Jacking Unit `jacking3d`

### Simulators (18)
- Generator Synchronising Simulator `syncsim`
- Motor Starter Fault Finding Simulator `startsim`
- PID Tuning Simulator `pidsim`
- PLC Ladder Logic Simulator `plcsim`
- Earth Fault Hunt Simulator `efsim`
- Protection Settings Simulator `protsim`
- Multimeter & Insulation Tester Simulator `mmsim`
- 4–20 mA Loop Simulator `loopsim`
- AVR & Excitation Faults Simulator `avrsim`
- UPS & Battery Simulator `upssim`
- Single-Phase Motor Simulator `spsim`
- Steering Gear Simulator `sgsim`
- Blackout Recovery Simulator `bosim`
- Thermal Camera Round Simulator `thsim`
- DP Training & Simulator `https://dp.academy4eto.workers.dev/`
- PMS / DP / Blackout Simulator `pmssim`
- Jacking Training & Simulator `https://jacking-sim.academy4eto.workers.dev/`
- Encoders Training & Simulator `https://encoders.academy4eto.workers.dev/`

### Games
- Dead Rig `deadrig`
<!-- /auto:topics -->
