/* ETO Handbook – shared engine
   © 2026 Wagdy Mohamed Abdel Aziz (ETO). All rights reserved.
   Personal use only – copying, editing, selling or redistributing without the author's written permission is prohibited. */
(function () {
  'use strict';

  const PAGES = [
    { f: 'power.html', n: 'Electrical Power', i: '⚡', c: '#2563eb', lvl: 1, d: '3-ph / 1-ph current, kW, kVA, kVAR, kW↔HP, DG / transformer / UPS loading, load & voltage balance' },
    { f: 'powerfactor.html', n: 'Power Factor', i: '📐', c: '#db2777', lvl: 1, d: 'Power triangle, PF correction capacitors, two-wattmeter method, combined PF' },
    { f: 'cable.html', n: 'Cables', i: '🔌', c: '#0891b2', lvl: 1, d: 'Ampacity, derating, voltage drop, sizing, starting drop, short-circuit withstand, cable length effect' },
    { f: 'motor.html', n: 'Motors', i: '⚙️', c: '#16a34a', lvl: 1, d: 'FLC for three-phase & single-phase motors, starting current/kVA, slip, torque, overload settings, thermal capacity, starter comparison' },
    { f: 'generator.html', n: 'Generators', i: '🛢️', c: '#ea580c', lvl: 1, d: 'DG loading, load sharing, reverse power, droop, AVR, motor starting, short-circuit, synchronizing' },
    { f: 'transformer.html', n: 'Transformers', i: '🧲', c: '#7c3aed', lvl: 1, d: 'Currents, loading, taps, regulation, temperature rise, losses, efficiency, impedance, Isc' },
    { f: 'battery.html', n: 'Battery & UPS', i: '🔋', c: '#ca8a04', lvl: 1, d: 'Battery sizing, Peukert autonomy, charger, UPS runtime & loading, DC voltage drop, emergency-generator starting battery, battery-room H₂ ventilation, DC fault current' },
    { f: 'protection.html', n: 'Short-circuit & Protection', i: '🛡️', c: '#dc2626', lvl: 2, d: 'Prospective Isc, breaker capacity, trip settings, earth-fault, selectivity, fuses, motor protection' },
    { f: 'insulation.html', n: 'Earthing & Insulation', i: '🧪', c: '#475569', lvl: 2, d: 'IR / PI / DAR, temperature correction, IT-system earth fault, earth (protective) conductor size, NGR, bonding, megger guide' },
    { f: 'vfd.html', n: 'VFDs & Drives', i: '🎛️', c: '#4f46e5', lvl: 2, d: 'Drive sizing, V/f, accel time, DC link, braking resistor, regeneration, input harmonics, affinity laws' },
    { f: 'harmonics.html', n: 'Harmonics & THD', i: '〰️', c: '#0d9488', lvl: 2, d: 'THD-I/V, K-factor, resonance, detuned filters, transformer derating, VFD effect on generators' },
    { f: 'lighting.html', n: 'Lighting', i: '💡', c: '#65a30d', lvl: 2, d: 'Fixture count, lux, spacing, lighting load, emergency lighting battery, voltage drop' },
    { f: 'plant.html', n: 'Power Plant & Load Balance', i: '🏭', c: '#be123c', lvl: 3, d: 'Vessel load balance, PMS thresholds, critical loads, blackout recovery, emergency generator, shore power compatibility & sizing' },
    { f: 'pmssim.html', n: 'PMS / DP / Blackout Simulator', i: '🔄', c: '#be123c', lvl: 3, d: '“What happens if DG1 trips” timeline, spinning reserve, DP split-bus worst-case failure, emergency generator sequence, generator ROCOF' },
    { f: 'bosim.html', n: 'Blackout Recovery Simulator', i: '🔦', c: '#b45309', lvl: 3, d: 'Dark ship in 3D after a real accident: transformer breakers by hand and automatic, dead bus start, emergency generator and its three switches, spring starter, flushing pump that stays off, second blackout, main engine restart; learn, practice and test with score' },
    { f: 'thsim.html', n: 'Thermal Camera Round Simulator', i: '🌡️', c: '#b91c1c', lvl: 3, d: 'Thermography round in 3D with a live thermal picture: feeder panel, starter, fuses, bus bars behind an infrared window, pump motor; loose terminal, overload, unbalance, blown fuse, bearing, reflection, emissivity, distance; learn, practice and test with score' },
    { f: 'syncsim.html', n: 'Generator Synchronising Simulator', i: '🎚️', c: '#be123c', lvl: 3, d: '3D simulator of a 440 V main switchboard: synchronise by hand, share kW and kvar, start a pump and a bow thruster, automatic mode (PMS), shore power without blackout; learn, practice and test with score' },
    { f: 'startsim.html', n: 'Motor Starter Fault Finding Simulator', i: '🔧', c: '#b45309', lvl: 3, d: 'Four 3D starter cabinets with 41 faults: direct on line, star-delta, forward and reverse, duty and standby pumps; multimeter, clamp, insulation tester, live wiring diagram, lock-out and prove dead, repair and test run; learn, practice and test with score' },
    { f: 'pidsim.html', n: 'PID Tuning Simulator', i: '🎛️', c: '#0e7490', lvl: 3, d: '3D cooling water plant of a ship engine with a live controller, trend and piping diagram: P, I and D, manual and automatic, hunting, step test, Ziegler–Nichols, auto-tuning, sticking valve, broken Pt100; learn, practice and test with score' },
    { f: 'plcsim.html', n: 'PLC Ladder Logic Simulator', i: '🪜', c: '#4d5bbf', lvl: 3, d: '3D starting air compressor with a PLC in an open cabinet and a live ladder program: scan cycle, LEDs, normally closed contacts, timers, set and reset, contactor feedback, power flow, measuring from the ladder to the wire, forced input; learn, practice and test with score' },
    { f: 'efsim.html', n: 'Earth Fault Hunt Simulator', i: '⚡', c: '#b45309', lvl: 3, d: '3D main switchboard with an insulation alarm: insulation monitors, injector and fault locator, clamp the feeders, distribution board, lock out, insulation test of cable and consumer; capacitance, faults that come and go, steering gear, two faults, 220 V network; learn, practice and test with score' },
    { f: 'protsim.html', n: 'Protection Settings Simulator', i: '🎚️', c: '#7c3aed', lvl: 3, d: 'Set the trip units of real breakers in 3D so that only the nearest one trips: time-current curves, overload, short-circuit delay, selectivity, motor start, cable limit, generator short-circuit current, tolerances, blackout; learn, practice and test with score' },
    { f: 'mmsim.html', n: 'Multimeter & Insulation Tester Simulator', i: '🧪', c: '#b45309', lvl: 3, d: 'Measure with a real multimeter and a real insulation tester (megger) in 3D: ranges, sockets, prove dead, voltage across a contact, coil, diode, capacitor, Pt100, current, motor windings, insulation 500 V, PI, ghost voltage, wrong socket; learn, practice and test with score' },
    { f: 'avrsim.html', n: 'AVR & Excitation Faults Simulator', i: '⚡', c: '#b45309', lvl: 3, d: '150 kVA alternator in 3D with open terminal box, AVR, multimeter and test battery: no voltage, residual magnetism and field flashing, fuse, lost sensing wire, hunting and stability, P2 and P3, Hz jumper, separate excitation test, rotating diodes, droop; learn, practice and test with score' },
    { f: 'upssim.html', n: 'UPS & Battery Simulator', i: '🔋', c: '#4338ca', lvl: 3, d: '8 kVA online UPS in 3D with battery module, manual bypass box and distribution board: blackout, run time and load, overload, bypass, battery test, maintenance bypass, no battery, weak block under load, battery change, overtemperature, RPO; learn, practice and test with score' },
    { f: 'spsim.html', n: 'Single-Phase Motor Simulator', i: '⚡', c: '#0e7490', lvl: 3, d: '230 V motor with start and run capacitor in 3D, driving a fan or a small compressor: start current, start relay, capacitor test, change of direction, humming motor, broken winding, low voltage, blocked shaft, earth fault; learn, practice and test with score' },
    { f: 'sgsim.html', n: 'Steering Gear Simulator', i: '🛞', c: '#1d4ed8', lvl: 3, d: 'Bridge and steering gear room in 3D: change the pump, 28 s test, steer with the lever and by hand, hydraulic lock, broken pipe, phase failure, blackout, repeat back fault, test before departure; learn, practice and test with score' },
    { f: 'deadrig.html', n: 'Dead Rig', i: '🎮', c: '#b45309', lvl: 3, d: 'Game: an offshore survival game for ETOs. You are alone on a jack-up without power: battery bank, emergency generator, switchboard, black start, synchronising, thruster drive, helideck and distress call; story and fourteen training levels' },
    { f: 'loopsim.html', n: '4–20 mA Loop Simulator', i: '🎚️', c: '#0f766e', lvl: 4, d: 'Oil pressure loop in 3D with loop calibrator and hand pump: measure mA in series and at the test socket, loop power 24 V, source, simulate, SpanCheck, 5-point calibration, zero and span, broken wire, water in the box, too much resistance, wrong range in the PLC; learn, practice and test with score' },
    { f: 'dpcontrol.html', n: 'DP Control System, Networks & UPS (Guide)', i: '🧠', c: '#4f46e5', lvl: 3, d: 'DP computers, operator stations, change-over, I/O & thruster signals, dual network, network storm, UPS & 24 V, joystick, back-up station, software & back-ups, replacing a unit, fault finding, real events' },
    { f: 'dpdrills.html', n: 'DP Emergencies & Drills (Guide)', i: '🚨', c: '#dc2626', lvl: 3, d: 'First minutes, drift-off & drive-off, blackout recovery, thruster, UPS, network & reference failures, fire & back-up station, drill cards, evidence & report, real events' },
    { f: 'dpfmea.html', n: 'DP FMEA, Trials & ASOG (Guide)', i: '📑', c: '#7c3aed', lvl: 3, d: 'Reading the DP FMEA, proving, annual & 5-yearly trials, ETO tests, findings A / B / C, consequence analysis, capability, ASOG, CAM & TAM, alert status, DPVAD, real events' },
    { f: 'dprefs.html', n: 'DP Reference Equipment (Guide)', i: '📍', c: '#0f766e', lvl: 3, d: 'Hydro-acoustic USBL / SBL / LBL, transducer hoist & gate valve, transponders & batteries, taut wire winch & angle sensors, laser & microwave targets, offsets, fault finding, real events' },
    { f: 'dppower.html', n: 'DP Power, Thrusters & Redundancy (Guide)', i: '⚡', c: '#0e7490', lvl: 3, d: 'Redundancy groups, worst-case failure, open / closed bus-tie, hidden failures, common points, PMS & blackout prevention, batteries on DP, thruster failure modes, real events' },
    { f: 'dpsensors.html', n: 'DP Sensors & Position Reference Systems (Guide)', i: '📡', c: '#0284c7', lvl: 3, d: 'Gyros, MRU / VRU, wind sensors, DGNSS, hydro-acoustic, taut wire, laser, microwave, voting, UPS split, moving assets & follow target, fault finding, real events' },
    { f: 'dpsystem.html', n: 'Dynamic Positioning – DP (Guide)', i: '🛰️', c: '#0369a1', lvl: 3, d: 'Start here: how DP works, DP classes, architecture, operating modes, ETO know-how, maintenance, troubleshooting, drift-off & drive-off, lessons' },
    { f: 'thruster.html', n: 'Thrusters', i: '🌀', c: '#1e40af', lvl: 3, d: 'Thruster at X %, VFD & transformer loading, acceleration, thrust, harmonics, cooling' },
    { f: 'jacking.html', n: 'Jacking System', i: '🏗️', c: '#0284c7', lvl: 3, d: 'Jacking load, motor distribution, brakes, brake resistors, cooling, VFD & DG loading, backup power' },
    { f: 'crane.html', n: 'Cranes', i: '🏋️', c: '#a16207', lvl: 3, d: 'Hoist power, hydraulic power, starting, VFD loading, regeneration, generator impact' },
    { f: 'signals.html', n: 'Signals & Loops', i: '📶', c: '#0d9488', lvl: 4, d: '4–20 mA ↔ % ↔ engineering units, NAMUR NE43 status, 0–10 V / 1–5 V, PLC raw counts, loop power budget & max cable length, shunt resistor, HART' },
    { f: 'tempsensors.html', n: 'Temperature Sensors', i: '🌡️', c: '#e11d48', lvl: 4, d: 'Pt100 / Pt1000 (IEC 60751) Ω ↔ °C, RTD 2/3/4-wire lead error, thermocouple type K & J mV ↔ °C with cold-junction compensation, PTC thermistor check' },
    { f: 'process.html', n: 'Process Measurement', i: '🧭', c: '#2563eb', lvl: 4, d: 'DP flow (√ extraction), hydrostatic & DP level ranging (wet / dry leg), pressure units & gauge/abs, transmitter range & turndown, accuracy budget' },
    { f: 'calibration.html', n: 'Calibration & Loop Check', i: '✅', c: '#16a34a', lvl: 4, d: '5-point calibration record (as-found / as-left) with error % span & pass/fail, switch set/reset (deadband) test, loop-check sheet – printable' },
    { f: 'indcomms.html', n: 'Industrial Communications', i: '🔗', c: '#4f46e5', lvl: 4, d: 'Serial (RS-232/422/485), Modbus, PROFIBUS, PROFINET, EtherNet/IP, CAN/J1939, NMEA 0183/2000, HART, EtherCAT, AS-i/IO-Link, troubleshooting & comparison' },
    { f: 'network.html', n: 'Networks & Serial Links', i: '🌐', c: '#4f46e5', lvl: 4, d: 'IPv4 subnet, RS-485 / Modbus RTU timing, NMEA 0183 & AIS decoder, PoE budget' },
    { f: 'troubleshoot.html', n: 'Troubleshooting Assistant', i: '🩺', c: '#dc2626', lvl: 5, d: 'Fault-finding flowcharts with Yes/No walk-throughs, plus equipment → symptom → likely causes → ordered checks → measurements → corrective action for motors, generators, VFDs, UPS, switchboards, batteries, earth faults – plus maker-independent drive fault families' },
    { f: 'emergency.html', n: 'Emergency First Actions (Guide)', i: '🚨', c: '#be185d', lvl: 3, d: 'First-action cards: blackout, electrical fire, electric shock, steering and propulsion power loss; emergency switchboard and steering gear supplies drawn' },
    { f: 'faultrca.html', n: 'Fault Investigation & Root Cause (Guide)', i: '🔬', c: '#0f766e', lvl: 3, d: 'When to investigate, immediate / underlying / root cause, evidence, half-split fault-finding, timeline, 5-whys, fishbone & fault tree, proving the fix, repeat faults, corrective & preventive action, just culture, worked example' },
    { f: 'earthfault.html', n: 'Earth Fault Hunting (Guide)', i: '🔎', c: '#16a34a', lvl: 3, d: 'IT / TN / HV earthing, first and second faults, feeder-by-feeder hunt, DC pole check, tools and intermittent faults' },
    { f: 'cablefault.html', n: 'Cable Fault Location (Guide)', i: '🧵', c: '#0e7490', lvl: 3, d: 'Continuity and insulation tests to classify the fault, fault-type flowchart, cable tracing with a tone tracer, short TDR note' },
    { f: 'testing.html', n: 'Testing & Commissioning', i: '🔬', c: '#0369a1', lvl: 5, d: 'Winding resistance balance, 3-phase IR, earth electrode, loop / PFC, RCD timing, TTR ratio, breaker contact resistance, battery internal resistance, symmetrical components' },
    { f: 'accidents.html', n: 'Real Accidents for the ETO (Guide)', i: '📰', c: '#b45309', lvl: 5, d: 'Official accident reports for the ETO: Dali (loose control wire, two blackouts), Queen Mary 2 (capacitor explosion, dead alarm), STI Winnie (fatal shock at a 440 V starter panel) – what failed, why, and what to check on your own ship' },
    { f: 'drydock.html', n: 'Electrical Work in Dry Dock (Guide)', i: '🛳️', c: '#0369a1', lvl: 5, d: 'Dry docking for the ETO: planning & job list, spares, shore power & hull earthing, emergency power, shipyard workers, underwater equipment, switchboard & motors, class items, tests before flooding, sea trial, records, real accidents' },
    { f: 'newbuild.html', n: 'Newbuilding & Commissioning (Guide)', i: '🏗️', c: '#0f766e', lvl: 3, d: 'The ETO at the shipyard: checking drawings, factory acceptance test (FAT), new cables & earthing, first power, harbour tests, sea trial, software & cyber, punch list, delivery & guarantee' },
    { f: 'testsw.html', n: 'Testing Switchgear & Control Parts (Guide)', i: '🧪', c: '#0f766e', lvl: 5, d: 'How to test a fuse, MCB, MCCB, RCD, contactor, overload relay, relay, timer, push button, emergency stop and control transformer: test leads drawn, good and bad readings, limits, common mistakes' },
    { f: 'testmot.html', n: 'Testing Motors, Generators & Transformers (Guide)', i: '🌀', c: '#1d4ed8', lvl: 5, d: 'How to test a three-phase, single-phase and DC motor, alternator windings, rotating diodes, brake, heater, transformer, current and voltage transformer: test leads drawn, good and bad readings, makers’ limits, common mistakes' },
    { f: 'testsens.html', n: 'Testing Sensors & Field Devices (Guide)', i: '📡', c: '#0e7490', lvl: 5, d: 'How to test a Pt100, thermocouple, 4–20 mA transmitter, pressure switch, level switch, limit switch, proximity switch, encoder, solenoid valve and load cell: test leads drawn, good and bad readings, makers’ limits, common mistakes' },
    { f: 'testcomp.html', n: 'Testing Electronic Components (Guide)', i: '🔬', c: '#6d28d9', lvl: 5, d: 'How to test a resistor, potentiometer, capacitor, inductor, diode, Zener diode, LED, transistor, MOSFET, optocoupler, varistor, NTC and PTC: test leads drawn, good and bad readings, common mistakes' },
    { f: 'testpow.html', n: 'Testing Power Electronics (Guide)', i: '⚡', c: '#b45309', lvl: 5, d: 'How to test a bridge rectifier, thyristor (SCR), triac, IGBT, solid-state relay, DC bus capacitor, frequency drive (VFD), soft starter, 24 V power supply, UPS and battery charger: test leads drawn, good and bad readings, makers’ limits, common mistakes' },
    { f: 'testpcb.html', n: 'Testing Circuit Boards & PLC Cards (Guide)', i: '🧩', c: '#15803d', lvl: 5, d: 'How to find a bad electronic card: wrist strap and static protection, visible damage, supply voltages, fuse on the board, card lamps, digital and analogue inputs and outputs, relay output, backup battery, changing the card. No board repair' },
    { f: 'maintenance.html', n: 'Preventive Maintenance & Spares (Guide)', i: '🛠️', c: '#16a34a', lvl: 5, d: 'Recommended PM steps & intervals for motors, generators, switchboards, VFDs, UPS, batteries, emergency generator, transformers, lighting, cables & deck equipment' },
    { f: 'condition.html', n: 'Thermography & Condition Monitoring (Guide)', i: '📡', c: '#c2410c', lvl: 3, d: 'Thermography surveys, vibration points & ISO zones, insulation trending & PI, motor current analysis, partial discharge, oil analysis' },
    { f: 'energyeff.html', n: 'SEEMP & Energy Efficiency (Guide)', i: '🌱', c: '#15803d', lvl: 3, d: 'SEEMP Parts I–III, EEXI & power limitation, CII, IMO DCS, EU ETS & FuelEU, electrical saving measures and a drive saving estimate' },
    { f: 'safety.html', n: 'Electrical Safety & Isolation (Guide)', i: '🦺', c: '#b91c1c', lvl: 6, d: 'Knowledge guide for ETOs: electrical hazards, safe isolation, LOTO, prove-test-prove, HV safety, stored energy, PPE & live working, permit to work, emergency response' },
    { f: 'arcflash.html', n: 'Arc Flash (Guide)', i: '💥', c: '#c2410c', lvl: 6, d: 'Arc flash on board: what happens, causes, fault current & clearing time, boundaries, reading the label, arc-rated clothing, light detection, zone interlock & maintenance mode, arc-tested switchboards, racking, first aid, real accidents' },
    { f: 'hazardous.html', n: 'Hazardous Areas & Ex Equipment (Guide)', i: '💥', c: '#ea580c', lvl: 6, d: 'Knowledge guide: zones, gas groups & T-classes, EPL & ATEX categories, all Ex protection types, reading Ex markings, installation, intrinsic safety, inspection & maintenance, marine areas' },
    { f: 'gasentry.html', n: 'Gas Detectors & Enclosed Space Entry (Guide)', i: '🧪', c: '#ea580c', lvl: 3, d: 'SOLAS XI-1/7 four-gas instruments, IMO MSC.581(110) safe-entry values (20.9 % O₂, < 1 % LFL, < 50 % OEL) & entry sequence, isolation & the electrical side, drills every two months, calibration, maintenance & faults' },
    { f: 'firegas.html', n: 'Fire & Gas Systems – Offshore (Guide)', i: '🧯', c: '#dc2626', lvl: 6, d: 'F&G architecture, interfaces, fire & gas detectors, set-points, voting & Cause and Effect, inhibits, suppression & protective actions, ETO know-how, maintenance, gas calibration, fire detector tests & troubleshooting' },
    { f: 'thrusterguide.html', n: 'Thruster Systems – Overview (Guide)', i: '🌀', c: '#1e40af', lvl: 3, d: 'All thruster families incl. rim-driven, Voith-Schneider, waterjet & CRP, FP / CP, cavitation, drive train, readiness chain, protection, DP interface, sea trials, maintenance & troubleshooting' },
    { f: 'thrustertunnel.html', n: 'Tunnel Thrusters (Guide)', i: '↔️', c: '#1e40af', lvl: 3, d: 'Bow & stern tunnel thrusters: construction, FP / CP / PM & rim-driven variants, speed, cavitation & ventilation, auxiliaries, maintenance & faults' },
    { f: 'thrusterpod.html', n: 'Pods & Rim-Driven Thrusters (Guide)', i: '🔋', c: '#1e40af', lvl: 3, d: 'Motor in the water: pods & rim-driven units – slip rings, cooling, bearings & seals, insulation, monitoring, windmilling safety, maintenance & faults' },
    { f: 'thrustervsp.html', n: 'Voith-Schneider Propellers (Guide)', i: '🌀', c: '#1e40af', lvl: 3, d: 'Cycloidal propellers: blade pivoting & the steering centre, servomotors & control, electric eVSP, maintenance & faults' },
    { f: 'waps.html', n: 'Wind-Assisted Propulsion (Guide)', i: '⛵', c: '#0e7490', lvl: 3, d: 'Rotor, suction & wing sails: Magnus effect, motors & drives, control & blackout safe state, DNV WAPS notation, checks & faults' },
    { f: 'thrusterazimuth.html', n: 'Azimuth & Retractable Thrusters (Guide)', i: '🧭', c: '#1e40af', lvl: 3, d: 'L- & Z-drive azimuths, steering & feedback, CP pitch system, retractable & combined azimuth / tunnel units, contra-rotating (CRP), maintenance & faults' },
    { f: 'jackingguide.html', n: 'Jacking Systems (Guide)', i: '🏗️', c: '#0284c7', lvl: 3, d: 'Electric rack-and-pinion and hydraulic jacking, drives & brakes, RPD & load monitoring, preload, maintenance & troubleshooting' },
    { f: 'dieselbasics.html', n: 'Diesel Engine Basics (Guide)', i: '🛢️', c: '#92400e', lvl: 3, d: 'Two-stroke & four-stroke cycles, in-line & V engines, cylinder numbering, fuel injection types, engine type name & rating plate, main parts, turbocharger & charge air, the supporting systems and their electrical consumers, where the ETO fits' },
    { f: 'meremote.html', n: 'Main Engine Remote Control (Guide)', i: '🎛️', c: '#92400e', lvl: 3, d: 'Bridge, ECR & local control, command transfer, telegraph & lever, start & reverse sequence, speed control & barred speed range, faults & tests' },
    { f: 'mesafety.html', n: 'Engine Safety & Alarm System (Guide)', i: '🚨', c: '#92400e', lvl: 3, d: 'Alarm vs safety system, shutdowns & slowdowns (IACS UR M35), overspeed, fail-safe wiring & line monitoring, bridge override, testing & faults' },
    { f: 'mesensors.html', n: 'Engine Sensors & Instrumentation (Guide)', i: '🌡️', c: '#92400e', lvl: 3, d: 'Sensor location map, Pt100 2/3/4-wire, exhaust thermocouples & compensating cable, pressure & level, speed pickups & crank position, checks & calibration' },
    { f: 'shaftpower.html', n: 'Shaft Power, Torque & Fuel Flow Meters (Guide)', i: '🎚️', c: '#92400e', lvl: 3, d: 'Torsion meter with strain gauge or twist angle, zero setting with the turning gear, fuel flow meters, supply minus return, ShaPoLi power limit, fault finding, g/kWh' },
    { f: 'meomd.html', n: 'Oil Mist Detection & Crankcase Safety (Guide)', i: '💥', c: '#92400e', lvl: 3, d: 'Hot spot to explosion, oil mist detector types and layouts, explosion relief valves (IACS UR M9/M10), alarm response flowchart and OMD testing.' },
    { f: 'meelec.html', n: 'Electronically Controlled Engines (Guide)', i: '🖥️', c: '#92400e', lvl: 3, d: 'Camshaft vs. electronic engines, ME control units on a double network, hydraulic power supply, fuel injection step by step, Savannah Express lessons and ETO checks.' },
    { f: 'enginelaptop.html', n: 'Connecting a Laptop to an Engine Controller (Guide)', i: '💻', c: '#92400e', lvl: 3, d: 'Service laptop on a diesel engine: adapter, cables, service connector, lamps and settings, no connection (which half is broken), J1939 plug pins, 60 ohm test, adapter error numbers, reading fault codes, trainer mode, licence' },
    { f: 'mestart.html', n: 'Engine Starting & Auxiliaries (Guide)', i: '💨', c: '#92400e', lvl: 3, d: 'Starting air system, start interlocks chain, auxiliary blower start/stop, standby pump changeover, engine-side auxiliaries and start-failure checks.' },
    { f: 'medf.html', n: 'Dual-Fuel & Gas Engines (Guide)', i: '🔥', c: '#92400e', lvl: 3, d: 'Gas mode vs diesel mode, gas valve unit and double block and bleed, gas detection and ventilation (IGF Code), combustion monitoring, gas trips and ETO checks.' },
    { f: 'meemis.html', n: 'Emission Control – Electrical Side (Guide)', i: '🌫️', c: '#92400e', lvl: 3, d: 'MARPOL Annex VI NOx Tiers and sulphur limits, SCR layout and dosing control, scrubber (EGCS) monitoring and data recording, failures and calibration checks.' },
    { f: 'metrouble.html', n: 'Engine Troubleshooting (Guide)', i: '🩺', c: '#92400e', lvl: 3, d: 'Fault-finding method, sensor vs real fault (4–20 mA NE 43 bands, cylinder comparison, signal path trace), common and classic engine faults (scavenge fire, crankcase explosion, surging), smoke colours, performance readings and the records to keep.' },
    { f: 'alternator3d.html', n: 'Brushless Alternator 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'Turn it, cut it open, disassemble it and run it: frame, stator, rotor, exciter, rotating diodes, PMG, AVR, bearings. What each part does, what fails, what to check; follow the power step by step' },
    { f: 'avr3d.html', n: 'AVR 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'Automatic voltage regulator of an alternator opened, with terminals, fuse, rectifiers, transistor, sensing transformer, potentiometers, jumpers and test meters' },
    { f: 'motor3d.html', n: 'Induction Motor 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'Turn it, cut it open, disassemble it and run it: frame, stator, cage rotor, bearings, seals, fan, terminal box and links, thermistors, heater, drain plugs. What each part does, what fails, what to check; follow the power step by step' },
    { f: 'acb3d.html', n: 'Air Circuit Breaker 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'After a real Siemens 3WL1, 1600 A, withdrawable. Turn it, cut it open, disassemble it and run it: contacts, arc chutes, spring, coils, trip unit, shutter, racking. Watch it charge, close, trip and rack out; what fails and what to check' },
    { f: 'mccb3d.html', n: 'MCCB 3D Model', i: '🧊', c: '#0f766e', lvl: 2, d: 'Moulded-case circuit breaker after the Siemens VL250, 3 poles, 250 A. Look inside: contact arm, arc plates, toggle springs, latch, bimetal, magnet, trip bar. With settings Ir and Ii, reset after a trip, tests, torque and faults' },
    { f: 'contactor3d.html', n: 'Contactor 3D Model', i: '🧊', c: '#7c3aed', lvl: 3, d: 'After a real Siemens SIRIUS 3RT1054, 55 kW, 115 A. Turn it, cut it open, disassemble it and run it: main contacts, arc chute, magnet, coil, springs, auxiliary contacts. Watch it pull in, hold itself and open; what fails (wear, chatter, welding) and what to check' },
    { f: 'overload3d.html', n: 'Overload Relay 3D Model', i: '🧊', c: '#0f766e', lvl: 2, d: 'Thermal overload relay after the Siemens 3RU2126, up to 40 A. Look inside: bimetals with heater windings, trip slides, phase-loss lever, latch, contacts 95–96 and 97–98. With setting the current, manual or automatic reset, TEST and STOP, tests and faults' },
    { f: 'azimuth3d.html', n: 'Azimuth Thruster 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'After a real ABB Azipod CO1250, a podded electric thruster. Turn it, cut it open, disassemble it and run it: steering motors, slewing bearing, slip rings, strut, permanent-magnet motor, seals, propeller. What fails and what to check' },
    { f: 'valveactuator3d.html', n: 'Valve Actuator 3D Model', i: '🧊', c: '#0369a1', lvl: 2, d: 'After a real AUMA SA 14.2 with AM 02.1 controls, an electric motor-operated valve actuator. Turn it, cut it open, disassemble it and run it: motor, worm gear, stem nut, handwheel, limit and torque switches, reversing contactors, circuit boards, local controls. Watch it open and close, trip on torque and move by hand; what fails and what to check' },
    { f: 'trafo3d.html', n: 'Transformer 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'After a real Siemens GEAFOL cast-resin transformer, 1,250 kVA, 10 / 0.4 kV. Turn it, cut it open and disassemble it: core, LV and HV foil windings, insulating cylinder, delta rods, tapping links, neutral bar, fans, Pt100 sensors, temperature controller. Follow the field, the currents and the cooling air and move the tapping, with data, tests, faults and torques' },
    { f: 'refcomp3d.html', n: 'Refrigeration Compressor 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'After a real Carlyle / Carrier 06E semi-hermetic compressor with six cylinders. Turn it, cut it open, disassemble it and run it: motor cooled by the suction gas, crankshaft, pistons, valve plates, capacity control, oil pump, crankcase heater and terminal box. With data, protection settings, checks, faults and motor burn-out' },
    { f: 'screwcomp3d.html', n: 'Screw Compressor 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'A semi-hermetic twin-screw refrigeration compressor after the section drawings of a real one. Turn it, cut it open, disassemble it and run it: motor cooled by cold gas, two screws, slide valve with piston, oil separator, terminals and motor protection.' },
    { f: 'subpump3d.html', n: 'Submersible Pump 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'After a real KSB UPA S 250 submersible pump with UMA 150 motor, the same kind as raw water pumps on jack-ups. Turn it, cut it open, disassemble it and run it: water-filled motor, thrust bearing with tilting pads, diaphragm, coupling, two stages with impellers, wear rings, check valve, cable and Pt100. With data, connection, insulation test, checks and faults' },
    { f: 'cpp3d.html', n: 'CPP 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Controllable pitch propeller after the MAN Alpha VBS Mk 5. Turn it, cut it open, disassemble it: piston, crosshead, crank rings, oil distribution unit, safety valves and pitch feedback, with ten working steps.' },
    { f: 'vsp3d.html', n: 'Voith-Schneider Propeller 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'Cycloidal propeller after the Voith VSP 32. See the five blades swing, the steering centre, cranks, control rod and the two servomotors, and how it pushes in every direction. With data, electric control, pitch sensor check, faults and care' },
    { f: 'psv3d.html', n: 'Supply Vessel 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'A complete platform supply vessel cut open: engines, split switchboard, thrusters, DP, cargo tanks, bridge' },
    { f: 'jackup3d.html', n: 'Jack-up Barge 3D Model', i: '🧊', c: '#c2410c', lvl: 3, d: 'A complete jack-up barge: legs, hydraulic pin jacks, crane, helideck, generators, raw water pumps and what happens in a blackout' },
    { f: 'barge3d.html', n: 'Accommodation Barge 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'A complete work barge with 300 beds, eight anchor winches, crane and helideck' },
    { f: 'liftboat3d.html', n: 'Lattice-Leg Jack-Up 3D Model', i: '🧊', c: '#c2410c', lvl: 3, d: 'A self-propelled jack-up with four lattice legs, 48 rack and pinion motors, drives, chocks and thrusters' },
    { f: 'container3d.html', n: 'Container Ship 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'Real 1781 TEU ship with 641 reefer plugs, own cranes, heeling water and blackout' },
    { f: 'carcarrier3d.html', n: 'Car Carrier 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'A real type of car and truck carrier: 12 car decks, ramps, movable decks, fans and dampers, fire zones, CO₂, dead tank gauges, blackout' },
    { f: 'cruise3d.html', n: 'Cruise Ship 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'A real type of cruise ship: power station, two switchboard rooms, hotel load, fire zones, water mist, half the plant lost, blackout, lifeboats' },
    { f: 'bulk3d.html', n: 'Bulk Carrier 3D Model', i: '🧊', c: '#a16207', lvl: 3, d: 'A real 57,400 t bulk carrier in 3D: five holds, four cranes with grabs, hatch covers, ballast, water level alarms, engine, steering, blackout' },
    { f: 'lng3d.html', n: 'LNG Carrier 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'After a real ship, the Al Hamra: 290 m long, four round tanks for about 135,000 m³ of LNG, steam turbine. Turn it, cut it open and run it: boil-off gas and compressor house, gas burners, turbo generators, cargo pumps inside the LNG, emergency shut-down with shore link, and the real blackout of the LNG Aries.' },
    { f: 'tanker3d.html', n: 'Oil Tanker 3D Model', i: '🧊', c: '#9a3412', lvl: 3, d: 'After a real ship, the Suvretta: 250 m long, 14 tanks for 128,937 m³ of oil, three cargo pumps of 3,000 m³/h. Turn it, cut it open and run it: dangerous zones, inert gas from the boiler to the deck seal, pump room with shaft glands, fan and gas detectors, tank radar, and the real explosion on the Esso Mersey.' },
    { f: 'solenoid3d.html', n: 'Solenoid Valve 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'After the Danfoss EV220B 6 with coil BB. Turn it, cut it open, disassemble it and switch it on: diaphragm with pilot orifice, armature, spring, tube, shading ring, winding, cable plug. With coil test, coil change, checks and faults' },
    { f: 'quickvalve3d.html', n: 'Quick-Closing Fuel Valve 3D Model', i: '🧊', c: '#c2410c', lvl: 3, d: 'The valve that takes the fuel away from a fire: a DN 80 tank valve cut open, with spring, half-moon latch and air cylinder, and the red control box outside the engine room. Trip it, reset it, and see what a piece of wire does.' },
    { f: 'propvalve3d.html', n: 'Proportional Valve 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'Hydraulic proportional valve cut open, after Rexroth 4WRAE 6: spool, springs, solenoids, electronics, plug, tests and faults.' },
    { f: 'transmitter3d.html', n: 'Pressure Transmitter 3D Model', i: '🧊', c: '#0369a1', lvl: 2, d: 'Pressure transmitter after a real Siemens type. Look inside: diaphragm, filling oil, silicon chip, electronics, display, keys, terminals, test socket. With wiring, 4–20 mA table, zero and loop test, faults and Ex rules' },
    { f: 'gland3d.html', n: 'Ex d Cable Gland 3D Model', i: '🧊', c: '#b45309', lvl: 2, d: 'Flameproof cable gland after a real CMP type for braid and armour. Fit it step by step: strip, entry item, cone, sleeve, body, outer nut. With size table, turns of the nut, why the thread stops a flame, inspection and faults' },
    { f: 'softstarter3d.html', n: 'Soft Starter 3D Model', i: '🧊', c: '#0f766e', lvl: 2, d: 'Soft starter after a real ABB type for motors up to 315 kW, opened: thyristor stacks, bypass contactor, current transformers, control board and fans. Follow the current during start, run and stop. With parts, settings, thyristor test and faults' },
    { f: 'ups3d.html', n: 'UPS 3D Model', i: '🧊', c: '#4338ca', lvl: 2, d: 'Online UPS after a real Eaton type with battery module, opened: terminals, filter, rectifier, DC capacitors, inverter, static bypass, battery packs. Follow the current with mains, at a blackout and on bypass. With modes, lamps, battery change and faults' },
    { f: 'springterm3d.html', n: 'Spring-Clamp Terminal 3D Model', i: '🧊', c: '#475569', lvl: 2, d: 'The small rail terminal in every panel cut open, after the real type of the Dali accident: a good wire, a wire with its label too low and a loose wire. How the spring holds and how to find the bad one.' },
    { f: 'igbt3d.html', n: 'IGBT Module 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'The power switch inside a drive cut open, after a real 1200 V 400 A module: chips, bond wires, ceramic boards, terminals, gate, how it dies and how to test it.' },
    { f: 'vrla3d.html', n: 'Sealed Lead-Acid Battery 3D Model', i: '🧊', c: '#ca8a04', lvl: 3, d: 'Sealed 12 V battery cut open, in the size of a real Panasonic type: six cells, plates, glass mat, straps, valves, charging, test and change.' },
    { f: 'lithium3d.html', n: 'Lithium Battery Pack 3D Model', i: '🧊', c: '#7c3aed', lvl: 3, d: 'Marine lithium-ion battery pack after Corvus Orca, opened: modules, cells, busbars, contactors, pre-charge, fans, gas duct and battery stop.' },
    { f: 'encoder3d.html', n: 'Encoder 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Hollow shaft encoder after a real Baumer type, cut open: clamping ring, spring plate, bearings, light source, code disc, sensor, board and plug. How it finds speed and direction. With signals, pins and wire colours, cable length, faults and how to change it' },
    { f: 'ctvt3d.html', n: 'CT & VT 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'Current transformer and voltage transformer after two real ABB types, cut open and connected to an ammeter and a voltmeter: core, windings, HV fuse, test terminals with short link, earthing. Why a CT must never be open and a VT never shorted. With calculations, meter change and faults' },
    { f: 'mcb3d.html', n: 'MCB 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'Miniature circuit breaker after the real ABB S200, two poles, cut open: handle, latch, bimetal, coil with plunger, contacts, arc runners and arc plates. Overload and short circuit step by step. With curves B, C and D, fault finding and how to change it' },
    { f: 'multimeter3d.html', n: 'Multimeter 3D Model', i: '🧊', c: '#4338ca', lvl: 3, d: 'A real hand-held multimeter opened: four split sockets, two sand-filled 1000 V fuses, shunt and rotary switch. Measure voltage and current the right way, then see what happens when the lead stays in the A socket.' },
    { f: 'detectors3d.html', n: 'Fire Detectors 3D Model', i: '🧊', c: '#b91c1c', lvl: 3, d: 'Smoke, heat and flame detector after real types: Apollo Discovery and FlameSpec IR3. Dark chamber, thermistor, three infrared eyes, base and address card, test, cleaning, faults, data' },
    { f: 'limitprox3d.html', n: 'Limit & Proximity Switch 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Roller lever limit switch and M18 proximity switch on one door edge: cam, snap contacts, coil, eddy currents, wiring, setting and faults' },
    { f: 'relay3d.html', n: 'Relay & Timer 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Plug-in relay with socket and multifunction timer after real types: coil, armature, contacts, terminal numbers, timer functions, setting, faults' },
    { f: 'levelsw3d.html', n: 'Level Switch 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Magnetic float switch and vibrating fork switch after real types, on one cut-open tank: magnets, contacts, crystal, alarm wiring, test, faults' },
    { f: 'wtdoor3d.html', n: 'Watertight Door 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'After a real Winel Albatros hydraulic sliding door. Turn it, cut it open, disassemble it and run it: valve with door handles, pump, two cylinders, wedge blocks, rubber seal, accumulator, hand pump, emergency station and wheelhouse panel' },
    { f: 'davit3d.html', n: 'Lifeboat Davit 3D Model', i: '🧊', c: '#c2410c', lvl: 3, d: 'After a real Ningbo NMD85KN gravity davit with its winch. Turn it, cut it open, disassemble it and run it: arms, wire falls, lifeboat, gripes, speed brake, hand brake, ratchet, motor, crank, limit switches, starter box and remote wire' },
    { f: 'jockeypump3d.html', n: 'Jockey Pump 3D Model', i: '🧊', c: '#b91c1c', lvl: 3, d: 'After a real DESMI MVA pump. Turn it, cut it open, disassemble it and run it: motor, coupling, shaft seal, eight impellers and guide vanes, check valve, gauge, pressure switch and starter. Why it starts, stops and never may run dry' },
    { f: 'calorifier3d.html', n: 'Hot Water Calorifier 3D Model', i: '🧊', c: '#c2410c', lvl: 3, d: 'After a real Rycroft electric calorifier: tank, copper lining, heater, thermostats, low water probe and panel, cut open.' },
    { f: 'hydrophore3d.html', n: 'Hydrophore System 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Hydrophore unit with pressure tank, two pumps, check valves, pressure switches, gauge glass, safety valve and control box, cut open' },
    { f: 'freshwater3d.html', n: 'Fresh Water Maker 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'Plate type fresh water generator: vacuum, ejector, evaporating and cooling plates, salinity cell, dump valve' },
    { f: 'stp3d.html', n: 'Sewage Treatment Plant 3D Model', i: '🧊', c: '#4d7c0f', lvl: 3, d: 'Hamworthy Super Trident STC-13 cut open: air room, settling room, contact room, blower, air lift, floats, dosing pumps, control panel' },
    { f: 'pressuresw3d.html', n: 'Pressure Switch 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Bellows pressure switch cut open, after Danfoss KP 36: bellows, springs, snap contacts, setting, wiring, tests and faults.' },
    { f: 'mccdrawer3d.html', n: 'MCC Drawer 3D Model', i: '🧊', c: '#475569', lvl: 3, d: 'Motor starter drawer after the ABB MNS module 8E. Turn the handle to OFF, TEST and MOVE, pull it out to the isolated position, open it and disassemble it: breaker, contactor, overload relay, spring contacts, control plug, live bars. With positions, contact checks, faults' },
    { f: 'vcb3d.html', n: 'HV Vacuum Breaker 3D Model', i: '🧊', c: '#9f1239', lvl: 3, d: 'High-voltage vacuum circuit breaker after the ABB VD4 for 12 kV. Open a pole and see the contacts in the vacuum bottle, wind the spring, close and open it, rack it in and watch the shutters. With data, operation, tests, maintenance and faults' },
    { f: 'hydpump3d.html', n: 'Hydraulic Piston Pump 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'After a real Rexroth A10VG 45 axial piston pump with electric proportional control EP. Turn it, cut it open, disassemble it and run it: nine pistons, cradle, positioning piston, two solenoids with spool and feedback lever, boost pump, high-pressure valves, pressure cut-off. See how the current sets the flow and its direction, with data, solenoid values, checks and faults' },
    { f: 'hydcyl3d.html', n: 'Hydraulic Cylinder 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'Hydraulic cylinder after Rexroth CDH2, cut open: force out and in, seals, soft stop, throttle screw and built-in position sensor' },
    { f: 'brake3d.html', n: 'Motor Brake 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'After a real INTORQ BFK458 spring-applied brake with rectifier. Turn it, cut it open, disassemble it and switch it: springs, armature plate, air gap, coil, linings, torque ring, hand release, micro-switch. Watch it open, stop fast with DC switching and late with AC switching, wear out and get its gap set again, with data, wiring, faults and checks' },
    { f: 'ows3d.html', n: 'Oily Water Separator 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Plate separator with 15 ppm bilge alarm cut open: wavy plates, baffle, second filter, floats, three-way valve, measuring cell, terminals, cleaning and faults.' },
    { f: 'co23d.html', n: 'CO₂ Fire-Fighting System 3D Model', i: '🧊', c: '#b91c1c', lvl: 3, d: 'After a real Autronica system: CO₂ room with 8 cylinders, cylinder valves, pilot gas, time delay, non-return valves, master valves, release cabinets, siren, fan stop and nozzles. Turn it, open it, disassemble it, see a release step by step' },
    { f: 'reefer3d.html', n: 'Reefer Container 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'A 40 ft reefer cut open, unit after a real Carrier PrimeLINE: scroll compressor, condenser, economizer, expansion valve, evaporator, heaters, control box, T-bar floor, cargo, air way, plug and ship’s socket. Turn it, open it, disassemble it, step by step' },
    { f: 'msb3d.html', n: 'Main Switchboard 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'A complete 440 V main switchboard, 7 m long, after a real Siemens board, from the front, inside and behind: generator panels, synchroscope, bus tie, bus bars, feeders, group starters, 220 V section and shore connection. Synchronise, share the load, find an earth fault, recover from a blackout, isolate and earth' },
    { f: 'esb3d.html', n: 'Emergency Switchboard 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'A complete 440 V emergency switchboard, 3.6 m long, after a real ship and real Siemens cubicles: emergency generator panel with controller, supply from the main switchboard, feeders, 220 V transformer section and 24 V battery chargers. Make a blackout, see why it does not start, test it under load, find an earth fault and isolate both supplies' },
    { f: 'shorebox3d.html', n: 'Shore Connection Box 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'A 440 V, 400 A shore connection box on the ship’s side, after real parts from ITT, Siemens and DEIF: five plugs in fixed order, phase sequence switch 1-0-2, breaker, meters, copper bars and cables. Connect the ship step by step, find a wrong phase order, a missing phase and a hot plug, see why the breaker does not close and disconnect with the earth last.' },
    { f: 'navpanel3d.html', n: 'Navigation Lights Panel 3D Model', i: '🧊', c: '#b91c1c', lvl: 3, d: 'The bridge panel, the controller with relays and fuses and a red LED port sidelight, after the R. STAHL Tranberg TEF4800 and the Den Haan DHR60 LED. Press At Sailing, let the spare light take over, lose the main supply, find a blown fuse, use the hand control when the panel is dead and look inside the lantern.' },
    { f: 'talkback3d.html', n: 'Talk-Back System 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'The intercom between the bridge and the ship, after the Phontech CIS 3101: master station, cabin station, call unit and horn loudspeaker for the mooring deck. Call, speak and listen on two wires, call everybody, and find a dead line, hum, howling, a wrong jumper and water in the horn.' },
    { f: 'paga3d.html', n: 'PA & General Alarm 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'The amplifier rack, the PA panel, the alarm panel and three loudspeakers, after the Zenitel SPA-V2. Press General Alarm, speak over the tone, lose an amplifier, lose the mains, find a short on deck and see the two supplies before you open it.' },
    { f: 'vhfradio3d.html', n: 'VHF Radio & Antenna 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'A fixed VHF radio with DSC after the SAILOR 7222: control unit with touch screen, transceiver unit, handset and two antennas of 1.2 m. Listen on channel 16 and 70, send with 25 W, hold the distress button, run the self test, find water in the antenna plug and a blown fuse.' },
    { f: 'gyrorepeater3d.html', n: 'Gyro Repeater 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'Two gyro repeaters after Anschütz: the steering repeater with 360° card and 10° card, stepping motors and board, and the bearing repeater on its stand with sight. Read the heading telegram, take a bearing, find a card that is off and a cable without data.' },
    { f: 'gpsnav3d.html', n: 'GPS Receiver & Antenna 3D Model', i: '🧊', c: '#15803d', lvl: 3, d: 'A ship’s GPS navigator after Furuno GP-170 with big and small antenna. Look into the antenna, the taped joint and the main board, read the satellite page, see a mast in the way, water in the plug and a jammer.' },
    { f: 'telexchange3d.html', n: 'Telephone Exchange 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'The automatic telephone exchange of a ship after SeaCom 2100 (AlphaConnect Classic). Swing the boards up, follow a call from a cabin to the engine room, read the lamps, find a dead line, a missing supply and the bad board.' },
    { f: 'radarscan3d.html', n: 'Radar Scanner Unit 3D Model', i: '🧊', c: '#0e7490', lvl: 3, d: 'The radar scanner from the mast after JRC NKE-2103 (X-band, 10 kW). Open the housing on its hinge, follow the pulse out and the echo back, take the magnetron out, find out why it does not turn.' },
    { f: 'ais3d.html', n: 'AIS Transponder 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Class A AIS after Furuno FA-150: antenna, transponder, monitor, pilot plug, power supply. Open the box, turn it round, follow the own message out and the other ship in, find out why it is dead.' },
    { f: 'vdrec3d.html', n: 'Voyage Data Recorder 3D Model', i: '🧊', c: '#7c3aed', lvl: 3, d: 'The black box of a ship: main unit opened, fixed capsule cut open, float-free capsule, alarm panel and microphone. Lose the mains, sink the ship, watch the capsule come free and save the data after an incident.' },
    { f: 'loadpin3d.html', n: 'Crane Load Pin 3D Model', i: '🧊', c: '#a16207', lvl: 3, d: 'A load pin with strain gauges at the boom head, cut open: shackle, junction box, amplifier, relays, driver’s panel and hoist valve – see the warning, the stop, the turned pin and the broken wire' },
    { f: 'winch3d.html', n: 'Hoisting Winch 3D Model', i: '🧊', c: '#a16207', lvl: 3, d: 'A hydraulic crane winch cut open: gear motor, over-running clutch, spring brake with plates, three planet stages, drum, rope end and rotary limit switch – hoist, stop, lower, and see why the load falls when the brake stays half open' },
    { f: 'slew3d.html', n: 'Slewing Bearing & Drive 3D Model', i: '🧊', c: '#a16207', lvl: 3, d: 'The joint between crane and ship cut open: three rows of rollers, gear ring, pinion, planetary drive with spring brake, greasing, bolts and the rocking test with dial gauges' },
    { f: 'twoblock3d.html', n: 'Anti-Two-Block & Boom Angle Switches 3D Model', i: '🧊', c: '#b45309', lvl: 3, d: 'The weight on a chain that stops the hook before it hits the boom head: switch cut open, spring cable reel with slip ring, console, boom angle sensor, upper and lower boom limit' },
    { f: 'pedestal3d.html', n: 'Offshore Pedestal Crane 3D Model', i: '🧊', c: '#b91c1c', lvl: 3, d: 'Complete offshore crane with lattice boom after a real Liebherr type. Follow the power through the slip ring, the oil to the winches, and see load limit, AOPS, MOPS and emergency lowering.' },
    { f: 'dp2sys3d.html', n: 'DP 2 System 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'The whole DP 2 system on one cut ship: operator stations, three DP computers, two networks, field stations, gyros, motion and wind sensors, GNSS, laser, microwave, acoustic and taut wire references, UPS, generators, switchboard with bus tie, drives and four thrusters. Follow the signals and the power, and see what stays after a fault' },
    { f: 'steergear3d.html', n: 'Ram Type Steering Gear 3D Model', i: '🧊', c: '#1d4ed8', lvl: 3, d: 'After a real Kawasaki RV21 with one ram and two pump units: ram, packing, fork, bent axis pump, solenoid valve, repeat back, limit switches, hydraulic lock.' },
    { f: 'dcmotor3d.html', n: 'DC Motor 3D Model', i: '🧊', c: '#1d6f8f', lvl: 3, d: 'Industrial DC motor with fan after the real ABB DMI 225N. Look inside: armature, commutator, carbon brushes, brush rocker, main poles, interpoles, terminals A1 A2 F1 F2. With speed control, reversing, sparks and overspeed, step by step' },
    { f: 'slipring3d.html', n: 'Slip Rings & Brushes 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'Slip ring unit of a wound-rotor motor after a real WEG type. Look inside: rings, carbon brushes, holders, springs, brush lifting, short-circuit bush, actuator. With start and stop order, how to read the ring film, fitting new brushes, care and faults' },
    { f: 'jacking3d.html', n: 'Jacking Unit 3D Model', i: '🧊', c: '#0369a1', lvl: 3, d: 'After a real Wikov JP-H300 jack-up gearbox with a 30 kW brake motor. Turn it, cut it open, disassemble it and run it: spring brake, helical gear arm, two planetary stages, climbing pinion, leg rack, jack frame. Watch the brake hold, jacking up and down, energy going back, a blackout and a slipping brake, with parts, data, faults and checks' },
    { f: 'zdrive3d.html', n: 'Z-Drive Thruster 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'After a real Wärtsilä WST-14, a geared azimuth thruster driven by a diesel engine. Turn it, cut it open, disassemble it and run it: clutch, bevel gears, steering units, slewing bearing, seals, nozzle and propeller, oil pumps, cooler, sensors. Watch it clutch in, slip and steer from ahead to astern; what fails and what to check' },
    { f: 'bowthruster3d.html', n: 'Bow Thruster 3D Model', i: '🧊', c: '#1e40af', lvl: 3, d: 'After a real Wärtsilä WTT-24 tunnel thruster. Turn it, cut it open, disassemble it and run it: motor, coupling, bevel gears, pitch propeller, shaft seal, oil unit, pitch sensor and header tank' },
    { f: 'purifier3d.html', n: 'Fuel Oil Purifier 3D Model', i: '🧊', c: '#15803d', lvl: 3, d: 'After a real Alfa Laval MAB 103B-24, a small purifier with a solid bowl. Turn it, cut it open, disassemble it and run it: motor, friction coupling, worm gear, bowl, disc stack, gravity disc, pump, brake. Watch it start, make the water seal, separate and stop; what fails and what to check' },
    { f: 'mainengine3d.html', n: 'Two-Stroke Main Engine 3D Model', i: '🧊', c: '#0f766e', lvl: 3, d: 'After a real MAN B&W 5S50ME-C9.7 ship engine, five cylinders, electronic control. Turn it, cut it open, disassemble it and run it: crosshead, piston rod, liner with ports, exhaust valve, hydraulic cylinder units with ELFI and ELVA valves, hydraulic power supply, blowers, turbocharger, turning gear, control cabinets, sensors. See what fails and what to check.' },
    { f: 'governor3d.html', n: 'Engine Governor 3D Model', i: '🧊', c: '#15803d', lvl: 3, d: 'Mechanical-hydraulic engine governor after the Woodward UG-8 Dial with speed-setting motor. Look inside: flyweights, speeder spring, pilot valve, power piston, compensation, droop, load limit. With settings, bleeding, electric parts, faults and oil care' },
    { f: 'engine3d.html', n: 'Four-Stroke Diesel Engine 3D Model', i: '🧊', c: '#15803d', lvl: 3, d: 'After a real MAN 6L23/30H generator engine, six cylinders in line. Turn it, cut it open, disassemble it and run it: pistons, crankshaft, valves, camshaft, fuel pumps, governor, turbocharger, cooler, air starter, sensors. See the four strokes, fuel, air, oil, water and what stops it; what fails and what to check' },
    { f: 'compressor3d.html', n: 'Starting Air Compressor 3D Model', i: '🧊', c: '#be123c', lvl: 3, d: 'After a real Sauer WP 33 L, two stages, air-cooled, 30 bar class. Turn it, cut it open, disassemble it and run it: motor, coupling, crankshaft, pistons, valves, fan, coolers, safety valves, separator, drain valve. Follow the air step by step; what fails and what to check' },
    { f: 'pump3d.html', n: 'Centrifugal Pump 3D Model', i: '🧊', c: '#0891b2', lvl: 3, d: 'After a real DESMI NSL125-265, a vertical in-line cooling water pump. Turn it, cut it open, disassemble it and run it: impeller, wear ring, shaft seal, bearing, coupling, motor, with faults and checks' },
    { f: 'vfd3d.html', n: 'Variable Frequency Drive 3D Model', i: '🧊', c: '#4f46e5', lvl: 3, d: 'After a real Danfoss VLT FC 302, 90 to 132 kW. Turn it, open it, disassemble it and follow the current: rectifier, DC inductor, capacitors, IGBT modules, control and power cards, brake module, heat sink, fans, terminals. Make it safe, alarms, what fails and what to check' },
    { f: 'dieselgen.html', n: 'Diesel Generators (Guide)', i: '🛢️', c: '#ea580c', lvl: 3, d: 'Engine control & governor, alternator & AVR, synchronising & load sharing, protection, emergency generator, maintenance, load bank test step by step, troubleshooting' },
    { f: 'dieselelectric.html', n: 'Diesel-Electric Propulsion (Guide)', i: '⚡', c: '#be123c', lvl: 3, d: 'Electric ship propulsion: single-line diagram, losses & cooling, drives & harmonics, propulsion motors, power limits, blackout prevention, rules, alarms & troubleshooting' },
    { f: 'shaftgen.html', n: 'Shaft Generators (Guide)', i: '⚙️', c: '#be123c', lvl: 3, d: 'Main-engine-driven generators: fixed-ratio vs converter systems, PTO / PTI / PTH, operation, protection and faults' },
    { f: 'switchboards.html', n: 'Main & Emergency Switchboards (Guide)', i: '🔌', c: '#475569', lvl: 3, d: 'Main & emergency switchboards, breakers & interlocks, ESB changeover, distribution, protection & IMD, shore connection, troubleshooting' },
    { f: 'esd.html', n: 'Emergency Shutdown – ESD (Guide)', i: '🛑', c: '#b91c1c', lvl: 6, d: 'ESD levels, logic solver, initiators & executive actions, ignition-source control, SOLAS emergency stops, C&E, bypasses, proof testing' },
    { f: 'pumps.html', n: 'Pumps (Guide)', i: '💧', c: '#0891b2', lvl: 3, d: 'Pump types & services, motors & starters, duty / standby & auto start, protection, VFD energy saving, maintenance & troubleshooting' },
    { f: 'craneguide.html', n: 'Cranes (Guide)', i: '🏋️', c: '#a16207', lvl: 3, d: 'Electric-motor vs diesel prime movers, electro / diesel-hydraulic & all-electric cranes, AOPS / MOPS, limits, certification, troubleshooting' },
    { f: 'hatchhold.html', n: 'Hatch Covers & Cargo Hold Electrics (Guide)', i: '🚢', c: '#92400e', lvl: 3, d: 'Hydraulic & electric hatch covers, pump unit, emergency stops, hatch cover crane, hold lights & fires, hold fans, water level alarms, fault finding, check lists, real accidents' },
    { f: 'helideck.html', n: 'Helideck Lighting & Monitoring (Guide)', i: '🚁', c: '#0e7490', lvl: 3, d: 'Perimeter lights & floodlights, status lights, obstruction lights, wind indicator, HMS, emergency supply, MODU Code ch. 13' },
    { f: 'offmark.html', n: 'Obstruction & Offshore Marking Lights (Guide)', i: '🗼', c: '#b91c1c', lvl: 3, d: 'Offshore installations, units & wind turbines: main & secondary white Morse U lights, red edge lights, fog signals, ID panels (UK marking schedule), aviation obstruction lights (UK ANO arts 222–223, MODU Code), duties & records, maintenance & faults' },
    { f: 'rovdive.html', n: 'ROV & Diving Support Electrics (Guide)', i: '🤿', c: '#0369a1', lvl: 4, d: 'ROV power supply, high voltage umbilical, launch and recovery winch (LARS), TMS, insulation monitoring, induced voltage & earthing, diving bell supply, faults, pre-dive checks, real incidents' },
    { f: 'chiller.html', n: 'Chiller & Refrigeration Plant (Guide)', i: '❄️', c: '#0ea5e9', lvl: 3, d: 'Refrigeration cycle, refrigerants, HVAC chillers, provision plant & defrost, compressor starting, controls & safety switches, troubleshooting' },
    { f: 'provref.html', n: 'Provision Refrigeration (Guide)', i: '🥩', c: '#0ea5e9', lvl: 3, d: 'Cold rooms & layout, pump-down control, electric defrost sequence, door & drain heaters, man-trapped alarm & inside door release (SI 1997/1508 reg 31, MGN 481), faults' },
    { f: 'reefer.html', n: 'Reefer Containers (Guide)', i: '🧊', c: '#0369a1', lvl: 3, d: 'Reefer power supply, isolated network and IEC 60309 sockets, the refrigeration unit, generator sizing and load shedding, ISO 10368 monitoring, alarms and faults' },
    { f: 'galley.html', n: 'Galley Equipment (Guide)', i: '🍳', c: '#b45309', lvl: 3, d: 'Galley ranges, ovens, deep-fat fryers, dishwashers & exhaust fans: galley supply, heating elements & controls, SOLAS II-2 deep-fat fryer and exhaust duct fire safety, maintenance & troubleshooting' },
    { f: 'laundry.html', n: 'Laundry Equipment (Guide)', i: '🧺', c: '#b45309', lvl: 3, d: 'Washer-extractors & tumble dryers: power supply & VFD drives, heaters & controls, door interlocks, dryer lint fire risk (MAIB Lady Candida), maintenance & troubleshooting' },
    { f: 'telephones.html', n: 'Telephones & Talk-back (Guide)', i: '☎️', c: '#b45309', lvl: 3, d: 'Automatic telephone exchange, sound-powered telephones, talk-back & intercom, communication rules (bridge – engine – steering gear, engineers’ alarm, UMS), power supply, maintenance & troubleshooting' },
    { f: 'entertainment.html', n: 'TV, Entertainment & CCTV (Guide)', i: '📺', c: '#b45309', lvl: 3, d: 'Satellite TV antennas (TVRO), TV distribution & multiswitches, IP CCTV & PoE, passenger-ship TV surveillance rules, MLC crew connectivity, maintenance & faults' },
    { f: 'hotwater.html', n: 'Hot Water, Heating & Legionella (Guide)', i: '♨️', c: '#b45309', lvl: 3, d: 'Calorifiers & immersion heaters, thermostats & safety cut-outs, Legionella control in water and AC systems, accommodation heating, maintenance & faults' },
    { f: 'cabinelec.html', n: 'Cabin & Accommodation Electrical (Guide)', i: '🛏️', c: '#b45309', lvl: 3, d: 'Accommodation distribution boards & final circuits, socket outlets & shaver units, bathrooms & wet spaces, personal appliances, cabin fire risks, maintenance & faults' },
    { f: 'hospcall.html', n: 'Hospital Call System (Guide)', i: '🏥', c: '#b45309', lvl: 3, d: 'MLC / MGN 481 hospital call, how call systems work, related call alarms, hospital lighting & portable lamp, power supply, maintenance & faults' },
    { f: 'shiplift.html', n: 'Lifts on Ships (Guide)', i: '↕️', c: '#4f46e5', lvl: 3, d: 'Traction lift layout, rules on board, the safety chain and safety devices, drive and brake, emergency power, releasing trapped people, examinations and faults' },
    { f: 'cathodic.html', n: 'Cathodic Protection & Antifouling (Guide)', i: '🛡️', c: '#b45309', lvl: 3, d: 'Sacrificial anodes, ICCP, shaft earthing, MGPS, electro-chlorination, ultrasonic antifouling & the AFS Convention' },
    { f: 'pmsguide.html', n: 'Power Management System (Guide)', i: '🧠', c: '#be123c', lvl: 3, d: 'Auto start / stop, standby, synchronising & load sharing, load shedding, heavy consumers, blackout prevention & recovery, bus-ties, troubleshooting' },
    { f: 'iasplc.html', n: 'IAS, PLC & Alarms (Guide)', i: '🖥️', c: '#0369a1', lvl: 3, d: 'Integrated automation & PLCs: architecture, scan cycle, I/O types, reading alarms, alarm states, 4–20 mA and I/O fault diagnosis' },
    { f: 'trafoguide.html', n: 'Transformers (Guide)', i: '🔄', c: '#b45309', lvl: 3, d: 'Types & cooling codes, nameplate, vector groups & parallel operation, inrush & protection, IR / ratio / winding tests, DGA & maintenance' },
    { f: 'harmguide.html', n: 'Harmonics & Power Quality (Guide)', i: '〰️', c: '#b45309', lvl: 3, d: 'Harmonic sources & effects, 8 % THD class limit, UR E24 monitoring, filters, 12-pulse & AFE, measuring, voltage & frequency limits' },
    { f: 'motorguide.html', n: 'Electric Motors (Guide)', i: '🔩', c: '#0369a1', lvl: 3, d: 'Nameplate, duty types, insulation class & marine ambient, IP / IC / IE codes, star / delta, bearings & greasing, VFD bearing currents, winding faults & tests, rewind or replace' },
    { f: 'singlephase.html', n: 'Single-Phase Motors (Guide)', i: '🌀', c: '#0f766e', lvl: 2, d: 'Single-phase motors: why they need help to start, split-phase, capacitor-start, capacitor-run, shaded pole & universal types, start switches & relays, PTC, capacitors, reversing, three-phase motor on one phase, terminals, faults' },
    { f: 'slipringguide.html', n: 'Slip Rings & Brushes (Guide)', i: '⭕', c: '#b45309', lvl: 3, d: 'Slip rings on cranes, thrusters, motors, cable reels & signal systems: types, brushes & springs, reading the ring surface, cleaning, insulation tests, changing brushes, faults, safety, spares' },
    { f: 'wtdoors.html', n: 'Watertight Doors (Guide)', i: '🚪', c: '#0e7490', lvl: 3, d: 'Power-operated sliding doors: SOLAS times and alarms, bridge console modes and indication, local controls and safe transit, power and hydraulics, drills, tests and faults' },
    { f: 'gapa.html', n: 'General Alarm & Public Address (Guide)', i: '📢', c: '#c2410c', lvl: 3, d: 'General emergency alarm signal and sound levels, PA rules, amplifiers and loops, power through a blackout, weekly tests, loudspeaker line faults' },
    { f: 'lsadavit.html', n: 'Lifeboat & Rescue Boat Launching (Guide)', i: '🛟', c: '#c2410c', lvl: 3, d: 'Davits and winches: gravity launching, lowering speed, brakes, hoisting circuit and limit switches, lifeboat battery charging, MSC.402(96) tests, faults' },
    { f: 'firedet.html', n: 'Fire Detection – Ships (Guide)', i: '🔥', c: '#dc2626', lvl: 3, d: 'Fixed fire detection on cargo and passenger ships: SOLAS II-2/7, FSS Code Ch. 9, smoke / heat / flame detectors, addressable loops, two power sources, 2-minute rule, testing and faults' },
    { f: 'watermist.html', n: 'Water Mist Fire Protection (Guide)', i: '💧', c: '#dc2626', lvl: 3, d: 'SOLAS II-2/10.5.6 local application systems, total-flooding & accommodation mist systems, components, release logic, power supply, circulars, maintenance & faults' },
    { f: 'co2fixed.html', n: 'Fixed CO₂ Fire-Extinguishing (Guide)', i: '🧯', c: '#dc2626', lvl: 3, d: 'FSS Code ch. 5 CO₂ systems: cylinders & pilot release, two-control release box, pre-discharge alarm, ventilation stops, low-pressure CO₂, rules, safety, maintenance & faults' },
    { f: 'firepumps.html', n: 'Fire Pumps & Emergency Fire Pump (Guide)', i: '🚒', c: '#dc2626', lvl: 3, d: 'SOLAS II-2/10.2 fire pumps & fire main, emergency fire pump (FSS Code ch. 12), isolating valves, electrical supply, diesel starting, remote & automatic start, tests & faults' },
    { f: 'firedoors.html', n: 'Fire Doors, Dampers & Ventilation Shutdown (Guide)', i: '🚪', c: '#dc2626', lvl: 3, d: 'SOLAS II-2/5, 7 & 9: fire door hold-back & remote release, door indication, fire dampers, fan stop positions, link to fire detection, fail-safe supply, tests & faults' },
    { f: 'owsguide.html', n: 'Oily Water Separator & 15 ppm Alarm (Guide)', i: '🛢️', c: '#0f766e', lvl: 3, d: 'MARPOL Annex I Reg. 14 & 15, MEPC.107(49), separator and oil content meter, automatic stop, 18-month data recording, calibration, testing and faults' },
    { f: 'dcbasics.html', n: 'DC Circuits (Guide)', i: '🔦', c: '#2563eb', lvl: 3, d: 'Electrical fundamentals: quantities and units, Ohm’s law and power, series and parallel, Kirchhoff’s laws, voltage drop on 24 V cables, batteries in series and parallel' },
    { f: 'acbasics.html', n: 'AC Fundamentals (Guide)', i: '〰️', c: '#0891b2', lvl: 3, d: 'Sine wave, frequency, peak and RMS, R / L / C in AC, reactance, impedance and phase angle, phasors, 50 / 60 Hz and true-RMS on board' },
    { f: 'threephase.html', n: 'Three-Phase Systems (Guide)', i: '🔺', c: '#7c3aed', lvl: 3, d: 'Three phases 120° apart, phase sequence, star and delta, √3 line and phase values, three-phase power, unbalance, single-phasing and checks on board' },
    { f: 'pfbasics.html', n: 'Power & Power Factor (Guide)', i: '📐', c: '#ea580c', lvl: 3, d: 'kW, kVA and kvar, the power triangle, lagging and leading PF, true vs displacement PF, capacitor correction and resonance, generator kVA ratings, load sharing and the capability chart' },
    { f: 'magbasics.html', n: 'Magnetism & Machines (Guide)', i: '🧲', c: '#0d9488', lvl: 3, d: 'Flux and flux density, electromagnets and cores, saturation, Faraday’s and Lenz’s laws, motor and generator action, Fleming’s rules, the rotating field, synchronous speed and slip, CTs, relays and brakes' },
    { f: 'elecbasics.html', n: 'Electronics Basics (Guide)', i: '🔌', c: '#4f46e5', lvl: 3, d: 'Diodes, LEDs and Zeners, bridge rectifier and smoothing, transistors, MOSFETs and IGBTs as switches, freewheel diode, thyristors, VFD and UPS chain, DC link, 4–20 mA, ESD and diode testing' },
    { f: 'earthbasics.html', n: 'Earthing & System Types (Guide)', i: '🌍', c: '#65a30d', lvl: 3, d: 'Protective earthing and bonding, touch voltage, TN, TT and IT systems, first and second earth faults, earth lamps, insulation monitors, hull return rules, HV neutral earthing and shore connection' },
    { f: 'protbasics.html', n: 'Protection Basics (Guide)', i: '🛑', c: '#b45309', lvl: 3, d: 'Overload vs short circuit, fuses, MCB B/C/D curves, MCCB and ACB, thermal-magnetic trip, breaking capacity, discrimination, preferential trips, reverse power, under-voltage, motor overloads and RCDs' },
    { f: 'ipcodes.html', n: 'IP Protection Codes (Guide)', i: '💧', c: '#0369a1', lvl: 3, d: 'IP20, IP22, IP44, IP55, IP56, IP66, IP67, IP68, IP69 explained: first digit (fingers, tools, dust), second digit (drops, jets, immersion), double marking, ingress protection needed by location on board, how a box loses its rating, IP and Ex' },
    { f: 'hvsystems.html', n: 'High-Voltage Systems (Guide)', i: '⚡', c: '#b91c1c', lvl: 3, d: 'HV switchgear & interlocks, system earthing, cables, switching programmes, safe isolation & earthing, IR / PI & cable testing, troubleshooting' },
    { f: 'protrelays.html', n: 'Protection Relays & Coordination (Guide)', i: '🛡️', c: '#7c2d12', lvl: 3, d: 'Relay functions & ANSI codes, CTs / VTs, overcurrent & earth-fault, generator protection, discrimination, settings & secondary injection testing' },
    { f: 'starters.html', n: 'Motor Starters (Guide)', i: '🔌', c: '#16a34a', lvl: 3, d: 'DOL, star-delta, auto-transformer & soft starters, reversing & two-speed starters, MPCBs, control circuits, contactors & overloads' },
    { f: 'irtesting.html', n: 'Insulation Resistance Testing (Guide)', i: '🧪', c: '#16a34a', lvl: 3, d: 'Megger testing of motors, generators, cables & switchboards: safety, IEEE 43 test voltages & minimum values, temperature correction, PI & DAR, ship installation values, HV & step-voltage tests, trending, finding a low reading' },
    { f: 'ctrlcomp.html', n: 'Control Components & Relays (Guide)', i: '🎛️', c: '#0f766e', lvl: 3, d: 'Control transformers & control supply, coil inrush sizing, timer relays (on / off-delay, interval, flasher), monitoring relays for phase, sequence, voltage, current & PTC thermistors, pilot devices & selector target tables, solid-state relays' },
    { f: 'proxsensors.html', n: 'Position & Proximity Sensors (Guide)', i: '📡', c: '#0f766e', lvl: 3, d: 'Limit switches & positive opening, inductive sensors (sensing distance, flush / non-flush, correction factors), PNP / NPN & 2-wire wiring to PLC inputs, NAMUR & intrinsically safe sensors, capacitive & ultrasonic level, photoelectric modes, reed & Hall sensors, encoders & resolvers, fault-finding' },
    { f: 'levelflow.html', n: 'Level & Flow Measurement (Guide)', i: '🛢️', c: '#0f766e', lvl: 3, d: 'Float, conductive & vibrating-fork switches, hydrostatic & bubbler level, radar & guided-wave radar, tank gauging & required alarms (fuel tanks, bulk carrier holds, bilges, cargo overfill), magnetic, DP, oval-gear, Coriolis & ultrasonic flow meters' },
    { f: 'tankgauge.html', n: 'Tank Gauging & Remote Sounding (Guide)', i: '🛢️', c: '#0f766e', lvl: 3, d: 'Remote gauging of ship’s own tanks (ballast, fuel, water): sensor types, system from sensor to IAS, density, trim & tank tables, SOLAS fuel tank gauges, alarms & overflow, checking against soundings, calibration, troubleshooting' },
    { f: 'pidcontrol.html', n: 'PID & Closed-Loop Control (Guide)', i: '🔁', c: '#0f766e', lvl: 3, d: 'Setpoint, PV & output, direct / reverse action, on/off control & hysteresis, P, I & D, tuning (Ziegler–Nichols) & loop faults, windup, cascade, split-range & feed-forward, jacket water, three-element boiler level & fuel viscosity loops' },
    { f: 'ctrlvalves.html', n: 'Control Valves & Positioners (Guide)', i: '🎛️', c: '#0f766e', lvl: 3, d: 'Globe, butterfly & V-ball bodies, linear / equal % / quick-opening characteristics, Kv & Cv, air-to-open / air-to-close & fail position, I/P converters, smart (HART) positioners, split range, set-up & stroke check, valve signature, stiction & dead band, troubleshooting' },
    { f: 'ums.html', n: 'Unmanned Machinery Space – UMS (Guide)', i: '🌙', c: '#0f766e', lvl: 3, d: 'Periodically unattended machinery spaces: SOLAS II-1 Part E (regs 46–53), class notations (E0, ACCU), alarm system & duty engineer call-out, bridge alarm, engineers’ alarm, personnel (dead-man) alarm, going-UMS checks, periodic testing & surveys' },
    { f: 'hybrid.html', n: 'Hybrid Power, Batteries & Shore Power (Guide)', i: '🔋', c: '#0d9488', lvl: 3, d: 'Hybrid architectures & modes, battery ESS & BMS, Li-ion safety, class notations, shore power rules (FuelEU, IMO), HV / LV shore connection & step-by-step procedure' },
    { f: 'solarpv.html', n: 'Solar PV on Ships & Offshore (Guide)', i: '☀️', c: '#ca8a04', lvl: 3, d: 'PV on ships & offshore: uses (aux power, hybrid, navaids, lifeboat chargers), system parts, IMO MEPC.1/Circ.896 output method, marine conditions, DC safety & fire lessons, navaid solar, maintenance & faults' },
    { f: 'steering.html', n: 'Steering Gear (Guide)', i: '🧭', c: '#0369a1', lvl: 3, d: 'All steering types: ram, rotary vane, electric, rudder types, azimuth, pod, Voith-Schneider & waterjet steering; power units, SOLAS II-1/29–30 requirements, control & alarms, SOLAS V/26 tests & drills, troubleshooting' },
    { f: 'cpp.html', n: 'Controllable Pitch Propeller – CPP (Guide)', i: '🌀', c: '#0e7490', lvl: 3, d: 'Hydraulic system & OD box, pitch control & feedback, combinator & load control, control stations, back-up & emergency control, shaft generator mode, alarms, calibration & troubleshooting' },
    { f: 'deckmach.html', n: 'Deck Machinery & Hydraulics (Guide)', i: '⚓', c: '#0f766e', lvl: 3, d: 'Windlass, mooring winches & capstans, drives, brakes, auto-tension, OCIMF MEG4 principles, hydraulic power units, valves & ISO 4406' },
    { f: 'cyber.html', n: 'Cyber & OT Security (Guide)', i: '🔐', c: '#7c3aed', lvl: 3, d: 'IACS UR E26 / E27, IEC 62443 concepts, network segmentation, USB & remote access control, patching PMS / DP safely, backups, cyber incident response' },
    { f: 'gmdss.html', n: 'GMDSS & Radio Equipment (Guide)', i: '📻', c: '#0369a1', lvl: 3, d: 'Sea areas, VHF / MF / HF DSC, satellite, NAVTEX, EPIRB & SART, reserve source of energy, tests, radio log & radio survey' },
    { f: 'ssas.html', n: 'Ship Security Alert System – SSAS (Guide)', i: '🛡️', c: '#9333ea', lvl: 3, d: 'SOLAS XI-2/6 covert security alert: alert path, equipment types, activation points & false alerts, power supply, MSC.147(77), safe testing (MSC/Circ.1155), faults' },
    { f: 'shipnet.html', n: 'Onboard Networks & Satcom (Guide)', i: '🌐', c: '#0891b2', lvl: 3, d: 'VSAT & LEO satcom, ship LAN & VLANs, Wi-Fi, firewalls, CCTV, telephones, PA / GA' },
    { f: 'mass.html', n: 'Autonomous Ships – MASS (Guide)', i: '🤖', c: '#7c3aed', lvl: 3, d: 'IMO degrees of autonomy and the 2026 MASS Code, Remote Operations Centre and ship–shore link, sensors and situational awareness, fallback states, faults' },
    { f: 'gyro.html', n: 'Gyrocompass & Heading Systems (Guide)', i: '🧭', c: '#1d4ed8', lvl: 3, d: 'Gyrocompass, magnetic compass & THD summary, fibre-optic gyro, rate-of-turn, repeaters & heading distribution' },
    { f: 'magcompass.html', n: 'Magnetic Compass & THD (Guide)', i: '🧲', c: '#1d4ed8', lvl: 3, d: 'Standard, steering & spare compass (A.382(X)), deviation & variation, deviation card, compass safe distance, transmitting heading device (MSC.116(73)), HDG vs HDT' },
    { f: 'gnss.html', n: 'GNSS Receivers (Guide)', i: '🛰️', c: '#2563eb', lvl: 3, d: 'GPS, GLONASS, Galileo, BeiDou, DGNSS / SBAS, antennas, jamming & spoofing' },
    { f: 'speedlog.html', n: 'Speed Log (Guide)', i: '🚤', c: '#0284c7', lvl: 3, d: 'Doppler & electromagnetic logs, speed through water vs over ground, calibration' },
    { f: 'anemometer.html', n: 'Anemometer & Wind Sensors (Guide)', i: '🌬️', c: '#0891b2', lvl: 3, d: 'Cup / vane & ultrasonic sensors, relative vs true wind, siting, outputs to DP & helideck' },
    { f: 'echosounder.html', n: 'Echo Sounder (Guide)', i: '🌊', c: '#0e7490', lvl: 3, d: 'Transducer, draft offset, recording, shallow-water alarm, interference' },
    { f: 'radar.html', n: 'Radar & ARPA (Guide)', i: '📡', c: '#0f766e', lvl: 3, d: 'X / S-band, magnetron vs solid-state, scanner, interswitch, sensors, target tracking' },
    { f: 'ecdis.html', n: 'ECDIS (Guide)', i: '🗺️', c: '#047857', lvl: 3, d: 'ENCs, permits & updates, software maintenance, backup arrangements, sensors & alarms' },
    { f: 'ais.html', n: 'AIS (Guide)', i: '📶', c: '#0369a1', lvl: 3, d: 'Class A transponder, channels, reporting intervals, pilot plug, AIS-SART, annual test' },
    { f: 'autopilot.html', n: 'Autopilot – Heading & Track Control (Guide)', i: '🎯', c: '#4338ca', lvl: 3, d: 'Heading vs track control, inputs, off-heading alarm, changeover to manual, steering interface' },
    { f: 'bnwas.html', n: 'BNWAS – Bridge Watch Alarm (Guide)', i: '⏰', c: '#b45309', lvl: 3, d: 'Modes, dormant period & alarm stages, reset devices, remote alarms, testing' },
    { f: 'bam.html', n: 'Bridge Alert Management (Guide)', i: '🔔', c: '#be123c', lvl: 3, d: 'Alert priorities & categories, acknowledgement, central alert HMI, links to bridge equipment' },
    { f: 'vdr.html', n: 'VDR / S-VDR (Guide)', i: '📼', c: '#7c3aed', lvl: 3, d: 'Data recorded, capsules, reserve power, annual performance test, saving data after an incident' },
    { f: 'inclinometer.html', n: 'Electronic Inclinometer (Guide)', i: '📐', c: '#0e7490', lvl: 3, d: 'Roll angle, roll period and roll amplitude on the bridge and in the VDR: SOLAS V/19.2.12 for container ships and bulk carriers from 2026, connections, zero setting, alerts & faults, survey' },
    { f: 'masterclock.html', n: 'Ship’s Master Clock System (Guide)', i: '🕰️', c: '#0369a1', lvl: 3, d: 'GNSS time input, UTC & ship’s time, slave clocks & clock lines, advancing & retarding ship’s time, time to VDR / ECDIS / alarm systems, checks & troubleshooting' },
    { f: 'navlights.html', n: 'Navigation Lights (Guide)', i: '💡', c: '#ca8a04', lvl: 3, d: 'Navigation light panel, supplies & failure alarms, lanterns & LED retrofit, COLREG arcs & ranges' },
    { f: 'bridgewin.html', n: 'Bridge Windows, Wipers & Clear-View Screens (Guide)', i: '🪟', c: '#1d4ed8', lvl: 3, d: 'SOLAS V/22 clear view, wipers & park switch, wash, clear-view screens, heated windows, sound reception system' },
    { f: 'whistle.html', n: 'Ship’s Whistle & Sound Signals (Guide)', i: '📯', c: '#1d4ed8', lvl: 3, d: 'COLREG Annex III whistle frequencies & levels, bell & gong, control panel & push buttons, fog timer, heating, emergency supply' },
    { f: 'lightning.html', n: 'Lightning Protection & Antenna Earthing (Guide)', i: '🌩️', c: '#1d4ed8', lvl: 3, d: 'Lightning conductors on masts, antenna & coax earthing, surge arresters, non-metal masts, checks after a strike' },
    { f: 'navtex.html', n: 'NAVTEX (Guide)', i: '📠', c: '#1d4ed8', lvl: 3, d: '518 / 490 / 4209.5 kHz, B1B2B3B4 message format, subjects that cannot be rejected, receiver & antenna, MSC.148(77)' },
    { f: 'vhfmfhf.html', n: 'VHF & MF/HF Radio (Guide)', i: '📻', c: '#1d4ed8', lvl: 3, d: 'VHF DSC & ch 70 watch, MF/HF transceiver, tuner & DSC watch receiver, distress frequencies, DSC alert, SWR, MSC.511/512(105)' },
    { f: 'epirbsart.html', n: 'EPIRB, SART & Portable VHF (Guide)', i: '🆘', c: '#1d4ed8', lvl: 3, d: '406 MHz EPIRB (MSC.471(101)), float-free bracket & HRU, radar SART & AIS-SART, portable VHF (MSC.515(105)), annual test, shore-based maintenance, expiry dates' },
    { f: 'upsguide.html', n: 'Battery & UPS Systems (Guide)', i: '🔋', c: '#ca8a04', lvl: 3, d: 'Battery types, chargers & DC distribution, UPS topologies & bypass, battery rooms & Li-ion safety, critical consumers, testing & troubleshooting' },
    { f: 'eship.html', n: 'Fully Electric Ships & Charging (Guide)', i: '⛴️', c: '#0891b2', lvl: 3, d: 'Real battery-electric ships and specs (Ampere, Ellen, Tycho Brahe, China Zorrilla, Yara Birkeland), all-electric power system, energy per trip & reserves, automatic shore charging, charging faults' },
    { f: 'fuelcell.html', n: 'Fuel Cells & DC Grids (Guide)', i: '💧', c: '#059669', lvl: 3, d: 'How a PEM cell works, fuel cell types & fuels, ships in service, DC grids with converters & battery buffer, DC fault protection, IMO fuel cell space safety' },
    { f: 'liion.html', n: 'Lithium-ion Battery Systems (Guide)', i: '🪫', c: '#7c3aed', lvl: 3, d: 'Cells, modules & BMS, thermal runaway & off-gas, battery room design & safety systems, class rules & EMSA guidance, operation & emergency' },
    { f: 'lightingguide.html', n: 'Lighting Systems (Guide)', i: '💡', c: '#65a30d', lvl: 3, d: 'Main, emergency & battery lighting, helideck / obstruction lights, Ex lighting, LED retrofits, tests & troubleshooting' },
    { f: 'cableguide.html', n: 'Marine Cables & Cable Installation (Guide)', i: '🧵', c: '#be123c', lvl: 3, d: 'Cable types, flame-retardant & fire-resistant cables, choosing a cable, routing & segregation, glands & transits, bending, fixing & termination, tests' },
    { f: 'rawwater.html', n: 'Raw Water Pumps – Jack-ups (Guide)', i: '🌊', c: '#0e7490', lvl: 3, d: 'Submersible & lineshaft pumps in caissons, cables & starters, insulation monitoring, fire-water role, marine growth, troubleshooting' },
    { f: 'jetting.html', n: 'Jetting System – Jack-ups (Guide)', i: '💦', c: '#0891b2', lvl: 3, d: 'Spud-can jetting for leg extraction: pumps, manifold & leg piping, controls, coordination with jacking, power loading, troubleshooting' },
    { f: 'drilling.html', n: 'Drilling Rig Electrical Systems (Guide)', i: '🛢️', c: '#0e7490', lvl: 3, d: 'Drilling power split, SCR & VFD drives, drawworks braking & resistors, top drive, mud pumps, BOP & emergency power, driller’s cabin, e-stops & Ex, DNV-OS-E101' },
    { f: 'valves.html', n: 'Remote Control Valve Systems (Guide)', i: '🚰', c: '#0f766e', lvl: 3, d: 'Electric, hydraulic & pneumatic actuators, position feedback, control system, fail-safe & emergency operation, troubleshooting' },
    { f: 'aircomp.html', n: 'Air Compressors & Air System (Guide)', i: '🌬️', c: '#64748b', lvl: 3, d: 'Starting, service & instrument air, compressor types, dryers, starters & sequencing, emergency compressor, troubleshooting' },
    { f: 'ervent.html', n: 'Engine Room Ventilation & Fans (Guide)', i: '🌬️', c: '#0891b2', lvl: 3, d: 'Supply & exhaust fans, air needed, starters & VFD speed control, fire stops & CO₂ interlock, emergency generator / steering gear / battery room ventilation, blackout restart, tests & faults' },
    { f: 'fuelpurifier.html', n: 'Fuel Oil System & Purifiers (Guide)', i: '⛽', c: '#b45309', lvl: 3, d: 'Tanks & transfer, quick-closing valves & remote stops, purifier principle & control unit, heaters, alarms, troubleshooting' },
    { f: 'boiler.html', n: 'Boiler & Burner Management (Guide)', i: '🔥', c: '#c2410c', lvl: 3, d: 'Oil-fired auxiliary boilers: burner sequence & purge, flame scanners & safety times, water level & fail-safe trip chain, steam pressure & level control, fault-finding' },
    { f: 'watermaker.html', n: 'Fresh Water Maker (Guide)', i: '🚿', c: '#0284c7', lvl: 3, d: 'Reverse osmosis & evaporator plants, pre / post-treatment, UV, salinometer & dump valve, controls, troubleshooting' },
    { f: 'sewage.html', n: 'Sewage Treatment Plant (Guide)', i: '🚽', c: '#65a30d', lvl: 3, d: 'MARPOL Annex IV basics, biological / MBR / electrochemical plants, vacuum toilets, blowers & controls, troubleshooting' },
    { f: 'bwms.html', n: 'Ballast Water Management System (Guide)', i: '🌊', c: '#0369a1', lvl: 3, d: 'BWM Convention, UV & electro-chlorination systems, filters & backflush, power & control, bypass & records, troubleshooting' },
    { f: 'antiheel.html', n: 'Anti-Heeling System (Guide)', i: '⚖️', c: '#0f766e', lvl: 2, d: 'Keeps the ship upright during loading: inclinometer, heeling tanks, reversible pump, valves, air blower type, start conditions, water and time, fault finding, real cases' },
    { f: 'instruments.html', n: 'Test Instruments & How to Use Them (Guide)', i: '🧰', c: '#0d9488', lvl: 7, d: 'Multimeter, megger, Ductor, earth leakage / RCD tester, phase rotation, PQ analyser, oscilloscope, loop & temperature calibrators, thermal camera, battery & cable testers, network tester, minimum kit' },
    { f: 'metertricks.html', n: 'Multimeter & Clamp-Meter Tricks (Guide)', i: '🔎', c: '#ca8a04', lvl: 7, d: 'Ghost voltages & LoZ, true-RMS vs average, measuring VFDs, testing diodes, IGBTs, contactor coils & capacitors, clamp tricks, common mistakes' },
    { f: 'workshop.html', n: 'Workshop Tools (Guide)', i: '🔧', c: '#64748b', lvl: 7, d: 'Hand tools, crimping & terminating, soldering bench, power tools, cable & gland tools, test bench, consumables, workshop organisation' },
    { f: 'handover.html', n: 'Handover & Documentation (Guide)', i: '📝', c: '#7c3aed', lvl: 7, d: 'Good handover note, drawing mark-ups, electrical log, records, labelling & cable numbering, digital backups' },
    { f: 'drawings.html', n: 'Electrical Drawings & Symbols (Guide)', i: '📐', c: '#4338ca', lvl: 7, d: 'Drawing types, single-line diagrams, IEC 60617 symbols, IEC 81346 reference designations & letter codes, terminal markings, wire / terminal / cable numbering, tracing a control circuit' },
    { f: 'solasel.html', n: 'SOLAS Electrical Rules (Guide)', i: '⚖️', c: '#475569', lvl: 7, d: 'SOLAS II-1 Part D (regs 40–45): main source & lighting, emergency source for cargo & passenger ships, transitional source, 45 s automatic connection, emergency supply durations (18 h / 36 h), emergency generator starting, precautions against shock, fire & other hazards' },
    { f: 'psc.html', n: 'Port State Control (Guide)', i: '🛂', c: '#475569', lvl: 7, d: 'Port State Control: nine regional regimes & USCG, initial / more detailed / expanded inspections, clear grounds, detention, electrical deficiencies that can detain a ship, ETO pre-arrival checklist' },
    { f: 'ismcode.html', n: 'ISM Code & SMS for the ETO (Guide)', i: '📘', c: '#475569', lvl: 3, d: 'ISM Code for the ETO: objectives & six SMS requirements, DOC / SMC certificates & verification, company, DPA, master & crew, maintenance & critical equipment (section 10), reports, emergency preparedness, document control, audits' },
    { f: 'stcw.html', n: 'STCW ETO Competences (Guide)', i: '🎓', c: '#475569', lvl: 7, d: 'STCW regulation III/6: ETO certificate requirements (18 years, 12 / 36 months sea service & workshop, A-III/6 competence, safety courses), Table A-III/6 competences mapped to guides, revalidation every 5 years (I/11)' },
    { f: 'survey.html', n: 'Surveys, Audits & Class (Guide)', i: '🧾', c: '#0f766e', lvl: 7, d: 'Survey types, what inspectors check, records to have ready, common findings, pre-survey checklist, survey day' },
    { f: 'glossary.html', n: 'Glossary & Abbreviations', i: '📖', c: '#7c3aed', lvl: 7, d: 'Over 300 ETO abbreviations and terms – ACB to ZSI – with full names, plain meanings and a link to the page that explains each one' },
    { f: 'interview.html', n: 'ETO Interview Preparation – Offshore (Guide)', i: '🎯', c: '#e11d48', lvl: 7, d: 'Offshore interview stages, CV & certificates, junior / senior Q&A with model answers (electrical, generators & PMS, drives, automation, navigation, safety & HV, DP & jack-up / drilling), troubleshooting scenarios, behavioural questions, final tips' },
    { f: 'unitsmech.html', n: 'Unit Converter – Mechanical', i: '📏', c: '#0f766e', lvl: 8, d: 'Length, area, volume, mass, speed, force, pressure, torque, energy, power, flow, density, temperature, angle, inertia, viscosity' },
    { f: 'unitselec.html', n: 'Unit Converter – Electrical & Marine', i: '🔁', c: '#9333ea', lvl: 8, d: 'SI prefixes, AWG / kcmil ↔ mm², dB, wave values (RMS / peak), Ah ↔ Wh, resistivity, flux, fuel volume ↔ mass, speed-time-distance' },
    { f: 'mathbasic.html', n: 'Mathematics', i: '🧮', c: '#e11d48', lvl: 8, d: 'Percentages, ratio, interpolation, quadratic, simultaneous equations, triangles, trigonometry, complex numbers, statistics, number bases, logs' },
    { f: 'geometry.html', n: 'Geometry & Tanks', i: '🔺', c: '#0891b2', lvl: 8, d: 'Areas, volumes, circle segments, horizontal / vertical tank partial volume, pipe volume & weight, slope, distance' },
    { f: 'circuits.html', n: 'Circuit Theory Formulas', i: '〰️', c: '#d97706', lvl: 8, d: 'Ohm / power, series & parallel, dividers, RC / RL, RLC & resonance, star-delta, per-unit, line / phase, energy & cost' },
    { f: 'mechthermal.html', n: 'Mechanical, Fluid & Thermal', i: '🔧', c: '#65a30d', lvl: 8, d: 'Power-torque-speed, gears, belts, shaft stress, sling load, pump power, pipe flow, heater sizing, expansion, fuel efficiency, ventilation' }
  ];

  // level names (home page sections + page breadcrumb) and their colours
  const LEVELS = {
    1: ['Daily ETO calculations', 'Power, PF, cables, motors, generators, transformers, batteries & UPS', '#2563eb'],
    2: ['Protection, Earthing & Power Quality', 'Short-circuit & protection, earthing & insulation, drives, harmonics, lighting', '#dc2626'],
    3: ['Power Plant, DP & Specialist Systems', 'Power plant & load balance, PMS / blackout simulator, DP, thrusters, jacking, cranes', '#0284c7'],
    4: ['Instrumentation, Control & Communications', 'Signals & loops, sensors, process measurement, calibration, industrial communications & networks', '#0d9488'],
    5: ['ETO Operations', 'Troubleshoot → test → maintain', '#16a34a'],
    6: ['Safety & Hazardous Areas', 'Electrical safety & isolation, Ex / hazardous areas, fire & gas', '#ea580c'],
    7: ['Practical Skills & Career', 'Instruments, meter tricks, workshop tools, handover, surveys & interview preparation', '#7c3aed'],
    8: ['Mathematics & Engineering Conversions', 'Reference: unit converters, maths, geometry & tanks, circuit theory, mechanical / fluid / thermal', '#db2777']
  };

  // page type: knowledge guides vs calculators (badge + home filter)
  const GUIDES = ['hatchhold', 'rovdive', 'newbuild', 'shaftpower', 'antiheel', 'inclinometer', 'ipcodes', 'enginelaptop', 'testpcb', 'testpow', 'testcomp', 'testsens', 'testmot', 'testsw', 'accidents', 'drydock', 'arcflash', 'singlephase', 'slipringguide', 'dprefs', 'dpdrills', 'dpcontrol', 'dpfmea', 'dppower', 'dpsensors', 'dieselelectric', 'ervent', 'cpp', 'masterclock', 'faultrca', 'metrouble', 'meemis', 'medf', 'mestart', 'meelec', 'meomd', 'mesensors', 'mesafety', 'meremote', 'dieselbasics', 'waps', 'dcbasics', 'acbasics', 'threephase', 'pfbasics', 'magbasics', 'elecbasics', 'boiler', 'earthbasics', 'protbasics', 'pmsguide', 'cablefault', 'emergency', 'condition', 'earthfault', 'iasplc', 'energyeff', 'shaftgen', 'cathodic', 'upsguide', 'liion', 'trafoguide', 'motorguide', 'hvsystems', 'protrelays', 'starters', 'irtesting', 'ctrlcomp', 'proxsensors', 'levelflow', 'tankgauge', 'pidcontrol', 'ctrlvalves', 'ums', 'solasel', 'psc', 'ismcode', 'stcw', 'hybrid', 'solarpv', 'eship', 'fuelcell', 'steering', 'deckmach', 'wtdoors', 'cyber', 'gmdss', 'ssas', 'shipnet', 'mass', 'gyro', 'magcompass', 'gnss', 'speedlog', 'anemometer', 'echosounder', 'radar', 'ecdis', 'ais', 'autopilot', 'bnwas', 'bam', 'vdr', 'navlights', 'bridgewin', 'whistle', 'lightning', 'navtex', 'vhfmfhf', 'epirbsart', 'lightingguide', 'cableguide', 'harmguide', 'rawwater', 'jetting', 'drilling', 'valves', 'aircomp', 'fuelpurifier', 'watermaker', 'sewage', 'owsguide', 'bwms', 'dpsystem', 'thrusterguide', 'thrustertunnel', 'thrusterazimuth', 'thrusterpod', 'thrustervsp', 'jackingguide', 'dieselgen', 'switchboards', 'esd', 'firedet', 'watermist', 'co2fixed', 'firepumps', 'firedoors', 'gapa', 'lsadavit', 'pumps', 'craneguide', 'helideck', 'offmark', 'chiller', 'provref', 'reefer', 'shiplift', 'galley', 'laundry', 'telephones', 'entertainment', 'hotwater', 'cabinelec', 'hospcall', 'firegas', 'indcomms', 'troubleshoot', 'maintenance', 'safety', 'hazardous', 'gasentry', 'instruments', 'metertricks', 'workshop', 'handover', 'drawings', 'survey', 'interview', 'glossary'];
  // games: page in the handbook, name, address of the game, names of its levels (used by the links “In the game” of the guides)
  const GAMES = [{ n: 'Dead Rig', f: 'deadrig.html', url: 'https://dead-rig.academy4eto.workers.dev/', lv: ['Wake Up', 'Battery Bank', 'Emergency Generator: Fuel', 'Emergency Generator: Start', 'Emergency Switchboard', 'Antenna and MAYDAY', 'The Storm', 'Main Power: First Engine', 'Main Power: Synchronise', 'Thruster 2: Find the Fault', 'Thruster 2: Repair and Run', 'Flooded Pump Room', 'Helideck: Lights', 'Helideck: Landing'] }];
  // page type: game, guide, model (3D model pages, named …3d.html) or calc
  PAGES.forEach(p => { if (GAMES.some(g => g.f === p.f)) { p.t = 'game'; return; } if (/^(sync|start|pid|plc|ef|prot|mm|loop|avr|ups|sp|sg|bo|th)sim/.test(p.f)) p.sim = 1; p.t = GUIDES.includes(p.f.slice(0, -5)) ? 'guide' : /3d\.html$/.test(p.f) ? 'model' : 'calc'; });

  // home layout: 'A' = three sections (Guides | Calculators | 3D Models) with groups (chosen); 'B' = 8 levels
  const LAYOUT = 'A';
  const GROUPS = [
    ['calc', 'A', 'Power & Distribution', 'Power, PF, cables, generators, transformers, batteries & UPS', '#2563eb', 'power powerfactor cable generator transformer battery'],
    ['calc', 'B', 'Machines & Drives', 'Motors, motor starter simulator, single-phase motor simulator, steering gear simulator, VFDs, thrusters, jacking, cranes', '#16a34a', 'motor startsim spsim sgsim vfd thruster jacking crane'],
    ['calc', 'C', 'Protection & Power Quality', 'Short-circuit & protection, protection settings simulator, earthing & insulation, earth fault hunt simulator, thermal camera round simulator, harmonics, lighting', '#dc2626', 'protection protsim insulation efsim thsim harmonics lighting'],
    ['calc', 'D', 'Power Plant & DP', 'Load balance, PMS, shore power, blackout & DP simulator, blackout recovery simulator, synchronising simulator, AVR faults simulator, UPS simulator', '#be123c', 'plant pmssim bosim syncsim avrsim upssim'],
    ['calc', 'E', 'Instrumentation & Networks', 'Signals & loops, sensors, process, calibration, network calculators, 4–20 mA loop, PID tuning and PLC simulators', '#0d9488', 'signals loopsim tempsensors process pidsim plcsim calibration network'],
    ['calc', 'F', 'Testing & Commissioning', 'Field test evaluation, multimeter & insulation tester simulator', '#0369a1', 'testing mmsim'],
    ['calc', 'G', 'Maths & Conversions', 'Unit converters, maths, geometry & tanks, circuit theory, mechanical / thermal', '#db2777', 'unitsmech unitselec mathbasic geometry circuits mechthermal'],
    ['guide', '0', 'Electrical Fundamentals', 'Start here: DC circuits, AC fundamentals, three-phase, power & PF, magnetism & machines, electronics, earthing, protection, IP protection codes, glossary, electrical drawings & symbols – the basics before marine systems', '#2563eb', 'dcbasics acbasics threephase pfbasics magbasics elecbasics earthbasics protbasics ipcodes glossary drawings'],
    ['guide', '1', 'Power & Electrical', 'PMS, generators, shaft generators, MSB & ESB, transformers, harmonics & power quality, motors, single-phase motors, slip rings & brushes, HV systems, protection relays, motor starters, batteries & UPS, lighting, marine cables & installation', '#be123c', 'pmsguide dieselgen shaftgen switchboards trafoguide harmguide motorguide singlephase slipringguide hvsystems protrelays starters upsguide lightingguide cableguide'],
    ['guide', 'P', 'Automation & Control', 'IAS, PLCs & alarms, unmanned machinery space (UMS), PID & closed-loop control, control valves & positioners, control components & relays, position & proximity sensors, level & flow measurement, tank gauging, industrial communications', '#0f766e', 'iasplc ums pidcontrol ctrlvalves ctrlcomp proxsensors levelflow tankgauge indcomms'],
    ['guide', 'M', 'Diesel Engines', 'Engine basics (cycles, parts, turbocharger, supporting systems), main engine remote control, safety & alarm system, sensors & instrumentation, shaft power & fuel flow meters, oil mist detection & crankcase safety, electronically controlled engines, connecting a laptop to an engine controller, starting & auxiliaries, dual-fuel & gas engines, emission control, engine troubleshooting (generator engines: see Diesel Generators in Power)', '#92400e', 'dieselbasics meremote mesafety mesensors shaftpower meomd meelec enginelaptop mestart medf meemis metrouble'],
    ['guide', 'T', 'Propulsion & Steering', 'Diesel-electric propulsion, controllable pitch propellers, all steering types & steering gear, thruster overview, tunnel, azimuth & retractable thrusters, pods & rim drives, Voith-Schneider (see also: Main Engine Remote Control in Diesel Engines, Shaft Generators in Power, Autopilot in Navigation)', '#1e40af', 'dieselelectric cpp steering thrusterguide thrustertunnel thrusterazimuth thrusterpod thrustervsp'],
    ['guide', '2', 'Dynamic Positioning', 'DP classes, control system & networks, sensors & position references, acoustic, taut wire & laser equipment, thrusters, power & redundancy, FMEA, trials & ASOG, emergencies & drills', '#0284c7', 'dpsystem dpcontrol dpsensors dprefs dppower dpfmea dpdrills'],
    ['guide', '3', 'Navigation Equipment', 'Gyro, magnetic compass & THD, GNSS, speed log, wind, echo sounder, radar, ECDIS, AIS, autopilot, BNWAS, BAM, VDR, electronic inclinometer, master clock, navigation lights, bridge windows, whistle, lightning protection, NAVTEX, VHF & MF/HF, EPIRB, SART & portable VHF', '#1d4ed8', 'gyro magcompass gnss speedlog anemometer echosounder radar ecdis ais autopilot bnwas bam vdr inclinometer masterclock navlights bridgewin whistle lightning navtex vhfmfhf epirbsart'],
    ['guide', '4', 'ICT & Communications', 'Cyber & OT security, GMDSS & radio, ship security alert (SSAS), onboard networks & satcom', '#9333ea', 'cyber gmdss ssas shipnet'],
    ['guide', '5', 'Jack-up & Offshore Systems', 'Jacking, raw water pumps, jetting, drilling rig electrical, helideck, obstruction & marking lights, ROV & diving support', '#0e7490', 'jackingguide rawwater jetting drilling helideck offmark rovdive'],
    ['guide', '6', 'Engine Room Systems', 'Pumps, remote valves, air compressors, engine room ventilation, fuel & purifiers, boilers & burners, fresh water, sewage, oily water separator & 15 ppm alarm, ballast water, anti-heeling, chillers, provision refrigeration, cathodic protection & antifouling', '#0f766e', 'pumps valves aircomp ervent fuelpurifier boiler watermaker sewage owsguide bwms antiheel chiller provref cathodic'],
    ['guide', 'K', 'Deck & Hull Systems', 'Deck machinery & hydraulics, cranes, hatch covers & cargo holds, watertight doors, reefer containers', '#a16207', 'deckmach craneguide hatchhold wtdoors reefer'],
    ['guide', 'H', 'Accommodation & Hotel Systems', 'Galley & laundry equipment, telephones & talk-back, TV & CCTV, hot water & heating, cabin electrics, hospital call, lifts', '#b45309', 'galley laundry telephones entertainment hotwater cabinelec hospcall shiplift'],
    ['guide', 'Q', 'Fire & Gas Protection', 'Ship fire detection, offshore fire & gas, water mist, fixed CO₂, fire pumps & emergency fire pump, fire doors, dampers & ventilation stops', '#dc2626', 'firedet firegas watermist co2fixed firepumps firedoors'],
    ['guide', '7', 'Safety & Emergency Systems', 'ESD, general alarm & PA, lifeboat launching, electrical safety & isolation, arc flash, Ex / hazardous areas, gas detectors & enclosed spaces', '#ea580c', 'esd gapa lsadavit safety arcflash hazardous gasentry'],
    ['guide', '8', 'Operations', 'Troubleshooting assistant, fault investigation & root cause, real accidents, emergency first actions, earth fault hunting, insulation resistance testing, cable fault location, preventive maintenance, electrical work in dry dock, newbuilding & commissioning, condition monitoring', '#16a34a', 'troubleshoot faultrca accidents emergency earthfault irtesting cablefault maintenance drydock newbuild condition'],
    ['guide', 'U', 'Testing', 'How to test each electrical part: test leads, good and bad readings – switchgear and control parts, motors, generators and transformers, sensors and field devices, electronic components, power electronics, circuit boards and PLC cards', '#0f766e', 'testsw testmot testsens testcomp testpow testpcb'],
    ['guide', 'X', 'Future Smart Marine Technologies', 'Autonomous ships (MASS), wind-assisted propulsion, hybrid power & shore power, solar PV, fully electric ships & charging, Li-ion batteries, fuel cells & DC grids, SEEMP & energy efficiency', '#059669', 'mass waps hybrid solarpv eship liion fuelcell energyeff'],
    ['guide', 'R', 'Rules & Regulations', 'SOLAS, Port State Control, ISM Code, STCW, surveys & class', '#475569', 'solasel psc ismcode stcw survey'],
    ['guide', '9', 'Practical Skills & Career', 'Workshop tools, test instruments, multimeter & clamp-meter tricks, handover, interview', '#7c3aed', 'workshop instruments metertricks handover interview'],
    ['model', 'VA', 'Full Vessels', 'Models you can turn, cut open, disassemble and run on the screen', '#0369a1', 'psv3d lng3d liftboat3d container3d carcarrier3d cruise3d tanker3d jackup3d bulk3d barge3d'],
    ['model', 'VB', 'Switchgear & Power', 'Models you can turn, cut open, disassemble and run on the screen', '#be123c', 'msb3d acb3d shorebox3d vcb3d mccb3d mcb3d esb3d mccdrawer3d contactor3d overload3d relay3d trafo3d ctvt3d alternator3d avr3d ups3d vrla3d lithium3d gland3d springterm3d'],
    ['model', 'VC', 'Motors & Drives', 'Models you can turn, cut open, disassemble and run on the screen', '#16a34a', 'motor3d vfd3d igbt3d slipring3d dcmotor3d softstarter3d brake3d encoder3d'],
    ['model', 'VD', 'Engines & Fuel', 'Models you can turn, cut open, disassemble and run on the screen', '#92400e', 'mainengine3d engine3d governor3d purifier3d quickvalve3d'],
    ['model', 'VE', 'Pumps & Hydraulics', 'Models you can turn, cut open, disassemble and run on the screen', '#0891b2', 'pump3d jockeypump3d subpump3d compressor3d screwcomp3d refcomp3d reefer3d hydcyl3d hydpump3d propvalve3d solenoid3d valveactuator3d hydrophore3d calorifier3d freshwater3d stp3d ows3d'],
    ['model', 'VF', 'Propulsion & Steering', 'Models you can turn, cut open, disassemble and run on the screen', '#1e40af', 'azimuth3d zdrive3d bowthruster3d cpp3d vsp3d steergear3d dp2sys3d'],
    ['model', 'VG', 'Navigation & Radio', 'Models you can turn, cut open, disassemble and run on the screen', '#1d4ed8', 'radarscan3d gyrorepeater3d gpsnav3d ais3d vdrec3d navpanel3d vhfradio3d paga3d talkback3d telexchange3d'],
    ['model', 'VH', 'Sensors & Testing', 'Models you can turn, cut open, disassemble and run on the screen', '#0f766e', 'transmitter3d pressuresw3d levelsw3d limitprox3d multimeter3d'],
    ['model', 'VI', 'Safety & Fire', 'Models you can turn, cut open, disassemble and run on the screen', '#dc2626', 'detectors3d co23d wtdoor3d davit3d'],
    ['model', 'VJ', 'Cranes & Deck', 'Models you can turn, cut open, disassemble and run on the screen', '#a16207', 'pedestal3d winch3d slew3d loadpin3d twoblock3d jacking3d']
  ].map(g => ({ sec: g[0], key: g[1], name: g[2], sub: g[3], c: g[4], files: g[5].split(' ').map(f => f + '.html') }));
  const ORDERED = LAYOUT === 'A' ? GROUPS.flatMap(g => g.files).map(f => PAGES.find(p => p.f === f)).filter(Boolean) : PAGES;

  // ownership & version (shown on every page, in printouts and checked at start-up)
  const OWNER = 'Wagdy Mohamed Abdel Aziz';
  const VERSION = '2027.07.05';
  const BUILD = 'dev';
  const COPY = `© 2026 ${OWNER} – ETO Handbook v${VERSION}${BUILD === 'dev' ? '' : ' (' + BUILD + ')'}. All rights reserved. Personal use only – copying, editing, selling or redistributing without the author's written permission is prohibited.`;

  const S3 = Math.sqrt(3);
  const STD_SIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630];
  const STD_BREAKERS = [16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000];
  const STD_FUSES = [2, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- Shared HTML builders for guide pages (ETO.ui) ----------
  // Each guide page used to carry its own identical copy of these.
  // Text passed to heading / table cells / link titles is escaped; list items
  // and page-link titles are trusted HTML written by the page itself.
  // Table cells may carry simple formatting written by the page: <b> <i> <em> <strong> <sub> <sup> <br> and links to handbook pages. Everything else stays escaped.
  const inline = s => esc(s).replace(/&lt;(\/?(?:b|i|em|strong|sub|sup|br))&gt;/g, '<$1>').replace(/&lt;a href=&quot;(#?[\w-]+\.html(?:#[\w-]+)?)&quot;&gt;(.*?)&lt;\/a&gt;/g, '<a href="$1">$2</a>').replace(/&lt;a href=&quot;(https:\/\/(?:(?!&quot;).)+)&quot;(?: target=&quot;_blank&quot; rel=&quot;noopener(?: noreferrer)?&quot;)?&gt;(.*?)&lt;\/a&gt;/g, '<a href="$1" target="_blank" rel="noopener">$2</a>').replace(/&amp;(amp|nbsp|lt|gt);/g, '&$1;');
  const htmlTable = (head, rows, cell) =>
    `<table class="rt"><thead><tr>${head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead>` +
    `<tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<b>${inline(c)}</b>` : cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const externalLink = (url, title) => `<a href="${esc(url)}" target="_blank" rel="noopener">${inline(title)}&nbsp;↗</a>`;
  const ui = {
    heading: text => `<h3>${esc(text)}</h3>`,
    stepList: items => `<ul class="steps">${items.map(x => `<li>${x}</li>`).join('')}</ul>`,
    // First column bold; other cells wrapped in .kb (keeps long values together).
    table: (head, rows) => htmlTable(head, rows, c => `<span class="kb">${inline(c)}</span>`),
    // Same table without the .kb wrapper (used by a few pages).
    plainTable: (head, rows) => htmlTable(head, rows, inline),
    // Link to another handbook page; in the single-file bundle it becomes a hash route.
    // ETO_BUNDLE is read at call time, as before.
    pageLink: (file, titleHtml) => `<a href="${window.ETO_BUNDLE ? '#' : ''}${file}">${titleHtml}</a>`,
    externalLink,
    // Numbered source list from [title, url] pairs.
    sourceList: sources => `<ol class="srcs">${sources.map(([title, url]) => `<li>${externalLink(url, title)}</li>`).join('')}</ol>`
  };

  const el = (tag, attrs, html) => {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  };
  const fmtAuto = v => {
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 1e9 || a < 1e-4) return v.toExponential(5).replace(/\.?0+e/, 'e').replace('e+', 'e');
    return v.toLocaleString('en-US', { maximumSignificantDigits: 8 });
  };
  const fmt = (v, d) => {
    if (typeof v === 'string') return v;
    if (v == null || !isFinite(v)) return '—';
    if (d === 'auto') return fmtAuto(v);
    d = d == null ? 2 : d;
    const n = Number(v.toFixed(d));
    return (n === 0 ? 0 : n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  const R = (l, v, u, d, s, big) => ({ l, v, u, d, s, big });
  const lvl = (v, okMax, warnMax) => (v <= okMax ? 'ok' : v <= warnMax ? 'warn' : 'bad');
  // next standard value ≥ v; null when v exceeds the list (never rounds down)
  const std = (list, v) => { const x = list.find(y => y >= v - 1e-9); return x === undefined ? null : x; };
  const rho = (mat, T) => (mat === 'Al' ? 0.02826 * (1 + 0.00403 * (T - 20)) : 0.01724 * (1 + 0.00393 * (T - 20))); // ohm·mm²/m
  // IEC 60228 class-2 maximum DC resistance at 20 °C (ohm/km) – real stranded conductors, not theoretical rho
  const R20 = {
    Cu: [[0.5, 36.0], [0.75, 24.5], [1, 18.1], [1.5, 13.3], [2.5, 7.98], [4, 4.95], [6, 3.30], [10, 1.91], [16, 1.21], [25, 0.780], [35, 0.554], [50, 0.386], [70, 0.272], [95, 0.206], [120, 0.161], [150, 0.129], [185, 0.106], [240, 0.0801], [300, 0.0641], [400, 0.0486], [500, 0.0384], [630, 0.0287]],
    Al: [[10, 3.08], [16, 1.91], [25, 1.20], [35, 0.868], [50, 0.641], [70, 0.443], [95, 0.320], [120, 0.253], [150, 0.206], [185, 0.164], [240, 0.125], [300, 0.100], [400, 0.0778], [500, 0.0605], [630, 0.0469]]
  };
  // conductor resistance in ohm/m at temperature T (interpolates the effective resistivity between standard sizes)
  const res = (mat, size, T) => {
    const pts = R20[mat === 'Al' ? 'Al' : 'Cu'].map(p => [p[0], p[1] * p[0] / 1000]); // ohm·mm²/m
    const r20 = interp(pts, size) / size, a = mat === 'Al' ? 0.00403 : 0.00393;
    return r20 * (1 + a * (T - 20));
  };
  function interp(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return pts[pts.length - 1][1];
  }
  // voltage drop (V) for a cable: k = sqrt3 (3-ph) or 2 (1-ph); R,X in ohm/m
  const vdrop = (sys, I, L, size, mat, T, Xmohm, pf, par) => {
    if (sys === 'dc') { pf = 1; Xmohm = 0; }
    const k = String(sys) === '3' ? S3 : 2;
    const r = res(mat, size, T); // ohm/m
    const x = Xmohm / 1000;       // ohm/m
    const phi = Math.acos(Math.min(1, pf));
    return { v: k * I * L * (r * pf + x * Math.sin(phi)) / (par || 1), r: r * 1000, x: Xmohm, k };
  };

  const BUNDLE = !!window.ETO_BUNDLE, REG = {};
  // website build (ETO_LAZY): pages, word index, glossary and sources are separate files, each read once
  const got = {}, have = {};
  // each file carries its own mark (list ETO_H from the build), so the browser keeps it until this file changes
  const ver = f => { const m = (window.ETO_H || {})[f.slice(0, 13) === 'assets/pages/' ? f.slice(13, -3) : '+' + f.slice(7)]; return m ? f + '?v=' + m : f; };
  // a picture that did not arrive (short break in the connection) is asked for again, three times, under a new address
  document.addEventListener('error', e => {
    const i = e.target; if (!i || i.tagName !== 'IMG') return;
    const src = i.getAttribute('src') || '', n = +(i.dataset.again || 0); if (n > 2 || !/^assets\//.test(src)) return;
    i.dataset.again = n + 1; const base = src.replace(/[?&]again=\d+$/, '');
    setTimeout(() => { if (i.getAttribute('src') === src) i.src = base + (/\?/.test(base) ? '&' : '?') + 'again=' + (n + 1); }, [600, 3000, 9000][n]);
  }, true);
  // the glossary page reads its word list while it starts, so the list comes first
  const lazy = !window.ETO_LAZY ? null : src => got[src] || (got[src] = (src === 'assets/pages/glossary.js' ? lazy('assets/glossary.js') : /pages\/(test(sw|mot|sens|comp|pow|pcb)|enginelaptop)\.js$/.test(src) ? lazy('assets/testkit.js') : Promise.resolve()).then(() => new Promise((ok, no) => {
    const css = /css$/.test(src), s = document.createElement(css ? 'link' : 'script'); if (css) { s.rel = 'stylesheet'; s.href = ver(src); } else { s.src = ver(src); s.async = true; }
    s.onload = () => {
      // an old list of lessons from the memory of the browser: ask once more under a new address
      if (src === 'assets/sources.js' && !/&n=/.test(s.src) && SIMORDER.some(k => !(window.ETO_LEARN || {})[k])) { const t = document.createElement('script'), go = () => { have[src] = true; ok(); }; t.src = ver(src) + (/\?/.test(ver(src)) ? '' : '?') + '&n=' + VERSION; t.onload = t.onerror = go; document.head.appendChild(t); return; }
      have[src] = true; ok(); }; s.onerror = () => { s.remove(); no(new Error(src)); };
    document.head.appendChild(s);
  })).catch(e => { delete got[src]; throw e; }));
  // 3D models that a simulator borrows (read by build_single_file.py too)
  const SIMUSE = { "sync": ["msb"], "start": ["overload"], "pid": ["pump"], "plc": ["compressor", "overload"], "ef": ["msb", "motor"], "prot": ["msb", "motor"], "mm": ["motor", "multimeter", "overload"], "avr": ["alternator", "avr", "multimeter"], "loop": ["transmitter"], "ups": ["ups", "multimeter"], "sp": ["multimeter"], "sg": ["steergear"], "bo": ["msb", "esb", "motor", "alternator", "quickvalve"], "th": ["mccb", "contactor", "motor"] };
  // every file a page needs; it is drawn only when all of them are here (its own file may be read ahead and arrive first)
  const needs = f => ['assets/sources.js', 'assets/pages/' + f.replace(/html$/, 'js')].concat(/(3d|sim)\.html$/.test(f) ? 'assets/sim.css' : [], /3d\.html$/.test(f) ? 'assets/v3d.js' : [], /^(test(sw|mot|sens|comp|pow|pcb)|enginelaptop)\.html$/.test(f) ? 'assets/testkit.js' : [], f === 'glossary.html' ? 'assets/glossary.js' : [], f === 'troubleshoot.html' ? 'assets/faults.js' : [], SIMUSE[f.slice(0, -8)] && /sim\.html$/.test(f) ? ['assets/v3d.js'].concat(SIMUSE[f.slice(0, -8)].map(x => 'assets/pages/' + x + '3d.js')) : []);
  const href = f => (BUNDLE ? (f === 'index.html' ? '#' : '#' + f) : f);
  const EXTRA = ['tips.html', 'stats.html', 'training.html']; // pages that are not in a topic
  // home-page topic slug (#topic/<slug>) and link to it
  const slug = g => (g.sec === 'calc' ? 'calc-' : g.sec === 'model' ? '3d-' : 'guide-') + g.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const topicHref = g => (BUNDLE ? '' : 'index.html') + '#topic/' + slug(g);

  // generic unit-converter calculator. unit = [key, label, factorToBase] or [key, label, toBase(fn), fromBase(fn)]
  function units(o) {
    const U = o.units, opts = U.map(u => [u[0], u[1]]);
    const toB = (x, u) => (typeof u[2] === 'function' ? u[2](x) : x * u[2]);
    const fromB = (b, u) => (typeof u[2] === 'function' ? u[3](b) : b / u[2]);
    return {
      id: o.id, icon: o.icon, title: o.title, desc: o.desc || 'Enter a value, choose the unit and read every equivalent below.', formula: o.formula,
      inputs: [{ k: 'x', l: 'Value', v: o.v == null ? 1 : o.v }, { k: 'from', l: 'From', opts, v: o.from || U[0][0] }, { k: 'to', l: 'Convert to (highlighted)', opts, v: o.to || U[1][0] }],
      run: v => {
        const uf = U.find(u => String(u[0]) === String(v.from)), ut = U.find(u => String(u[0]) === String(v.to)), b = toB(v.x, uf);
        const results = [R(`${fmt(v.x, 'auto')} ${uf[1]} =`, fromB(b, ut), ut[1], 'auto', 'ok', true)];
        U.forEach(u => { if (u !== uf && u !== ut) results.push(R(u[1], fromB(b, u), '', 'auto')); });
        return { results, notes: o.notes };
      }
    };
  }

  // printable report header
  function reportHead(title, rows) {
    const all = (rows || []).filter(x => x[1] !== '' && x[1] != null);
    return `<div class="rep-head"><div class="rep-title">${esc(title)}</div><table class="rep-meta">${all.map(x => `<tr><th>${esc(x[0])}</th><td>${esc(x[1])}</td></tr>`).join('')}</table></div>`;
  }
  // minimal SVG line / scatter chart. series: [{name, color, pts:[[x,y]...], dash}]; opts: {logx, logy, xl, yl, xmin, xmax, ymin, ymax, hlines:[{y,label,color}]}
  function chart(series, o) {
    o = o || {};
    const W = 640, H = 300, L = 58, Rm = 14, T = 14, B = 40;
    const all = series.flatMap(s => s.pts).concat((o.hlines || []).map(h => [NaN, h.y]));
    const xs = all.map(p => p[0]).filter(isFinite), ys = all.map(p => p[1]).filter(isFinite);
    const tx = o.logx ? Math.log10 : x => x, ty = o.logy ? Math.log10 : y => y;
    let x0 = o.xmin != null ? o.xmin : Math.min(...xs), x1 = o.xmax != null ? o.xmax : Math.max(...xs), y0 = o.ymin != null ? o.ymin : Math.min(...ys), y1 = o.ymax != null ? o.ymax : Math.max(...ys);
    if (x0 === x1) { x0 -= 1; x1 += 1; } if (y0 === y1) { y0 -= 1; y1 += 1; }
    if (!o.logy && o.ymin == null) { const pad = (y1 - y0) * 0.08; y0 -= pad; y1 += pad; }
    const X = x => L + (tx(x) - tx(x0)) / (tx(x1) - tx(x0)) * (W - L - Rm), Y = y => T + (1 - (ty(y) - ty(y0)) / (ty(y1) - ty(y0))) * (H - T - B);
    const ticks = (a, b, log) => { if (log) { const t = []; for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) { const v = 10 ** e; if (v >= a * 0.999 && v <= b * 1.001) t.push(v); } return t; } const st = 10 ** Math.floor(Math.log10((b - a) / 5 || 1)); const m = [1, 2, 5, 10].find(k => (b - a) / (k * st) <= 6) * st; const t = []; for (let v = Math.ceil(a / m) * m; v <= b + 1e-9; v += m) t.push(+v.toPrecision(10)); return t; };
    const lab = o.xfmt || (v => fmtAuto(v)), labY = o.yfmt || (v => fmtAuto(v));
    let g = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title || 'chart')}">`;
    ticks(x0, x1, o.logx).forEach(v => { g += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${H - B}" class="gl"/><text x="${X(v)}" y="${H - B + 16}" class="tk" text-anchor="middle">${esc(lab(v))}</text>`; });
    ticks(y0, y1, o.logy).forEach(v => { g += `<line x1="${L}" y1="${Y(v)}" x2="${W - Rm}" y2="${Y(v)}" class="gl"/><text x="${L - 6}" y="${Y(v) + 4}" class="tk" text-anchor="end">${esc(labY(v))}</text>`; });
    g += `<rect x="${L}" y="${T}" width="${W - L - Rm}" height="${H - T - B}" class="frame"/>`;
    (o.hlines || []).forEach(h => { g += `<line x1="${L}" y1="${Y(h.y)}" x2="${W - Rm}" y2="${Y(h.y)}" stroke="${h.color || '#dc2626'}" stroke-dasharray="6 4" stroke-width="1.5"/><text x="${W - Rm - 4}" y="${Y(h.y) - 4}" text-anchor="end" class="tk" fill="${h.color || '#dc2626'}">${esc(h.label || '')}</text>`; });
    series.forEach(s => {
      const pts = s.pts.filter(p => isFinite(p[0]) && isFinite(p[1]) && (!o.logx || p[0] > 0) && (!o.logy || p[1] > 0));
      if (!pts.length) return;
      g += `<polyline fill="none" stroke="${s.color}" stroke-width="2.4" ${s.dash ? 'stroke-dasharray="5 4"' : ''} points="${pts.map(p => X(Math.min(Math.max(p[0], x0), x1)).toFixed(1) + ',' + Y(Math.min(Math.max(p[1], y0), y1)).toFixed(1)).join(' ')}"/>`;
      if (s.dots) pts.forEach(p => { g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${s.color}"/>`; });
    });
    g += `<text x="${(L + W - Rm) / 2}" y="${H - 6}" text-anchor="middle" class="ax">${esc(o.xl || '')}</text><text x="14" y="${(T + H - B) / 2}" transform="rotate(-90 14 ${(T + H - B) / 2})" text-anchor="middle" class="ax">${esc(o.yl || '')}</text></svg>`;
    g += `<div class="legend">${series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>`;
    return g;
  }

  // top bar: coloured buttons + the sun / moon switch – shared by the home page and every page
  const WA_SUGGEST = 'https://wa.me/201067686499?text=Hi%20Wagdy%2C%20topic%20suggestion%20for%20the%20ETO%20Handbook%3A%20';
  const isDark = () => { const t = document.documentElement.getAttribute('data-theme'); return t ? t === 'dark' : !!window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches; };
  function topNav() {
    const ch = (k, f, e, t, ext) => `<a class="ch k-${k}" href="${ext ? f : href(f)}"${ext ? ' target="_blank" rel="noopener"' : ''} aria-label="${t}" title="${t}"><span class="e" aria-hidden="true">${e}</span><span class="t">${t}</span></a>`;
    return `<nav class="chips" aria-label="Handbook">` +
      ch('tr', 'training.html', '🎓', 'My training') + ch('gl', 'glossary.html', '📖', 'Glossary') + ch('tp', 'tips.html', '💡', 'Quick tips') + ch('sg', WA_SUGGEST, '💬', 'Suggest', true) + ch('ab', 'about.html', 'ℹ️', 'About') +
      `<button type="button" class="tsw" role="switch" aria-checked="${isDark()}" aria-label="Dark mode" title="Light / dark mode"><svg class="su" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/></svg><svg class="mo" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/></svg></button></nav>`;
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    const mark = () => document.querySelectorAll('.tsw').forEach(b => b.setAttribute('aria-checked', isDark()));
    document.addEventListener('click', e => {
      if (!e.target.closest || !e.target.closest('.tsw')) return;
      const t = isDark() ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('eto:theme', t); } catch (x) { /* ignore */ }
      mark();
    });
    document.addEventListener('DOMContentLoaded', mark);
    try { matchMedia('(prefers-color-scheme:dark)').addEventListener('change', mark); } catch (e) { /* old browser */ }
  }

  // the reader's own numbers (pages opened, quiz results) for “Handbook in numbers”, kept on this device only
  const keep = (k, d, f) => { try { let x = JSON.parse(localStorage.getItem(k)); if (!x || typeof x !== 'object' || Array.isArray(x) !== Array.isArray(d)) x = d; f(x); localStorage.setItem(k, JSON.stringify(x)); } catch (e) { /* ignore */ } };
  // favourites: pages saved with the star, kept on this device only
  const fav = {
    all() { try { const a = JSON.parse(localStorage.getItem('eto:fav') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } },
    has(f) { return fav.all().includes(f); },
    toggle(f) { const a = fav.all(), on = !a.includes(f); try { localStorage.setItem('eto:fav', JSON.stringify(on ? [f, ...a] : a.filter(x => x !== f))); } catch (e) { /* ignore */ } return fav.has(f); }
  };
  // “Practise it”: the simulator lessons, 3D models and calculators of a guide, and the way back to the guides (list ETO_LINK in assets/sources.js)
  const at = (f, id) => href(f) + (id ? (BUNDLE ? ':' : '#') + id : ''), nameOf = f => { const p = PAGES.find(x => x.f === f); return p ? p.n.replace(/\s*\((Guide|Offshore)\)$/, '').replace(/ 3D Model$/, '').replace(/ Simulator$/, '') : ''; };
  const doneL = k => { try { const a = JSON.parse(localStorage.getItem('eto:done:' + k) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const lessonLink = (x, cls, bare) => { const [s, l] = x.split(':'), L = window.ETO_LEARN && window.ETO_LEARN[s], n = L && L.l.find(z => z[0] === l); if (!L) return ''; return `<a${cls ? ` class="${cls}"` : ''} href="${at(s + 'sim.html', n ? 'sim~' + l : '')}">${n ? `${esc(n[1])}${doneL(s).includes(l) ? '<i>done</i>' : ''}${bare ? '' : `<small>${esc(nameOf(s + 'sim.html'))}</small>`}` : esc(nameOf(s + 'sim.html'))}</a>`; };
  function related(file) {
    const M = window.ETO_LINK, k = file.slice(0, -5); if (!M || !window.ETO_LEARN) return null;
    const own = M[k] ? M[k].split(' ') : [], sk = /sim$/.test(k) ? k.slice(0, -3) : '', isG = f => (PAGES.find(p => p.f === f + '.html') || {}).t === 'guide', S = x => !!window.ETO_LEARN[x.split(':')[0]], GM = x => GAMES.some(q => q.f === x.split(':')[0] + '.html');
    const g = Object.keys(M).filter(x => x !== k && isG(x)).map(x => { const t = M[x].split(' '), n = t.filter(y => (sk ? y.split(':')[0] === sk : y === k)).length; return [x, n, t.findIndex(y => (sk ? y.split(':')[0] === sk : y === k))]; }).filter(x => x[1]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(x => x[0]);
    return { sims: own.filter(S), models: own.filter(x => /3d$/.test(x)), games: own.filter(GM), calcs: own.filter(x => !S(x) && !GM(x) && !/3d$/.test(x)), guides: isG(k) ? [] : g.slice(0, 5) };
  }
  const gameLink = x => { const [k, n] = x.split(':'), g = GAMES.find(q => q.f === k + '.html'); return `<a href="${at(g.f, 'l' + n)}">${esc(g.lv[n - 1])}<small>${esc(g.n)}, level ${n}</small></a>`; };
  function practice(file) {
    const r = related(file); if (!r) return ''; const pl = (n, w) => (n ? `${n} ${w}${n > 1 ? 's' : ''}` : ''), les = r.sims.filter(x => x.includes(':')).length, link = x => `<a href="${href(x + '.html')}">${esc(nameOf(x + '.html'))}</a>`;
    const one = les === r.sims.length && new Set(r.sims.map(x => x.split(':')[0])).size === 1 ? r.sims[0].split(':')[0] : '';
    const G = [['Read the guide', r.guides.map(link)], [one ? nameOf(one + 'sim.html') + ' Simulator' : 'In the simulator', r.sims.map(x => lessonLink(x, '', one))], ['In 3D', r.models.map(link)], ['Calculate', r.calcs.map(link)], ['In the game', r.games.map(gameLink)]].filter(x => x[1].length); if (!G.length) return '';
    const read = !!r.guides.length, t = read ? 'Read about it' : 'Practise it', s = [pl(r.guides.length, 'guide'), pl(les, 'lesson'), pl(r.sims.length - les, 'simulator'), pl(r.models.length, 'model'), pl(r.calcs.length, 'calculator'), pl(r.games.length, 'game level')].filter(Boolean).join(', ');
    return `<nav class="prx" aria-label="${t}"><button type="button" class="prx-h" aria-expanded="false"><b>${t}</b><span>${s}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="prx-b">${G.map(([h, a]) => `<section><h2>${h}</h2><div>${a.join('')}</div></section>`).join('')}</div></nav>`;
  }
  // a link like upssim.html#sim~out opens the simulator with this lesson; waits for the small-screen message
  function lesson(k) {
    const t0 = Date.now(), file = location.href, go = () => { if (location.href !== file || Date.now() - t0 > 60000) return; const e = [...document.querySelectorAll('#panel *')].find(x => x.sim); if (!e || document.querySelector('dialog.smn[open]')) { setTimeout(go, 120); return; } if (e.sim.lesson) e.sim.lesson(k, true); else e.sim.begin('learn', k); }; setTimeout(go, 0);
  }
  // the next lesson for “My training”: a simulator that is begun and nearest to its end, else the first one not begun; order from basic to difficult
  const SIMORDER = ['mm', 'start', 'sp', 'loop', 'ups', 'sg', 'avr', 'bo', 'th', 'sync', 'prot', 'ef', 'pid', 'plc', 'pms'];
  function nextLesson() {
    const S = SIMORDER.map(k => { const L = ((window.ETO_LEARN || {})[k] || { l: [] }).l, d = doneL(k), open = L.filter(x => !d.includes(x[0])); return { k, n: L.length, d: L.length - open.length, l: open[0] && open[0][0], t: open[0] && open[0][1], i: open[0] && L.indexOf(open[0]) + 1 }; }).filter(s => s.l);
    return S.filter(s => s.d).sort((a, b) => a.n - a.d - (b.n - b.d))[0] || S[0] || null;
  }
  // faults found in a simulator, for “My training”
  const found = (k, f) => { if (f) keep('eto:found:' + k, [], a => { if (!a.includes(f)) a.push(f); }); };
  // search by alarm or symptom: the rows of assets/faults.js, best first. Every word must be there; if nothing fits, rows with most of the words
  const SAME = [['generator', 'alternator', 'dg'], ['earth', 'ground', 'insulation', 'imd', 'megger', 'megohm'], ['breaker', 'acb', 'mccb', 'mcb'], ['vfd', 'drive', 'inverter', 'converter'], ['hot', 'overheating', 'temperature', 'overheat', 'heat'], ['trip', 'trips', 'tripped', 'tripping'], ['noise', 'noisy', 'vibration'], ['battery', 'batteries', 'autonomy'], ['lamp', 'light', 'lantern'], ['synchronise', 'synchronize', 'sync', 'synchronising'], ['swing', 'swings', 'hunting', 'unstable'], ['dead', 'blackout'], ['communication', 'network', 'comms'], ['leak', 'leaking', 'water']];
  const DROP = new Set('the a an and or of to in on is are was does do not no my it its at for with when from has have wont doesnt cannot cant will'.split(' ')), NEG = /\b(not|no|wont|won t|cannot|cant|doesnt|doesn t|does not|fails?|failed|failure)\b/;
  function faults(q, pg) {
    const R = window.ETO_FAULTS || [], low = t => ' ' + t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9.≤≥%]+/g, ' ') + ' ', raw = low(q), W = raw.trim().split(' ').filter(w => w && !DROP.has(w)).map(w => (SAME.find(s => s.includes(w)) || [w]).map((x, i, a) => [x, x === w || a.length === 1])), neg = NEG.test(raw);
    if (!W.length) return pg ? R.filter(r => pg(r[0])).map(r => [1, r]) : []; const stem = w => (w.length > 5 ? w.replace(/(ings?|ed|es|s)$/, '') : w.length > 3 ? w.replace(/s$/, '') : w), P = {};
    const hit = (t, w) => w.reduce((a, [x, own]) => Math.max(a, t.includes(' ' + x + ' ') ? (own ? 1 : 0.7) : t.includes(' ' + stem(x)) ? (own ? 0.85 : 0.55) : 0), 0), out = [];
    for (const r of R) { if (pg && !pg(r[0])) continue; const s = r.s || (r.s = low(r[2])), n = P[r[0]] || (P[r[0]] = low(nameOf(r[0] + '.html'))), z = r.z || (r.z = low(r[3] + ' ' + r[4])); let sum = 0, k = 0, see = 0;
      for (const w of W) { const a = hit(s, w), b = hit(n, w), c = hit(z, w); if (a) see++; if (a || b || c) k++; sum += Math.max(a * 10, b * 6, c * 2); }
      if (k) out.push([k / W.length * 100 + sum + (see ? 6 : 0) + (see && s.includes(raw.trim()) ? 12 : 0) + (neg && NEG.test(s) ? 3 : 0) + (r[0] === 'troubleshoot' ? 5 : 0) + (r[5] ? 1 : 0) - s.length / 40, r, k, see]); }
    const top = Math.max(0, ...out.map(x => x[2])); return out.filter(x => x[2] === top && (top === W.length || top >= W.length / 2)).sort((a, b) => b[0] - a[0]);
  }
  function skeleton(cfg) {
    const me = PAGES.find(p => p.f === cfg.file) || {};
    const k = ORDERED.indexOf(me);
    const prev = k > 0 ? ORDERED[k - 1] : null, next = k >= 0 ? ORDERED[k + 1] : null;
    const opts = (k < 0 ? `<option selected disabled>${cfg.icon}  ${esc(cfg.title)}</option>` : '') + ORDERED.map(p => `<option value="${p.f}" ${p.f === cfg.file ? 'selected' : ''}>${p.i}  ${esc(p.n)}</option>`).join('');
    const lv = LEVELS[me.lvl];
    const grp = GROUPS.find(g => g.files.includes(cfg.file));
    const crumb = me.t === 'game' ? `<div class="crumb"><a class="ct" href="${BUNDLE ? '' : 'index.html'}#games">🎮 Games</a></div>` : LAYOUT === 'A' && grp ? `<div class="crumb"><a class="ct" href="${(BUNDLE ? '' : 'index.html') + (/sim\.html$/.test(cfg.file) ? '#simulators' : grp.sec === 'calc' ? '#calculators' : grp.sec === 'model' ? '#3d-models' : '#guides')}">${/sim\.html$/.test(cfg.file) ? '🎛️ Simulators' : grp.sec === 'calc' ? '🧮 Calculators' : grp.sec === 'model' ? '🧊 3D Models' : '📘 Guides'}</a><a href="${topicHref(grp)}" title="All pages in this topic">${esc(grp.name)}</a></div>` : lv ? `<div class="crumb"><b>Level ${me.lvl}</b>${esc(lv[0])}</div>` : '';
    return `
<a class="skip" href="#panel">Skip to content</a>
<header class="top nt pg"><a class="home" href="${href('index.html')}" aria-label="ETO Handbook – home"><span class="back" aria-hidden="true">◀</span><span class="logo" aria-hidden="true">📘</span><span class="txt">ETO Handbook</span></a>
  <label class="sr-only" for="jump">Jump to page</label><select class="jump" id="jump">${opts}</select>
  ${topNav()}</header>
<section class="hero"><div class="ico" aria-hidden="true">${cfg.icon}</div><div>${crumb}<h1>${esc(cfg.title)}</h1><p>${esc(cfg.subtitle)}</p>
  <div class="chips">${(cfg.refs || []).map(r => `<span class="chip">${esc(r)}</span>`).join('')}</div></div>${me.f ? `<button type="button" class="fav" id="fav" aria-pressed="${fav.has(me.f)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.200 2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.900l-5.400 3 1.100-6.100L3.200 9.600l6.100-.8Z"/></svg><span>Favourite</span></button>` : ''}</section>
${practice(cfg.file)}
<div class="layout${cfg.one ? ' one' : ''}"><nav class="tabs" id="tabs" aria-label="Sections of this page"><div class="tabs-h"><span>Sections</span><span>${cfg.calcs.length}</span></div></nav><main class="panel" id="panel" tabindex="-1"></main></div>
<footer><div class="nav">${prev ? `<a href="${href(prev.f)}">◀ ${esc(prev.n)}</a>` : ''}</div>
  <div class="nav">${next ? `<a href="${href(next.f)}">${esc(next.n)} ▶</a>` : ''}</div>
  <div class="nav"><button type="button" class="fprint" id="print">🖨 Print this page</button> · <a href="${href('training.html')}">🎓 My training</a> · <a href="${href('tips.html')}">💡 Quick tips</a> · <a href="${href('about.html')}">ℹ️ About / Credits</a> · <a href="https://wa.me/201067686499?text=Hi%20Wagdy%2C%20topic%20suggestion%20for%20the%20ETO%20Handbook%3A%20" target="_blank" rel="noopener">💬 Suggest a topic</a></div>
  <div class="eto-copy" role="note">${esc(COPY)}</div>
  <div class="disc" role="note">⚠ Calculation aid only. Always verify against the vessel's electrical drawings, equipment nameplates, manufacturer data and class / flag rules before acting on any result.</div></footer>`;
  }

  function page(cfg) {
    if (BUNDLE) { cfg.file = window.ETO_FILE; REG[cfg.file] = cfg; return; }
    cfg.file = location.pathname.split('/').pop() || 'index.html';
    const api = mount(cfg);
    const route = () => api.go(location.hash.slice(1));
    window.addEventListener('hashchange', route);
    route();
  }

  // simulators on a phone or a small window: say once per visit that a bigger screen is better; the user can go on
  function smallNote(cfg) {
    if (!/sim\.html$/.test(cfg.file) || !matchMedia('(max-width:767px),(max-height:500px) and (pointer:coarse)').matches) return;
    const K = 'eto:simsmall', V = K + ':' + cfg.file; try { if (localStorage.getItem(K) === 'off' || sessionStorage.getItem(V)) return; } catch (e) { /* private window */ }
    const d = el('dialog', { class: 'smn', 'aria-labelledby': 'smn-t', 'aria-describedby': 'smn-d' }, `<svg viewBox="0 0 120 62" aria-hidden="true"><rect x="22" y="5" width="60" height="38" rx="4"/><path d="M12 52h80M44 43l-2 9M60 43l2 9"/><rect class="b" x="74" y="20" width="26" height="34" rx="4"/><path d="M85 49h4"/></svg><h3 id="smn-t">Better on a bigger screen</h3><p id="smn-d">For the best experience, open this simulator on a laptop, tablet or desktop computer. You can also continue here.</p><label><input type="checkbox">Do not show this again</label><button type="button" class="smn-go">Continue on this screen</button>`);
    const shut = () => { try { sessionStorage.setItem(V, '1'); if (d.querySelector('input').checked) localStorage.setItem(K, 'off'); } catch (e) { /* private window */ } d.remove(); };
    d.querySelector('.smn-go').onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.addEventListener('close', shut); document.getElementById('app').append(d); if (d.showModal) { d.showModal(); d.querySelector('.smn-go').focus(); } else d.setAttribute('open', '');
  }

  function mount(cfg) {
    document.title = cfg.title + ' • ETO Handbook';
    // remember recently opened pages for “Continue where you left off” on the home page
    try { const r = JSON.parse(localStorage.getItem('eto:recent') || '[]').filter(f => f !== cfg.file); r.unshift(cfg.file); localStorage.setItem('eto:recent', JSON.stringify(r.slice(0, 8))); keep('eto:seen', [], a => { const s = cfg.file.slice(0, -5); if (PAGES.some(p => p.f === cfg.file) && !a.includes(s)) a.push(s); }); } catch (e) { /* ignore */ }
    document.documentElement.style.setProperty('--accent', cfg.accent);
    const app = document.getElementById('app');
    app.innerHTML = skeleton(cfg);
    smallNote(cfg);
    const tabs = document.getElementById('tabs'), panel = document.getElementById('panel');
    const px = app.querySelector('.prx-h'); if (px) px.onclick = () => px.setAttribute('aria-expanded', px.parentNode.classList.toggle('open'));
    app.querySelector('.jump').onchange = e => (location.href = href(e.target.value));
    document.getElementById('print').onclick = () => window.print();
    const fb = document.getElementById('fav');
    if (fb) fb.onclick = () => fb.setAttribute('aria-pressed', fav.toggle(cfg.file));
    // skip link: move focus without touching the hash (the hash is the router)
    app.querySelector('.skip').onclick = e => { e.preventDefault(); const p = document.getElementById('panel'); p.focus(); p.scrollIntoView(); };
    const QZ = window.ETO_QUIZ && window.ETO_QUIZ[cfg.file.replace(/\.html$/, '')];
    const SR = window.ETO_SRC && window.ETO_SRC.G[cfg.file.replace(/\.html$/, '')];
    if (SR && !cfg.calcs.some(c => c.id === 'sources')) cfg.calcs.push(srcCalc(SR));
    if (QZ && !cfg.calcs.some(c => c.id === 'quiz')) cfg.calcs.push(quizCalc(QZ, cfg.file.slice(0, -5)));
    cfg.calcs.forEach(c => {
      const a = el('a', { class: 'tab', href: '#' + (BUNDLE ? cfg.file + ':' : '') + c.id, 'data-id': c.id }, `<span class="ti">${c.icon || '•'}</span><span>${esc(c.title)}</span>`);
      tabs.appendChild(a);
    });

    // ---- phones / tablets: bottom section bar (◀ current ▶), section menu sheet, and a "Next section" card ----
    const tabHref = c => '#' + (BUNDLE ? cfg.file + ':' : '') + c.id;
    const SN = cfg.calcs.length > 1 ? (() => {
      const nav = el('nav', { class: 'snav', 'aria-label': 'Section navigation' },
        `<a class="sn-b sn-p" aria-label="Previous section">◀</a><button type="button" class="sn-cur" aria-haspopup="dialog" aria-label="All sections"><span class="ti"></span><span class="sn-tx"><span class="sn-ct"></span><span class="sn-nm"></span></span><span class="sn-mn" aria-hidden="true">☰</span></button><a class="sn-b sn-n" aria-label="Next section">▶</a>`);
      const bd = el('div', { class: 'sn-bd', hidden: '' });
      const sh = el('div', { class: 'sn-sh', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Sections of this page', hidden: '' },
        `<div class="sn-gr" aria-hidden="true"></div><div class="sn-hd"><span>Sections · ${cfg.calcs.length}</span><button type="button" class="sn-x" aria-label="Close">✕</button></div><div class="sn-ls">${cfg.calcs.map((c, j) => `<a href="${tabHref(c)}" data-id="${c.id}"><span class="sn-i">${j + 1}</span><span class="ti">${c.icon || '•'}</span><span>${esc(c.title)}</span></a>`).join('')}</div>`);
      app.append(nav, bd, sh);
      let open = false, pend = null;
      const openSh = () => {
        if (open) return; open = true; bd.hidden = sh.hidden = false; document.documentElement.classList.add('sn-on');
        try { history.pushState({ sn: 1 }, '', location.href); } catch (e) { }
        const on = sh.querySelector('a.on'); if (on) on.scrollIntoView({ block: 'center' });
        (on || sh.querySelector('.sn-x')).focus({ preventScroll: true });
      };
      const shut = () => { open = false; bd.hidden = sh.hidden = true; document.documentElement.classList.remove('sn-on'); nav.querySelector('.sn-cur').focus({ preventScroll: true }); };
      const closeSh = h => { if (!open) return; pend = h || null; shut(); try { history.back(); } catch (e) { if (pend) location.hash = pend; } };
      window.addEventListener('popstate', () => { if (open) shut(); if (pend) { const h = pend; pend = null; SN.top = true; location.hash = h; } });
      nav.querySelector('.sn-cur').onclick = openSh;
      sh.querySelector('.sn-x').onclick = () => closeSh();
      bd.onclick = () => closeSh();
      sh.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); if (a.classList.contains('on')) closeSh(); else closeSh(a.getAttribute('href')); });
      document.addEventListener('keydown', e => { if (open && e.key === 'Escape') { e.preventDefault(); closeSh(); } });
      nav.addEventListener('click', e => { const a = e.target.closest('a.sn-b'); if (!a) return; if (a.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; } SN.top = true; });
      return {
        nav, sh, top: false,
        set(c) {
          const i = cfg.calcs.indexOf(c), n = cfg.calcs.length, pv = cfg.calcs[i - 1], nx = cfg.calcs[i + 1];
          nav.querySelector('.ti').textContent = c.icon || '•';
          nav.querySelector('.sn-ct').textContent = `Section ${i + 1} of ${n}`;
          nav.querySelector('.sn-nm').textContent = c.title;
          [[nav.querySelector('.sn-p'), pv], [nav.querySelector('.sn-n'), nx]].forEach(([a, t]) => {
            if (t) { a.href = tabHref(t); a.removeAttribute('aria-disabled'); a.removeAttribute('tabindex'); a.title = t.title; }
            else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.setAttribute('tabindex', '-1'); a.removeAttribute('title'); }
          });
          sh.querySelectorAll('a').forEach(a => { const on = a.dataset.id === c.id; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
          return nx ? `<a class="sn-nx" href="${tabHref(nx)}"><span class="ti">${nx.icon || '•'}</span><span class="sn-tx"><small>Next section · ${i + 2} of ${n}</small><b>${esc(nx.title)}</b></span><span class="sn-ar" aria-hidden="true">→</span></a>` : '';
        }
      };
    })() : null;
    if (SN) panel.addEventListener('click', e => { if (e.target.closest('.sn-nx')) SN.top = true; });

    const key = c => 'eto:' + cfg.file + ':' + c.id;
    const typeOf = i => i.t || (i.opts ? 'sel' : 'num');
    const defaults = c => {
      const v = {};
      c.inputs.forEach(i => { v[i.k] = typeOf(i) === 'table' ? JSON.parse(JSON.stringify(i.v)) : typeOf(i) === 'date' && !i.v ? new Date().toISOString().slice(0, 10) : i.v; });
      return v;
    };
    const load = c => {
      const v = defaults(c);
      try {
        const s = JSON.parse(localStorage.getItem(key(c)) || 'null');
        if (s) c.inputs.forEach(i => { if (s[i.k] !== undefined && typeof s[i.k] === typeof v[i.k]) v[i.k] = s[i.k]; });
      } catch (e) { /* ignore */ }
      return v;
    };
    const save = (c, v) => { try { localStorage.setItem(key(c), JSON.stringify(v)); } catch (e) { /* ignore */ } };

    let cur = null;

    function show(c) {
      cur = c;
      tabs.querySelectorAll('.tab').forEach(t => { const on = t.dataset.id === c.id; t.classList.toggle('on', on); if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); });
      const vals = load(c);
      panel.innerHTML = '';
      const card = el('div', { class: 'card' });
      card.innerHTML = `<h2><span class="ti">${c.icon || ''}</span>${esc(c.title)}</h2><p class="desc">${c.desc || ''}</p>` +
        (c.formula ? `<div class="formula">${esc(c.formula)}</div>` : '') + (c.fig ? c.fig() : '');
      const grid = el('div', { class: 'grid' });
      const flds = [];
      c.inputs.forEach(i => {
        const t = typeOf(i);
        let f;
        if (t === 'table') { f = tableInput(i, vals, recompute, c); }
        else {
          f = el('label', { class: 'fld' });
          let h = `<span>${esc(i.l)}</span>`;
          if (t === 'sel') {
            h += `<select>${i.opts.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('')}</select>`;
          } else if (t === 'text' || t === 'date') {
            h += `<div class="inp"><input type="${t}" autocomplete="off" spellcheck="false"></div>`;
          } else if (t === 'area') {
            h += `<textarea rows="${i.rows || 5}" spellcheck="false"></textarea>`; f.style.gridColumn = '1/-1';
          } else {
            h += `<div class="inp"><input type="number" step="${i.step || 'any'}" inputmode="decimal">${i.u ? `<em>${esc(i.u)}</em>` : ''}</div>`;
          }
          if (i.hint) h += `<small>${esc(i.hint)}</small>`;
          f.innerHTML = h;
          const inp = f.querySelector('input,select,textarea');
          inp.value = vals[i.k];
          inp.addEventListener('input', () => {
            if (t === 'sel') { const o = i.opts.find(o => String(o[0]) === inp.value); vals[i.k] = o ? o[0] : inp.value; }
            else if (t === 'text' || t === 'area' || t === 'date') vals[i.k] = inp.value;
            else vals[i.k] = inp.value === '' ? NaN : parseFloat(inp.value);
            recompute();
          });
        }
        if (i.wide) f.style.gridColumn = '1/-1';
        f._def = i;
        flds.push(f);
        grid.appendChild(f);
      });
      card.appendChild(grid);
      if (c.inputs.length && !c.noActions) {
        const act = el('div', { class: 'actions' });
        const rb = el('button', { class: 'btn', type: 'button' }, '↺ Reset to defaults');
        rb.onclick = () => { try { localStorage.removeItem(key(c)); } catch (e) { /* ignore */ } show(c); };
        const cb = el('button', { class: 'btn', type: 'button' }, '📋 Copy results');
        cb.onclick = () => copyText(c, vals, cb);
        act.append(rb, cb);
        if (c.report) {
          const pb = el('button', { class: 'btn pri', type: 'button' }, '🖨 Print / save PDF report');
          pb.onclick = () => { document.body.classList.add('print-report'); window.print(); setTimeout(() => document.body.classList.remove('print-report'), 500); };
          act.append(pb);
        }
        card.appendChild(act);
      }
      const out = el('div', { class: 'out' });
      card.appendChild(out);
      if (c.html) card.appendChild(el('div', { class: 'ref' }, c.html));
      panel.appendChild(card);
      if (SN) {
        const nx = SN.set(c); if (nx) panel.insertAdjacentHTML('beforeend', nx);
        if (SN.top) { SN.top = false; const hd = app.querySelector('header.top'), off = hd && getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight + 8 : 8; window.scrollTo({ top: Math.max(0, panel.getBoundingClientRect().top + window.scrollY - off), behavior: 'instant' }); }
      }

      function recompute() {
        save(c, vals);
        // drawings that change with a selection (e.g. the chosen shape) read data-in-<key>
        const fg = card.querySelector('.efig');
        if (fg) c.inputs.forEach(i => { if (typeOf(i) === 'sel') fg.setAttribute('data-in-' + i.k.toLowerCase(), vals[i.k]); });
        const vis = i => !i.show || i.show(vals);
        flds.forEach(f => { f.style.display = vis(f._def) ? '' : 'none'; });
        const bad = [];
        flds.forEach(f => {
          const i = f._def, t = typeOf(i);
          let e = false;
          if (t === 'num' && vis(i)) {
            const x = vals[i.k];
            if (!isFinite(x) || (i.min != null && x < i.min) || (i.max != null && x > i.max)) { e = true; bad.push(i.l + (i.min != null ? ` (≥ ${i.min})` : '')); }
          }
          f.classList.toggle('err', e);
        });
        if (bad.length) { out.innerHTML = `<div class="empty">Check input: ${bad.map(esc).join('; ')}</div>`; cur.last = null; return; }
        const v = {};
        c.inputs.forEach(i => {
          if (typeOf(i) === 'table') v[i.k] = vals[i.k].map(r => { const o = {}; for (const k in r) o[k] = typeof r[k] === 'number' && !isFinite(r[k]) ? 0 : r[k]; return o; });
          else v[i.k] = vals[i.k];
        });
        let r;
        try { r = c.run(v); } catch (e) { out.innerHTML = `<div class="empty">Calculation error: ${esc(e.message)}</div>`; console.error(e); return; }
        renderOut(out, r, c);
        c.last = r;
      }
      recompute();
    }

    function renderOut(out, r, c) {
      let h = r.head ? r.head : '<h3>Results</h3>';
      if (r.results && r.results.length) {
        h += '<div class="tiles">' + r.results.map(x =>
          `<div class="tile ${x.s ? 's-' + x.s : ''} ${x.big ? 'big' : ''}"><div class="l">${esc(x.l)}</div><div class="v${String(fmt(x.v, x.d)).length > 11 ? ' long' : ''}">${esc(fmt(x.v, x.d))}${x.u ? `<small>${esc(x.u)}</small>` : ''}</div></div>`).join('') + '</div>';
      }
      if (r.verdict) h += `<div class="verdict ${r.verdict.s}">${{ ok: '✅', warn: '⚠️', bad: '⛔', info: 'ℹ️' }[r.verdict.s] || ''} ${r.verdict.t}</div>`;
      (r.tables || []).forEach(t => {
        h += `<table class="rt">${t.title ? `<caption>${esc(t.title)}</caption>` : ''}<thead><tr>${t.head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>` +
          t.rows.map((row, ri) => `<tr class="${t.states && t.states[ri] ? 's-' + t.states[ri] : ''}">${row.map(x => `<td>${typeof x === 'number' ? fmt(x, 2) : x}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
      });
      if (r.html) h += `<div class="ro">${r.html}</div>`;
      const notes = (r.notes || []).concat(c.notes || []);
      if (notes.length) h += '<ul class="notes">' + notes.map(n => `<li>${n}</li>`).join('') + '</ul>';
      // every calculator: results are an aid, the rules and the maker's data govern
      if (c.inputs && c.inputs.length && !c.noActions) h += '<p class="oemnote" role="note">⚠️ <b>Verify with class rules and OEM manuals.</b> Results are a calculation aid only – check them against the applicable class / flag rules and the equipment maker’s (OEM) manual and data before acting.</p>';
      out.innerHTML = h;
      if (ETO.v3d) ETO.v3d.scan(out); // start a 3D model, if the section has one
      if (r.ready) r.ready(out); // own program of the section (simulator)
    }

    function copyText(c, vals, btn) {
      let s = `${cfg.title} – ${c.title}\n` + new Date().toISOString().slice(0, 10) + '\n\nINPUTS\n';
      c.inputs.forEach(i => {
        if (typeOf(i) === 'table') return;
        let val = vals[i.k];
        if (typeOf(i) === 'sel') { const o = i.opts.find(o => String(o[0]) === String(val)); val = o ? o[1] : val; }
        s += `${i.l}: ${val}${i.u ? ' ' + i.u : ''}\n`;
      });
      const r = c.last;
      if (r) {
        s += '\nRESULTS\n';
        (r.results || []).forEach(x => { s += `${x.l}: ${fmt(x.v, x.d)}${x.u ? ' ' + x.u : ''}\n`; });
        if (r.verdict) s += '\n' + r.verdict.t.replace(/<[^>]+>/g, '') + '\n';
        if (r.copy) s += '\n' + r.copy + '\n';
        if (r.html && !r.copy) s += '\n' + r.html.replace(/<(br|\/tr|\/p|\/li|\/h3|\/div)[^>]*>/g, '\n').replace(/<\/t[dh]>/g, ' | ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\n\s*\n+/g, '\n') + '\n';
        (r.tables || []).forEach(t => {
          s += `\n${t.title || ''}\n${t.head.map(x => x.replace(/<[^>]+>/g, '')).join(' | ')}\n`;
          t.rows.forEach(row => { s += row.map(x => typeof x === 'number' ? fmt(x, 2) : String(x).replace(/<[^>]+>/g, '')).join(' | ') + '\n'; });
        });
      }
      const done = () => { btn.textContent = '✔ Copied'; setTimeout(() => (btn.textContent = '📋 Copy results'), 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(s).then(done, () => window.prompt('Copy:', s));
      else window.prompt('Copy:', s);
    }

    function tableInput(i, vals, recompute) {
      const wrap = el('div', { class: 'tbl-wrap' });
      wrap.innerHTML = `<span style="font-size:13px;font-weight:600;color:var(--mut)">${esc(i.l)}</span>`;
      const holder = el('div');
      wrap.appendChild(holder);
      function draw() {
        const rows = vals[i.k];
        const few = i.cols.length < 3 || (i.cols.length === 3 && !i.cols.some(c => c.t === 'sel' || c.t === 'text'));
        let h = `<table class="tbl ${few ? 'few' : 'many'}">` + '<thead><tr>' + i.cols.map(c => `<th>${esc(c.l)}</th>`).join('') + '<th></th></tr></thead><tbody>';
        rows.forEach((r, ri) => {
          h += '<tr>' + i.cols.map(c => {
            const td = `<td data-h="${esc(c.l)}">`;
            const val = r[c.k];
            if (c.t === 'sel') return `${td}<select data-r="${ri}" data-k="${c.k}">${c.opts.map(o => `<option value="${esc(o[0])}" ${String(o[0]) === String(val) ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select></td>`;
            if (c.t === 'text') return `${td}<input data-r="${ri}" data-k="${c.k}" type="text" value="${esc(val)}" style="min-width:${c.w || 120}px"></td>`;
            return `${td}<input data-r="${ri}" data-k="${c.k}" type="number" step="any" inputmode="decimal" value="${isFinite(val) ? val : ''}" style="min-width:${c.w || 70}px"></td>`;
          }).join('') + `<td class="dl"><button class="del" type="button" data-del="${ri}" title="Remove row" aria-label="Remove row ${ri + 1}">×</button></td></tr>`;
        });
        holder.innerHTML = h + '</tbody></table>';
        holder.querySelectorAll('input,select').forEach(inp => inp.addEventListener('input', () => {
          const col = i.cols.find(c => c.k === inp.dataset.k);
          const x = inp.value;
          vals[i.k][+inp.dataset.r][inp.dataset.k] = col.t === 'text' ? x : col.t === 'sel' ? (() => { const o = col.opts.find(o => String(o[0]) === x); return o ? o[0] : x; })() : (x === '' ? NaN : parseFloat(x));
          recompute();
        }));
        holder.querySelectorAll('[data-del]').forEach(b => (b.onclick = () => { vals[i.k].splice(+b.dataset.del, 1); draw(); recompute(); }));
      }
      draw();
      const add = el('button', { class: 'btn', type: 'button', style: 'margin-top:8px' }, '＋ Add row');
      add.onclick = () => {
        const o = {};
        i.cols.forEach(c => { o[c.k] = c.d !== undefined ? c.d : (c.t === 'text' ? '' : 0); });
        vals[i.k].push(o); draw(); recompute();
      };
      wrap.appendChild(add);
      return wrap;
    }

    // #page:section~value: a choice in the section (c.arg = name of the input, or a function), or a lesson of a simulator
    return { go: full => { const [id, a0] = String(full || '').split('~'); let a = a0 || ''; try { a = decodeURIComponent(a); } catch (e) { /* as it is */ } const c = cfg.calcs.find(x => x.id === id), sim = a && id === 'sim' && /sim\.html$/.test(cfg.file);
      if (sim) try { if (localStorage.getItem('eto:simlv') === 'expert') localStorage.setItem('eto:simlv', 'easy'); } catch (e) { /* private window */ } // the lessons belong to the guided levels
      if (c && a && typeof c.arg === 'string') save(c, Object.assign(load(c), { [c.arg]: a })); if (c && typeof c.arg === 'function') c.arg(a);
      show(c || cfg.calcs[0]); if (sim) lesson(a); if (!c && id && cfg.onId) cfg.onId(id); } };
  }

  // old combined navigation guides (v2026.12.1) → single-equipment guides; old links redirect
  const MOVED = {
    'navsensors.html': { '': 'gyro', gnss: 'gnss', logsounder: 'speedlog' },
    'radarecdis.html': { '': 'radar', ecdis: 'ecdis', enc: 'ecdis', ecdisops: 'ecdis', ais: 'ais' },
    'starters.html': { irtest: 'irtesting', reading: 'irtesting' },
    'bridgesys.html': { '': 'autopilot', bnwas: 'bnwas', bam: 'bam', vdr: 'vdr', navlights: 'navlights', lanterns: 'navlights' }
  };
  // single-file bundle router
  function start() {
    const iv = document.getElementById('indexView'), app = document.getElementById('app'), av = document.getElementById('aboutView');
    let cur = null;
    const route = () => {
      const [f, id] = location.hash.slice(1).split(':');
      if (f === 'index.html' || f === 'whatsnew.html') { history.replaceState(null, '', location.pathname + location.search); route(); return; }
      const mv = MOVED[f];
      if (mv && (mv[id] || mv[''])) { const t = (mv[id] || mv['']); location.replace('#' + t + '.html'); return; }
      const cfg = REG[f];
      if (lazy && (EXTRA.includes(f) || PAGES.some(p => p.f === f)) && !(cfg && needs(f).every(s => have[s]))) { fetchPage(f); return; }
      busy(false); document.documentElement.classList.remove('deep');
      if (f === 'about.html') {
        iv.style.display = 'none'; app.style.display = 'none'; av.style.display = ''; cur = null; window.scrollTo(0, 0);
        document.title = 'About & Credits';
        document.documentElement.style.setProperty('--accent', '#4f46e5');
        return;
      }
      av.style.display = 'none';
      const old = document.getElementById('etoNotFound'); if (old) old.remove();
      if (!cfg) {
        const wasAway = iv.style.display === 'none';
        iv.style.display = ''; app.style.display = 'none'; cur = null;
        const q = document.getElementById('q');
        if (wasAway && q && q.value) { q.value = ''; q.dispatchEvent(new Event('input')); }
        if (/\.html$/i.test(f || '')) {
          const key = f.replace(/\.html$/i, '').toLowerCase().replace(/s$/, '');
          const sug = PAGES.filter(p => { const n = p.f.slice(0, -5).toLowerCase(); return n.startsWith(key.slice(0, 4)) || p.n.toLowerCase().includes(key); }).slice(0, 3);
          const box = document.createElement('div');
          box.id = 'etoNotFound'; box.className = 'notfound'; box.setAttribute('role', 'alert');
          box.innerHTML = `⚠️ Page <b>${esc(f)}</b> was not found – showing the home page.` + (sug.length ? ` Did you mean: ${sug.map(p => `<a href="#${p.f}">${p.i} ${esc(p.n)}</a>`).join(' · ')}?` : ' Use the search box below.');
          iv.insertBefore(box, iv.firstChild); window.scrollTo(0, 0);
        }
        if (!f || /\.html$/i.test(f)) document.title = 'ETO Handbook – Marine Electrical Engineering, Guides & Tools';
        document.documentElement.style.setProperty('--accent', '#4f46e5');
        return;
      }
      iv.style.display = 'none'; app.style.display = '';
      if (!cur || cur.file !== f) { cur = { file: f, api: mount(cfg) }; window.scrollTo(0, 0); }
      cur.api.go(id);
    };
    // website build: a page is its own file, read the first time it is opened
    const fetchPage = f => {
      busy(true);
      const here = () => location.hash.slice(1).split(':')[0] === f;
      Promise.all(needs(f).map(lazy)).then(() => { if (!here()) return; if (REG[f]) route(); else throw new Error(f); }).catch(() => { if (here()) busy('fail'); });
    };
    // thin copper line while a page is read; a message with “Try again” if it did not arrive
    let tm = 0;
    const busy = s => {
      clearTimeout(tm); let b = document.getElementById('etoLoad');
      if (!s) { if (b) b.remove(); return; }
      const draw = () => {
        if (!b) { b = document.createElement('div'); b.id = 'etoLoad'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
        b.className = s === 'fail' ? 'fail' : '';
        b.innerHTML = s === 'fail' ? '<p>This page did not load. Check the connection.</p><button type="button">Try again</button>' : '<span class="sr-only">Loading the page…</span>';
        if (s === 'fail') b.querySelector('button').onclick = () => { busy(true); route(); };
      };
      if (s === 'fail' || b) draw(); else tm = setTimeout(draw, 120);
    };
    // read ahead when a link to a page is touched or pointed at
    if (lazy) ['pointerover', 'touchstart', 'focusin'].forEach(t => document.addEventListener(t, e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]'), f = a && !(t === 'pointerover' && a.closest('#dd')) && a.getAttribute('href').slice(1).split(':')[0];
      if (f && !REG[f] && (EXTRA.includes(f) || PAGES.some(p => p.f === f))) needs(f).forEach(s => lazy(s).catch(() => {}));
    }, { passive: true }));
    window.addEventListener('hashchange', route);
    route();
  }

  // ---------- link to the author's DP Training & Simulator (home banner, DP guide, About) ----------
  const DPSIM_URL = 'https://dp.academy4eto.workers.dev/';
  const promoDP = (badge = 'NEW') => `<a class="promo" href="https://dp.academy4eto.workers.dev/" target="_blank" rel="noopener"><span class="pi" aria-hidden="true">🛰️</span><span class="pt"><span class="pb">${badge}</span><b>DP Training &amp; Simulator</b><span>Learn Dynamic Positioning step by step – interactive DP training and simulator by the same author.</span></span><span class="po">Open ↗</span></a>`;


  // ---------- drawings: SVG figures with tap-to-explain and optional step player ----------
  // fig({ id, title, w, h, svg, keys: { k: [title, text] }, steps: [{ t, d, live: [paths], open: [breakers] }], minw })
  const FIGS = {};
  const D = {};
  D.hs = (k, inner) => `<g class="hs" data-k="${k}" tabindex="0" role="button">${inner}</g>`;
  D.t = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
  D.w = (pts, p = '', c = '') => `<polyline class="w ${c}" ${p ? `data-p="${p}"` : ''} points="${pts}"/>`;
  D.bush = (x1, x2, y, k, p = '', lab = '') => D.hs(k, `<rect class="hit" x="${x1}" y="${y - 9}" width="${x2 - x1}" height="18"/>` + D.bus(x1, x2, y, p, lab));
  // horizontal breaker centred at (x, y), wires from x1 to x2
  D.hbrk = (x1, x2, y, k, b = '', p = '', open = false) => { const c = (x1 + x2) / 2, a = (x2 - x1) / 2; return `<g transform="rotate(-90 ${c} ${y})">${D.brk(c, y - a, y + a, k, b, p, open)}</g>`; };
  D.pa = (pts, c = '') => `<polyline class="ar ${c}" points="${pts}" marker-end="url(#ah)"/>`;
  D.res = (x, y1, y2, k, lab = '', p = '') => D.hs(k, `<rect class="sym" ${p ? `data-p="${p}"` : ''} x="${x - 10}" y="${y1}" width="20" height="${y2 - y1}" rx="3"/>` + (lab ? D.t(x + 18, (y1 + y2) / 2 + 5, lab, 'lb', 'start') : ''));
  // ladder contacts on a horizontal rung (no = normally open, nc = normally closed, pb = push-button)
  D.ct = (x, y, k, lab, nc = false, pb = false) => D.hs(k, `<rect class="hit" x="${x - 16}" y="${y - 22}" width="32" height="40"/><path class="w" d="M${x - 6} ${y - 11}v22M${x + 6} ${y - 11}v22${nc ? `M${x - 11} ${y + 11}L${x + 11} ${y - 11}` : ''}${pb ? `M${x} ${y - 13}v-9M${x - 7} ${y - 22}h14` : ''}"/>` + D.t(x, y + 30, lab, 'lb'));
  D.bus = (x1, x2, y, p = '', lab = '') => `<line class="bus" ${p ? `data-p="${p}"` : ''} x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>` + (lab ? D.t(x1, y - 9, lab, 'lb', 'start') : '');
  D.gen = (x, y, lab, k, p = '') => D.hs(k, `<circle class="sym" ${p ? `data-p="${p}"` : ''} cx="${x}" cy="${y}" r="19"/>${D.t(x, y + 2, 'G', 'sy')}<path class="tl" d="M${x - 8} ${y + 10}q4-5 8 0t8 0"/>` + D.t(x + 26, y + 5, lab, 'lb', 'start'));
  D.mot = (x, y, lab, k, p = '') => D.hs(k, `<circle class="sym" ${p ? `data-p="${p}"` : ''} cx="${x}" cy="${y}" r="16"/>${D.t(x, y + 5, 'M', 'sy')}` + (lab ? D.t(x, y + 32, lab, 'lb') : ''));
  D.tx = (x, y, lab, k, p = '') => D.hs(k, `<circle class="sym tr" ${p ? `data-p="${p}"` : ''} cx="${x}" cy="${y - 8}" r="12"/><circle class="sym tr" ${p ? `data-p="${p}"` : ''} cx="${x}" cy="${y + 8}" r="12"/>` + (lab ? D.t(x + 18, y + 4, lab, 'lb', 'start') : ''));
  // breaker on a vertical wire from y1 to y2; b = breaker name (for steps); open = drawn open when no steps
  D.brk = (x, y1, y2, k, b = '', p = '', open = false) => {
    const m = (y1 + y2) / 2;
    return `<polyline class="w" ${p ? `data-p="${p}"` : ''} points="${x},${y1} ${x},${m - 9}"/><polyline class="w" ${p ? `data-p="${p}"` : ''} points="${x},${m + 9} ${x},${y2}"/>` +
      D.hs(k, `<g class="brk${open ? ' op' : ''}" ${b ? `data-b="${b}"` : ''}><rect class="hit" x="${x - 12}" y="${m - 12}" width="24" height="24"/><path class="bx" d="M${x - 4} ${m - 13}l8 8M${x + 4} ${m - 13}l-8 8"/><line class="bc" ${p ? `data-p="${p}"` : ''} x1="${x}" y1="${m + 9}" x2="${x}" y2="${m - 9}"/><line class="bo" x1="${x}" y1="${m + 9}" x2="${x - 11}" y2="${m - 6}"/></g>`);
  };
  D.box = (x, y, w, h, lab, sub, k, p = '', c = '') => D.hs(k, `<rect class="blk ${c}" ${p ? `data-p="${p}"` : ''} x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>` + D.t(x + w / 2, y + h / 2 + (sub ? -2 : 5), lab, 'bl') + (sub ? D.t(x + w / 2, y + h / 2 + 15, sub, 'bs') : ''));
  D.earth = (x, y) => `<path class="w" d="M${x} ${y}v8M${x - 10} ${y + 8}h20M${x - 6} ${y + 12}h12M${x - 2} ${y + 16}h4"/>`;
  D.arrow = (x1, y1, x2, y2, c = '') => `<line class="ar ${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ah)"/>`;
  D.dot = (x, y) => `<circle class="jn" cx="${x}" cy="${y}" r="3.2"/>`;
  function fig(o) {
    FIGS[o.id] = o;
    const steps = o.steps || [];
    const sel = (i, st) => `#fg-${o.id}[data-s="${i}"]`;
    // per-figure styles: which paths are live and which breakers are open in each step
    const css = steps.map((st, i) => (st.live && st.live.length ? `${sel(i)} :is(${st.live.map(p => `[data-p~="${p}"]`).join(',')}){stroke:var(--live);color:var(--live)}${sel(i)} :is(${st.live.map(p => `[data-p~="${p}"]`).join(',')}):is(.sym,.blk){fill:var(--live-soft)}` : '') +
      (st.show && st.show.length ? `${sel(i)} :is(${st.show.map(v => `[data-v~="${v}"]`).join(',')}){display:inline}` : '') + (st.open && st.open.length ? `${sel(i)} :is(${st.open.map(b => `[data-b="${b}"]`).join(',')}) .bc{display:none}${sel(i)} :is(${st.open.map(b => `[data-b="${b}"]`).join(',')}) .bo{display:inline}` : '')).join('');
    const ctr = steps.length ? `<div class="ef-steps"><button type="button" class="ef-b" data-a="prev" aria-label="Previous step">◀</button><button type="button" class="ef-b ef-play" data-a="play">▶ Play</button><button type="button" class="ef-b" data-a="next" aria-label="Next step">▶</button><span class="ef-dots">${steps.map((s, i) => `<i class="${i ? '' : 'on'}" data-i="${i}"></i>`).join('')}</span></div>` : '';
    const first = steps.length ? `<b>Step 1 of ${steps.length} – ${steps[0].t}</b> ${steps[0].d}` : `<span class="ef-hint">👆 Tap any part of the drawing to see what it does.</span>`;
    return `<figure class="efig${steps.length ? ' stp' : ''}" id="fg-${o.id}" data-id="${o.id}" data-s="0">${css ? `<style>${css}</style>` : ''}` +
      `<figcaption><span class="ef-t">${o.title}</span><span class="ef-n">Typical arrangement – your vessel’s drawings govern</span><button type="button" class="ef-fs" aria-label="Open drawing full screen" title="Full screen">⤢</button><button type="button" class="ef-x" aria-label="Close full screen">✕</button></figcaption>` +
      `<div class="ef-wrap"><svg viewBox="0 0 ${o.w} ${o.h}" style="min-width:${o.minw || 560}px" role="img" aria-label="${o.title}"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${o.svg}</svg></div>` +
      '<p class="ef-sw">👆 Tap the drawing to zoom in · ⤢ opens it full screen.</p><p class="ef-zh">Pinch or double-tap to zoom · drag to move</p>' + ctr + `<div class="ef-info" aria-live="polite">${first}</div>${steps.length ? '<p class="ef-tip">👆 You can also tap any part of the drawing.</p>' : ''}</figure>`;
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    const info = (f, h) => { f.querySelector('.ef-info').innerHTML = h; };
    const go = (f, i) => {
      const o = FIGS[f.dataset.id], n = o.steps.length; i = (i + n) % n;
      f.dataset.s = i; f.querySelectorAll('.ef-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
      f.querySelectorAll('.hs.sel').forEach(x => x.classList.remove('sel'));
      info(f, `<b>Step ${i + 1} of ${n} – ${o.steps[i].t}</b> ${o.steps[i].d}`);
      if (Z && Z.f === f) follow(f, i);
    };
    // ---- full-screen viewer: pinch / drag / double-tap zoom; on phones the page shows the whole drawing and a tap opens it here ----
    let Z = null, reY = null;
    const fitMode = () => window.matchMedia && matchMedia('(max-width:760px)').matches;
    const zsv = f => f.querySelector('.ef-wrap svg');
    const zvp = () => Z.f.querySelector('.ef-wrap');
    const zo = () => FIGS[Z.f.dataset.id];
    const fitS = () => { const v = zvp(), o = zo(); return Math.min(v.clientWidth / o.w, v.clientHeight / o.h) || 1; };
    const maxS = () => Math.max(3, fitS() * 1.5);
    const clamp = () => {
      const v = zvp(), o = zo(), vw = v.clientWidth, vh = v.clientHeight;
      Z.s = Math.min(Math.max(Z.s, fitS()), maxS());
      const W = o.w * Z.s, H = o.h * Z.s;
      Z.tx = W <= vw ? (vw - W) / 2 : Math.min(0, Math.max(vw - W, Z.tx));
      Z.ty = H <= vh ? (vh - H) / 2 : Math.min(0, Math.max(vh - H, Z.ty));
    };
    const show = anim => {
      clamp();
      const v = zvp(), sv = zsv(Z.f);
      Z.cx = (v.clientWidth / 2 - Z.tx) / Z.s; Z.cy = (v.clientHeight / 2 - Z.ty) / Z.s; Z.atFit = Z.s <= fitS() * 1.01;
      sv.style.transition = anim ? 'transform .45s ease' : 'none';
      sv.style.transform = `translate(${Z.tx}px,${Z.ty}px) scale(${Z.s})`;
    };
    const centre = (x, y, s) => { const v = zvp(); Z.s = s; Z.tx = v.clientWidth / 2 - x * s; Z.ty = v.clientHeight / 2 - y * s; };
    // point of a tap in drawing units
    const svPt = (f, cx, cy) => { const R = zsv(f).getBoundingClientRect(), o = FIGS[f.dataset.id]; return { x: (cx - R.left) / R.width * o.w, y: (cy - R.top) / R.height * o.h }; };
    const zopen = (f, pt) => {
      if (Z) zclose();
      const y0 = window.scrollY, o = FIGS[f.dataset.id], sv = zsv(f), ph = document.createElement('div');
      ph.className = 'ef-ph'; ph.style.height = f.offsetHeight + 'px'; f.classList.add('fs'); f.before(ph); window.scrollTo({ top: y0, behavior: 'instant' });
      Z = { f, ph, s: 1, tx: 0, ty: 0, mw: sv.style.minWidth, y: y0 };
      f.classList.add('fs'); f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.setAttribute('aria-label', o.title);
      document.documentElement.classList.add('efz-on');
      sv.style.minWidth = '0'; sv.style.width = o.w + 'px'; sv.style.height = o.h + 'px';
      try { history.pushState({ efz: 1 }, '', location.href); Z.h = 1; } catch (e) { }
      if (pt) centre(pt.x, pt.y, Math.max(fitS(), 1)); else centre(o.w / 2, o.h / 2, fitS());
      show(false);
      const x = f.querySelector('.ef-x'); if (x) x.focus({ preventScroll: true });
      let seen = false; try { seen = sessionStorage.getItem('efRot') === '1'; } catch (e) { }
      if (!seen && innerHeight > innerWidth && o.w > o.h * 1.25 && matchMedia('(pointer:coarse)').matches) {
        try { sessionStorage.setItem('efRot', '1'); } catch (e) { }
        const t = document.createElement('div'); t.className = 'ef-rot'; t.textContent = '📱 Turn your phone sideways for a bigger view';
        zvp().appendChild(t); setTimeout(() => t.remove(), 4500);
      }
    };
    const zclose = pop => {
      if (!Z) return;
      const { f, ph, h, mw, y: Z0y } = Z, sv = zsv(f);
      Z = null;
      sv.style.transform = sv.style.transition = sv.style.width = sv.style.height = ''; sv.style.minWidth = mw;
      f.classList.remove('fs'); f.removeAttribute('role'); f.removeAttribute('aria-modal'); f.removeAttribute('aria-label');
      f.querySelectorAll('.ef-rot').forEach(t => t.remove());
      ph.remove(); document.documentElement.classList.remove('efz-on'); window.scrollTo({ top: Z0y, behavior: 'instant' });
      const b = f.querySelector('.ef-fs'); if (b) b.focus({ preventScroll: true });
      if (h && !pop) try { reY = Z0y; history.back(); } catch (e) { }
    };
    // follow the step: move the view to what changed in this step
    const follow = (f, i) => {
      const o = FIGS[f.dataset.id], n = o.steps.length, st = o.steps[i], pv = o.steps[(i - 1 + n) % n];
      const L = (s, k) => s[k] || [], nw = (k) => L(st, k).filter(x => !L(pv, k).includes(x));
      const q = st => [...st.live.map(p => `[data-p~="${p}"]`), ...st.show.map(v => `[data-v~="${v}"]`), ...st.open.map(b => `[data-b="${b}"]`)];
      const ch = [...nw('open'), ...L(pv, 'open').filter(b => !L(st, 'open').includes(b))];
      if (Z.atFit) return;
      // what changed, most compact first: breakers switched, new parts shown, then newly live wires, then the whole step
      const sets = [q({ live: [], show: [], open: ch }), q({ live: [], show: nw('show'), open: [] }), q({ live: nw('live'), show: [], open: [] }), q({ live: L(st, 'live'), show: L(st, 'show'), open: L(st, 'open') })];
      const sv = zsv(f), R = sv.getBoundingClientRect(); let a = null;
      for (const sel of sets) {
        if (!sel.length) continue;
        sv.querySelectorAll(sel.join(',')).forEach(el => {
          const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
          const b = [(r.left - R.left) / R.width * o.w, (r.top - R.top) / R.height * o.h, (r.right - R.left) / R.width * o.w, (r.bottom - R.top) / R.height * o.h];
          a = a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b;
        });
        if (a) break;
      }
      if (!a) return;
      const v = zvp(), bw = a[2] - a[0] + 40, bh = a[3] - a[1] + 40;
      // keep the reader's zoom; zoom out a little only if the change does not fit, never below readable size
      const s = Math.max(Math.min(Z.s, .95 * v.clientWidth / bw, .95 * v.clientHeight / bh), Math.min(Z.s, .85));
      centre((a[0] + a[2]) / 2, (a[1] + a[3]) / 2, s); show(true);
    };
    const P = new Map(); let G = null, moved = false, tap = null;
    const inVp = e => Z && e.target.closest && e.target.closest('.efig.fs .ef-wrap');
    const base = () => {
      const p = [...P.values()], v = zvp().getBoundingClientRect();
      if (p.length === 1) G = { m: 1, x: p[0].x, y: p[0].y, tx: Z.tx, ty: Z.ty };
      else if (p.length >= 2) { const mx = (p[0].x + p[1].x) / 2 - v.left, my = (p[0].y + p[1].y) / 2 - v.top; G = { m: 2, d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1, s: Z.s, wx: (mx - Z.tx) / Z.s, wy: (my - Z.ty) / Z.s }; }
      else G = null;
    };
    document.addEventListener('pointerdown', e => { if (!inVp(e)) return; if (!P.size) moved = false; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); base(); });
    window.addEventListener('pointermove', e => {
      if (!Z || !P.has(e.pointerId) || !G) return;
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const p = [...P.values()];
      if (G.m === 1) { const dx = p[0].x - G.x, dy = p[0].y - G.y; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (!moved) return; Z.tx = G.tx + dx; Z.ty = G.ty + dy; }
      else if (p.length >= 2) {
        moved = true; const v = zvp().getBoundingClientRect(), mx = (p[0].x + p[1].x) / 2 - v.left, my = (p[0].y + p[1].y) / 2 - v.top;
        Z.s = Math.min(Math.max(G.s * Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) / G.d, fitS()), maxS()); Z.tx = mx - G.wx * Z.s; Z.ty = my - G.wy * Z.s;
      }
      show(false);
    });
    const up = e => {
      if (!P.has(e.pointerId)) return;
      const one = P.size === 1; P.delete(e.pointerId); base();
      if (!Z || !one || moved || e.type !== 'pointerup') return;
      const now = Date.now();
      if (tap && now - tap.t < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30) {
        tap = null; const pt = svPt(Z.f, e.clientX, e.clientY);
        if (Z.atFit) centre(pt.x, pt.y, Math.max(1.15, fitS() * 2)); else centre(Z.cx, Z.cy, fitS());
        show(true);
      } else tap = { t: now, x: e.clientX, y: e.clientY };
    };
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    document.addEventListener('click', e => { if (moved && inVp(e)) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    document.addEventListener('wheel', e => {
      if (!inVp(e)) return; e.preventDefault();
      const v = zvp().getBoundingClientRect(), mx = e.clientX - v.left, my = e.clientY - v.top, wx = (mx - Z.tx) / Z.s, wy = (my - Z.ty) / Z.s;
      Z.s = Math.min(Math.max(Z.s * Math.exp(-e.deltaY * .0015), fitS()), maxS()); Z.tx = mx - wx * Z.s; Z.ty = my - wy * Z.s; show(false);
    }, { passive: false });
    window.addEventListener('popstate', () => { if (Z) zclose(true); else if (reY != null) { const y = reY; reY = null; window.scrollTo({ top: y, behavior: 'instant' }); requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' })); } });
    window.addEventListener('hashchange', () => { if (Z) { Z.h = 0; zclose(true); } });
    window.addEventListener('resize', () => { if (!Z) return; if (Z.atFit) Z.s = 0; centre(Z.cx, Z.cy, Z.s); show(false); });
    const stop = f => { clearInterval(f._play); f._play = null; const b = f.querySelector('.ef-play'); if (b) b.textContent = '▶ Play'; };
    const pick = h => {
      const f = h.closest('.efig'), o = FIGS[f.dataset.id], k = o && o.keys && o.keys[h.dataset.k];
      if (!k) return;
      f.querySelectorAll('.hs.sel').forEach(x => x.classList.remove('sel')); h.classList.add('sel');
      info(f, `<b>${k[0]}</b> ${k[1]}`);
    };
    document.addEventListener('click', e => {
      const fb = e.target.closest && e.target.closest('.efig .ef-fs, .efig .ef-x');
      if (fb) { if (fb.classList.contains('ef-x')) zclose(); else zopen(fb.closest('.efig')); return; }
      const w = !Z && fitMode() && e.target.closest && e.target.closest('.efig .ef-wrap');
      if (w) {
        const f = w.closest('.efig'), h0 = e.target.closest('.efig .hs');
        zopen(f, svPt(f, e.clientX, e.clientY)); if (h0) pick(h0); return;
      }
      const h = e.target.closest && e.target.closest('.efig .hs');
      if (h) { pick(h); return; }
      const b = e.target.closest && e.target.closest('.efig .ef-b, .efig .ef-dots i');
      if (!b) return;
      const f = b.closest('.efig'), i = +f.dataset.s;
      if (b.dataset.i != null) { stop(f); go(f, +b.dataset.i); }
      else if (b.dataset.a === 'next') { stop(f); go(f, i + 1); }
      else if (b.dataset.a === 'prev') { stop(f); go(f, i - 1); }
      else if (f._play) stop(f);
      else { b.textContent = '⏸ Pause'; go(f, i + 1); f._play = setInterval(() => { if (!document.body.contains(f)) return clearInterval(f._play); go(f, +f.dataset.s + 1); }, 3200); }
    });
    document.addEventListener('keydown', e => { if (Z && e.key === 'Escape') { e.preventDefault(); zclose(); } });
    document.addEventListener('keydown', e => { const h = e.target.closest && e.target.closest('.efig .hs'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(h); } });
  }

  // ---------- quick quiz (last tab of the guides; questions in assets/quiz.js) ----------
  function srcCalc(keys) {
    const { P, D } = window.ETO_SRC, pubs = [...new Set(keys.map(k => D[k][0]))];
    const body = '<p>The standards, rules and guidance this guide is based on. Most are paid documents – the publisher links below go to the official sites, where the current edition can be checked. Your vessel’s maker manuals, class rules and flag requirements always come first.</p>' +
      `<ol class="srcs">${keys.map(k => `<li>${esc(D[k][1])} <span class="muted">· ${esc(D[k][0])}</span></li>`).join('')}</ol>` +
      `<p><b>Publishers:</b> ${pubs.map(p => P[p] ? `<a href="${esc(P[p])}" target="_blank" rel="noopener">${esc(p)}&nbsp;↗</a>` : esc(p)).join(' · ')}</p>`;
    return { id: 'sources', icon: '📚', title: 'Sources & further reading', noActions: true, inputs: [], run: () => ({ head: '<span></span>', html: body }) };
  }
  function quizCalc(qs, slug) {
    return {
      id: 'quiz', icon: '📝', title: 'Quick quiz', noActions: true, inputs: [],
      desc: `Check how well you understand this system – ${qs.length} questions. Tap an answer to see whether it is right and why.`,
      run: () => ({
        head: '<span></span>',
        html: `<div class="quiz" data-q="${slug}">` + qs.map((q, i) => `<fieldset class="qz" data-a="${q[2]}" data-x="${esc(q[3])}"><legend><span class="qn">${i + 1}</span><span>${esc(q[0])}</span></legend><div class="qo">${q[1].map((o, j) => `<button type="button" class="opt" data-i="${j}"><b>${'ABCD'[j]}</b><span>${esc(o)}</span></button>`).join('')}</div><p class="qx" hidden></p></fieldset>`).join('') +
          `<div class="qscore" aria-live="polite"></div><div class="actions"><button type="button" class="btn qreset">↺ Try again</button></div></div>`
      })
    };
  }
  function quizScore(z) {
    const f = [...z.querySelectorAll('.qz')], done = f.filter(x => x.dataset.done), ok = done.filter(x => x.classList.contains('ok')).length, n = f.length, box = z.querySelector('.qscore');
    if (!done.length) { box.innerHTML = ''; box.className = 'qscore'; return; }
    if (done.length < n) { box.className = 'qscore'; box.innerHTML = `Answered <b>${done.length} / ${n}</b> · correct so far <b>${ok}</b>`; return; }
    const pc = Math.round(ok / n * 100), lv = pc >= 90 ? ['ok', '🏆 Excellent – you know this system well.'] : pc >= 70 ? ['ok', '👍 Good – review the questions you missed.'] : pc >= 50 ? ['warn', '📖 Fair – read the guide tabs again and retry.'] : ['bad', '🔁 Needs review – go through the guide, then try again.'];
    keep('eto:quiz', {}, a => { const o = a[z.dataset.q]; if (!o || ok / n >= o[0] / o[1]) a[z.dataset.q] = [ok, n]; }); // the best result counts
    box.className = 'qscore ' + lv[0];
    const rl = related(z.dataset.q + '.html'), nx = rl && rl.sims.find(x => x.includes(':'));
    box.innerHTML = `<b>Your score: ${ok} / ${n} (${pc} %)</b><span>${lv[1]}</span>` + (nx ? `<div class="qpr"><span>Now practise it</span>${lessonLink(nx)}</div>` : '');
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('.quiz .opt');
      if (b) {
        const f = b.closest('.qz');
        if (f.dataset.done) return;
        f.dataset.done = '1';
        const a = +f.dataset.a, i = +b.dataset.i, right = i === a;
        f.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (j === a) x.classList.add('right'); });
        if (!right) b.classList.add('wrong');
        f.classList.add(right ? 'ok' : 'bad');
        const x = f.querySelector('.qx');
        x.textContent = (right ? '✅ Correct – ' : '❌ Not quite – the answer is ' + 'ABCD'[a] + '. ') + f.dataset.x;
        x.hidden = false;
        quizScore(f.closest('.quiz'));
        return;
      }
      const r = e.target.closest && e.target.closest('.quiz .qreset');
      if (r) {
        const z = r.closest('.quiz');
        z.querySelectorAll('.qz').forEach(f => { delete f.dataset.done; f.classList.remove('ok', 'bad'); f.querySelector('.qx').hidden = true; f.querySelectorAll('.opt').forEach(o => { o.disabled = false; o.classList.remove('right', 'wrong'); }); });
        quizScore(z);
        z.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // integrity check: the author's name and copyright must stay intact
  const SIG = 2793908114;
  const sig = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h; };
  function guard() {
    if (typeof document === 'undefined' || !document.body) return;
    const marks = [...document.querySelectorAll('.eto-copy')];
    const ok = sig(OWNER) === SIG && marks.length > 0 && marks.every(m => m.textContent.includes(OWNER) && m.textContent.includes('©'));
    if (ok || document.getElementById('eto-tamper')) return;
    const d = document.createElement('div');
    d.id = 'eto-tamper';
    d.setAttribute('role', 'alertdialog');
    d.innerHTML = '<div><b>⚠ This copy of ETO Handbook has been modified.</b><p>The author\'s name or copyright notice was removed or changed, so this copy is not genuine and may contain wrong values.</p><p>Please get the original from the author: Wagdy Mohamed Abdel Aziz – eto.wagdy@gmail.com</p></div>';
    document.body.appendChild(d);
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('DOMContentLoaded', guard);
    window.addEventListener('hashchange', () => setTimeout(guard, 0));
  }

  // result tables are never wider than the page: first the text may wrap; when the columns get too narrow, every row becomes a card (label and value)
  const cards = (t, on) => {
    t.classList.toggle('cd', on);
    const role = (e, r) => { if (e) { if (on) e.setAttribute('role', r); else e.removeAttribute('role'); } };
    role(t, 'table'); t.querySelectorAll('tbody tr').forEach(r => { role(r, 'row'); [...r.children].forEach(d => role(d, 'cell')); });
  };
  function fitTable(t) {
    if (!t.offsetParent) return; // still hidden: done when it is shown
    t.dataset.fit = '1'; t.classList.remove('fit', 'duo'); if (t.classList.contains('cd')) cards(t, false);
    const wide = () => t.scrollWidth > t.clientWidth + 1 || t.offsetWidth > t.parentElement.clientWidth + 1;
    if (!wide()) return;
    t.classList.add('fit');
    const h = [...t.querySelectorAll('thead th')].map(x => x.textContent.trim()), rows = [...t.querySelectorAll('tbody tr')];
    if (h.length < 3 || rows.some(r => r.children.length !== h.length)) return;
    const cells = rows.map(r => [...r.children]);
    if (!wide() && !(t.clientWidth < 560 && cells.some(r => r.some(d => d.offsetHeight > 150)))) return;
    cells.forEach(r => r.forEach((d, i) => { d.dataset.h = h[i]; }));
    const val = d => d.textContent.trim();
    cells.forEach(r => r.forEach((d, i) => d.classList.toggle('lg', i > 0 && val(d).length > 44)));
    cells.forEach(r => r[0].classList.toggle('nh', !/^[\s\d.,%–-]*$/.test(val(r[0]))));
    t.classList.toggle('duo', rows.length > 5 && h.length > 3 && cells.every(r => r.slice(1).every(d => val(d).length < 15)));
    t.classList.remove('fit'); cards(t, true);
  }
  if (typeof document !== 'undefined' && window.MutationObserver && document.body && document.body.nodeType) {
    const scan = () => document.querySelectorAll('.rt:not([data-fit])').forEach(fitTable);
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    ['click', 'toggle'].forEach(n => document.addEventListener(n, () => setTimeout(scan, 0), true));
    let w = innerWidth, tm;
    window.addEventListener('resize', () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(tm); tm = setTimeout(() => document.querySelectorAll('.rt[data-fit]').forEach(fitTable), 120); });
    window.addEventListener('load', () => document.querySelectorAll('.rt').forEach(fitTable)); // the fonts are there now
    scan();
  }

  // theme restore
  try { const t = localStorage.getItem('eto:theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) { /* ignore */ }

  // simulators, in the order of their page: name, text, address, picture (index.html draws it). The number of simulators is counted from this list.
  const SIMS = [
    ['Generator Synchronising Simulator', 'Stand at a 3D main switchboard. Synchronise by hand, start big consumers, watch the automatic mode, change to shore power.', 'syncsim.html', 'sync'],
    ['Motor Starter Fault Finding Simulator', 'Four starters: direct on line, star-delta, forward / reverse, duty / standby. Open the 3D cabinet, measure, lock out, repair. 41 faults.', 'startsim.html', 'start'],
    ['PID Tuning Simulator', 'Hold the cooling water of a ship engine at 85 °C. Change P, I and D and watch the curve. 11 lessons, 12 hidden problems.', 'pidsim.html', 'pid'],
    ['PLC Ladder Logic Simulator', 'Read the live ladder of an air compressor, follow a signal to the wire and measure. 12 lessons, 17 hidden problems.', 'plcsim.html', 'plc'],
    ['Earth Fault Hunt Simulator', 'The insulation alarm is on. Find the bad feeder and the bad consumer in 3D without stopping the ship. 11 lessons, 18 hidden faults.', 'efsim.html', 'ef'],
    ['Protection Settings Simulator', 'Turn the knobs of real trip units in 3D. Make a short circuit and see which breaker opens. 10 lessons, 18 hidden problems.', 'protsim.html', 'prot'],
    ['Multimeter & Insulation Tester Simulator', 'Choose the range and the points in 3D, measure and decide: good or bad. Motor, starter panel, cable and loose parts. 14 lessons, 30 jobs.', 'mmsim.html', 'mm'],
    ['4–20 mA Loop Simulator', 'Is it the engine or the loop? Measure, simulate and calibrate a real pressure loop with calibrator and hand pump in 3D. 14 lessons, 19 problems.', 'loopsim.html', 'loop'],
    ['AVR & Excitation Faults Simulator', 'No voltage, too much, or swinging? Measure at the AVR, help with a battery and find the bad diode on a real alternator in 3D. 12 lessons, 17 problems.', 'avrsim.html', 'avr'],
    ['UPS & Battery Simulator', 'Blackout! Does the UPS hold? Run the battery test, take the UPS out without a dark bridge, and find the weak one of 20 blocks. 13 lessons, 14 problems.', 'upssim.html', 'ups'],
    ['Single-Phase Motor Simulator', 'It hums, but it does not turn. Start it, open it safely, measure capacitors and windings, and find out why. 14 lessons, 12 problems.', 'spsim.html', 'sp'],
    ['Steering Gear Simulator', 'The rudder does not follow. Change the pump, take the lever, or go down and steer by hand. 13 lessons, 14 hidden faults.', 'sgsim.html', 'sg'],
    ['Blackout Recovery Simulator', 'Dark ship. Bring back the 440 V, start the emergency generator by hand, and find the pump that did not start again. 15 lessons, 13 hidden faults.', 'bosim.html', 'bo'],
    ['Thermal Camera Round Simulator', 'Walk with a thermal camera. Find the hot terminal, the weak fuse clip and the bad bearing, and do not trust bare copper. 14 lessons, 13 hidden problems.', 'thsim.html', 'th'],
    ['DP Training & Simulator', 'Dynamic positioning step by step, with a simulator to hold the vessel on position.', 'https://dp.academy4eto.workers.dev/', 'dp'],
    ['PMS / DP / Blackout Simulator', 'Trip a generator, lose a DP bus or black out the ship, and watch what happens on a live diagram.', 'pmssim.html', 'pms'],
    ['Jacking Training & Simulator', 'Jack-up jacking system: drives, brakes and operations, with a simulator.', 'https://jacking-sim.academy4eto.workers.dev/', 'jackup'],
    ['Encoders Training & Simulator', 'Encoder types, signals, wiring and fault finding, with a simulator.', 'https://encoders.academy4eto.workers.dev/', 'encoder']];
  window.ETO = { ver, SIMS, GAMES, EXTRA, at, nameOf, doneL, SIMORDER, nextLesson, found, faults, lessonLink, related, lazy, lend: {}, fav, fig, D, topNav, slug, OWNER, VERSION, DPSIM_URL, promoDP, BUILD, COPY, PAGES, LEVELS, GROUPS, LAYOUT, S3, STD_SIZES, STD_BREAKERS, STD_FUSES, esc, ui, fmt, R, lvl, std, rho, res, interp, vdrop, units, fmtAuto, reportHead, chart, page, start };
})();
