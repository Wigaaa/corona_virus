# ETO Handbook – Marine Electrical Engineering, Guides & Tools

**Everything an ETO Needs** – by: ETO / Wagdy Mohamed

Online at https://handbook.eto-wagdy-business.workers.dev/ – works in any browser on a phone, tablet or laptop, no install. `ETO-Handbook.html` is the single-file build that is uploaded to the site; `index.html` is the multi-page development version.

**142 pages · 29 calculator pages (267 calculators) + 113 guides · 110 quizzes / 883 questions · 180+ standards cited · 326-term glossary** – v2027.02.04

### 🧮 Calculators
| Group | Pages |
|---|---|
| A – Power & Distribution | Electrical power, power factor, cables, generators, transformers, battery & UPS |
| B – Machines & Drives | Motors, VFD / drives, thrusters, jacking system, cranes |
| C – Protection & Power Quality | Short-circuit & protection, earthing & insulation, harmonics, lighting |
| D – Power Plant & DP | Power plant & load balance (incl. shore power), PMS / DP / blackout simulator |
| E – Instrumentation & Networks | Signals & loops, temperature sensors, process measurement, calibration & loop check, communications & network calculators |
| F – Testing & Commissioning | Field test evaluation |
| G – Maths & Conversions | Unit converters, mathematics, geometry & tanks, circuit theory, mechanical / fluid / thermal |

### 📘 Guides & Knowledge
Guides in groups 1–7 end with a **📝 Quick quiz** tab (8 questions each, instant feedback and score). Questions live in `assets/quiz.js`. The newer guides also end with a **📚 References** tab listing the rules and standards they are based on. Every calculator result carries a “verify with class rules and OEM manuals” note.

| Group | Pages |
|---|---|
| 0 – Electrical Fundamentals | Start here: DC circuits (units, Ohm’s law, series & parallel, Kirchhoff, 24 V voltage drop, batteries), AC fundamentals (sine wave, RMS, R/L/C, impedance, phasors, 50/60 Hz), three-phase (star/delta, √3, 3-phase power, phase sequence, single-phasing), power & power factor (kW/kVA/kvar, PF correction, generator capability), magnetism & machines (Faraday, Lenz, motor/generator action, rotating field, slip), electronics (diodes, rectifiers, transistors, IGBTs, VFD chain, 4–20 mA), earthing & system types (TN/TT/IT, earth faults, earth lamps, IMD, hull return), protection basics (fuses, MCB curves, discrimination, preferential trips), glossary & abbreviations, test instruments, meter tricks, electrical drawings & symbols |
| 1 – Power & Electrical | Power management system, diesel generators, shaft generators (PTO / PTI / PTH), MSB & ESB, transformers, electric motors, high-voltage systems, protection relays & coordination, motor starters, battery & UPS, lighting |
| Automation & Control | IAS, PLCs & alarms · unmanned machinery space (UMS) · PID & closed-loop control · control valves & positioners · control components & relays · position & proximity sensors · level & flow measurement · industrial communications |
| Diesel Engines | Diesel engine basics for ETOs: two-stroke uniflow and four-stroke cycles, main parts, turbocharger and charge air with auxiliary blowers, the supporting systems (fuel, lube oil, cooling, starting air) and their electrical consumers, where the ETO fits; main engine remote control (bridge, ECR & local control, command transfer, telegraph, start & reverse sequence, barred speed range, faults & tests); engine safety & alarm system (alarm vs safety system, shutdowns & slowdowns per IACS UR M35, overspeed, fail-safe wiring & line monitoring, bridge override, testing); engine sensors & instrumentation (sensor map, Pt100 2/3/4-wire, exhaust thermocouples, pressure & level, speed pickups & crank position, checks & calibration); oil mist detection & crankcase safety (hot spot to explosion, OMD types and layouts, explosion relief valves to IACS UR M9/M10, alarm response flowchart, OMD testing); electronically controlled engines (camshaft vs. electronic, ME control units on a double network, hydraulic power supply, fuel injection step by step, Savannah Express lessons); starting & auxiliaries (starting air system, start interlocks, auxiliary blower start/stop, standby pump changeover, start-failure checks); dual-fuel & gas engines (gas vs diesel mode, gas valve unit and double block and bleed, IGF gas detection and ventilation, combustion monitoring, gas trips); emission control (MARPOL Annex VI NOx Tiers and sulphur limits, SCR layout and dosing control, scrubber monitoring and data recording, failure actions); engine troubleshooting (fault-finding method, 4–20 mA NE 43 diagnosis, cylinder comparison, signal path trace, common faults, records) (generator engines: see Diesel Generators in group 1) |
| 2 – DP & Steering | Dynamic positioning, steering gear |
| Thrusters & Propulsion | Thruster systems overview (all families, sea trials), tunnel thrusters, azimuth & retractable thrusters, pods & rim-driven thrusters, Voith-Schneider propellers |
| 3 – Navigation Equipment | Gyrocompass & heading systems · GNSS receivers · speed log · anemometer & wind sensors · echo sounder · radar & ARPA · ECDIS · AIS · autopilot · BNWAS · bridge alert management · VDR / S-VDR · navigation lights |
| 4 – ICT & Communications | Cyber & OT security · GMDSS & radio equipment · onboard networks & satcom |
| 5 – Jack-up & Offshore Systems | Jacking systems, raw water pumps, jetting system, cranes |
| 6 – Auxiliary & Marine Systems | Deck machinery & hydraulics (windlass, mooring winches, brakes, HPUs), watertight doors (SOLAS times and alarms, bridge console modes, local controls, hydraulics, drills and faults), pumps, remote control valves, air compressors, fuel oil & purifiers, fresh water maker, sewage treatment, oily water separator & 15 ppm bilge alarm (MARPOL Annex I, MEPC.107(49), automatic stop, data recording, calibration, faults), ballast water management, chiller & refrigeration, cathodic protection & antifouling (ICCP, anodes, MGPS) |
| Accommodation & Hotel Systems | Galley equipment (galley supply, heating elements & controls, SOLAS II-2 deep-fat fryer and exhaust duct fire safety, faults) · laundry equipment (washer-extractors, tumble dryers, VFD drives, door interlocks, dryer lint fire risk) · lifts on ships |
| 7 – Safety Systems & Hazardous Areas | Emergency shutdown (ESD), offshore fire & gas, ship fire detection (SOLAS II-2/7, FSS Code Ch. 9, detectors, addressable loops, 2-minute rule, testing), general alarm & public address (signal, sound levels, amplifiers and loops, blackout power, tests, loop faults), electrical safety & isolation, Ex / hazardous areas |
| 8 – Operations | Troubleshooting assistant (with fault-finding flowcharts and Yes/No walk-throughs: motor won't start, breaker trips, generator won't sync, generator won't build voltage), emergency first actions (blackout, electrical fire, electric shock, steering & propulsion power loss), cable fault location (continuity & insulation tests, fault-type flowchart, tone tracing, TDR note), earth fault hunting (IT / DC systems, feeder-by-feeder hunt, tools), insulation resistance testing (IEEE 43, PI / DAR, cables & switchboards, HV withstand & step-voltage tests), preventive maintenance guide (with critical spares, storage, reorder calculator), thermography & condition monitoring |
| Future Smart Marine Technologies | Autonomous ships – MASS (IMO MASS Code, remote control centre & link, sensors, fallback), wind-assisted propulsion (rotor, suction & wing sails), hybrid power, batteries & shore power, fully electric ships & charging (Ampere, Ellen, Tycho Brahe, China Zorrilla, Yara Birkeland specs, energy per trip, automatic charging), lithium-ion battery systems, fuel cells & DC grids (PEM cell, types, DC protection, IMO MSC.1/Circ.1647 fuel cell space), SEEMP & energy efficiency (EEXI, CII, DCS, EU ETS / FuelEU, drive saving estimate) |
| Rules & Regulations | SOLAS electrical rules (II-1 Part D: main & emergency source, durations, emergency generator starting, shock & fire precautions) · Port State Control (regimes, inspection steps, detainable electrical deficiencies, pre-arrival checklist) · STCW ETO competences (III/6 certificate, A-III/6 competences, revalidation) · surveys, audits & class |
| 9 – Practical Skills & Career | Workshop tools, handover & documentation, offshore interview preparation |

- Shared engine `assets/common.js`, styles `assets/style.css`, one file per page in `assets/pages/`.
- `python3 build_single_file.py` rebuilds `ETO-Handbook.html` after edits. For the release file set `TERSER=/path/to/terser` (or have `terser` on PATH) – the code is then scrambled (minified + mangled). `node tests/bundle.js` checks the built file.
- The build also runs `tools/build_search_index.py`, which writes `assets/searchidx.js` – the word index of every page section used by the home-page search (do not edit it by hand).
- Training & simulators by the same author: DP Training & Simulator (https://dp.academy4eto.workers.dev/), Jacking Training & Simulator (https://jacking-sim.academy4eto.workers.dev/), Encoders Training & Simulator (https://encoders.academy4eto.workers.dev/) – linked from the home page, the Academy menu, the DP guide and the About page.
- © 2026 Wagdy Mohamed Abdel Aziz – all rights reserved, see `LICENSE`. Every page shows the copyright and version, printouts carry a watermark, and the app shows a warning if the author's name is removed or changed.
- Inputs are remembered in the browser (localStorage).
- Default values are typical examples. Always verify against vessel drawings, nameplates, maker data and class / flag rules.
