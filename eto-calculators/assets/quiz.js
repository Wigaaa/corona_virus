/* Quick-quiz questions for the guides: [question, [A, B, C, D], correct index, explanation] */
window.ETO_QUIZ = window.ETO_QUIZ || {};
window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, {
  pmsguide: [
    ["Which typical load level triggers a PMS load-dependent start of the next standby generator?",
      ["Approx. 40-60 % of online capacity", "Approx. 80-90 % of online capacity", "Approx. 100-105 % of online capacity", "Approx. 60-70 % of online capacity"], 1,
      "The guide gives a typical load-dependent start setting of about 80-90 % of online capacity with a 5-30 s delay."],
    ["Generators keep starting and stopping repeatedly. What is the most likely cause?",
      ["Start and stop limits too close or delays too short", "Reverse power relay set too low on one set", "Synch-check relay window set too wide", "Dead-bus confirmation time set too long"], 0,
      "A dead band between start and stop limits plus time delays prevents hunting; limits too close or short delays cause it."],
    ["During blackout recovery, how many generator breakers may close onto the dead bus at once?",
      ["All standby sets that reached rated speed", "Two sets, one per bus section", "Only one, interlocked against a second closing", "None until the emergency generator disconnects"], 2,
      "Only one breaker may close on a dead bus; the others then synchronise normally to the live bus."],
    ["Which condition stops a generator from being counted as available standby?",
      ["Engine preheated and LO priming running", "Breaker racked in and spring charged", "Selected to AUTO / remote mode", "Selector left in local or manual position"], 3,
      "A set in manual or local is not a standby, a common hidden reason for failed blackout recovery."],
    ["What is the main defence against a cascade blackout when a generator trips on a DP or diesel-electric vessel?",
      ["Starting the next standby generator", "Fast load reduction / thruster phase-back", "Opening the shore connection breaker", "Raising the frequency set-point"], 1,
      "Fast load reduction is much faster than starting a standby set, so it is the main defence against cascade blackout."],
    ["Sets share kW equally but show unequal current and power factor. What should you check first?",
      ["Governor droop settings and actuators", "Load-dependent start delays", "AVR droop settings and droop CT wiring", "Preferential trip stage timers"], 2,
      "Unequal kVAr at equal kW points to AVR droop settings and CT wiring or polarity."],
    ["Why may automatic recovery fail even when a standby set is healthy and in AUTO?",
      ["Bus-tie breaker was closed before the blackout", "Load-dependent stop limit set too high", "Spinning reserve was larger than needed", "PMS 24 V DC supply was lost in the blackout"], 3,
      "Loss of the PMS / genset controller 24 V DC supply during a blackout can stop recovery."],
    ["How should you prepare before working on a generator or its breaker that the PMS can control?",
      ["Put it in local / blocked, isolate starting system, rack out breaker, apply LOTO", "Leave it in AUTO but lower its standby priority to last", "Set the PMS to semi-auto and inform the bridge", "Open the bus-tie so the set is on its own section"], 0,
      "PMS commands can start engines and close breakers remotely, so local/blocked, isolation, rack-out and LOTO are required."]
  ],
  dieselgen: [
    ["What is the typical overspeed shutdown setting for a diesel generator?",
      ["About 103-105 % rated speed", "About 125-130 % rated speed", "About 110-115 % rated speed", "About 95-100 % rated speed"], 2,
      "The guide lists overspeed shutdown at typically 110-115 % rated speed."],
    ["A self-excited generator runs at rated speed but builds no voltage after a long lay-up. What is a likely cause?",
      ["Loss of residual magnetism", "Governor droop set too high", "Reverse power relay tripped", "Space heater left switched on"], 0,
      "A self-excited alternator relies on residual magnetism; field flashing per maker restores it."],
    ["In a brushless alternator, what feeds DC to the main rotor field?",
      ["Slip rings and carbon brushes from the AVR", "The PMG mounted on the stator frame", "The varistor across the main stator", "The rotating diode bridge rectifying exciter output"], 3,
      "The exciter armature output is rectified by the rotating diode bridge on the shaft and feeds the main field."],
    ["Within what time must the emergency generator start and connect to the ESB under SOLAS?",
      ["30 seconds", "45 seconds", "60 seconds", "90 seconds"], 1,
      "SOLAS requires automatic start and connection to the emergency switchboard within 45 seconds."],
    ["What typical air gap does the guide give for a magnetic speed pickup on the flywheel teeth?",
      ["0.1-0.2 mm", "2-3 mm", "0.5-1 mm", "5-10 mm"], 2,
      "The speed pickup air gap is typically 0.5-1 mm."],
    ["One generator trips on reverse power. Which cause is most likely?",
      ["Fuel starvation or a governor / actuator fault", "Wrong AVR droop CT polarity", "Space heaters left on while running", "Overspeed trip set too low"], 0,
      "Reverse power means the set is motoring, typically from fuel starvation or a governor / actuator fault."],
    ["Why is the non-drive-end bearing of an alternator often insulated?",
      ["To reduce bearing noise", "To allow faster bearing changes", "To protect the RTD wiring", "To stop shaft currents through the bearing"], 3,
      "The insulated NDE bearing stops shaft currents; the insulation must not be bridged."],
    ["What typical speed droop does the guide give for kW sharing between governors?",
      ["0.5-1 %", "3-5 %", "8-15 %", "10-20 %"], 1,
      "kW sharing by speed droop is typically 3-5 %."],
    ["Load bank test: what must run before you apply load?", ["The emergency generator", "The fan of the load bank, from a separate supply", "All ship's pumps", "The heater of the alternator"], 1, "The elements turn all power into heat. Without air flow they burn. A separate supply keeps the fan on when the tested set trips."],
    ["A 500 kW set (power factor 0.8) is tested at 100 % kW on a purely resistive bank. What is not fully tested?", ["The engine", "The cooling system", "The alternator at rated current", "The governor"], 2, "With power factor 1.0 the current is only 80 % of the rated current. For a full test of alternator and AVR you need a bank with kvar too."]
  ],
  switchboards: [
    ["Most ship LV systems are insulated neutral (IT). What happens on a single earth fault?",
      ["The feeder breaker trips instantly", "The generator breaker trips on overcurrent", "Nothing trips; the IMD alarms and services keep running", "The bus-tie opens to split the board"], 2,
      "In an IT system a single earth fault does not trip, so essential services keep running while the IMD alarms."],
    ["Why must the first earth fault on an IT system be located and cleared quickly?",
      ["A second fault on another phase becomes a phase-to-phase short circuit", "The IMD will stop working after a few hours", "The emergency generator will be blocked from starting", "The preferential trip will shed all non-essential loads"], 0,
      "A second earth fault on another phase turns into a phase-to-phase short circuit and a large trip."],
    ["An ACB will not close. Which of these is a typical cause listed in the guide?",
      ["Feeder IR value too high", "Closing spring not charged or UV release not energised", "IMD reading in the normal range", "Bus-tie breaker already open"], 1,
      "Spring not charged, undervoltage release not energised, interlocks or check-sync blocking stop a breaker closing."],
    ["What is the correct rule for instrument transformer secondaries?",
      ["CT - do not short, VT - do not open", "Both may be opened if the meter is removed", "Both must always be shorted before work", "VT - do not short, CT - do not open"], 3,
      "A VT secondary must not be shorted and a loaded CT secondary must never be open-circuited."],
    ["In which racking position can a breaker be function-tested without energising the feeder?",
      ["Connected / Service", "Test position", "Removed from the cubicle", "Any position with the door open"], 1,
      "In Test the main contacts are out but the control circuit is connected for closing / tripping tests."],
    ["On a 60 Hz ship connected to 50 Hz shore power, what does the guide say about motors?",
      ["They run about 17 % slower and voltage must be reduced proportionally", "They run about 17 % faster and voltage must be raised", "Speed is unchanged because the voltage is the same", "They run 50 % slower and must be stopped"], 0,
      "On 50 Hz motors run about 17 % slower; voltage must be reduced proportionally (V/f) to avoid over-fluxing."],
    ["Under what condition should thermography of switchboard joints be carried out?",
      ["With the board de-energised and cool", "Only during a blackout test", "Only at no load to avoid false readings", "With the board loaded, typically at least 40 % load"], 3,
      "Thermography must be done with the board loaded, typically at least 40 % load, comparing similar phases."],
    ["After a blackout the ESB does not take load. Which cause does the guide list first?",
      ["Shore breaker interlock active", "Preferential trip stage 1 operated", "Emergency generator left in MANUAL", "IMD alarm on the 230 V system"], 2,
      "An emergency generator in MANUAL, start failure or low battery are typical causes of the ESB not taking load."]
  ],
  upsguide: [
    ["Which UPS topology is the normal choice for critical loads such as IAS, PMS and DP?",
      ["Offline / standby (VFD)", "Line-interactive (VI)", "Online double conversion (VFI)", "Ferro-resonant standby"], 2,
      "Online double conversion has no break because the inverter already supplies the load."],
    ["A UPS is running on static bypass. What does this mean for the load?",
      ["It is on raw supply with no battery protection", "It is on battery with full autonomy", "It is fed by the inverter with reduced output", "It is isolated and safe for maintenance"], 0,
      "On static bypass the load is on raw supply; a blackout now drops the load, so treat it as degraded."],
    ["Why must lead-acid and NiCd batteries never share a room, tools or hydrometers?",
      ["Their cell voltages are different", "Acid and alkaline electrolytes neutralise and destroy each other", "NiCd cells emit more hydrogen than lead-acid", "Their chargers interfere with each other"], 1,
      "The acid and alkaline electrolytes neutralise and destroy each other."],
    ["Where must the charger temperature-compensation sensor be installed?",
      ["Inside the charger cabinet", "In the battery room ventilation outlet", "On the DC distribution board", "On the battery itself"], 3,
      "The sensor must be on the battery, not in the charger cabinet, or compensation will be wrong."],
    ["Below what capacity is a battery commonly replaced according to the guide?",
      ["Below about 95 % of rated", "Below about 80 % of rated", "Below about 50 % of rated", "Below about 30 % of rated"], 1,
      "Capacity below about 80 % of rated is a common replacement criterion."],
    ["Why is the battery room ventilation outlet placed at the top of the room?",
      ["Hydrogen is lighter than air and collects at the top", "Electrolyte vapour is heavier than air", "Heat from the charger rises to the ceiling", "Class rules forbid low-level openings"], 0,
      "Hydrogen is lighter than air and explosive between about 4 % and 75 %, so it is vented from the top."],
    ["Which test is the only reliable way to know a UPS battery's real autonomy?",
      ["Measuring float voltage per block", "Checking specific gravity of a NiCd cell", "A capacity / discharge test", "Reading the charger output current"], 2,
      "The guide stresses that only discharge tests show real autonomy."],
    ["What is the risk of a second earth fault on the other pole of an insulated DC system?",
      ["The charger automatically switches to boost", "The UPS transfers to static bypass", "Battery capacity drops by half", "A short circuit and false operation of control circuits"], 3,
      "A second fault on the other pole is a short circuit and can energise relays falsely."]
  ],
  lightingguide: [
    ["Why are lights in machinery spaces and corridors split over at least two final circuits?",
      ["To reduce cable voltage drop", "So one tripped MCB does not darken the space", "To balance load on the generators", "To allow dimming at night"], 1,
      "Splitting over two circuits ensures loss of one final circuit does not leave a space in darkness."],
    ["What does transitional (battery) lighting do?",
      ["Bridges the gap until the emergency generator takes the load", "Replaces the emergency generator on all ships", "Provides lighting only during dry dock", "Supplies navigation lights in port"], 0,
      "Transitional lighting covers the period until the emergency generator is on load."],
    ["A self-contained emergency fitting is permanently lit on battery. What is the likely cause?",
      ["The battery is fully charged", "The LED driver has failed", "Lost permanent supply to the fitting", "The auto-test is in progress every minute"], 2,
      "A fitting lit permanently on battery has lost its permanent (unswitched) supply and will discharge."],
    ["Why are many emergency light fittings kept normally on, fed from the ESB at all times?",
      ["So that a failed lamp is noticed in normal use", "To charge the emergency generator battery", "To reduce LED driver inrush", "To keep the emergency generator on light load"], 0,
      "Fittings that are part of the normal lighting show lamp failures straight away."],
    ["What is the main source of earth faults on ship lighting systems according to the guide?",
      ["LED driver harmonics", "Overloaded lighting transformers", "Wrong MCB curves", "Water ingress into deck fittings and junction boxes"], 3,
      "Water ingress into deck fittings is the main source of earth faults; maintain gaskets and glands."],
    ["MCBs trip when a circuit of new LED fittings is switched on. What is the likely cause?",
      ["Low power factor of the drivers", "Capacitive driver inrush with too many fittings per circuit", "Wrong colour temperature", "Photocell failure"], 1,
      "Capacitive LED drivers give high inrush, so too many fittings per MCB can cause trips."],
    ["Photoluminescent low-location lighting strips glow poorly. What should be checked first?",
      ["The ESB lighting transformer", "The emergency generator start time", "The strip MCB rating", "That the normal luminaires near the strips are working, so the strips can charge"], 3,
      "Photoluminescent strips need adequate normal lighting to charge."],
    ["What must an Ex lighting fitting be certified for?",
      ["IP rating and colour temperature only", "Voltage and lumen output only", "Zone, gas group and temperature class", "Supply type and switch type"], 2,
      "Ex fittings must be certified for the zone, gas group and temperature class of the area."]
  ],
  indcomms: [
    ["With power off, you measure about 120 ohms between A and B on an RS-485 line. What does it indicate?",
      ["Both terminators correctly fitted", "Three terminators fitted", "One terminator missing", "The cable is short-circuited"], 2,
      "About 60 ohms means two terminators; 120 ohms means one is missing."],
    ["Which TCP port does Modbus TCP use?",
      ["502", "44818", "2222", "80"], 0,
      "Modbus TCP uses TCP port 502."],
    ["A Modbus slave replies with exception code 02. What does it mean?",
      ["Slave device failure", "Illegal data address", "Illegal function", "Slave busy"], 1,
      "Exception 02 is illegal data address, often a wrong register map or offset."],
    ["What is the standard NMEA 0183 baud rate under IEC 61162-1?",
      ["9600 baud", "38 400 baud", "19 200 baud", "4800 baud"], 3,
      "Standard is 4800 baud; 38 400 baud is the high-speed IEC 61162-2 variant."],
    ["After replacing a PROFINET device the controller cannot connect. What is the most likely mistake?",
      ["The same device name was not assigned", "The cable colour is green", "Termination resistors were not fitted", "The baud rate was not set to 4800"], 0,
      "PROFINET identifies devices by device name; the replacement must get the same name, not just the IP."],
    ["What is the expected resistance between A and B at an end connector of a PROFIBUS DP segment (power off, terminators on)?",
      ["About 60 ohms", "About 120 ohms", "About 110 ohms", "About 40 ohms"], 2,
      "Two 220 ohm terminators in parallel give about 110 ohms."],
    ["On a CAN bus, which statement about arbitration is correct?",
      ["The node with the highest address always wins", "The master polls each node in turn", "Collisions are resolved by random back-off", "The lower identifier wins arbitration without collisions"], 3,
      "CAN is multi-master with message priority by identifier; the lower ID wins."],
    ["How many NMEA 0183 talkers may be connected on one line?",
      ["Up to 10", "Only one; combine sources with a multiplexer", "Up to 32", "Any number if terminated"], 1,
      "Only one talker per line is allowed; a multiplexer combines sources."]
  ]
});
window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, {
  dpsystem: [
    ["What does DP 3 require beyond DP 2?", ["Loss of any one compartment by fire or flood must not cause loss of position", "At least two independent joysticks on the main bridge console", "A taut wire system as one of the position references", "Closed bus operation with all bus-tie breakers kept closed"], 0, "DP 3 adds fire/flood (A60 / watertight) separation so losing one compartment does not lose position."],
    ["What is the typical minimum battery autonomy for DP UPS units stated in the guide?", ["10 minutes", "15 minutes", "30 minutes", "60 minutes"], 2, "The guide gives UPS autonomy of at least 30 minutes per redundancy group."],
    ["All thrusters suddenly show “not under DP control”, with no fault. What do you check early?", ["Whether the control place or mode was changed by a wrong button", "The colour of the hull lights", "The stock of spare gyros", "The MRU mounting bolts"], 0, "In a reported event, a Backup Mode button beside the alarm acknowledge button had been pressed."],
    ["What does the consequence analysis on a DP 2 or DP 3 vessel check?", ["The cost of the last DP incident", "Whether the vessel can still hold position after the worst-case failure", "The insulation of the thruster cables", "The number of DPOs on watch"], 1, "It runs all the time and gives an alarm if the worst-case failure would now lead to loss of position."],
    ["What must the independent joystick’s supply be independent of?", ["The emergency switchboard", "The shore connection", "The DP control system’s UPSs", "The main switchboard"], 2, "The joystick is the fallback, so it must not be lost with the DP control system’s UPSs."],
    ["What is a drive-off?", ["The thrusters push the vessel away from its position", "The weather is stronger than the thrusters", "The vessel drifts after a blackout", "The DPO moves the set-point on purpose"], 0, "Drive-off comes from wrong thrust, for example from a bad position reference or a thruster at full thrust."],
    ["What does the DP’s wind sensor signal do?", ["It only fills the log", "It sends wind force to the thrusters before the vessel moves", "It sets the UPS mode", "It corrects the gyro latitude"], 1, "This is feed-forward: the DP answers the wind before a position error has built up."],
    ["Who must agree before the ETO works on DP-related equipment?", ["The agent", "The cook on watch", "The DPO and the chief engineer, after an ASOG check", "Nobody, if the job is short"], 2, "Work on DP equipment can change the vessel’s alert status."]
  ],
  thrustertunnel: [
    ["What kind of thrust does a tunnel thruster give?", ["Thrust in any direction", "Side force only", "Ahead thrust only", "Vertical lift"], 1, "A tunnel thruster sits in a transverse tunnel and gives side force only."],
    ["Why does a tunnel thruster lose effect when the vessel makes way?", ["The VFD reduces power at speed", "Flow along the hull deflects the jet and lowers the pressure around the outlet", "The propeller pitch is limited by the PMS", "Water drains out of the tunnel"], 1, "Hull flow deflects the jet and lowers the pressure at the outlet, so side force falls sharply with speed."],
    ["What is the purpose of the header (gravity) tank?", ["Cool the thruster motor", "Keep gear oil pressure above sea pressure so seawater cannot enter", "Store pitch oil for the hub", "Supply fuel to the emergency generator"], 1, "The header tank keeps the gear oil pressure above sea pressure."],
    ["The header tank level rises and a water-in-oil alarm appears. What is the likely cause?", ["Oil leaking out past the seals", "Seawater entering past the propeller shaft seal", "A blocked tunnel grid", "Cavitation"], 1, "A rising level with water in oil points to seawater entering past the shaft seal."],
    ["A bow tunnel thruster at light draft loses thrust suddenly and its load swings. What is the likely cause?", ["Ventilation – air drawn into the tunnel", "Drive overvoltage", "Earth fault on the motor", "Wrong control station selected"], 0, "Near the surface the tunnel draws air in (ventilation) – thrust collapses and the load swings."],
    ["What must the PMS do before a CP tunnel thruster starts?", ["Nothing – CP thrusters start at zero load", "Grant the heavy-consumer request so enough power is available", "Trip the emergency generator", "Switch the thruster to local control"], 1, "The heavy-consumer request makes sure enough generating capacity is online before the start."],
    ["Which tunnel thruster type has no gearbox and the motor built into the tunnel rim?", ["CP tunnel thruster", "Rim-driven tunnel thruster", "Z-drive", "Combined azimuth / tunnel unit"], 1, "Rim-driven thrusters have a PM motor in the rim with the blades on the rotor ring – no gearbox."],
    ["Before divers work in a tunnel with a PM-motor thruster, what is essential besides electrical isolation?", ["Running the thruster at low speed", "Locking the propeller so water flow cannot turn it", "Opening the header tank", "Switching off the heaters"], 1, "A PM motor generates voltage when turned by water flow – the propeller must be locked."]
  ],
  thrusterazimuth: [
    ["What is the difference between an L-drive and a Z-drive azimuth?", ["L-drive has a horizontal input shaft and two bevel gear sets", "L-drive has a vertical input shaft with the motor on top; Z-drive has a horizontal input shaft and two bevel gear sets", "Only the Z-drive can turn 360°", "L-drives are always CP"], 1, "L-drive: vertical input, motor on top. Z-drive: horizontal input, two bevel gear sets."],
    ["What causes a follow-up error alarm on an azimuth thruster?", ["Command and feedback differ for too long", "The header tank is full", "The propeller is at zero pitch", "The slip ring heater is on"], 0, "The control compares azimuth command and feedback; a lasting difference raises a follow-up error."],
    ["Noisy or intermittent pitch and temperature signals from the rotating unit point first to…", ["The slip ring unit", "The main breaker", "The drive transformer", "The PMS"], 0, "Signals pass through the slip ring – worn brushes, contamination or moisture cause noisy signals."],
    ["Where does the pitch oil go on a CP azimuth?", ["Through the OD box and the hollow shaft to a servo piston in the hub", "Directly into the propeller nozzle", "To the slewing bearing", "Back to the header tank only"], 0, "Pitch oil passes through the OD box and the hollow propeller shaft to the hub servo piston."],
    ["Which is a likely cause of pitch drift?", ["Internal leakage past OD box rings or hub piston seals", "A slewing bearing lubrication alarm", "Too many generators online", "Ventilation at light draft"], 0, "Internal leakage in the OD box or hub, a leaking valve or feedback drift make pitch drift."],
    ["When may a retractable azimuth start its propeller?", ["As soon as lowering begins", "Only when fully down and locked", "Only when fully raised", "At any position if the DP requests it"], 1, "The interlock allows a start only when the unit is fully down and locked."],
    ["How does a combined azimuth / tunnel thruster work?", ["Tunnel thruster when raised, azimuth thruster when lowered", "Azimuth when raised, tunnel when lowered", "Two propellers turning in opposite directions", "A vertical-axis rotor"], 0, "Raised it acts as a tunnel thruster; lowered it works as an azimuth thruster."],
    ["What does the aft propeller of a contra-rotating (CRP) unit do?", ["Recovers the swirl energy of the forward propeller", "Acts as a spare when the forward one fails", "Steers the unit", "Cools the gearbox"], 0, "The aft propeller turns the other way and recovers the rotational energy left by the forward propeller."]
  ],
  thrusterpod: [
    ["Where is the electric motor in a pod?", ["In the engine room, driving a long shaft", "Inside the underwater pod, on the propeller shaft", "In the duct wall around the propeller", "On top of the steering module"], 1, "In a pod the motor sits inside the underwater pod and drives the propeller directly."],
    ["Where is the motor stator in a rim-driven thruster?", ["Inside a pod", "In the duct wall around the propeller", "In the thruster room above the tunnel", "In the gear housing"], 1, "The stator is built into the duct; the rotor ring with magnets carries the blades."],
    ["What does the slip ring unit of a pod carry?", ["Only cooling air", "The full motor power and the signals into the turning pod", "Hydraulic pitch oil", "Nothing – pods are wireless"], 1, "The slip ring unit carries the full motor power and the signals into the rotating pod."],
    ["A pod's cooling air unit fails. What is the typical sequence?", ["Immediate blackout", "Alarm, power reduction, then trip on motor temperature", "Nothing – pods need no cooling", "Pitch goes to full astern"], 1, "Loss of cooling gives an alarm, then power reduction, then a trip on motor temperature."],
    ["Why are pod bearings and seals closely monitored?", ["They are cheap to replace at sea", "Their failure has forced emergency dry-dockings on podded ships", "They control the azimuth angle", "They are part of the E-stop loop"], 1, "Underwater bearing and seal failures have forced emergency dry-dockings, so condition monitoring is essential."],
    ["An isolated rim-driven thruster is turned by the current. What is the hazard?", ["None – the breaker is open", "The PM motor generates voltage, so motor, cables and DC link can be live", "The header tank overflows", "The pitch drifts"], 1, "A turning PM motor generates voltage even with the main breaker open."],
    ["How is the stator of a rim-driven thruster typically cooled?", ["By a separate freshwater cooling circuit only", "By the seawater around the duct", "By the gear oil", "It needs no cooling at all"], 1, "Seawater in and around the duct cools the stator."],
    ["A rim thruster shows high current and vibration after operating near fishing gear. What should be suspected?", ["Debris such as rope in the gap between rotor ring and duct", "A full header tank", "Wrong pitch feedback", "Too many generators online"], 0, "Rope or nets can enter the gap between the rotor ring and the duct."]
  ],
  thrustervsp: [
    ["How does a Voith-Schneider propeller change its thrust direction?", ["By slewing the whole unit with steering motors", "By changing the blade pivoting – moving the steering centre N", "By reversing the motor", "By opening a reversing bucket"], 1, "The thrust direction follows the steering centre N; the unit itself does not turn."],
    ["With the steering centre N on the rotor centre O, what thrust does the VSP give?", ["Full ahead", "Full astern", "Zero thrust", "Thrust to port only"], 2, "With N at O every blade follows its path without pivoting – no thrust."],
    ["What sets how much thrust a VSP gives?", ["How far N is moved from the rotor centre", "The number of blades in use", "The guard plate position", "The slip ring voltage"], 0, "The distance O–N sets the amount of thrust; its direction sets which way."],
    ["What moves the control rod (steering centre) of a VSP?", ["Two hydraulic servomotors", "The slewing bearing", "The header tank", "The bow tunnel"], 0, "Two hydraulic servomotors move the control rod in two directions."],
    ["What is the guard plate under a VSP for?", ["Cooling the motor", "Protecting the blades from grounding and debris", "Measuring the thrust", "Holding the slip ring"], 1, "The guard plate protects the blades and helps at low speed."],
    ["What is different about the electric eVSP?", ["It has no blades", "A permanent-magnet motor is built into the propeller, so the separate motor and reduction gear are not needed", "It turns the whole unit like an azimuth", "It runs only on DC from batteries"], 1, "The eVSP integrates a PM synchronous motor, removing the separate motor and the two-stage reduction."],
    ["After maintenance a VSP pushes the wrong way when tested. What is the likely cause?", ["Wrong sign or calibration of the servomotor feedback", "Too many generators online", "A full header tank", "Low cooling air temperature"], 0, "A wrong sign or calibration in the feedback sends thrust the wrong way – check from every station."],
    ["Why must an isolated eVSP be locked against turning before work?", ["Its gear oil drains when turning", "A turning PM motor generates voltage even with the breaker open", "The guard plate falls off", "The servomotors reverse"], 1, "PM motors generate voltage whenever they rotate – windmilling."]
  ],
  shaftgen: [
    ['What is a shaft generator?', ['An emergency generator on the shaft tunnel', 'A generator driven by the main engine that feeds the main switchboard', 'A generator that charges the shaft earthing device', 'A diesel generator with a longer crankshaft'], 1, 'A shaft generator (shaft alternator) is driven by the main engine and supplies power to the ship’s main switchboard.'],
    ['Why must the main engine run at constant speed with a fixed-ratio shaft generator?', ['Its voltage regulator needs a steady load', 'The gearbox oil pump depends on speed', 'Its frequency follows the engine speed', 'Class rules forbid speed changes at sea'], 2, 'With a fixed gear ratio and no converter, the generator frequency is set directly by the engine speed.'],
    ['Which propeller type normally goes with a fixed-ratio shaft generator?', ['Controllable-pitch propeller (CPP)', 'Fixed-pitch propeller (FPP)', 'Voith-Schneider propeller only', 'Any – speed does not matter'], 0, 'With a CPP, thrust is changed by pitch while the engine runs at constant speed.'],
    ['What does the frequency converter in a converter-fed shaft generator do?', ['Raises the voltage to high voltage', 'Starts the main engine', 'Filters harmonics from the diesel generators only', 'Gives constant voltage and frequency from a varying engine speed'], 3, 'Rectifier, DC link and inverter turn the varying generator frequency into constant switchboard voltage and frequency.'],
    ['In older thyristor shaft-generator systems, why was a synchronous condenser fitted?', ['To start the shaft generator as a motor', 'To cool the thyristors', 'To provide commutation voltage, reactive power and short-circuit current', 'To measure shaft torque'], 2, 'The network-commutated inverter needed a synchronous machine for commutation, reactive power and fault current.'],
    ['What is PTI?', ['Generator mode feeding the switchboard', 'Motor mode: the machine adds power to the propeller shaft', 'A test of the protection relays', 'Power transfer to shore'], 1, 'Power take-in: the shaft machine runs as a motor fed from the diesel generators to boost the main engine.'],
    ['What is PTH used for?', ['Heating the shaft bearings', 'Parallel running with shore power', 'Charging the emergency batteries', 'Alternative propulsion when the main engine is unavailable'], 3, 'Power take-home: the shaft machine drives the propeller from the diesel generators if the main engine cannot.'],
    ['A fixed-ratio shaft generator trips when the main engine slows for manoeuvring. Most likely protection?', ['Under-frequency', 'Earth fault', 'Differential', 'Over-temperature'], 0, 'A slowing engine lowers the generator frequency, so under-frequency protection trips it unless the load was transferred first.']
  ],
  cathodic: [
    ['How does a sacrificial anode protect the hull?', ['It insulates the steel from the seawater', 'A more active metal corrodes instead of the steel', 'It releases copper ions into the water', 'It raises the hull potential above the seawater'], 1, 'The anode metal (zinc, aluminium or magnesium) is more active than steel, so it corrodes in its place.'],
    ['What is the anode material of a typical ICCP hull anode?', ['Zinc', 'Magnesium', 'Inert platinised titanium – it is not consumed', 'Copper'], 2, 'ICCP anodes only pass the current into the seawater; they are inert and not consumed.'],
    ['What is the dielectric shield around an ICCP anode for?', ['To spread the current over the hull instead of concentrating it at the anode', 'To stop barnacles growing on the anode', 'To insulate the anode cable', 'To hold the reference electrode'], 0, 'The insulating shield stops the current concentrating on the hull plating next to the anode.'],
    ['What is the usual protection criterion for carbon steel in seawater?', ['−500 mV vs Ag/AgCl', '−650 mV vs Ag/AgCl', '−1500 mV vs Ag/AgCl', '−800 mV vs Ag/AgCl'], 3, 'About −800 mV against a silver/silver-chloride reference in seawater (DNV-RP-B401); the vessel set point comes from the maker.'],
    ['Why is the propeller shaft fitted with an earthing slip ring?', ['To measure shaft speed', 'The bearing oil film insulates the shaft, so the propeller would not be protected', 'To earth the shaft generator', 'To drain static from the stern tube seal'], 1, 'The slip ring and brush bond the shaft and propeller to the hull so they share the cathodic protection.'],
    ['Underway the shaft earthing millivoltmeter reads zero. Likely cause?', ['Perfect earthing', 'ICCP switched to automatic', 'A faulty meter or a loose or broken cable', 'Shaft running too fast'], 2, 'With the shaft turning, a zero reading points to a meter or cable fault; at rest zero is normal.'],
    ['In an MGPS, what does the aluminium anode do?', ['Stops barnacles settling', 'Forms an anti-corrosion film inside steel pipework', 'Makes sodium hypochlorite', 'Measures the hull potential'], 1, 'Copper ions stop growth; aluminium ions form a protective film. Cupro-nickel pipework uses a ferrous anode instead.'],
    ['Which antifouling biocide has been banned under the AFS Convention since 1 January 2023?', ['Copper oxide', 'Zinc pyrithione', 'Silicone', 'Cybutryne'], 3, 'Amendment MEPC.331(76) added cybutryne to the ban that already covered organotin (TBT) compounds.']
  ],
  energyeff: [
    ['Which part of the SEEMP covers fuel oil consumption data collection (IMO DCS)?', ['Part I', 'Part II', 'Part III', 'The IAPP certificate'], 1, 'SEEMP Part II describes how fuel consumption, distance and hours are measured and reported; it applies to ships of 5000 GT and above.'],
    ['From what size does SEEMP Part I apply?', ['100 GT', '5000 GT', '400 GT', '10000 GT'], 2, 'Every ship of 400 GT and above under MARPOL Annex VI chapter 4 keeps a ship-specific SEEMP.'],
    ['When must a corrective action plan be added to SEEMP Part III?', ['Rated C for two years', 'Rated D for three consecutive years or E for one year', 'Any year rated below B', 'Only after a port State detention'], 1, 'D three years running, or E once, triggers a corrective action plan to reach C or better.'],
    ['What does ShaPoLi do?', ['Limits generator load', 'Measures shaft power and keeps propulsion power below a set limit', 'Locks the shaft in port', 'Logs shore power use'], 1, 'Shaft power limitation compares measured shaft power with the EEXI limit in the engine automation.'],
    ['Under an approved OMM, when may the power limit be overridden?', ['To keep to schedule', 'For safety or to save life at sea, recorded and reported', 'Whenever the master decides, without records', 'During sea trials only'], 1, 'Overrides are only for safety or to save life, and must be recorded and reported.'],
    ['Roughly how much power does a centrifugal pump save at 10 % lower speed?', ['10 %', '19 %', '27 %', '50 %'], 2, 'Power follows the cube of speed: 0.9³ ≈ 0.73, so about 27 % less (ABB example).'],
    ['What is the CII reduction factor for 2026 (from the 2019 reference)?', ['5 %', '11 %', '7 %', '21.5 %'], 1, '5 % (2023), 7 % (2024), 9 % (2025), 11 % (2026), then 13.625 % to 21.5 % for 2027–2030 under MEPC.400(83).'],
    ['From 2030 which ships must use shore power at berth in covered EU ports under FuelEU Maritime?', ['Tankers and bulk carriers', 'All ships above 400 GT', 'Offshore support vessels', 'Container and passenger ships'], 3, 'Container and passenger ships at berth must use on-shore power supply or a zero-emission alternative from 1 January 2030.']
  ],
  iasplc: [
    ['In a PLC scan, what does the program work on?', ['The live inputs, read each time they are used', 'A copy of the inputs taken at the start of the scan (input image)', 'The values on the operator station', 'The last values written to the outputs'], 1, 'Inputs are copied to the input image at the start of the scan; the program uses that copy and outputs are written at the end.'],
    ['What happens if the scan time exceeds the watchdog limit?', ['The scan is simply repeated', 'The controller declares a fault and stops; outputs go to their safe state', 'The outputs are frozen at the last value and the program continues', 'Nothing – the watchdog only logs it'], 1, 'A watchdog overrun is a controller fault: it stops, and outputs go to their configured fail-safe state.'],
    ['Which IEC 61131-3 language was deprecated in the third edition?', ['Ladder diagram', 'Structured text', 'Instruction list', 'Function block diagram'], 2, 'Instruction list (IL) was deprecated; LD, FBD, ST and SFC remain.'],
    ['Under the IMO Code on Alerts and Indicators, which is the highest priority?', ['Alarm', 'Warning', 'Caution', 'Emergency alarm'], 3, 'Emergency alarm, then alarm, warning and caution.'],
    ['An alarm cleared before anyone acknowledged it. What does the alarm list show?', ['Nothing – it disappears', 'Cleared – unacknowledged, until it is acknowledged', 'Active – acknowledged', 'Shelved'], 1, 'It stays as cleared-unacknowledged so a short event is not missed.'],
    ['A 4–20 mA input reads 2 mA. Per NAMUR NE 43 this means…', ['The process is at 0 %', 'Below range but valid', 'A failure such as a wire break (≤ 3.6 mA)', 'The transmitter is in calibration mode'], 2, 'NE 43: ≤ 3.6 mA is a failure signal – typically a broken wire, no supply or a failed transmitter.'],
    ['What is the normal measuring range under NAMUR NE 43 including saturation?', ['3.8 to 20.5 mA', '0 to 20 mA', '3.6 to 21 mA', '4 to 22 mA'], 0, '3.8–20.5 mA is the measurement band; 3.8–4 and 20–20.5 mA are below / above range (saturation).'],
    ['After an alarm flood following a blackout, where do you start?', ['The loudest alarm', 'The newest alarm', 'The first alarm in the event log', 'The alarm with the most repeats'], 2, 'Find the first event in the log – the rest are often consequences.']
  ],
  earthfault: [
    ['What happens on the first earth fault in a ship’s 440 V IT system?', ['The main breaker trips at once', 'A small current flows, nothing trips and the insulation monitor alarms', 'The generator loses excitation', 'All phase voltages to earth stay the same'], 1, 'In an insulated system the first fault gives only a small (capacitive) current – alarm, no trip.'],
    ['Why must the first earth fault be found quickly?', ['It wastes a lot of energy', 'A second fault on another phase makes a short circuit through the hull', 'It overloads the insulation monitor', 'Class requires it within one hour'], 1, 'Two earth faults on different phases connect those phases through the hull – a short circuit that trips protection.'],
    ['L1 is earthed in a 440 V IT system. What do L2 and L3 read to the hull?', ['About 0 V', 'About 254 V', 'About 440 V', 'About 760 V'], 2, 'The faulted phase sits at hull potential, so the healthy phases read about the full line voltage (440 V) to the hull.'],
    ['Which regulation requires continuous insulation monitoring on unearthed distribution systems?', ['SOLAS II-1 Reg. 45', 'MARPOL Annex VI', 'STCW Code A-III/6', 'ISM Code 10.3'], 0, 'SOLAS II-1 Reg. 45 requires continuous monitoring of the insulation level with an audible or visual indication.'],
    ['During the feeder-by-feeder hunt a feeder makes no difference. What next?', ['Leave it off and try the next', 'Switch it back on, then try the next', 'Megger it anyway', 'Reset the insulation monitor'], 1, 'Restore each feeder that is not the faulty one before opening the next.'],
    ['In a 24 V DC system the + pole reads 0 V to earth and the − pole −24 V. Where is the fault?', ['On the − side', 'On the + side', 'In the charger only', 'There is no fault'], 1, 'The pole that reads about 0 V to earth is the earthed (faulted) pole.'],
    ['How is an earth-leakage clamp meter used on a 3-phase feeder?', ['Around one phase only', 'Around all phase conductors (and neutral) together', 'Between phase and earth with test leads', 'Around the earth bar only'], 1, 'Load currents cancel when all conductors are clamped together, so the reading is the leakage.'],
    ['Why disconnect electronics before megger testing a circuit?', ['To save time', 'The test voltage can damage them and give false readings', 'Class rules forbid testing with electronics', 'The megger cannot measure through them'], 1, 'Insulation-test voltage can damage electronic components; disconnect them and test cable and consumer separately.']
  ],
  condition: [
    ['Why should a thermography survey be done at a decent load?', ['The camera needs warm surfaces to focus', 'Heat at a bad connection rises with the square of the current, so faults show better', 'Class rules forbid surveys at low load', 'It protects the camera sensor'], 1, 'Heating at a poor joint rises roughly with I²; Fluke quotes at least 40 % of typical load (NFPA 70B).'],
    ['Why are readings on bare shiny copper unreliable?', ['Copper is too hot', 'Very low emissivity – it reflects like a mirror', 'Copper absorbs infrared completely', 'The camera cannot see metal'], 1, 'Shiny copper has very low emissivity; measure on insulation, paint or a high-emissivity label.'],
    ['Two phases of a terminal read 42 °C and one reads 68 °C at the same load. Per NETA bands this is…', ['No action', 'Possible deficiency', 'Plan the repair', 'Major – repair immediately'], 3, 'ΔT = 26 °C between similar parts is over 15 °C.'],
    ['Where are vibration readings taken on a horizontal motor?', ['On the fan cover only', 'On each bearing housing (DE and NDE) in vertical, horizontal and axial directions', 'On the terminal box', 'On the foundation bolts'], 1, 'Both bearing housings, three directions each.'],
    ['For a 75 kW pump motor on a rigid foundation, what is the ISO 10816-3 B/C boundary?', ['1.4 mm/s', '4.5 mm/s', '2.8 mm/s', '7.1 mm/s'], 2, 'Group 2 rigid: A/B 1.4, B/C 2.8, C/D 4.5 mm/s RMS.'],
    ['A rising 1× running-speed peak in the radial direction, but not axial, usually means…', ['Misalignment', 'Looseness', 'Unbalance', 'Bearing wear'], 2, 'Fluke: 1× growing radially/tangentially but not axially points to unbalance.'],
    ['What is the polarisation index (PI)?', ['IR at 1 min ÷ IR at 30 s', 'IR at 10 min ÷ IR at 1 min', 'Test voltage ÷ leakage current', 'IR at 20 °C ÷ IR at 40 °C'], 1, 'PI = 10-minute reading divided by 1-minute reading; Megger rates 2–4 as good.'],
    ['Which method can find partial discharge in metal-clad HV switchgear without an outage?', ['Insulation resistance test', 'Transient earth voltage (TEV) survey', 'Hi-pot test', 'Polarisation index'], 1, 'TEV sensors on the panel surface detect internal PD online; ultrasonic and HFCT are also used.']
  ],
  emergency: [
    ['SOLAS sets what maximum time for the emergency source to supply the required load?', ['15 seconds', '30 seconds', '45 seconds', '2 minutes'], 2, 'As quickly as safe and practicable, maximum 45 seconds (SOLAS II-1/42–43).'],
    ['After a blackout the standby generator has not started. What next?', ['Wait for the emergency generator to take all load', 'Start it by hand and close its breaker', 'Restart the main engine first', 'Reset all feeders at once'], 1, 'ICS checklist: if the standby generator has not started and taken load, start it manually.'],
    ['Why restart essential consumers one at a time?', ['To save fuel', 'So the generator is not overloaded and trips again', 'Because class requires a log entry for each', 'To test the preferential trip'], 1, 'Starting everything together can overload the single generator.'],
    ['Which extinguisher is the usual first choice on live electrical equipment?', ['Water', 'Standard foam', 'Wet chemical', 'CO₂'], 3, 'CO₂ is non-conductive; beware re-ignition and confined spaces.'],
    ['A crew member is still in contact with a live cable. First action?', ['Pull them away by the arm', 'Switch off or isolate the supply', 'Start CPR', 'Throw water on the cable'], 1, 'Do not touch the casualty until the supply is off.'],
    ['After an electric shock the casualty feels fine. What should happen?', ['Back to work', 'Rest for 10 minutes', 'They still need medical attention', 'Nothing'], 2, 'Everyone who has had an electric shock needs medical attention.'],
    ['For a ship of 10,000 GT and upwards, the steering gear alternative power supply must last at least…', ['10 minutes', '30 minutes', '1 hour', '18 hours'], 1, 'MSC.1/Circ.1416: 30 minutes for 10,000 GT and upwards, 10 minutes for others.'],
    ['In emergency (local) steering, what must be in place?', ['Autopilot engaged', 'Communication with the bridge', 'Both pumps stopped', 'Shore power'], 1, 'Local steering is done on orders from the bridge.']
  ],
  cablefault: [
    ['What are the three stages of cable fault finding?', ['Locate, test, repair', 'Test, locate, pinpoint', 'Pinpoint, test, locate', 'Isolate, trace, replace'], 1, 'Test to classify the fault, locate roughly, then pinpoint.'],
    ['One core reads open end to end while the others are low. What fault is it?', ['Earth fault', 'Short circuit', 'Open circuit', 'Healthy cable'], 2, 'No continuity on one core = open circuit (broken core or loose termination).'],
    ['Which test finds a short between two cores?', ['Continuity end to end', 'Insulation test between cores', 'Voltage test', 'Phase rotation test'], 1, 'An insulation test between cores shows low resistance.'],
    ['Why disconnect electronics before the insulation test?', ['To save time', 'The test voltage can damage them and they spoil the reading', 'Class requires it only for HV', 'To make the cable lighter'], 1, 'The test should see only the cable.'],
    ['What must you do after every insulation test on a long cable?', ['Nothing', 'Discharge it', 'Re-energise it at once', 'Cut it'], 1, 'Long cables hold charge.'],
    ['How does a tone tracer identify a cable?', ['By measuring its resistance', 'The transmitter injects a signal that the receiver detects without contact', 'By heating the cable', 'By reading its insulation'], 1, 'Transmitter on the cable, non-contact receiver follows it; coded signals identify the circuit.'],
    ['A TDR trace shows a negative (downward) reflection. This points to…', ['An open circuit', 'A short circuit', 'The healthy cable end', 'A wrong velocity factor'], 1, 'Open = positive reflection, short = negative (Megger).'],
    ['How do you set an unknown velocity factor on a TDR?', ['Use 1.0', 'Test a cable of known length and adjust until the length reads correctly', 'Ask the bridge', 'Use the cable cross-section'], 1, 'Megger: adjust VF on a known length.']
  ],
  instruments: [
    ['Which insulation-test voltage does this guide give for a 440 V motor circuit?', ['2500 V DC', '500 V DC', '250 V DC', '1000 V DC'], 1, '500 V DC for circuits up to 500 V; 1000 V DC for 690 V and 250 V DC for 24–110 V control circuits.'],
    ['Before an insulation test on a motor fed from a VFD you must…', ['Run the motor to warm it up', 'Disconnect the VFD – the DC test voltage destroys electronics', 'Leave the VFD connected so it is tested too', 'Set the VFD to zero speed'], 1, 'VFDs, soft starters, AVRs, PLC cards, IMDs, surge arresters and capacitors must be disconnected first.'],
    ['How is the polarisation index (PI) calculated?', ['R at 10 min ÷ R at 1 min', 'R at 1 min ÷ R at 10 min', 'R at 10 min − R at 1 min', 'R at 1 min × 10'], 0, 'PI = R10 / R1; for class F insulation ≥ 2 is good.'],
    ['With a low-resistance ohmmeter (Ductor), where do the potential leads go?', ['Inside the current leads, as close as possible to the contact', 'On the earth bar', 'Outside the current leads', 'Anywhere on the busbar'], 0, 'Potential leads inside the current leads measure only the contact – outside, they would add lead and clamp resistance.'],
    ['Why is a second Ductor reading taken with the current reversed and the two averaged?', ['To cancel thermal EMF', 'To test the trip unit', 'To discharge the breaker', 'To check phase rotation'], 0, 'Reversing and averaging cancels thermal EMF.'],
    ['An RCD tested at ½ × IΔn should…', ['Not trip', 'Trip within 300 ms', 'Trip only on the 180° half-cycle', 'Trip within 40 ms'], 0, 'At ½ × IΔn it must NOT trip; at 1 × IΔn it must trip (≤ 300 ms general type); at 5 × IΔn ≤ 40 ms.'],
    ['In Source mode a loop calibrator…', ['Reads the loop current in series', 'Replaces the transmitter and drives current into the input card', 'Acts as a 2-wire transmitter powered by the loop', 'Measures the loop supply voltage only'], 1, 'Source drives 4 / 12 / 20 mA into the card to check scaling and alarms; Simulate is the loop-powered 2-wire mode.'],
    ['On a TDR trace, a short circuit shows as…', ['No reflection at all', 'A flat line to the end', 'A downward reflection', 'An upward reflection'], 2, 'Open circuit = upward, short circuit = downward. A high-resistance fault may hardly show.']],
  metertricks: [
    ['Why can a switched-off cable show 20–200 V on a normal multimeter?', ['Capacitive coupling from live cables next to it drives the ≈ 10 MΩ meter input', 'Earth fault on the hull', 'The meter battery is low', 'The breaker is faulty'], 0, 'It is a “ghost” voltage – the conductor cannot supply real current.'],
    ['You switch the meter to LoZ and the reading stays. This means…', ['The circuit is really live', 'The meter is faulty', 'It was a ghost voltage', 'The cable is open circuit'], 0, 'LoZ (≈ 3 kΩ) collapses a ghost to near zero; a real voltage stays.'],
    ['Where should LoZ NOT be used?', ['On a lighting circuit', 'On sensitive electronic, control or 4–20 mA circuits', 'On a switched-off feeder', 'On a 440 V socket'], 1, 'The low impedance draws current and can operate relays, PLC inputs or trip an RCD.'],
    ['Two meters disagree on the input current of a 6-pulse VFD. Which is right?', ['The average-reading meter', 'The true-RMS meter', 'Neither – use a megger', 'The one with the higher reading always'], 1, 'Average-responding meters read low on distorted current; the true-RMS one is right.'],
    ['To read the output voltage of a VFD correctly you should use…', ['The DC V range', 'The diode test mode', 'The meter’s VFD / low-pass-filter mode', 'The normal AC V range'], 2, 'The PWM output makes normal meters read high or jump; low-pass mode shows the fundamental.'],
    ['Diode test on a rectifier diode reads about 0 V in both directions. The diode is…', ['Reverse-connected', 'Healthy', 'Open', 'Shorted'], 3, '≈ 0 V both ways = shorted; OL both ways = open.'],
    ['Before testing a drive’s IGBTs with a meter you must measure the DC bus below…', ['50 V', '100 V', '500 V', '5 V'], 0, 'Isolate, wait the discharge time and measure the DC bus < 50 V.'],
    ['To measure a very small current with a clamp meter you can…', ['Wind the conductor N turns through the jaw and divide the reading by N', 'Use the DC range', 'Clamp L and N together', 'Open the jaw slightly'], 0, 'Each turn adds the same current again – divide by the number of turns.']],
  workshop: [
    ['Insulated hand tools for electrical work should be rated…', ['No rating needed', '250 V', '500 V', '1000 V (IEC 60900 / VDE)'], 3, 'Insulated screwdrivers, pliers and sockets: 1000 V rated to IEC 60900 / VDE.'],
    ['A cable lug is slightly too big for the conductor. What is correct?', ['Use the lug size that matches the conductor size', 'Fold extra strands back into the barrel', 'Cut some strands off a bigger cable', 'Fill the gap with solder'], 0, 'Never fold strands or cut strands off – use the matching lug and die.'],
    ['The correct strip length for a crimp lug is…', ['As long as possible', 'Twice the barrel length', 'Equal to the barrel length', 'Half the barrel length'], 2, 'Strip length = barrel length: no bare copper outside, no insulation inside.'],
    ['Why use a torque screwdriver / wrench on terminals and busbars?', ['Loose connections cause most hot spots – use the maker’s torque', 'To avoid ESD', 'To save time', 'Class requires it for paint'], 0, 'Terminal and busbar torques come from the maker; loose connections heat up.'],
    ['How should PLC, VFD and control cards be handled?', ['Only with insulated gloves', 'By the connectors', 'By the edges, with ESD protection', 'With bare hands after touching the deck'], 2, 'Anti-static mat, wrist strap and ESD bags; hold cards by the edges.'],
    ['Portable power tools should be used from…', ['The emergency switchboard only', 'Any socket', 'A 440 V outlet', 'RCD-protected or low-voltage supplies, or cordless'], 3, 'And check cables and plugs regularly (portable appliance test).'],
    ['After pulling a new cable through a penetration, the penetration must be…', ['Resealed to its fire / watertight rating', 'Taped over', 'Left open for future cables', 'Painted'], 0, 'Every opened penetration is resealed to its rating.'],
    ['A typical minimum bending radius for power cables (unless the maker says otherwise) is…', ['1–2 × cable diameter', '20 × cable diameter', '6–8 × cable diameter', 'No limit'], 2, 'Typically 6–8 × diameter for power cables – per maker.']],
  handover: [
    ['Which item belongs in the handover note?', ['Inhibits, overrides, bypasses and jumpers with the reason and plan to remove them', 'Personal opinions about the crew', 'Only the PMS overdue list', 'Only spare parts ordered'], 0, 'Inhibits and jumpers are safety-critical and must be handed over with their removal plan.'],
    ['How should safety-critical items be placed in the handover note?', ['At the end', 'In a separate e-mail only', 'Left out to keep it short', 'First'], 3, 'Prioritise: safety-critical items first.'],
    ['In the common redline convention, red on a drawing means…', ['Comment', 'Added', 'Checked', 'Removed'], 1, 'Red = added, green = removed, blue = comments (follow your company standard).'],
    ['Why keep a temporary-jumper / modification register?', ['To count spare wires', 'A jumper that is not on the drawing is a trap for the next ETO', 'It replaces the PMS', 'Class requires a colour code'], 1, 'Undocumented jumpers mislead whoever works on the circuit next.'],
    ['A wrong entry in the electrical log should be…', ['Covered with correction fluid', 'Erased and rewritten', 'Struck through with a single line, initialled and corrected', 'Left as it is'], 2, 'Never erase – single strike-through, initial and correct.'],
    ['When should log entries be written?', ['At the time of the event', 'Only after a survey', 'At the end of the day', 'Once a week'], 0, 'Write at the time – not from memory at the end of the day.'],
    ['A cable label should be fitted…', ['Only inside junction boxes', 'At both ends, with the cable number from the schedule', 'At one end only', 'Only on spare cables'], 1, 'Cable number at both ends; printed labels – hand-written ones fade.'],
    ['When should a VFD’s parameters be backed up?', ['Only when it fails', 'Regularly and after every change', 'Only at dry dock', 'Never – the drive keeps them'], 1, 'Digital backups of PLC, VFD and relay settings are kept current, also after every change.']],
  survey: [
    ['Within what time must the emergency generator start and connect to the emergency switchboard (SOLAS, as summarised here)?', ['2 min', '5 min', '10 s', '45 s'], 3, 'Inspectors check auto start and connection within 45 s.'],
    ['Who carries out a Port State Control inspection?', ['The company', 'The charterer', 'The classification society', 'The port authority (e.g. Paris / Tokyo MoU, USCG)'], 3, 'PSC is done by the port State.'],
    ['SIRE, OVID and CMID / eCMID are examples of…', ['Flag state audits', 'Class surveys', 'Vetting / client inspections', 'ISM audits'], 2, 'Charterer / oil-major vetting schemes.'],
    ['Which is a common finding on switchboards?', ['Breakers too new', 'IMD reading too high', 'Too many labels', 'Rubber mats missing or damaged in front of switchboards'], 3, 'Inspect and replace mats; also check covers and labels.'],
    ['How do you avoid a finding for unsealed cable penetrations?', ['Seal them only before surveys', 'Paint over them', 'Fit cable ties', 'Reseal immediately after cable work and keep a transit register'], 3, 'Reseal after every job; keep a transit register.'],
    ['Under which standard are Ex equipment inspections recorded?', ['IEC 60092-503', 'IEC 60079-17', 'IEC 61131-3', 'ISO 9001'], 1, 'IEC 60079-17 – inspection and maintenance of electrical installations in explosive atmospheres.'],
    ['What do surveyors check for navigation lights?', ['LED brand', 'Only the main lamp', 'Colour of the lamp holder', 'Main and spare lights, failure alarms, supply from two sources'], 3, 'Main and spare, failure alarm and two supplies.'],
    ['Which tip helps you answer a surveyor quickly?', ['Keep all records in the office only', 'Show only the latest record', 'Ask the surveyor to come back later', 'Prepare a folder per survey type'], 3, 'A ready folder (paper or digital) per survey type builds confidence.']],
  maintenance: [
    ['Monthly running-current check on a motor: imbalance between phases should stay below about…', ['1 %', '10 %', '30 %', '50 %'], 1, 'Compare with nameplate FLC and previous readings; imbalance below ≈ 10 %.'],
    ['Motor insulation resistance is corrected to which temperature before comparing?', ['20 °C', '60 °C', '40 °C', '75 °C'], 2, 'Correct to 40 °C and compare with history.'],
    ['Before an insulation test on a generator’s exciter and rotor you must…', ['Close the generator breaker', 'Run the generator', 'Disconnect the AVR and rotating diodes', 'Short the stator'], 2, 'Disconnect AVR and diodes first – the test voltage damages them.'],
    ['One rotating diode has failed. What does the guide recommend?', ['Replace only that diode', 'Replace the diodes as a set', 'Run until the next dry dock', 'Bridge it out'], 1, 'Replace as a set if one has failed.'],
    ['After isolating a VFD, before touching it you must measure DC+ / DC− below…', ['200 V', '50 V', '5 V', '500 V'], 1, 'The DC link stays charged – wait the label time and measure < 50 V.'],
    ['What should be done with DC capacitors of spare drives kept in store?', ['Discharge them monthly', 'Reform them per the maker’s procedure', 'Replace them every year', 'Nothing'], 1, 'Capacitor reforming of spares in store per maker procedure.'],
    ['A UPS battery block’s internal resistance is more than 50 % above baseline. The guide says…', ['Replace it', 'Investigate only', 'Ignore it', 'Recharge it at higher voltage'], 0, 'Investigate > 25 % above baseline, replace > 50 %.'],
    ['In the spares reorder calculator, the reorder point is…', ['Highest usage × longest lead time', 'Maximum stock − order quantity + 1', 'Order quantity + safety stock', 'Average usage × average lead time + safety stock'], 3, 'ROP = average usage × average lead time + safety stock.']],
  drawings: [
    ['Which drawing shows the power system with one line standing for all three phases?', ['Terminal diagram', 'Cable schedule', 'Single-line diagram', 'I/O list'], 2, 'The single-line diagram shows generators, switchboards, breakers, transformers and feeders – one line for all phases.'],
    ['In what state are contacts drawn on a schematic?', ['Energised / operated', 'Their rest state – de-energised coil, unoperated button', 'Whatever state the motor is running in', 'Half open'], 1, 'Normally open and normally closed refer to the rest state shown on the drawing.'],
    ['On a contactor, terminals A1 – A2 are…', ['The main contacts', 'The NO auxiliary contact', 'The coil', 'The overload contact'], 2, 'A1 – A2 is the usual coil marking; 13-14 NO, 21-22 NC, 95-96 overload NC.'],
    ['An auxiliary contact marked 21 – 22 is…', ['Normally closed', 'Normally open', 'A coil', 'A main contact'], 0, 'Second digits 1-2 = NC, 3-4 = NO.'],
    ['In IEC 81346-2 letter codes, a contactor or circuit breaker is class…', ['K', 'Q', 'F', 'S'], 1, 'Q = controlling access or flow (breakers, contactors, switches); K = processing signals (relays, controllers).'],
    ['What does the contactor’s auxiliary contact 13-14 do in a DOL starter control circuit?', ['Protects the motor from overload', 'Seals in the coil after the Start button is released', 'Stops the motor', 'Measures the motor current'], 1, 'It closes with the contactor and keeps the coil energised in parallel with the Start button.'],
    ['Where do you find a cable’s other end, type and size?', ['Single-line diagram', 'Cable schedule', 'Symbol legend', 'Alarm list'], 1, 'The cable schedule lists number, type, cores and size, from, to, length and route.'],
    ['A component label on board does not match the drawing. What should you do?', ['Trust the label', 'Trust the drawing', 'Trace and check it, then correct the label or redline the drawing', 'Ignore it'], 2, 'Trust neither until traced – then correct the label or mark up the master drawing for as-built update.']],
  liion: [
    ['What happens to the energy in the modules when the BMS opens the string contactor?', ['It is discharged through a resistor', 'It is fed back to the switchboard', 'It stays in the cells – the modules remain live', 'It is removed by the converter'], 2, 'Opening the contactor only isolates the battery from the grid. The stored energy stays inside the cells, so modules and string busbars stay live.'],
    ['Which detection usually gives the earliest warning of a cell going into thermal runaway?', ['Gas (off-gas) detection close to the battery', 'Smoke detection at the deckhead', 'Heat detection in the room', 'Bilge level alarm'], 0, 'A failing cell vents gas before smoke or flame develop. A DNV joint industry study recommends a gas sensor installed close to the battery.'],
    ['Which of these is NOT a typical cause of thermal runaway?', ['Overcharge', 'Internal short circuit from a cell defect', 'Mechanical damage', 'Running at the maker’s normal float temperature'], 3, 'Causes are electrical abuse (overcharge, over-discharge, external short), internal shorts, overheating and mechanical damage. Operating within the maker’s limits is normal.'],
    ['Which gases are typical in Li-ion off-gas?', ['Nitrogen and argon only', 'Hydrogen, CO, CO₂, hydrocarbons and hydrogen fluoride', 'Chlorine and ammonia', 'Pure oxygen'], 1, 'Studies list CO, CO₂, methane, ethylene, ethane, fluoroethane, hydrogen and hydrogen fluoride – a flammable and toxic mixture.'],
    ['What is the status of the EMSA Guidance on the Safety of Battery Energy Storage Systems On-board Ships (2023)?', ['A mandatory IMO convention', 'A class notation', 'Non-mandatory good-practice guidance', 'An IEC test standard'], 2, 'EMSA states its guidance is not binding and should be regarded as guidance for good practice. There is still no IMO instrument for battery safety.'],
    ['What does the BMS do when a cell voltage or temperature limit is exceeded?', ['Increases the charging current', 'Gives an alarm and opens the string contactor', 'Bypasses the cell', 'Starts the emergency generator'], 1, 'The BMS monitors cell voltages, temperatures and current, alarms, and disconnects the string outside safe limits. Its limits must never be bypassed.'],
    ['Which IEC standard gives safety requirements and tests for secondary lithium cells and batteries for industrial (including marine) applications?', ['IEC 60092-101', 'IEC 60529', 'IEC 61850', 'IEC 62619'], 3, 'IEC 62619:2022 covers safety requirements for secondary lithium cells and batteries in industrial applications, stationary and motive – including marine.'],
    ['After a gas or fire alarm in the battery room, what is correct?', ['Do not enter until the emergency procedure permits it', 'Enter at once to reset the BMS', 'Open the door to ventilate the space', 'Reconnect the battery to discharge it'], 0, 'The off-gas is flammable and toxic. Follow the vessel’s emergency response plan: no entry until permitted, disconnection, boundary cooling and a re-ignition watch.']
  ],
  trafoguide: [
    ['In the vector group Dyn11, what does the “11” mean?', ['11 kV rated voltage', 'The LV phasor is 30° ahead of the HV phasor (11 o’clock)', '11 % impedance', 'The 11th tap position'], 1, 'Each clock hour is 30°. With the HV phasor at 12, the LV phasor at 11 o’clock is 30° ahead.'],
    ['Which condition is essential before two transformers are paralleled?', ['Same phase displacement (vector group)', 'Same cooling code', 'Same year of manufacture', 'Same maker'], 0, 'Different phase displacements put the secondaries out of phase – closing the LV breaker would be a short circuit.'],
    ['Two paralleled transformers have different % impedance. What happens?', ['They share the load equally', 'No current flows in the lower-impedance unit', 'The lower-impedance unit takes more than its share and overloads first', 'The frequency changes'], 2, 'Load divides inversely to impedance; full combined rating is only available with equal impedances.'],
    ['What does the cooling code ONAF mean?', ['Oil natural, air forced (fans)', 'Oil forced, air natural', 'Only natural air flow', 'Oil-free, air forced'], 0, 'O = mineral oil, N = natural internal circulation, A = air outside, F = forced (fans).'],
    ['What mainly decides the size of the magnetising inrush current?', ['The connected load', 'The cable length to the load', 'The secondary fuse rating', 'The point on the voltage wave at switch-on and the residual flux'], 3, 'The switching instant sets the flux offset; added to the residual flux it can drive the core deep into saturation.'],
    ['How does transformer differential protection (87T) avoid tripping on inrush?', ['It is switched off for one hour', 'It uses 2nd-harmonic restraint', 'It measures only the secondary current', 'It trips only on earth faults'], 1, 'Inrush current is rich in the 2nd harmonic; the relay blocks or restrains when the 2nd-harmonic content is high.'],
    ['For an insulation test HV to earth, how are the terminals usually connected?', ['Only phase U connected, others open', 'Transformer energised at no load', 'HV terminals linked together, LV winding earthed (per procedure)', 'LV terminals left open and floating'], 2, 'Linking the terminals tests the whole winding at once; the other winding is earthed as the procedure states.'],
    ['Which test finds a wrong tap position or shorted turns?', ['Thermography', 'Oil level check', 'Insulation resistance', 'Turns ratio test'], 3, 'A ratio tester measures the turns ratio (and phase displacement) on every tap and compares with the nameplate.']
  ],
  motorguide: [
    ['What does duty type S1 mean on a motor nameplate?', ['Short-time duty', 'Continuous running at constant load', 'Intermittent duty with starting', 'Non-periodic load and speed'], 1, 'S1 is continuous running duty (IEC 60034-1) – the most common rating.'],
    ['What is the temperature-rise limit for insulation class 155 (F) at 40 °C ambient (resistance method)?', ['80 K', '125 K', '105 K', '155 K'], 2, 'Class F allows 105 K rise above a 40 °C ambient (summarised from IEC 60034-1); 155 °C is the class temperature including the hot-spot allowance.'],
    ['How do you reverse a three-phase induction motor?', ['Swap any two supply leads', 'Swap the star and delta links', 'Reverse the earth connection', 'Change all three leads'], 0, 'Swapping two phases reverses the phase sequence and the direction of the rotating field.'],
    ['In the terminal box, how is a star connection made?', ['Three vertical links U1–W2, V1–U2, W1–V2', 'Supply to U2 V2 W2', 'No links at all', 'One link across W2, U2 and V2'], 3, 'The star point is made by one bar across the bottom row W2–U2–V2; three vertical links give delta.'],
    ['What is a typical result of over-greasing a motor bearing?', ['Lower bearing temperature', 'Higher temperature from churning, and grease getting into the windings', 'Better insulation resistance', 'Lower running current'], 1, 'A bearing packed full churns the grease and heats up; excess grease can pass into the windings and degrade the insulation.'],
    ['What causes EDM bearing damage (fluting) on inverter-fed motors?', ['Low supply frequency', 'Too much grease', 'Common-mode voltage discharging through the bearings', 'Belt tension'], 2, 'The drive’s common-mode voltage couples to the shaft and discharges through the bearing grease film, pitting the races.'],
    ['Which test is used to find turn-to-turn (inter-turn) insulation weakness?', ['Surge comparison test', 'Insulation resistance to earth', 'Clamp-meter current check', 'Polarity test'], 0, 'The surge test compares the three phase waveforms; a turn-to-turn weakness shows as a different trace. IR to earth can still read good.'],
    ['Which standard covers repair, overhaul and reclamation of rotating electrical machines?', ['IEC 60034-30-1', 'IEC 60034-5', 'IEC 60529', 'IEC 60034-23'], 3, 'IEC 60034-23 covers repair and overhaul, including tests before and after; it incorporates the EASA / AEMT good-practice guide.']
  ],
  wtdoors: [
    ['On a passenger ship, within what time must all power-operated sliding watertight doors close together from the bridge console (ship upright)?', ['30 s', '90 s', '60 s', '120 s'], 2, 'SOLAS II-1/13: not more than 60 s from the central operating console, ship upright.'],
    ['What closing time is required for one power-operated sliding watertight door, ship upright?', ['Not less than 20 s and not more than 40 s', 'Not more than 10 s', 'Not less than 60 s', 'Exactly 30 s'], 0, 'Each door must take between 20 s and 40 s from starting to move to fully closed – fast enough to seal, slow enough to escape.'],
    ['When a door is closed remotely, when must its local audible alarm start?', ['Only once the door is moving', 'At least 5 s but not more than 10 s before it starts to move', 'Only when it is fully closed', '30 s before it starts to move'], 1, 'The local alarm sounds at least 5 s and not more than 10 s before movement, and keeps sounding until the door is closed.'],
    ['What is the normal position of the master mode switch on the bridge console?', ['Doors closed', 'Off', 'Hand operation', 'Local control'], 3, '“Local control” is normal; “doors closed” is for emergencies and testing only.'],
    ['In “doors closed” mode a crew member opens a door with the local handle. What happens when the handle is released?', ['The door stays open', 'The door closes again automatically', 'The alarm stops and the door locks open', 'The bridge must reset it'], 1, 'In “doors closed” mode a locally opened door re-closes automatically when the local control is released – hold both handles until clear.'],
    ['How much stored energy must the accumulators hold for a power-operated watertight door?', ['At least three operations – closed, open, closed – against a 15° adverse list', 'One closing at 0° list', 'Ten operations upright', 'Enough for 30 minutes of operation'], 0, 'SOLAS II-1/13 asks for at least three operations (closed–open–closed) against an adverse list of 15°.'],
    ['Within what time must a door close by its hand-operated mechanism, ship upright?', ['40 s', '60 s', '120 s', '90 s'], 3, 'Complete closure by hand gear must not exceed 90 s with the ship upright.'],
    ['How often are watertight doors in use at sea on a passenger ship operated?', ['Monthly', 'Daily, with drills weekly', 'Only at the annual survey', 'Once per voyage'], 1, 'Doors in use at sea are operated daily, and watertight door drills are held weekly (SOLAS II-1/21).']
  ],
  gapa: [
    ['What is the general emergency alarm signal?', ['Three long blasts', 'Seven or more short blasts followed by one long blast', 'One long blast followed by seven short blasts', 'Continuous ringing for 10 seconds'], 1, 'LSA Code 7.2.1.1: seven or more short blasts followed by one long blast on the whistle or siren, and on bells or klaxons.'],
    ['What is the minimum sound level of the general alarm in interior and exterior spaces?', ['65 dB(A)', '70 dB(A) and 5 dB(A) above ambient', '80 dB(A) and at least 10 dB(A) above ambient', '100 dB(A)'], 2, 'LSA Code 7.2.1.2: 80 dB(A) and at least 10 dB(A) above the ambient noise.'],
    ['What is the minimum level at the sleeping position in a cabin?', ['75 dB(A) and 10 dB(A) above ambient', '60 dB(A)', '90 dB(A)', '80 dB(A) and 20 dB(A) above ambient'], 0, 'LSA Code 7.2.1.3: at least 75 dB(A) at the sleeping position and in cabin bathrooms, and 10 dB(A) above ambient.'],
    ['What upper limit does the Code on Alerts and Indicators set for an audible signal in any space?', ['100 dB(A)', '110 dB(A)', '130 dB(A)', '120 dB(A)'], 3, 'Resolution A.1021(26): no audible signal should exceed 120 dB(A) in any space.'],
    ['How often must the general emergency alarm be tested?', ['Monthly', 'Weekly', 'At each annual survey', 'Only at drills'], 1, 'SOLAS III/20.6: the general emergency alarm is tested weekly and the test recorded in the log.'],
    ['Why does a passenger-ship PA system have more than one amplifier and loop on separate routes?', ['To play music in more zones', 'To save cable', 'So one failure does not silence a space', 'To reduce the sound level'], 2, 'MSC/Circ.808: multiple amplifiers with segregated cable routes minimise the effect of a single failure.'],
    ['A short circuit occurs on loudspeaker loop A. What usually happens?', ['Only the speaker at the fault goes silent', 'Nothing – shorts are ignored', 'Both loops go silent', 'Amplifier A protection trips and loop A goes silent, loop B keeps working'], 3, 'A short loads the amplifier until its protection trips – the whole loop is lost unless it has short-circuit isolators.'],
    ['Which sources must supply the general emergency alarm system?', ['Main and emergency source of power', 'Main source only', 'A dedicated diesel generator', 'Shore power only'], 0, 'LSA Code 7.2.1.1: the system is powered from the main and the emergency source of electrical power.']
  ],
  firedet: [
    ['How many sources of power must a fixed fire detection and fire alarm system have (FSS Code chapter 9)?', ['One, with a battery', 'Not less than two, one of them the emergency source', 'Three independent generators', 'Only the emergency source'], 1, 'FSS Code chapter 9: not less than two sources of power, one of which is the emergency source.'],
    ['A fire alarm is not acknowledged. What happens after 2 minutes?', ['The panel resets itself', 'The CO2 system releases', 'An audible fire alarm sounds automatically throughout crew accommodation and service spaces', 'Nothing until someone presses a call point'], 2, 'FSS Code chapter 9: an alarm not acknowledged within 2 minutes is automatically extended to crew accommodation and service spaces.'],
    ['Between which limits must smoke detectors in accommodation escape routes operate?', ['2 % and 12.5 % obscuration per metre', '0.5 % and 1 % per metre', '20 % and 50 % per metre', '12.5 % and 25 % per metre'], 0, 'They must operate before 12.5 % obscuration per metre, but not below 2 % per metre.'],
    ['Between which temperatures must heat detectors operate at a slow temperature rise?', ['40 °C and 50 °C', '90 °C and 120 °C', '30 °C and 45 °C', '54 °C and 78 °C'], 3, 'FSS Code chapter 9 gives 54 °C to 78 °C at a rate of rise below 1 °C per minute.'],
    ['Which cargo-ship protection method is an automatic sprinkler, fire detection and fire alarm system?', ['Method IC', 'Method IIC', 'Method IIIC', 'Method IVC'], 1, 'SOLAS II-2/7: method IIC is the automatic sprinkler, detection and alarm system.'],
    ['An addressable loop has a single wire break. What happens?', ['The whole loop goes dead', 'Only the panel buzzer works', 'The panel feeds from both ends, so every device still works and a fault is shown', 'All detectors go into fire alarm'], 2, 'A loop is fed from both ends – one break loses no devices but must be repaired before a second break.'],
    ['Where would you fit a heat detector rather than a smoke detector?', ['In a galley or laundry', 'In a cabin corridor', 'In a stairway', 'On the navigation bridge'], 0, 'Where smoke or steam is normal, smoke detectors give false alarms; heat detectors are used instead.'],
    ['What does a short-circuit isolator on a detector loop do?', ['Stops earth faults', 'Raises the loop voltage', 'Silences false alarms', 'Opens on a short so only the segment between two isolators is lost'], 3, 'Isolators either side of a short open, so the rest of the loop keeps working from both ends.']
  ],
  owsguide: [
    ['What is the maximum oil content of bilge water discharged from machinery spaces through the OWS?', ['100 ppm', '50 ppm', '15 ppm', '5 ppm'], 2, 'MARPOL Annex I Reg. 15: 15 ppm or less without dilution, through approved oil filtering equipment, with the ship en route.'],
    ['From which size must ships also have an alarm and automatic stopping device above 15 ppm (MARPOL Annex I Reg. 14)?', ['10 000 GT and above', '400 GT and above', '500 GT and above', 'All ships'], 0, 'Ships of 400 GT and above need oil filtering equipment; ships of 10 000 GT and above also need the alarm and automatic stop.'],
    ['What accuracy does MEPC.107(49) require of a 15 ppm bilge alarm?', ['±1 ppm', '±10 ppm', '±15 ppm', '±5 ppm'], 3, 'MEPC.107(49): accuracy within ±5 ppm.'],
    ['What must happen when clean water is used for cleaning or zeroing the 15 ppm bilge alarm?', ['Nothing', 'The alarm must activate (and the discharge stop)', 'The recorder must switch off', 'The reading must be frozen'], 1, 'The alarm is activated whenever clean water is used for cleaning or zeroing – so clean water cannot be used to fool the monitor.'],
    ['How long must the 15 ppm bilge alarm data be kept?', ['At least 18 months', '1 month', '1 year', 'Until the next voyage'], 0, 'Date, time, alarm status and separator operating status are stored for at least 18 months.'],
    ['Who may calibrate the 15 ppm bilge alarm, and how often at most?', ['The chief engineer, every year', 'Anyone, every 10 years', 'The maker or persons authorised by the maker, at intervals not exceeding 5 years (or the maker’s shorter term)', 'Only the flag State, every 2 years'], 2, 'MEPC.107(49) as amended by MEPC.285(70); alternatively the unit is replaced by a calibrated one.'],
    ['What does the automatic stopping device do on a 15 ppm alarm?', ['Stops the bilge pump only', 'Opens the overboard valve wider', 'Adds fresh water to dilute', 'Stops overboard discharge and recirculates the effluent to the bilge holding tank'], 3, 'The three-way valve switches to recirculation so oily water does not go overboard.'],
    ['Which can cause a false high oil reading?', ['A clean measuring cell', 'Air bubbles or solids in the sample', 'Correct sample flow', 'A valid calibration'], 1, 'The optical meter cannot fully tell oil from other particles – air, rust and solids can read as oil.']
  ],
  dcbasics: [
    ['A 24 V lamp is rated 48 W. What current does it draw?', ['0.5 A', '2 A', '4 A', '1152 A'], 1, 'I = P ÷ V = 48 ÷ 24 = 2 A.'],
    ['What is the total resistance of 4 Ω and 8 Ω in series?', ['12 Ω', '2.67 Ω', '32 Ω', '4 Ω'], 0, 'In series the resistances add: 4 + 8 = 12 Ω.'],
    ['What is the total resistance of two 12 Ω resistors in parallel?', ['24 Ω', '12 Ω', '144 Ω', '6 Ω'], 3, 'Two equal resistors in parallel give half: 12 × 12 ÷ (12 + 12) = 6 Ω.'],
    ['In a parallel circuit, what is the same for every branch?', ['The current', 'The resistance', 'The voltage', 'The power'], 2, 'Every branch is connected across the same two points, so each sees the full supply voltage.'],
    ['What does Kirchhoff’s current law say?', ['Currents into a node equal the currents out', 'Voltages around a loop add to zero current', 'Current is the same everywhere in a circuit', 'Resistance equals voltage times current'], 0, 'KCL: at any node, the sum of the currents in equals the sum of the currents out.'],
    ['The current through a loose terminal doubles. How much more heat is produced there?', ['The same', 'Two times', 'Half', 'Four times'], 3, 'Heat is I² × R: doubling the current gives four times the heat.'],
    ['Two 12 V, 100 Ah batteries are connected in series. What do you get?', ['12 V, 200 Ah', '24 V, 100 Ah', '24 V, 200 Ah', '12 V, 100 Ah'], 1, 'Series adds voltage; the capacity stays the same: 24 V, 100 Ah.'],
    ['When working out voltage drop on a two-wire DC circuit, which length do you use?', ['Only the supply conductor', 'Half the route length', 'Both conductors – out and back', 'Only the return conductor'], 2, 'The current flows out and back, so both conductors drop voltage.']
  ],
  acbasics: [
    ['A supply is 440 V RMS (sine wave). What is its peak value?', ['311 V', '440 V', 'About 622 V', '880 V'], 2, 'Peak = RMS × √2 = 440 × 1.414 ≈ 622 V.'],
    ['What is the period of a 60 Hz supply?', ['About 16.7 ms', '20 ms', '60 ms', '6 ms'], 0, 'T = 1/f = 1/60 s ≈ 16.7 ms (50 Hz gives 20 ms).'],
    ['In a pure inductor, how does the current relate to the voltage?', ['In phase', 'Leads by 90°', 'Leads by 45°', 'Lags by 90°'], 3, 'A coil opposes changes of current, so the current lags the voltage by 90°.'],
    ['What happens to inductive reactance XL when frequency rises?', ['It falls', 'It rises in proportion', 'It does not change', 'It becomes zero'], 1, 'XL = 2πfL – it rises in proportion to frequency.'],
    ['A load has R = 30 Ω and X = 40 Ω. What is its impedance?', ['70 Ω', '10 Ω', '50 Ω', '1200 Ω'], 2, 'Z = √(30² + 40²) = √2500 = 50 Ω.'],
    ['For the same load (R = 30 Ω, Z = 50 Ω), what is the power factor?', ['0.6', '0.8', '1.0', '0.75'], 0, 'cos φ = R ÷ Z = 30 ÷ 50 = 0.6.'],
    ['Why use a true-RMS meter on a VFD supply or UPS output?', ['It is cheaper', 'It measures peak voltage', 'Average-responding meters read wrongly on distorted waveforms', 'It filters out harmonics'], 2, 'Average-responding meters assume a pure sine; on distorted waves they can read well off (Fluke: up to 40 % low or 10 % high).'],
    ['What does a capacitor do to the current in an AC circuit?', ['Makes it lag by 90°', 'Makes it lead the voltage', 'Keeps it in phase', 'Stops it completely'], 1, 'A capacitor’s current leads its voltage by 90°.']
  ],
  threephase: [
    ['A star-connected system has 440 V between lines. What is the voltage across each winding?', ['440 V', 'About 254 V', '220 V', 'About 762 V'], 1, 'V phase = V line ÷ √3 = 440 ÷ 1.732 ≈ 254 V.'],
    ['How far apart are the three phases of a three-phase supply?', ['90°', '180°', '60°', '120°'], 3, 'Three windings set around the generator give three voltages one third of a cycle (120°) apart.'],
    ['What happens if two of the three supply phases to a motor are swapped?', ['The motor runs in reverse', 'The motor will not start', 'The motor runs at half speed', 'Nothing changes'], 0, 'Swapping any two phases reverses the phase sequence, so the rotating field and the motor reverse.'],
    ['In a delta connection, how does the line current relate to the winding (phase) current?', ['Equal', 'Line = phase ÷ √3', 'Line = √3 × phase', 'Line = 3 × phase'], 2, 'Each line current is the phasor difference of two winding currents: √3 × the winding current.'],
    ['A load takes 100 A per line at 440 V with cos φ 0.85. What is its real power?', ['About 37.4 kW', 'About 64.8 kW', 'About 76.2 kW', 'About 112 kW'], 1, 'P = √3 × 440 × 100 × 0.85 ≈ 64 800 W ≈ 64.8 kW (76.2 kVA is the apparent power).'],
    ['In a 4-wire star system with a perfectly balanced linear load, what is the neutral current?', ['Zero', 'Equal to one line current', '√3 × line current', '3 × line current'], 0, 'Balanced currents 120° apart add to zero, so the neutral carries nothing.'],
    ['A running three-phase motor loses one phase. What usually happens?', ['It stops at once', 'It speeds up', 'It reverses', 'It keeps running on two phases, draws more current and overheats'], 3, 'This is single-phasing: the motor keeps turning but overheats. A stopped motor will hum and not start.'],
    ['Star-delta starting reduces the starting line current to about what fraction of direct-on-line?', ['One half', 'One third', '1/√3', 'Two thirds'], 1, 'Each winding gets 1/√3 of the voltage in star, and star line current = winding current instead of √3 × it: (1/√3) ÷ √3 = 1/3.']
  ],
  pfbasics: [
    ['A load takes 400 kW at power factor 0.8. What is its apparent power?', ['320 kVA', '500 kVA', '480 kVA', '700 kVA'], 1, 'S = P ÷ PF = 400 ÷ 0.8 = 500 kVA.'],
    ['For the same load (400 kW, 500 kVA), what is the reactive power?', ['100 kvar', '200 kvar', '300 kvar', '900 kvar'], 2, 'Q = √(500² − 400²) = √90 000 = 300 kvar.'],
    ['Which part of the power does useful work and burns fuel?', ['kW (real power)', 'kvar (reactive power)', 'kVA (apparent power)', 'All three equally'], 0, 'Real power in kW does the work; kvar magnetises and flows back and forth.'],
    ['Induction motors on a ship give what kind of power factor?', ['Leading', 'Exactly 1.0', 'Zero', 'Lagging'], 3, 'Motors need magnetising current, which lags the voltage.'],
    ['How much capacitor kvar raises 400 kW from PF 0.80 to PF 0.95?', ['About 168 kvar', 'About 300 kvar', 'About 60 kvar', 'About 400 kvar'], 0, 'Qc = P (tan φ1 − tan φ2) = 400 × (0.75 − 0.329) ≈ 168 kvar.'],
    ['A generator is rated 1000 kVA at PF 0.8. What is its kW rating?', ['1000 kW', '1250 kW', '800 kW', '600 kW'], 2, 'kW = kVA × PF = 1000 × 0.8 = 800 kW.'],
    ['Two generators run in parallel. What shares the kvar between them?', ['The governors', 'The AVRs (excitation)', 'The PMS breaker logic', 'The shaft speed'], 1, 'Governors share kW through fuel; AVRs share kvar through excitation.'],
    ['Why are plain capacitor banks risky on a network with many VFDs?', ['They raise the kW load', 'They make the PF lagging', 'They stop the drives', 'They can resonate at harmonic frequencies'], 3, 'Capacitors and supply inductance can resonate near a harmonic, causing high currents and voltages. Capacitors also cannot correct the distortion part of PF.']
  ],
  magbasics: [
    ['What is the unit of magnetic flux density B?', ['Weber (Wb)', 'Henry (H)', 'Tesla (T)', 'Ampere-turn'], 2, 'B is in teslas: 1 T = 1 Wb/m². Flux Φ is in webers.'],
    ['A coil of 100 turns sees its flux change by 0.02 Wb in 0.1 s. What voltage is induced?', ['20 V', '2 V', '0.2 V', '200 V'], 0, 'e = N × ΔΦ ÷ Δt = 100 × 0.02 ÷ 0.1 = 20 V.'],
    ['Why does a transformer not work on steady DC?', ['DC is too low a voltage', 'Steady flux induces no voltage', 'The core saturates instantly on AC', 'DC has no RMS value'], 1, 'Faraday: only a changing flux induces a voltage.'],
    ['What is the synchronous speed of a 4-pole motor on 60 Hz?', ['3600 rpm', '1500 rpm', '1200 rpm', '1800 rpm'], 3, 'ns = 120 × f ÷ poles = 120 × 60 ÷ 4 = 1800 rpm.'],
    ['Which rule gives the direction of force on a current-carrying conductor (motor)?', ['Fleming’s left-hand rule', 'Fleming’s right-hand rule', 'Lenz’s law', 'Kirchhoff’s current law'], 0, 'Left hand for motors; right hand for generators (“g” in right and generator).'],
    ['A conductor 0.3 m long carries 50 A at right angles to a 0.8 T field. What is the force on it?', ['1.2 N', '12 N', '120 N', '0.48 N'], 1, 'F = B × I × L = 0.8 × 50 × 0.3 = 12 N.'],
    ['Why does an induction motor run slightly below synchronous speed?', ['Friction only', 'The supply frequency drops', 'The rotor needs slip so the field can induce rotor current', 'The poles are uneven'], 2, 'At synchronous speed the rotor bars would see no change of flux, so no current and no torque – the rotor must slip.'],
    ['What must you never do with a current transformer while primary current flows?', ['Short its secondary', 'Connect an ammeter', 'Earth one secondary terminal', 'Open-circuit its secondary'], 3, 'An open CT secondary can develop a dangerously high voltage. Short it before disconnecting the meter or relay.']
  ],
  elecbasics: [
    ['On the diode-test range, what does a good silicon diode read in the forward direction?', ['OL', 'About 0.5–0.8 V', '0.00 V', 'About 12 V'], 1, 'Fluke gives 0.5–0.8 V for common silicon diodes forward-biased; reverse it should read OL.'],
    ['A diode reads about the same low value in both directions. What is wrong?', ['It is shorted', 'It is good', 'It is open', 'The meter is on the wrong range'], 0, 'A shorted diode reads the same both ways; an open one reads OL both ways.'],
    ['A single-phase full-wave bridge on 60 Hz. What is the ripple frequency of its output?', ['60 Hz', '30 Hz', '360 Hz', '120 Hz'], 3, 'Both half-cycles are used, so there are two pulses per cycle: 2 × 60 = 120 Hz.'],
    ['What is the job of the freewheel diode across a DC relay coil?', ['To speed up pull-in', 'To give the coil current a path at switch-off and stop a voltage spike', 'To rectify AC to the coil', 'To protect against reverse polarity only'], 1, 'At switch-off the coil’s field keeps the current flowing; the diode lets it die away instead of making a spike.'],
    ['Roughly what DC link voltage does a loaded 6-pulse VFD on 440 V have?', ['≈ 311 V', '≈ 440 V', '≈ 594 V', '≈ 880 V'], 2, 'About 1.35 × line voltage when loaded: 1.35 × 440 ≈ 594 V (up to ≈ 622 V at no load).'],
    ['Which semiconductor switches the output stage of most VFDs?', ['IGBT', 'Zener diode', 'LED', 'Thermistor'], 0, 'IGBTs switch the DC link on and off with PWM to make the variable-frequency output.'],
    ['A 0–10 bar transmitter sends 12 mA on a 4–20 mA loop. What pressure is that?', ['6 bar', '7.5 bar', '4 bar', '5 bar'], 3, '(12 − 4) ÷ 16 × 10 = 5 bar.'],
    ['Why must you wait and measure before working inside a drive that has been isolated?', ['The fans keep turning', 'The DC link capacitors stay charged', 'The PLC may restart it', 'The heatsink is hot'], 1, 'DC link capacitors hold a dangerous charge after isolation. Wait the time on the label and measure the DC bus.']
  ],
  earthbasics: [
    ['In the system code “IT”, what does the first letter I mean?', ['Isolated: no live part earthed, or earthed only through a high impedance', 'Insulated cables are used', 'Indirect contact protection is fitted', 'Inductive earthing'], 0, 'First letter = the source: T means directly earthed, I means isolated (or high-impedance earthed).'],
    ['What happens on the FIRST earth fault on an insulated (IT) ship system?', ['The main breaker trips', 'All motors stop', 'Very little current flows; the supply keeps running and an alarm is given', 'The generator overspeeds'], 2, 'With no second earth path there is almost no fault current, so the IMD or earth lamps alarm and the supply continues.'],
    ['An IT system already has an earth fault on L3. A second earth fault appears on L1. What is the result?', ['Nothing – IT systems tolerate any number of faults', 'A phase-to-phase short circuit through the hull', 'Only the IMD alarm changes', 'The voltage drops by half'], 1, 'The hull joins the two faults: L1–hull–L3 is a short circuit and breakers trip.'],
    ['Earth lamps on a 440 V insulated system: L3 lamp is dark, L1 and L2 are bright. What does it mean?', ['L1 and L2 are earthed', 'All lamps have failed', 'The insulation is perfect', 'L3 has an earth fault'], 3, 'The lamp on the earthed line loses its voltage and goes dim; the other two get full line voltage and brighten.'],
    ['During a solid earth fault on one line of a 440 V IT system, what voltage do the healthy lines have to the hull?', ['About 440 V', 'About 254 V', '0 V', 'About 880 V'], 0, 'With one line at hull potential, the other two stand at the full line voltage to the hull (normally about 440 ÷ √3 ≈ 254 V).'],
    ['What happens on an earth fault in an earthed-neutral (TN) system?', ['An alarm only', 'The breaker or fuse trips because it is a short circuit to the earthed neutral', 'The frequency changes', 'Nothing until a second fault'], 1, 'In TN the fault current returns through the protective conductor to the earthed star point – a short circuit that the protection clears.'],
    ['Why is a motor frame bonded to the hull with a protective earth?', ['To improve the power factor', 'To reduce motor noise', 'To keep touch voltage low and let fault current flow in a conductor, not a person', 'To cool the motor'], 2, 'The PE gives fault current a low-resistance path, so the frame stays near hull potential and protection can operate.'],
    ['The rules allow insulation monitoring devices to use the hull if their circulating current does not exceed what?', ['300 mA', '3 A', '1 mA', '30 mA'], 3, 'UK and US rules list insulation monitoring devices with a circulating current of no more than 30 mA as an exception to the hull-return ban.']
  ],
  protbasics: [
    ['A C-type MCB trips instantly (magnetically) in which current range?', ['3–5 × In', '5–10 × In', '10–20 × In', '1.13–1.45 × In'], 1, 'IEC 60898-1: B 3–5, C 5–10, D 10–20 × In.'],
    ['For an IEC 60898-1 MCB, at what current must it trip within 1 hour?', ['1.45 × In', '1.13 × In', '2 × In', '5 × In'], 0, 'Conventional tripping current 1.45 × In; conventional non-tripping current 1.13 × In.'],
    ['Which part of a thermal-magnetic breaker deals with a long overload?', ['The arc chute', 'The magnetic coil', 'The bimetal', 'The under-voltage release'], 2, 'The bimetal heats and bends with sustained current – a time-delayed, inverse-time trip.'],
    ['What does discrimination (selectivity) mean?', ['All breakers trip together', 'The main breaker trips first', 'Breakers trip in alphabetical order', 'Only the device nearest the fault trips; the rest stay on'], 3, 'Upstream devices are graded higher and/or slower so the nearest one clears the fault.'],
    ['What is the purpose of preferential trips?', ['To shed non-essential loads so the generator breaker stays closed on overload', 'To trip essential services first', 'To start the emergency generator', 'To test breakers'], 0, 'Non-essential feeders are opened in timed stages to bring the load back within the generator rating.'],
    ['What does reverse power protection prevent?', ['Earth faults', 'A generator in parallel running as a motor and driving its engine', 'Overvoltage', 'Under-frequency'], 1, 'If an engine loses power, its generator draws power from the bus and motors; the relay trips it after a short delay.'],
    ['A breaker’s breaking capacity must be…', ['Equal to its rated current', 'Less than the load current', 'At least the largest prospective fault current at its location', 'Twice the motor starting current'], 2, 'If the fault current exceeds the breaking capacity the breaker may fail to clear it, often violently.'],
    ['A fuse has blown. What do you replace it with?', ['A larger rating so it does not blow again', 'A piece of wire', 'Any fuse that fits the holder', 'The same type, rating and breaking capacity – after finding the cause'], 3, 'Like-for-like keeps the protection and discrimination correct. Find the fault first.']
  ],
  waps: [
    ['How does the IMO classify a wind-assisted propulsion system in its EEDI guidance (MEPC.1/Circ.896)?', ['Category (C) – it generates electricity', 'Category (B-2) – it reduces propulsion power, full output only in limited conditions', 'Category (A) – it shifts the power curve', 'It is not covered'], 1, 'WAPS reduce propulsion power and do not generate electricity (Category B); full output only in suitable wind, so B-2 with an availability factor below 1.'],
    ['What makes a rotor sail produce thrust?', ['Wind pushing on its flat face', 'The Magnus effect: a spinning cylinder in a side wind gets a force at right angles to the wind', 'A propeller inside the rotor', 'Suction through holes in the skin'], 1, 'Air speeds up on one side of the spinning cylinder and slows on the other; the pressure difference gives a force at right angles to the wind.'],
    ['How is a Norsepower rotor driven?', ['Hydraulic motor from the steering gear', 'Electric motor on a variable-speed drive, 380–690 V 50/60 Hz', 'Directly by the wind, no power needed', 'From the main engine through a shaft'], 1, 'Norsepower lists an electric motor (80–175 kW by size in the 2025 brochure) fed by a 380–690 V, 50/60 Hz variable-speed drive.'],
    ['ABB says a rotor sail in favourable wind gives thrust worth about how much of the power it consumes?', ['About the same', 'Half', 'More than 10 times', 'Exactly 2 times'], 2, 'ABB: propulsive thrust equivalent to more than 10 times the propulsion shaft power it consumes, in favourable wind.'],
    ['In a bound4blue eSAIL, what does the suction fan do?', ['Spins the sail', 'Sucks air through a porous area so the airflow stays attached to the sail', 'Cools the drive', 'Blows air down to the deck'], 1, 'The fan (an axial compressor driven by an electric motor) draws air through the porous suction area, keeping the flow attached and giving high lift.'],
    ['What does a BAR WindWing do when the ship blacks out?', ['Locks at its last angle', 'Goes to passive feathered: zero lift, minimal drag, needing no power', 'Spins freely', 'Lowers itself to the deck'], 1, 'BAR’s fail-safe behaviour is passive feathered – zero lift and minimal drag, needing no power – used for blackout or control failure.'],
    ['Under DNV rules, when is the WAPS class notation needed?', ['Never – it is voluntary', 'It is mandatory when a WAPS is installed on an ocean-going ship', 'Only for passenger ships', 'Only for newbuildings'], 1, 'DNV: the additional class notation WAPS is mandatory when a WAPS is installed; WAPS-READY is voluntary for ships prepared for one.'],
    ['Why must a WAPS’s own power use be known for the EEDI?', ['It is not needed', 'The IMO guidance subtracts the power needed to run the WAPS from the wind power gained, and that consumption is measured', 'Only to size the emergency generator', 'For the radio licence'], 1, 'MEPC.1/Circ.896: the power demand for operating the WAPS is subtracted from the gained wind power, and must be measured.']],
  dieselbasics: [
    ["How often does a two-stroke diesel engine give a power stroke in each cylinder?",["Every two revolutions", "Every crankshaft revolution", "Every four revolutions", "Only at full load"], 1,"A two-stroke engine completes its cycle in one revolution; a four-stroke engine needs two revolutions."],
    ["In a two-stroke uniflow engine, where does the scavenge air enter the cylinder?",["Through inlet valves in the cylinder cover", "Through the fuel valves", "Through ports at the bottom of the liner", "Through the crankcase"], 2,"Air enters through scavenge ports at the bottom of the liner when the piston is near the bottom, and leaves through the exhaust valve in the cover – one direction, “uniflow”."],
    ["Why can a large two-stroke main engine drive the propeller without a gearbox?",["It is long-stroke and runs at low speed, close to the propeller’s best speed", "It always runs at 1500 r/min", "It has no crankshaft", "The turbocharger reduces the speed"], 0,"The crosshead design allows a long stroke and low speed, so the engine can be coupled directly to the propeller. Medium-speed four-stroke engines need a reduction gear."],
    ["What is the main job of the crosshead?",["To start the engine", "To cool the piston", "To drive the turbocharger", "To take the sideways force so the piston does not press on the liner"], 3,"The crosshead joins the piston rod to the connecting rod and takes the sideways force, which allows a long stroke."],
    ["What drives the turbocharger’s compressor?",["An electric motor at all loads", "The crankshaft through gears", "A turbine driven by the engine’s exhaust gas", "Starting air"], 2,"The exhaust gas drives a turbine on the same shaft as the compressor, which forces extra air into the cylinders."],
    ["On a MAN two-stroke engine, when do the electric auxiliary blowers run?",["Only at full load", "Before starting and whenever scavenge air pressure is too low, e.g. at low load", "Only during a blackout", "Never while the engine is running"], 1,"MAN project guides: the blowers start before the engine starts and start automatically when scavenge air pressure is low, as the turbocharger cannot supply enough air at low load."],
    ["A generator engine drives a 60 Hz alternator with 5 pole pairs. What speed must it run at?",["720 r/min", "600 r/min", "900 r/min", "1800 r/min"], 0,"n = 60 × f ÷ pole pairs = 60 × 60 ÷ 5 = 720 r/min."],
    ["An engine shows “start blocked”. Which is a typical electrical permissive to check first?",["Exhaust temperature too low", "Turbocharger speed too high", "Fuel tank too full", "Turning gear engaged, low LO pressure or control not on this station"], 3,"Start interlocks are commonly permissives such as turning gear engaged, low lube oil pressure or control station selection – the engine manuals list the exact ones."],
    ["An engine is called 6L23/30H. What do the letter L and the numbers 23/30 mean?",["Large engine, 23 to 30 bar", "Left-hand engine, 2,330 kW", "Low speed, built in 2330 hours", "In-line engine, bore about 23 cm and stroke 30 cm"], 3,"L = in-line, V = V engine. 23/30 is the bore and stroke in cm (really 225 mm × 300 mm). H = marine generator engine (Everllence)."],
    ["You must change the exhaust thermocouple of cylinder 2. What do you check first?",["Which end of the engine cylinder 1 is", "The colour of the alternator", "The fuel type", "The number of turbochargers"], 0,"Makers do not all count from the same end: on the Everllence L23/30H cylinder 1 is at the front end, on the 48/60CR it is at the coupling side."],
    ["In a common rail engine, what starts and ends the injection in each cylinder?",["The shape of the cam", "The governor turning the pump plunger", "An electronic signal from the control unit", "The exhaust gas pressure"], 2,"The rail always holds high pressure. The control unit starts and ends each injection electronically."]
  ],
  meremote: [
    ["How many locations may control the propulsion machinery remotely at the same time?", ["Two – bridge and ECR", "Only one, with an indicator at each location showing which", "Any number, the last command wins", "Three, by majority vote"], 1, "Remote control must be possible from only one location at a time, and each location shows which one is in control (UK reg. 72 / SOLAS II-1)."],
    ["Where may control be transferred between the bridge and the machinery spaces?", ["From the bridge only", "From any bridge wing", "Only from the machinery space or the main machinery control room", "From the local stand only"], 2, "The rules allow the transfer between the navigating bridge and the machinery spaces only from the machinery space or the main machinery control room."],
    ["What must happen if the remote control system fails?", ["The engine stops at once", "The engine goes to full ahead", "Nothing until the ETO resets it", "An alarm is given and the pre-set speed and direction are held until local control is in operation"], 3, "On failure an alarm must be given and the pre-set speed and direction of thrust maintained until local control is in operation."],
    ["The bridge emergency stop for the main engine must be…", ["independent of the normal control system", "part of the lever transmitter", "in the ECR only", "a software button on the IAS"], 0, "The emergency stopping device on the bridge must be independent of the controls otherwise required."],
    ["Why are automatic consecutive start attempts limited?", ["To save fuel", "To keep enough starting air for further attempts under local control", "To protect the telegraph", "To reduce exhaust smoke"], 1, "The number of failed automatic attempts is limited so there is still enough air pressure to start under local control."],
    ["With a fixed-pitch propeller, how does the ship go astern on a direct-drive two-stroke engine?", ["The pitch is reversed", "A reversing gearbox is engaged", "The engine is stopped and reversed", "The turbocharger is reversed"], 2, "MAN: with an FP propeller the engine must be stopped and reversed; electronically controlled engines mirror the valve timing for astern."],
    ["What is a barred speed range (BSR)?", ["The maximum engine speed", "The speed used for harbour manoeuvring", "The idle speed band", "A speed band with too high torsional vibration stress that must be passed quickly"], 3, "Where torsional vibration stress is too high a BSR is imposed; it must be passed rapidly – MAN: within seconds, not minutes."],
    ["Which indication must the bridge have for a fixed-pitch propeller?", ["Propeller speed and direction of rotation", "Exhaust temperature of each cylinder", "Lube oil purifier status", "Fuel tank levels"], 0, "Bridge indication of propeller speed and direction of rotation (FPP) or speed and pitch position (CPP) is required."]
  ],
  mesafety: [
    ["According to IACS UR M35, how are shutdown sensors arranged?", ["They share the alarm sensor", "A separate sensor is used for each shutdown (group 3)", "Only one sensor is used for the whole engine", "They are not needed on cross-head engines"], 1, "UR M35 groups sensors: group 1 common sensor for indication, alarm and slowdown; group 2 for standby pump start; group 3 a separate sensor for shutdown."],
    ["When should the propulsion engine be shut down automatically by the safety system?", ["For any alarm", "When the engineers do not answer in 5 minutes", "Only where serious damage, complete breakdown or explosion could follow", "Never – only manually"], 2, "Shutdown of the propulsion system shall only be automatically activated in cases that could lead to serious damage, complete breakdown or explosion."],
    ["What must happen before a main engine can be restarted after an automatic shutdown?", ["Nothing – it restarts automatically", "The alarm system must be switched off", "The ship must stop", "Normal conditions restored and a manual reset, e.g. lever through STOP"], 3, "UR M35: restarting only after manual reset, e.g. by passing the control lever through STOP; automatic restarting is not permissible."],
    ["What do the rules require of a shutdown override device?", ["It must preclude inadvertent operation and its use must be alarmed / indicated", "It must be in the engine room only", "It must reset itself after 10 minutes", "It may only be a software setting"], 0, "Override devices must be arranged to preclude inadvertent operation, give an alarm when operated (UR M35), and the override must be visibly indicated."],
    ["IACS UR M3: a separate overspeed protective device on a main engine (where required) limits the speed to…", ["5 % above rated", "10 % above rated", "15 % above rated", "20 % above rated"], 3, "The governor limits speed to 15 % above rated; the separate overspeed device to 20 % above rated, and it must be independent of the governor."],
    ["Why are safety contacts usually wired normally-closed (fail-safe)?", ["To save cable", "So a broken wire or lost supply is never seen as healthy", "Because NO contacts are not allowed on ships", "To reduce the current"], 1, "A closed loop with current flowing means healthy; a broken wire or loss of supply opens the loop and is seen as a trip or fault."],
    ["In a monitored loop with a series resistor and a resistor across the contact, what does zero current mean?", ["Healthy", "Trip", "Wire break", "Short circuit"], 2, "Healthy and trip both give a known current; zero current means the loop is broken. A very high current means a short circuit."],
    ["Which of these is listed in UR M35 Table 1 as a shutdown for cross-head engines?", ["Exhaust gas temperature high", "Scavenge air box temperature high", "Cylinder lubricator flow low", "Lube oil pressure to main and thrust bearings low"], 3, "Main and thrust bearing lube oil pressure low has alarm, slowdown, standby pump start and shutdown; exhaust temperature, scavenge fire and lubricator flow give alarm and slowdown."]
  ],
  mesensors: [
    ["What is the resistance of a Pt100 at 0 °C?", ["10 Ω", "100 Ω", "138.5 Ω", "1000 Ω"], 1, "A Pt100 is 100.00 Ω at 0 °C and about 138.51 Ω at 100 °C (IEC 60751)."],
    ["A Pt100 is connected 2-wire with 1.17 Ω in each lead. About how much too high will it read?", ["0 °C", "1 °C", "6 °C", "30 °C"], 2, "Both leads add 2.33 Ω; at about 0.385 Ω per °C this reads roughly 6 °C too high."],
    ["Why is 3-wire connection usually used for Pt100s on engines?", ["It is cheaper than 2-wire", "Equal lead resistances cancel in the input bridge", "It makes the sensor faster", "It doubles the signal"], 1, "The third lead puts one lead in each bridge arm, so equal lead resistances cancel; only the lead imbalance remains."],
    ["Which sensor type is normally used for exhaust gas temperature after each cylinder?", ["Pt100", "Thermistor (PTC)", "Strain gauge", "Thermocouple type K"], 3, "Exhaust gas is measured with type K (NiCr-Ni) thermocouples – e.g. Danfoss MBT 5111 / 5113, rated up to 800 °C."],
    ["A type K thermocouple is extended with plain copper cable from a 60 °C head to a 25 °C card. The reading will be…", ["correct", "too low", "too high", "zero"], 1, "Copper makes the head the cold junction; the card compensates only for 25 °C, so the reading is about 34 °C low at 400 °C."],
    ["A 4–20 mA pressure transmitter loop reads 2.5 mA. What does NAMUR NE 43 say?", ["Pressure is below zero", "Normal low pressure", "Failure – e.g. wire break or transmitter fault", "Over-range high pressure"], 2, "Below 3.6 mA (and above 21 mA) is a failure signal, not a measured value."],
    ["A pickup sees 150 teeth on the flywheel at 105 rpm. What is the pulse frequency?", ["262.5 Hz", "1575 Hz", "15.75 Hz", "105 Hz"], 0, "f = teeth × rpm ÷ 60 = 150 × 105 ÷ 60 = 262.5 Hz."],
    ["What happens to a magnetic pickup's output if the gap is too big?", ["It becomes a square wave", "The frequency doubles", "Nothing", "The voltage falls and the governor may lose the signal"], 3, "Output voltage falls as the gap grows; Woodward sets 0.25–1.02 mm and most of its controls need at least 1.5 V AC at the lowest speed."]
  ],
  meomd: [
    ['What creates the oil mist that can explode in a crankcase?', ['Normal oil splash from the crankshaft', 'Oil evaporating at a hot spot and condensing into a fine mist', 'Fuel leaking past the injectors', 'Water vapour from the cooling system'], 1, 'Wärtsilä: a hot spot evaporates lube oil, which condenses into an oil mist; ignition of that mist causes the explosion.'],
    ['IACS UR M67: the oil mist alarm set point must be at most …', ['5 % of the LEL (about 2.5 mg/l)', '50 % of the LEL', '50 mg/l', '10 % of the LEL (about 25 mg/l)'], 0, 'UR M67 6.4: alarm at not more than 5 % of the lower explosive limit, approximately 2.5 mg/l; the LEL is about 50 mg/l.'],
    ['A crankcase explosion relief valve must be fully open at a pressure not greater than …', ['0.02 bar', '2 bar', '0.2 bar (0.02 N/mm²)', '1 bar'], 2, 'IACS UR M9.6: fully open at not more than 0.02 N/mm² (0.2 bar).'],
    ['Why must the relief valve close again right after an explosion?', ['To keep oil pressure up', 'To stop air rushing into the crankcase, which could feed a second explosion', 'To protect the oil mist detector', 'To restart the engine faster'], 1, 'UR M9.4 requires quick-acting, self-closing valves to prevent the inrush of air after an explosion.'],
    ['For a medium-speed engine of 3000 kW, a high oil mist alarm must cause …', ['Alarm only', 'Alarm and slowdown', 'Nothing until 50 mg/l', 'Alarm and automatic shutdown'], 3, 'UR M10.8 and MSC.1/Circ.1345: medium- and high-speed engines of 2250 kW and above (or bore > 300 mm) – alarm and automatic shut-off; low-speed engines – alarm and slowdown.'],
    ['After an oil mist alarm and engine stop, the crankcase doors should be opened …', ['Immediately, to find the hot spot', 'Only after enough time for the engine to cool', 'Only while the engine turns on the turning gear', 'Never – the engine must go to a yard'], 1, 'UR M10.7: a warning notice requires that doors or sight holes are not opened before a reasonable time for cooling – opening early lets air onto the hot spot.'],
    ['What is a weak point of an OMD using sampling pipes to one central detector?', ['It cannot measure in mg/l', 'It needs no maintenance', 'Transport delay in the pipes and condensate that can block them', 'It cannot give a slowdown output'], 2, 'UR M67 6.7: the pipe delay is type tested for the longest and shortest pipes, and pipes must be laid so oil condensate cannot pool and block them; sequential sampling must be as fast as practicable (UR M10.20).'],
    ['Each relief valve must have a free area of at least …', ['45 cm², and together at least 115 cm² per m³ of crankcase volume', '115 cm² each', '10 cm² per cylinder', '45 cm² per m³ of crankcase volume'], 0, 'IACS UR M9.2 and M9.3: at least 45 cm² per valve; combined at least 115 cm² per m³ of crankcase gross volume.']
  ],
  meelec: [
    ['On an ME-C (camshaft-less) engine, what replaces the camshaft as the timing reference?', ['The governor', 'The crankshaft position sensors (tacho system)', 'The hydraulic power supply', 'The bridge telegraph'], 1, 'The ECS times injection and exhaust valves from the crankshaft position sensing system (MAN).'],
    ['Approximately what hydraulic pressure does the HPS of a current ME engine supply?', ['10 bar', '30 bar', '3000 bar', '300 bar'], 3, 'Everllence ME engine description: the hydraulic pressure is approximately 300 bar (early ME engines used about 200 bar servo oil).'],
    ['Before an ME engine with engine-driven HPS pumps starts, the hydraulic pressure comes from …', ['Electrically driven start-up pumps', 'The starting air system', 'The turbocharger', 'The fuel supply pumps'], 0, 'MAN: before start, electrically driven start-up pumps generate the pressure; after start the engine-driven pumps take over.'],
    ['What opens the fuel valve in the cylinder cover on an ME engine?', ['A solenoid in the valve', 'Control air', 'The high-pressure fuel from the fuel oil pressure booster', 'The exhaust valve actuator'], 2, 'Everllence: the fuel valves are opened by the high-pressure fuel created by the booster and closed by a spring.'],
    ['MAN design principle for the ME control system:', ['No single failure shall make the engine inoperative – essential computers have a hot stand-by', 'One central computer controls everything', 'The engine stops on any controller failure', 'Redundancy is only on the bridge panel'], 0, 'MAN paper: all essential computers are with a hot stand-by so that no single failure makes the engine inoperative.'],
    ['If one cylinder control unit (CCU) fails, …', ['the whole engine stops', 'only that cylinder is cut out and the engine keeps running', 'the engine changes to camshaft mode', 'the ECU takes over that cylinder directly'], 1, 'MAN project guide: there is one CCU per cylinder; a CCU failure cuts out only that cylinder.'],
    ['How is an ME-C engine reversed?', ['By shifting the camshaft', 'By a reversing gearbox', 'Electronically – changing the timing of injection, exhaust valves and starting valves', 'By reversing the hydraulic pumps'], 2, 'Everllence: reversing is performed electronically by changing the timing of fuel injection, exhaust valve activation and starting valves.'],
    ['Savannah Express (MAIB 2006): what started the chain of events?', ['A failed CCU', 'A network cable fault', 'Wrong fuel', 'Failed hydraulic pressure sensors that were believed to be for indication only'], 3, 'MAIB: three of four hydraulic pressure sensors had failed and were thought to be indication only; when the last failed the engine stopped.']
  ],
  mestart: [
    ['Which condition must block a remote or automatic main engine start (Canada Marine Machinery Regs Sch. VIII)?', ['Turning gear engaged', 'Auxiliary blowers stopped after start', 'Low sea water temperature', 'Bridge in control'], 0, 'Sch. VIII item 5: interlocks shall include turning gear engaged, low lubricating-oil pressure and, where applicable, shaft brake engaged.'],
    ['Why is the number of automatic start attempts limited?', ['To protect the starter motor', 'To keep enough starting air for further attempts under local control', 'To save fuel', 'Because class limits engine starts per day'], 1, 'UK reg. 72(2)(i): failed automatic and consecutive start attempts are limited to keep sufficient air pressure for further attempts under local control.'],
    ['The low starting air pressure alarm must be set …', ['at zero pressure', 'only in the engine room', 'at a level that still permits further starts, with alarm on the bridge and in the machinery space', 'above the safety valve setting'], 2, 'UK reg. 72(2)(j): alarm on the bridge and in the machinery space at a level that still permits main propulsion starting operations.'],
    ['When do the auxiliary blowers of a MAN two-stroke engine run?', ['Only above 90 % load', 'Only during astern running', 'Never while the engine runs', 'Before start and at low load when the turbocharger cannot supply enough scavenge air'], 3, 'MAN: blowers start before the engine starts and automatically at low load (about 30–40 % in the S26MC example), stopping again above about 40–50 %.'],
    ['Why are the blower start and stop points different?', ['To give hysteresis so the blowers do not hunt on and off', 'Because the motors are two-speed', 'To save starting air', 'It is a class rule that they differ by 50 %'], 0, 'A gap between start and stop points (hysteresis) stops repeated starting and stopping around one load or pressure.'],
    ['IACS UR M35: when a standby pump starts automatically …', ['the engine must stop', 'an alarm must be given', 'the duty pump restarts too', 'nothing is indicated'], 1, 'UR M35 35.4.1: a suitable alarm is activated at the starting of pumps for which automatic starting is required.'],
    ['On an ME-C engine the cylinder starting valves are controlled by …', ['a mechanical starting air distributor', 'the turning gear', 'one solenoid valve per cylinder, controlled by the cylinder control units', 'the auxiliary blowers'], 2, 'Everllence: one solenoid valve per cylinder, controlled by the CCUs; the starting valve is opened by control air and closed by a spring.'],
    ['A standby lube oil pump did not start when the duty pump tripped. A likely first check is …', ['the fuel index', 'the turbocharger speed', 'the scavenge air temperature', 'the standby pump selector (auto / manual) and the pressure sensor set point'], 3, 'A standby left in manual or a faulty pressure switch / set point are common reasons the auto-start fails (general practice).']
  ],
  medf: [
    ['In a four-stroke dual-fuel engine running in gas mode (Wärtsilä DF principle), how is the gas ignited?', ['By a spark plug in every cylinder', 'By the hot exhaust valve', 'By a small amount of liquid pilot fuel', 'By the glow of the turbocharger'], 2, 'The gas is mixed with the air before the inlet valves and the gas–air mixture is ignited by a small amount of liquid pilot fuel (Wärtsilä).'],
    ['What does “double block and bleed” mean in the IGF Code?', ['Two shut-off valves in series and a valve that vents the pipe between them', 'Two gas detectors voting together', 'A double-wall pipe with two fans', 'Two master valves, one on deck and one in the engine room'], 0, 'IGF 2.2.9: a set of two valves in series in a pipe and a third valve enabling pressure release from the pipe between those two valves.'],
    ['On loss of power or control air, how must the double block and bleed valves fail?', ['All three fail open', 'All three fail closed', 'They stay where they are', 'Block valves fail closed, bleed valve fails open'], 3, 'IGF 9.4.5: the two block valves are fail-to-close and the ventilation (bleed) valve is fail-to-open.'],
    ['Where must the master gas fuel valve be located?', ['On the engine, next to the injectors', 'Outside the machinery space containing the gas consumers', 'Inside the gas valve unit only', 'In the engine control room'], 1, 'IGF 9.4.2: the manual stop valve and the automatic master gas fuel valve are in the piping outside the machinery space containing gas consumers.'],
    ['IGF Code gas detection in a machinery space: at what level is the alarm, and when does the safety system act?', ['Alarm 10 % LEL, safety system 20 % LEL', 'Alarm 50 % LEL, safety system 100 % LEL', 'Alarm 20 % LEL, safety system 40 % LEL on two detectors', 'Alarm 40 % LEL, safety system 60 % LEL on one detector'], 2, 'IGF 15.8.6: audible and visible alarm at 20 % LEL; the safety system is activated at 40 % LEL at two detectors. (Ducts around gas pipes: 30 % / 60 %.)'],
    ['If the gas supply to a dual-fuel engine is shut off, what does the IGF Code require?', ['The engine stops and is restarted on oil', 'The engine continues on oil fuel without interruption', 'The engine runs at idle until gas returns', 'The bleed valve closes and gas is retried'], 1, 'IGF 10.3.2.1: in case of shutoff of the gas fuel supply, the engine shall be capable of continuous operation by oil fuel only without interruption.'],
    ['What ventilation does a ventilated double-wall gas pipe in a gas-safe machinery space need (IGF 9.6.1)?', ['Natural ventilation only', '6 air changes per hour', 'None, if the inner pipe is welded', 'At least 30 air changes per hour (10 with automatic nitrogen filling on gas detection)'], 3, 'IGF 9.6.1.2: mechanical underpressure ventilation of at least 30 air changes per hour, reducible to 10 if the duct is filled with nitrogen automatically on gas detection.'],
    ['After an automatic gas shut-off, when may the gas supply be opened again?', ['Only when the reason is found and the necessary precautions are taken', 'Immediately, after resetting the alarm', 'After a fixed wait of 10 minutes', 'Whenever the bridge asks for it'], 0, 'IGF 15.11.1: the fuel supply shall not be opened until the reason for the disconnection is ascertained and the necessary precautions taken.'],
  ],
  meemis: [
    ['What is the MARPOL Annex VI Tier III NOx limit for an engine rated below 130 rpm?', ['17.0 g/kWh', '14.4 g/kWh', '3.4 g/kWh', '9.8 g/kWh'], 2, 'Reg. 13.5.1.1: Tier III – 3.4 g/kWh when n is less than 130 rpm (Tier I 17.0, Tier II 14.4).'],
    ['Where does a Tier III engine have to meet the Tier III limit?', ['Inside a NOx emission control area', 'Everywhere at sea', 'Only in port', 'Only during sea trials'], 0, 'Reg. 13.5.1.2–.3: Tier III applies when operating in a NOx ECA; outside it the Tier II standard applies.'],
    ['What is the global fuel sulphur limit from 1 January 2020?', ['3.50 % m/m', '1.00 % m/m', '0.10 % m/m', '0.50 % m/m'], 3, 'Reg. 14.1.3: 0.50 % m/m on and after 1 January 2020. Inside a SOx ECA the limit is 0.10 % m/m (reg. 14.4.3).'],
    ['Which SO₂/CO₂ Emission Ratio shows a scrubber is equivalent to 0.10 % sulphur fuel?', ['21.7', '4.3', '43', '0.1'], 1, 'MEPC.340(77) Table 1: Emission Ratio 4.3 for 0.10 % m/m, 21.7 for 0.50 % m/m.'],
    ['What must the SCR Technical File state about exhaust temperature?', ['Nothing – the crew sets it', 'Only the maximum funnel temperature', 'The allowable maximum and minimum exhaust gas temperature at the SCR inlet', 'The cooling water temperature'], 2, 'IMO 2025 SCR Guidelines 3.2.5: inlet parameters including allowable exhaust gas temperature (maximum and minimum) at the inlet of the SCR chamber.'],
    ['What is “reductant slip” in an SCR system?', ['Excess reductant passing through unreacted', 'A leaking urea tank', 'The catalyst sliding in its frame', 'Exhaust bypassing the reactor'], 0, 'IMO 2025 SCR Guidelines 3.3: measures to prevent reductant slip avoid supplying an excessive amount of reductant to the system.'],
    ['A scrubber malfunction cannot be put right. Within what time should the ship change over to compliant fuel?', ['24 hours', 'At the next port', 'One hour at most', 'Only when the flag State asks'], 2, 'MEPC.1/Circ.883/Rev.1 para 6: change over to compliant fuel oil if the EGCS cannot be put back into a compliant condition within a maximum of one hour.'],
    ['How long must EGCS monitoring data be kept?', ['3 months', '12 months', '5 years', 'At least 18 months'], 3, 'MEPC.340(77) 7.4: data retained for not less than 18 months from the date of recording.'],
  ],
  metrouble: [
    ['Under NAMUR NE 43, what does a loop current of 3.6 mA or less mean?', ['Failure information – the measuring system has a fault', '0 % of the measuring range', 'A normal reading near zero', '50 % of the measuring range'], 0, 'NE 43: 0 to 3.6 mA (and 21 mA or more) is failure information; 3.8–20.5 mA is measurement information (Beckhoff, NAMUR basic information).'],
    ['What does 4 mA mean in a healthy 4–20 mA loop?', ['A broken wire', '0 % of the range – the “live zero”', 'A short circuit', 'Overrange'], 1, 'The 4 mA live zero lets the system tell a real zero value from a dead loop, which gives no current.'],
    ['Which range does NAMUR NE 43 treat as valid measurement information?', ['0–20 mA', '4–24 mA', '3.8–20.5 mA', '3.6–21 mA'], 2, 'NE 43: 3.8 mA < current < 20.5 mA is measurement information.'],
    ['A loop reads 22 mA. Under NE 43 this is…', ['A normal reading slightly above full scale', '50 % of range', 'A live zero', 'Failure information (21 mA or more)'], 3, 'NE 43: 21.0 mA or more is failure information – for example a short or a transmitter fault.'],
    ['Which exhaust gas alarms does IACS UR M35 list for each cylinder of a main engine?', ['High temperature and deviation from average', 'Low temperature only', 'No alarms – only indication', 'Pressure alarms only'], 0, 'UR M35 lists exhaust gas temperature after each cylinder: high, and deviation from average.'],
    ['One cylinder’s exhaust reading jumps to the end of the range while load, fuel index and other temperatures are unchanged. What should you check first?', ['The fuel injector', 'The thermocouple, its cable and terminals', 'The turbocharger', 'The governor'], 1, 'A sudden jump with no change in related values points to the measurement – check the sensor and signal path before acting on the engine (general practice).'],
    ['ISM Code 10.2 requires that a non-conformity is…', ['Ignored if it was fixed quickly', 'Reported only at the next dry-dock', 'Reported with its possible cause, with corrective action taken and records kept', 'Reported only to class'], 2, 'ISM Code 10.2 (MCA MSIS 02): non-conformities reported with possible cause, corrective action taken, records maintained.'],
    ['What does ISM Code 10.3 require for equipment whose sudden failure may cause a hazardous situation?', ['Nothing beyond normal maintenance', 'Replacement every year', 'A maker’s service visit each voyage', 'Specific reliability measures, including regular testing of stand-by arrangements'], 3, 'ISM Code 10.3: identify such equipment and promote its reliability, including regular testing of stand-by arrangements and systems not in continuous use.'],
  ],
  thrusterguide: [
    ["How is thrust varied on a CP (controllable pitch) thruster?", ["By varying the motor speed with a VFD", "The motor runs at constant speed and blade pitch is varied hydraulically", "By changing the azimuth angle of the unit only", "By switching the motor between star and delta"], 1, "On CP thrusters the motor runs at constant speed and pitch is changed hydraulically."],
    ["Which is a key disadvantage of a constant-speed CP thruster compared with FP on a VFD?", ["Slow response because pitch changes are limited by the drive", "Large harmonic distortion during normal running", "Significant losses at zero thrust because the motor runs at full speed", "It cannot be started without an active front end"], 2, "At zero pitch the CP motor still runs at full speed, giving significant zero-thrust losses."],
    ["What must be true before a CP thruster motor can start?", ["Pitch must be at zero (zero-pitch start interlock)", "Pitch must be set to full ahead for cooling flow", "The shaft brake must be applied during the start", "DP must already be in control of the thruster"], 0, "A zero-pitch start interlock requires pitch at zero before starting."],
    ["A thruster start request is refused. What is the most likely cause per the guide?", ["Water in oil alarm active", "Slip ring brushes worn", "Pitch feedback potentiometer fault", "Not enough available power or PMS blocking the start"], 3, "Start refusal is typically due to insufficient power, PMS blocking or wrong control location."],
    ["Why are PM thruster motors a particular hazard during maintenance?", ["They store energy in the DC link permanently", "They generate voltage whenever the propeller turns, e.g. by windmilling", "They cannot be isolated at the main breaker", "Their bearings are always insulated from earth"], 1, "A windmilling propeller can drive a PM motor as a generator, producing voltage."],
    ["What should be done before resetting a drive after a thruster trip?", ["Change the trip settings to avoid a repeat", "Power down the drive to clear the memory", "Save the alarm history and drive fault log", "Bypass the PMS permission to restart quickly"], 2, "The guide says to record the alarm history and fault log before resetting."],
    ["What is the purpose of the seal header (gravity) tank on a thruster?", ["Store hydraulic oil for the pitch system", "Supply cooling water to the VFD", "Provide lube oil to the steering motors", "Keep seal oil pressure above sea pressure"], 3, "The header tank keeps seal oil pressure above sea pressure to keep water out."],
    ["What usually happens when a thruster shows an azimuth or pitch follow-up error in DP?", ["The DP system may deselect the thruster", "The main breaker trips instantly", "The thruster goes to full thrust", "The PMS starts a standby generator"], 0, "Follow-up errors raise an alarm and DP may deselect the thruster."]
  ],
  jackingguide: [
    ["What is Rack Phase Difference (RPD)?", ["The speed difference between legs during jack-up", "The difference in vertical position between the racks of the chords of one leg", "The phase angle between motor current and voltage", "The difference between preload and storm leg load"], 1, "RPD is the vertical position difference between chord racks of one leg, indicating leg bending."],
    ["Why are jacking motors run in closed-loop vector / torque control?", ["To give full torque at zero speed so the load is held before the brake opens", "To allow the motors to run without encoders", "To reduce harmonics on the main switchboard", "To let the motors run above rated speed"], 0, "Full torque at zero speed is essential to hold the load before brake release."],
    ["What happens to the jacking motors during jack down?", ["They draw maximum current from the switchboard", "They are disconnected and only brakes are used", "They act as generators and feed energy back into the DC bus", "They run at constant speed with no load"], 2, "When lowering, motors regenerate energy into the DC bus."],
    ["A DC bus overvoltage trip occurs during jack down. What is a likely cause?", ["Worn brake linings on one motor", "Low hydraulic oil level in the HPU", "An encoder cable fault on a single chord", "Brake chopper or resistor failure"], 3, "Without a working chopper/resistor, regenerated energy raises the DC bus voltage and trips the drive."],
    ["Why is preload done with the hull at minimum air gap?", ["To reduce the electrical load on the generators", "So a punch-through lets the hull settle in the water and limits damage", "Because the jacking motors cannot lift the hull higher during preload", "To allow the raw water pumps to stay submerged"], 1, "Minimum air gap means the hull settles into the water if a leg punches through."],
    ["What does a spring-applied jacking motor brake do on loss of power or E-stop?", ["Releases so the leg can move freely", "Holds only if the drive keeps torque applied", "Applies automatically – all brakes are fail-safe", "Switches to hydraulic release mode"], 2, "Brakes are fail-safe spring-applied, so power loss or E-stop applies all brakes."],
    ["How is a static brake holding test typically performed?", ["The drive applies a defined torque against the closed brake and checks for encoder movement", "The brake is released and the motor speed is measured", "The brake coil resistance is measured with a multimeter", "The leg is jacked at full speed and stopped by E-stop"], 0, "The drive applies torque against the closed brake; encoder movement indicates slip."],
    ["Which lesson does the guide give about jack-house electrical faults?", ["Most faults start with overloading of the gearboxes", "Most faults are caused by PLC software errors", "Most faults are caused by wrong drive parameters", "Keep the jack-house dry and heated – most faults start with moisture"], 3, "The guide states most electrical faults start with moisture, so keep the jack-house dry and heated."]
  ],
  rawwater: [
    ["Why are raw water pumps needed when a jack-up is elevated?", ["Sea chests are in the air and a surface pump cannot lift water that high", "Sea chest pumps are not allowed by class when elevated", "The hull pumps are needed for preload only", "Elevated units must use fresh water for cooling"], 0, "Once elevated, sea chests are out of the water and suction lift is far too great."],
    ["How is a submersible pump motor cooled?", ["By a separate fresh water cooling jacket", "By forced air from a deck fan through the riser", "By the water flowing past it, often needing a minimum velocity", "By oil circulation from the deck HPU"], 2, "Submersible motors are cooled by water flowing past them; makers often require minimum flow."],
    ["Why is star-delta starting not normally used for submersible motors?", ["It causes too much water hammer in the riser", "Most submersible motors have only three leads brought up", "Class rules forbid it for fire pumps", "It cannot be combined with a non-return valve"], 1, "Star-delta needs six leads, but most submersible motors have three."],
    ["A submersible pump trips on underload / dry-run. What should be checked first?", ["Phase rotation at the starter", "Overload relay setting against the nameplate", "VFD output filter condition", "Water level against air gap, strainer DP and discharge valves"], 3, "Underload typically means loss of water: low level, blocked intake or closed discharge."],
    ["How should IR readings of submersible motors be evaluated?", ["Compare trends under similar conditions rather than single values", "Accept any reading above 1 megohm as good", "Compare only with the factory test value", "Measure only with the motor running"], 0, "Readings vary with cable length and temperature, so trends under similar conditions are used."],
    ["What do ESD cause-and-effect matrices normally do with fire pumps?", ["Trip all fire pumps immediately", "Fire pumps are normally not tripped by ESD", "Start the emergency fire pump only", "Switch fire pumps to local control"], 1, "Fire pumps are normally not tripped by ESD; other raw water pumps may be."],
    ["Which gas hazard is specific to electro-chlorination (MGPS) in caissons?", ["Carbon monoxide from the rectifier", "Methane from the sea water intake", "Hydrogen produced by the electrolysis cell", "Nitrogen from accumulator precharge"], 2, "Electro-chlorination produces hydrogen, needing degassing and ventilation interlocks."],
    ["IR is falling on a submersible pump. How do you find whether the cable or motor is faulty?", ["Run the pump and watch the IMD reading", "Increase the test voltage until breakdown", "Measure winding resistance at the starter only", "Split test at the junction box, cable and motor separately"], 3, "Separating motor and cable at a junction box shows which part is faulty."]
  ],
  jetting: [
    ["What is the main purpose of a jack-up leg jetting system?", ["To help pull legs out of soft, sticky seabed by breaking suction", "To increase leg penetration during preload", "To cool the spud-can during jacking", "To supply fire water to the legs"], 0, "Jetting mainly assists leg extraction by relieving suction under the spud-can."],
    ["What do the bottom nozzles on the spud-can mainly do?", ["Loosen soil lying on top of the can", "Flush the leg piping after use", "Break suction under the can", "Measure soil pressure"], 2, "Bottom nozzles break suction; top nozzles loosen soil on top of the can."],
    ["Why are check valves essential in the jetting lines?", ["They limit jetting pressure at the nozzles", "They stop mud and soil entering the pipe when jetting is off", "They allow reverse flushing from the seabed", "They balance flow between the legs"], 1, "Check valves prevent soil ingress; a mud-filled leg line is hard to clear."],
    ["What provides the main pull-out force during leg extraction?", ["The jetting pump pressure", "The jacking motor brakes", "The preload ballast water", "Hull buoyancy"], 3, "The hull is jacked down to achieve buoyancy, which provides the main pull-out force."],
    ["Jetting shows high pressure but low flow. What is a likely cause?", ["Worn pump impeller", "Air in the suction line", "Blocked nozzles or a closed leg valve", "Open relief or bypass valve"], 2, "High pressure with low flow points to a restriction such as blocked nozzles or a closed valve."],
    ["What margin does the guide suggest keeping on online generator capacity during extraction?", ["About 5 % typical", "Around 15–20 % typical", "About 40 % typical", "No margin is needed with PMS"], 1, "The simple load check keeps a margin of often around 15–20 %."],
    ["How should large jetting and jacking motors be started?", ["One at a time, letting voltage and frequency recover", "All together to shorten the extraction window", "Relying on load-dependent generator start", "Only via DOL to get full torque quickly"], 0, "Start generators first and start large motors one at a time."],
    ["Is jetting normally done during preload?", ["Yes, it always speeds up preload", "Yes, to prevent punch-through", "Only on hard sand or rock sites", "Normally not – it could cause uncontrolled penetration"], 3, "Reducing soil strength under a loaded can could cause uncontrolled penetration."]
  ],
  craneguide: [
    ["At what levels does a typical LMI / SLI warn and cut out?", ["About 90 % warning and cut-out at 100 %", "About 75 % warning and cut-out at 90 %", "About 100 % warning and cut-out at 110 %", "About 50 % warning and cut-out at 80 %"], 0, "The guide states warning at about 90 % and cut-out of moment-increasing motions at 100 %."],
    ["What is the function of MOPS?", ["Automatic release of the hoist under gross overload", "Operator-initiated release of the load in an emergency, e.g. hook snagged", "Monitoring of boom angle limits", "Stopping the hoist before the hook hits the boom tip"], 1, "MOPS lets the operator release the load, e.g. when snagged on a supply vessel."],
    ["What does the rig saver (air-intake shut-off valve) on a diesel crane do?", ["Reduces engine speed under high load", "Prevents exhaust sparks in hazardous areas", "Closes on overspeed or gas detection to stop a runaway engine", "Shuts off fuel when oil pressure is low"], 2, "It closes the air intake so the engine cannot run away on gas."],
    ["An earth fault appears whenever the crane slews. What is a likely cause?", ["Wrong star-delta timer setting", "LMI angle sensor drift", "Pump destroke valve fault", "Slip ring contamination or moisture"], 3, "Slip ring carbon dust and moisture commonly cause earth faults during slewing."],
    ["An all-electric crane with AFE regenerates while the ship load is low. What may happen?", ["Generators may see reverse power", "Brake resistors overheat", "Slip rings lose contact", "The LMI cuts out"], 0, "AFE returns energy to the switchboard, so generators may see reverse power at low load."],
    ["How are hydraulic crane brakes normally designed?", ["Hydraulically applied, spring released", "Spring-applied, hydraulically released (fail-safe)", "Electrically applied and released", "Applied only by the operator joystick"], 1, "Brakes apply on loss of pressure, making them fail-safe."],
    ["An HPU motor trips on start. Which check is relevant?", ["Wire rope wear", "Anemometer calibration", "Pump destroke valve and starter timing", "Radio remote battery"], 2, "Pumps not unloaded or wrong star-delta timing cause start trips."],
    ["What is the typical periodic load test interval for cranes per the guide?", ["Every year", "Every 2 years", "Every 10 years", "Every 5 years"], 3, "The typical periodic re-test interval is 5 years, plus after major repair or modification."]
  ]
});
window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, {
  pumps: [
    ["Why must a positive displacement pump have a relief valve?", ["Against a closed valve it builds pressure until something breaks", "It prevents the pump from losing its prime at start", "It limits the starting current of the motor", "It stops cavitation at the impeller eye"], 0, "A PD pump moves a fixed volume per revolution, so a closed discharge raises pressure without limit."],
    ["For a centrifugal pump, when is the motor load highest?", ["Running against a closed discharge valve", "At maximum flow and low head, such as a broken pipe", "At minimum speed on a VFD", "During priming with the suction closed"], 1, "Centrifugal pump power rises with flow, so the highest load is at maximum flow and low head."],
    ["Using the affinity laws, what is the ideal shaft power of a centrifugal pump at 80 % speed?", ["About 80 %", "About 64 %", "About 51 %", "About 40 %"], 2, "Power varies with speed cubed: 0.8 cubed is about 0.51."],
    ["A pump makes a gravel-like noise and its current is unstable and lower than normal. What is the most likely cause?", ["Wrong overload relay setting", "Single phasing of the motor", "Misaligned coupling", "Cavitation from low suction pressure"], 3, "Cavitation gives a gravel sound and fluctuating, lower current, often from blocked suction or low tank level."],
    ["After a motor replacement a centrifugal pump gives low pressure. What should be checked first?", ["The direction of rotation", "The anti-condensation heater", "The thermistor relay setting", "The VFD skip frequencies"], 0, "A centrifugal pump running backwards still gives some pressure, which can mislead for weeks."],
    ["What is the typical starting current of a DOL-started pump motor?", ["About 1/3 of rated current", "Roughly 5 to 8 times rated current", "Close to rated current", "About 2 to 4 times rated current"], 1, "DOL starting draws roughly 5 to 8 times rated current."],
    ["How should a standby pump started alarm be treated?", ["Acknowledge it, since the standby is doing its job", "Swap duty and standby and reset the alarm", "As a fault until the cause is known", "Raise the pressure switch set-point"], 2, "The cause of the standby start must be investigated, not just acknowledged."],
    ["Why are essential pumps restarted sequentially after a blackout?", ["To give the operator time to select duty and standby", "To let the pumps prime one after another", "To allow the IAS to reload its parameters", "So the generators are not overloaded by simultaneous starts"], 3, "Restart groups with delays prevent all motors starting together on the restored generators."]
  ],
  valves: [
    ["What happens to a standard electric valve actuator on loss of power?", ["The valve fails closed by spring", "The valve stays where it is, held by the self-locking worm gear", "The valve fails open by battery back-up", "The valve moves to mid position"], 1, "The standard electric actuator is fail-as-is because its worm gear is self-locking."],
    ["What is the most common type of remote-controlled valve in ballast and sea water systems?", ["Butterfly valve", "Gate valve", "Globe valve", "Ball valve"], 0, "The butterfly valve is quarter-turn, compact, low torque and the most common remote valve."],
    ["In a central HPU system, what stores energy for valve operation if the pumps stop?", ["The solenoid valve cabinet", "The relief valve", "The nitrogen pre-charged accumulators", "The hydraulic oil tank"], 2, "Accumulators store energy for valve operation and reduce pump starts."],
    ["All hydraulic valves on a ship become slow at the same time. Which is a likely cause?", ["A burnt solenoid coil on one valve", "A maladjusted limit switch", "Phase rotation reversed on one actuator", "Low HPU pressure or lost accumulator pre-charge"], 3, "A common fault affecting all valves points to the HPU, its pumps, oil level or accumulators."],
    ["What fail mode is typical for a fuel tank outlet valve?", ["Fail open", "Fail last position", "Fail closed", "Fail to mid travel"], 2, "Fuel tank outlets are fail closed to prevent fuel release on failure."],
    ["The mimic shows both open and closed limit signals on a deck valve. What is a likely cause?", ["Wrong torque switch setting", "Low instrument air pressure", "Accumulator pre-charge lost", "Short circuit or water ingress in a junction box"], 3, "Both or neither signals usually indicate a cable short, water ingress or a failed sensor."],
    ["What is the most common cause of trouble with pneumatic valve actuators?", ["Poor instrument air quality with water, oil or rust", "Wrong phase rotation", "Worn worm gear", "Low HPU oil level"], 0, "Contaminated instrument air causes sticky solenoid valves and positioners."],
    ["Why should stroke times of remote valves be recorded?", ["Class requires a fixed stroke time for every valve", "A slowly increasing stroke time warns of valve or actuator problems", "They are used to set the overload relay", "They determine the fail-safe mode"], 1, "Trending stroke times gives early warning of developing faults."]
  ],
  aircomp: [
    ["What is the typical pressure of a starting air system?", ["About 7 to 8 bar", "About 1.4 bar", "About 25 to 30 bar", "About 100 to 160 bar"], 2, "Starting air is typically 25 to 30 bar, with some smaller engines lower."],
    ["Why does a starting air compressor start with its drain or unloader valves open?", ["So it starts unloaded and the motor can accelerate", "To pre-heat the cylinders", "To check the safety valve setting", "To fill the intercooler with water"], 0, "Unloaded start prevents motor overload and failure to accelerate, especially with star-delta."],
    ["What typical pressure dew point does a refrigerant dryer achieve?", ["About -40 °C", "About -20 °C", "About +20 °C", "About +3 °C"], 3, "A refrigerant dryer cools the air to a pressure dew point of about +3 °C."],
    ["A compressor stage safety valve keeps lifting. What is the correct action?", ["Raise the safety valve setting", "Compare stage pressures and overhaul the valves of the next stage", "Bridge the high temperature trip", "Increase the overload relay setting"], 1, "Lifting indicates a leaking valve in the next stage or a blocked cooler; never adjust the safety valve to stop it."],
    ["In lead / lag control, when does the lag compressor start?", ["At the same pressure as the lead compressor", "Only after a blackout", "At a lower pressure if the lead cannot keep up", "When the lead compressor reaches its stop pressure"], 2, "The lag starts at a lower set point when the lead alone cannot maintain pressure."],
    ["Why is the low lube oil pressure trip bypassed for the first seconds after start?", ["Oil pressure needs time to build up after the compressor starts", "To allow the unloaders to close", "To test the trip each time", "To reduce motor starting current"], 0, "The trip has a start time delay because oil pressure builds after starting."],
    ["What must never replace a fusible plug in the compressor delivery line?", ["A plug of the same melting point", "A plug approved by the maker", "A new fusible plug from spares", "A solid plug"], 3, "The fusible plug protects against fire and explosion and must never be replaced by a solid plug."],
    ["Water is found in the control air lines. Which is the most likely cause?", ["High motor current", "Failed auto drains or dryer fault", "Wrong star-delta timer", "Low lube oil level"], 1, "Failed auto drains, a dryer fault or a fouled aftercooler let water into the air lines."]
  ],
  eship: [
    ['What is the main power source on a fully electric (battery-electric) ship?', ['Diesel generators', 'The batteries, recharged from shore', 'A shaft generator', 'Solar panels'], 1, 'Battery-electric ships sail on batteries and recharge from shore at each call.'],
    ['How does an all-electric ship get redundancy without generators?', ['It does not need any', 'Split battery rooms and bus sections', 'A larger single battery', 'Running at slow speed'], 1, 'E.g. Yara Birkeland has eight separate battery rooms (Leclanché); Ellen has two rooms of 10 strings each.'],
    ['Why were batteries also installed on the piers for MF Ampere?', ['For lighting', 'The local grid was weak – the pier battery buffers the fast ship charge', 'As spare ship batteries', 'For the cars'], 1, 'Norled / Siemens: battery buffers on both berths because of limited grid capacity.'],
    ['Above about what power does automatic plug-in charging become necessary (Cavotec)?', ['10 kW', '100 kW', 'About 1 MW', 'About 100 MW'], 2, 'Cavotec: automatic plug-in for frequent calls, short turnarounds or power typically above 1 MW. Manual LV plugs: up to about 600 A / 450 kW (ABB).'],
    ['How does an automatic charging arm find the ship’s socket?', ['The crew guides it by hand', 'Laser and other sensors guide the connector to a hatch in the ship’s side', 'GPS only', 'It does not – the ship moves to the plug'], 1, 'Cavotec: laser guidance after the mooring-secure signal; PowerAdapt adds ultrasonic/radio, RFID and inclination sensors.'],
    ['What must the energy plan for each trip keep?', ['Nothing – use all the battery', 'A reserve for weather, delays, cold and a failed charge', 'Exactly 50 % at all times', '100 % at arrival'], 1, 'Deltamarin: extra capacity for charging problems, cold, heating and Safe Return to Port; the reserve comes from the approved design.'],
    ['On a high-voltage shore connection (IEC/IEEE 80005-1), what happens when the safety loop opens?', ['Only an alarm', 'Ship and shore breakers open automatically', 'Charging continues at half power', 'The plug locks'], 1, 'IEC/IEEE 80005-1 (HV shore supply): opening the safety loop opens both breakers within 200 ms. Battery charging systems are not standardised the same way – their interlocks follow the approved design.'],
    ['Which is the largest battery-electric ship listed in this guide?', ['MF Ampere', 'Ellen', 'Yara Birkeland', 'China Zorrilla (> 40 MWh)'], 3, 'Incat’s 130 m China Zorrilla carries more than 40 MWh of batteries.']
  ],
  fuelcell: [
    ['In a PEM fuel cell, what passes through the membrane?', ['Electrons', 'Protons (H⁺)', 'Oxygen', 'Water'], 1, 'US DOE: the membrane conducts only positive ions and blocks electrons, which go round through the external circuit.'],
    ['About what voltage does one fuel cell give in practice?', ['0.7–0.9 V', '12 V', '24 V', '230 V'], 0, 'NIST: about 0.7–0.9 V in practice (1.2 V theoretical) – so cells are stacked in series.'],
    ['Which fuel cell type works below about 120 °C and is the most used on ships so far?', ['SOFC', 'MCFC', 'PEM', 'PAFC'], 2, 'DOE chart: PEM < 120 °C; EMSA study gave PEM the highest score; Hydra and Sea Change use PEM.'],
    ['Why is a battery usually fitted with PEM fuel cells on a ship?', ['To store hydrogen', 'The fuel cell starts and follows load changes slowly', 'To cool the stack', 'Class forbids fuel cells alone'], 1, 'Aalborg University / TU Delft: PEM can take up to 30 min to start and responds slowly; the battery covers transients.'],
    ['What makes DC fault protection harder than AC?', ['DC current is always small', 'DC fault current rises very fast and has no natural current zero', 'DC cannot be fused', 'DC has no short circuits'], 1, 'Birmingham/SINTEF study: fast rise and no zero crossing make AC methods inadequate.'],
    ['Under MSC.1/Circ.1647, at what gas concentration must the fuel cell power system shut down?', ['10 % LEL', '20 % LEL', '40 % LEL', '100 % LEL'], 2, 'Circ.1647 5.6.1.2: 40 % LEL – shutdown, ignition sources off, valves isolate the leak. 20 % LEL gives an alarm (5.6.1.1).'],
    ['How must fuel cell space ventilation be proven to work?', ['Fan motor running signal', 'Flow and space pressure detection', 'A smoke test once a year', 'Crew check by hand'], 1, 'Circ.1647 5.3: ventilation flow and pressure detection; a fan motor running signal alone is not enough.'],
    ['How is a fuel cell space classified under MSC.1/Circ.1647?', ['Non-hazardous', 'Zone 1', 'Zone 2', 'Zone 0'], 1, 'Circ.1647 2.1.1.3 and 4.2.3.5: fuel cell spaces are Zone 1; all electrical equipment certified for Zone 1.']
  ],
  mass: [
    ['In the 2021 IMO scoping exercise (MSC.1/Circ.1638), which degree of autonomy is a remotely controlled ship WITHOUT seafarers on board?', ['Degree One', 'Degree Two', 'Degree Three', 'Degree Four'], 2, 'MSC.1/Circ.1638 3.4: Degree Three – remotely controlled ship without seafarers on board. The MASS Code itself uses modes of operation, ConOps and OE, not degrees.'],
    ['What is the status of the MASS Code adopted in May 2026 (MSC.595(111))?', ['Mandatory under SOLAS from 2026', 'Non-mandatory, with a mandatory code planned later', 'Withdrawn', 'Only for fishing vessels'], 1, 'IMO: non-mandatory, effective 1 July 2026; mandatory code expected to be adopted by 1 July 2030, entry into force 1 January 2032.'],
    ['Under the MASS Code, who is responsible for a MASS?', ['The ROC company only', 'A human master, regardless of the mode of operation', 'The autonomy software', 'The flag state'], 1, 'MASS Code 8.7.3.'],
    ['What must connectivity between MASS and ROC withstand?', ['Nothing – it may drop', 'A single failure, staying at capacity', 'Only planned outages', 'Loss of both links'], 1, 'MASS Code 17.2.5: connectivity should be maintained at capacity in the case of a single failure.'],
    ['What happens when a MASS cannot stay within its Operational Envelope?', ['It continues normally', 'It enters a predefined fallback state', 'It switches off all systems', 'It waits for the next port'], 1, 'MASS Code 4.12 and 8.4.1.'],
    ['When link capacity drops, what does the MASS Code require for data?', ['All data is dropped', 'Higher-priority data prevails, per a predefined scheme in the ConOps', 'Video always goes first', 'Data is sent by email'], 1, 'MASS Code 17.2.7.'],
    ['Can control of a MASS be exercised from two locations at the same time?', ['Yes, for redundancy', 'No – and the present control location must be shown on board and in the ROC', 'Only in port', 'Only for Degree Four'], 1, 'MASS Code 18.2.5 EP1 .3 and .4.'],
    ['How long should MASS data logs be stored at minimum?', ['24 hours', '7 days', '30 days', '1 year'], 2, 'MASS Code 9.10.2: not less than 30 days.']
  ],
  shiplift: [
    ['Under the UK Lifts Regulations principle, when may the car start moving?', ['When the car door is closed', 'Only when all landing doors are shut and locked', 'When the call button is pressed', 'When the brake is released'], 1, 'Lifts Regs 2016 Sch.1 3(6): an interlock prevents starting unless all landing doors are shut and locked.'],
    ['What must the device that prevents free fall of the car be independent of?', ['The controller', 'The means of suspension (ropes)', 'The landing doors', 'The emergency light'], 1, 'Land-lift principle – Lifts Regs Sch.1 4(4): the free-fall device (safety gear) is independent of the means of suspension.'],
    ['How are lift movements made dependent on safety devices?', ['By software only', 'Through electrical safety devices in a separate electrical safety circuit', 'By the drive’s speed reference', 'By the car light'], 1, 'Land-lift principle – Lifts Regs Sch.1 2(17)(c): movements depend on electrical safety devices in a separate safety circuit – the safety chain.'],
    ['Under the land-lift principle (Lifts Regs Sch.1), which must keep working without the normal power supply?', ['Car air-conditioning', 'Two-way communication and car emergency lighting', 'Hall lanterns', 'Door motor'], 1, 'Land-lift principle – Lifts Regs Sch.1 5(5), 5(8), 5(9).'],
    ['Under EU passenger ship rules, who approves ship lift drawings and maintenance instructions?', ['The lift maker only', 'The flag state Administration', 'The port authority', 'The master'], 1, 'Directive 2009/45/EC, II-1 Part C, 16: approved by the flag state, which inspects the plant and issues a certificate kept on board.'],
    ['On UK ships, how often must lifting equipment for lifting persons be thoroughly examined (without an examination scheme)?', ['Every 3 months', 'At least every 6 months', 'Every 12 months', 'Every 5 years'], 1, 'MS & FV (LOLER) Regulations 2006 reg.12(2)(a)(i).'],
    ['What is the first thing to do before working in a lift shaft or pit?', ['Switch the lift to inspection and go in', 'Isolate and lock off the main switch and prove the lift cannot move', 'Tell the bridge', 'Open all landing doors'], 1, 'AMSA Marine Notice 1/2020: crew were killed when lifts moved during maintenance without isolation lock-out.'],
    ['Can a ship’s lift count as one of the required means of escape?', ['Yes, if it has emergency power', 'No – lifts are never one of the required means of escape', 'Yes, on cargo ships', 'Only for crew'], 1, 'Directive 2009/45/EC fire safety rules: in no case shall lifts be considered as forming one of the required means of escape.']
  ],
  reefer: [
    ['What are typical reefer socket ratings?', ['16 A, 230 V, 2P+E', '32 A, 380–440 V, 3P+E, earth at 3 o’clock (IEC 60309-2)', '63 A, 690 V, 3P+N+E', '125 A, 440 V'], 1, 'Reefer plugs and sockets to IEC 60309-2: 32 A, 380–440 V, 3 poles + earth, earth contact at the 3 h position (maker catalogues).'],
    ['Under the Türk Loydu RCP rules, how many container sockets may one final circuit feed?', ['No more than 4', 'No more than 10', 'No more than 16', 'No limit'], 1, 'RCP rules E.4.6: the number of container sockets connected to one final circuit shall not exceed 10.'],
    ['Why should the reefer socket supply be galvanically isolated from the ship mains?', ['To raise the voltage', 'So insulation faults in containers do not affect the ship mains', 'To save copper', 'To allow DC supply'], 1, 'RCP rules E.4.8: isolated to avoid any influence in case of insulation faults.'],
    ['With any one generator out of order, what must the remaining generators supply (RCP rules)?', ['Only the emergency switchboard', 'Sea-going conditions plus all certified reefer sockets and hold fans', 'Half the reefers', 'Only the hold fans'], 1, 'RCP rules E.4.3.'],
    ['After a blackout, how should reefers be restarted?', ['All at once, as fast as possible', 'Gradually, from a central location, dependent on available power', 'Only by the reefer technician at each unit', 'They restart only in port'], 1, 'RCP rules E.4.9: gradual restarting after blackout, dependent on available power and at a central location.'],
    ['Above how many reefer positions does the RCP rule require remote condition monitoring?', ['50', '100', '150', '500'], 2, 'RCP rules E.5.2: more than 150 refrigerated container stowage positions – remote condition monitoring to a recognised standard, e.g. ISO 10368.'],
    ['How does ISO 10368-style monitoring usually reach each reefer?', ['A separate fibre to each socket', 'Data superimposed on the power cable (power-line)', 'By VHF radio', 'By the crew reading each display'], 1, 'Remote reefer monitoring uses power-line communication: a modem in each unit and a master modem at the board.'],
    ['In a Carrier PrimeLINE unit, which probe controls temperature in frozen mode?', ['Supply air', 'Return air', 'Ambient air', 'Defrost termination sensor'], 1, 'Carrier controller manual: perishable (chilled) mode controls on supply air, frozen mode on return air.']
  ],
  lsadavit: [
    ['How is a davit-launched lifeboat lowered?', ['By the hoist motor on ship’s power', 'By gravity or stored mechanical power, independent of ship’s power', 'Only by the emergency generator', 'By the boat’s own engine'], 1, 'LSA Code 6.1.1.3: launching depends only on gravity or stored mechanical power independent of the ship’s power supplies.'],
    ['What is the normal state of the manual winch brake?', ['Off until the operator applies it', 'Always applied unless the operator holds it off', 'Applied only when the boat is waterborne', 'Controlled by the bridge'], 1, 'LSA Code 6.1.2.12: manual brakes are always applied unless the operator, or a mechanism worked by the operator, holds the brake off.'],
    ['For a davit installed on or after 1 January 2026, what is the maximum lowering speed (unless the Administration accepts otherwise)?', ['0.3 m/s', '1.0 m/s', '1.3 m/s', '2.0 m/s'], 2, 'LSA Code 6.1.2.10 as amended by MSC.554(108): 1.3 m/s maximum unless otherwise accepted by the Administration. Applies to appliances installed on or after 1 January 2026; older ones follow their own approval.'],
    ['What must happen when davit arms are recovered by power?', ['The motor runs until the arms hit the stops', 'Safety devices cut the power before the arms reach the stops', 'The crew must stand on the arms', 'The brake must be lifted'], 1, 'LSA Code 6.1.2.7: where davit arms are recovered by power, safety devices automatically cut off the power before the arms reach the stops.'],
    ['Lifeboat batteries charged from the ship’s supply – what supply voltage limit does the LSA Code set?', ['Not exceeding 24 V', 'Not exceeding 50 V', 'Not exceeding 230 V', 'No limit'], 1, 'LSA Code 4.4.6.11: recharging from the ship’s power supply at a supply voltage not exceeding 50 V, disconnectable at the lifeboat embarkation station.'],
    ['Which batteries must not be used to start the lifeboat engine?', ['Searchlight batteries', 'Radio batteries', 'Any battery', 'Spare starting batteries'], 1, 'LSA Code 4.4.6.11: radio batteries shall not be used to provide power for engine starting.'],
    ['In the annual winch test under MSC.402(96), what is done at maximum lowering speed?', ['The motor is reversed', 'The brake is abruptly applied before the boat enters the water', 'The falls are cut', 'Nothing – speed is only measured'], 1, 'MSC.402(96) 6.2.10: the empty boat (or equivalent load) is lowered and, at maximum lowering speed, the brake is abruptly applied before it enters the water.'],
    ['What load is used in the five-yearly winch overload test?', ['0.5 × boat weight', '1.1 × weight of boat with full complement of persons and equipment', '2.2 × boat weight', 'Empty boat only'], 1, 'MSC.402(96) 6.3.1: proof load of 1.1 times the weight of the boat with its full complement of persons and equipment.']
  ],
  boiler: [
    ['What does the DNV rule accept as a sufficient pre-purge before the first burner lights?', ['5 s at 25 % air', '15 s at the air flow of nominal burner output', '60 s with the fan stopped', 'No purge if the boiler is hot'], 1, 'DNV Pt.4 Ch.7 Sec.7 A201: 3 × flue-gas or 5 × furnace volume, considered met by 15 s at the nominal air flow.'],
    ['Why is the furnace purged before ignition?', ['To cool the refractory', 'To remove oil vapour that could explode on ignition', 'To dry the scanner lens', 'To raise the steam pressure'], 1, 'Unburnt fuel vapour in the furnace can explode when the igniter fires – purging clears it.'],
    ['Under DNV, what is needed after a flame failure during operation?', ['Automatic restart after 30 s', 'A manual reset locally at the control panel', 'Nothing – the burner relights itself', 'A remote reset from the bridge'], 1, 'DNV Pt.4 Ch.7 Sec.7 A205: after a flame failure in operation, manual resetting locally on the control panel is required.'],
    ['For a burner above 30 kg/h, what is the DNV safety time in operation?', ['1 s', '5 s', '10 s', '15 s'], 0, 'DNV Table A1: above 30 kg/h – 5 s at start-up, 1 s in operation.'],
    ['Which scanner type can be fooled by glowing hot refractory?', ['UV', 'IR', 'Both equally', 'Neither'], 1, 'Hot refractory radiates strong infrared and can make an IR scanner show a flame with the burner off.'],
    ['In DNV Table B1, what does “level lower” do on an auxiliary oil-fired boiler?', ['Alarm only', 'Starts the standby feed pump only', 'Automatic shutdown of the boiler with alarm', 'Opens the safety valve'], 2, '“Level low” is an alarm; “level lower” shuts the boiler down with alarm.'],
    ['Steam demand rises suddenly. What does the drum level do first?', ['Drops (shrink)', 'Rises (swell)', 'Stays the same', 'Oscillates at 50 Hz'], 1, 'Pressure falls, bubbles grow and the level first rises – swell. Level-only control may then cut feed water just when more is needed.'],
    ['A wire in the boiler trip chain breaks. What should happen?', ['Nothing until the next alarm', 'The burner stops – the chain is fail-safe', 'The feed pump stops only', 'The trip is ignored while firing'], 1, 'Trip contacts are closed when healthy and open on a fault, so a broken wire or lost supply also stops the burner.']
  ],
  fuelpurifier: [
    ["What is the typical HFO separation temperature?", ["About 60 °C", "About 75 °C", "About 98 °C", "About 120 °C"], 2, "HFO is typically separated at about 98 °C for lower viscosity and better density difference."],
    ["In a conventional purifier, what sets the oil / water interface position?", ["The gravity disc", "The paring disc", "The sliding bowl bottom", "The back-pressure valve only"], 0, "The gravity disc size, chosen from a nomogram, sets the interface position."],
    ["How does an automatic (ALCAP-type) system deal with water?", ["It changes the gravity disc automatically", "It increases bowl speed", "It closes the three-way valve permanently", "It runs as a clarifier and a water transducer triggers discharge or drain"], 3, "A water transducer in the clean-oil outlet triggers sludge discharge or opens a drain valve."],
    ["Why must the separator starter and overload relay allow a long starting time?", ["The feed pump starts first", "Run-up of the heavy bowl takes several minutes", "The heater must reach temperature first", "The control unit runs a self test"], 1, "Bowl run-up typically takes 3 to 10 minutes."],
    ["A separator fails to discharge sludge. What is a classic cause?", ["Low or unstable operating water pressure", "Wrong overload relay class", "Speed sensor gap too small", "Wrong density setting on a level transmitter"], 0, "Low operating water pressure is a classic cause of failed or incomplete sludge discharge."],
    ["On most separator alarms, what does the three-way valve do?", ["Opens the sludge outlet", "Stops the feed pump", "Sends the oil to the overflow tank", "Diverts the oil to recirculation"], 3, "Recirculation prevents dirty oil from being sent to the service tank."],
    ["Why is the electric heater only energised when feed flow is proven?", ["To reduce motor starting current", "To save energy during start", "To avoid boiling or coking in the heater", "To allow the bowl to reach speed"], 2, "The flow interlock prevents overheating, boiling or coking with no flow."],
    ["A pressure transmitter shows a wrong tank level after a fuel grade change. What is the likely reason?", ["Radar sensor fouled", "Wrong density setting on the transmitter", "Overflow tank alarm active", "Quick-closing valve tripped"], 1, "Hydrostatic level transmitters need the correct density, which changes with fuel grade."]
  ]
});
window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, {
  watermaker: [
    ["What is the main heat source for a typical marine vacuum evaporator fresh water generator?", ["Main-engine jacket cooling water", "Exhaust gas economiser steam", "Electric immersion heaters", "Thermal oil from the boiler"], 0, "The common marine evaporator uses main-engine jacket cooling water as waste heat."],
    ["What is the typical working pressure of the high-pressure pump on a seawater RO plant?", ["About 10 to 15 bar", "About 25 to 27 bar", "About 55 to 70 bar", "About 100 to 120 bar"], 2, "Seawater RO HP pumps typically run at 55 to 70 bar, above the osmotic pressure of about 25 to 27 bar."],
    ["Why must chlorinated water never be used to flush RO membranes?", ["It raises the permeate TDS reading", "Chlorine and other oxidisers damage the membranes", "It blocks the cartridge filters", "It trips the salinometer dump valve"], 1, "Membranes are damaged by chlorine and other oxidisers, so flush water must be dechlorinated."],
    ["The cartridge filter differential pressure suddenly drops to a very low value. What may this indicate?", ["The membranes need chemical cleaning", "The antiscalant tank is empty", "The feed water is very clean", "A cartridge has burst"], 3, "A sudden low filter dP may mean a burst cartridge letting dirt through to the membranes."],
    ["Why does UV sterilisation alone not protect the potable water tanks?", ["UV only works on evaporator distillate", "UV raises the pH too much", "UV gives no residual protection", "UV removes the chlorine residual"], 2, "UV gives no residual protection, so tanks still need chlorination or another approved residual disinfectant."],
    ["An RO plant shows high salinity and the dump valve opens. Which is a likely cause?", ["Damaged membrane or O-ring", "High product tank level", "Low chemical level in dosing tank", "Engine jacket water too cold"], 0, "Damaged membranes or O-rings, low HP pressure or high feed temperature cause high permeate salinity."],
    ["Why is a VFD or soft starter preferred for the RO high-pressure pump?", ["It removes the need for a low-pressure switch", "It reduces water hammer that can crack membranes", "It increases the membrane recovery to 90 percent", "It allows the plant to run in port without filters"], 1, "Pressure shocks from DOL starting crack membranes and housings, so ramped starting is used."],
    ["What happens to the salinity reading if the conductivity cell temperature input is wrong?", ["Nothing, conductivity is not temperature dependent", "The dump valve is automatically bypassed", "The HP pump trips on high pressure", "The salinity value will be wrong"], 3, "Readings are temperature compensated, so a wrong temperature input gives wrong salinity."]
  ],
  sewage: [
    ["Which document is issued after survey to show compliance with MARPOL Annex IV?", ["IOPP certificate", "ISPP certificate", "IAPP certificate", "Ballast Water Management Certificate"], 1, "The International Sewage Pollution Prevention (ISPP) certificate is issued after survey."],
    ["In an extended aeration plant, what happens if the blowers stop for several hours?", ["Bacteria die and the plant turns anaerobic", "The UV lamps overheat and fail", "The effluent becomes cleaner", "The vacuum toilets stop flushing"], 0, "Biological plants depend on air; without it bacteria start dying and the plant turns anaerobic."],
    ["What is the most common cause of vacuum toilet system blockages?", ["Scale in the vacuum pump", "Faulty pressure switches", "Wipes, sanitary items and rags", "Low flush water pressure"], 2, "Blockages from wipes, sanitary items, rags and cloths are the most common cause of calls."],
    ["Vacuum pumps start too frequently and run for long periods. What is the most likely cause?", ["A blower has tripped", "The UV intensity is low", "The discharge pump is airlocked", "A toilet valve is stuck open or leaking"], 3, "Too-frequent starts indicate a leak, such as a toilet valve stuck open emptying the vacuum."],
    ["Which hazard is specific to electrolytic sewage treatment plants?", ["Hydrogen gas generation", "Ozone from UV lamps", "Mercury from electrodes", "Freezing of the effluent"], 0, "Electrolytic cells generate hydrogen, so ventilation is essential."],
    ["Why is H2S in a sewage space especially dangerous?", ["It is lighter than air and collects in the deckhead", "It deadens the sense of smell at higher concentrations", "It is only produced by aerobic bacteria", "It is harmless below the waterline"], 1, "H2S deadens the sense of smell at higher concentrations, so never trust smell; use a gas detector."],
    ["What should be done before entering a zero-discharge area?", ["Stop all blowers to save power", "Increase the chlorine dosing rate", "Switch STP discharge to the holding tank and log it", "Open the overboard valve fully"], 2, "Before a zero-discharge area the STP discharge must go to the holding tank and the change be logged."],
    ["How long does a biological plant typically need to reach full performance after start-up?", ["About 1 to 2 hours", "About 24 hours", "About 1 to 3 days", "About 1 to 3 weeks"], 3, "Full biological performance typically takes 1 to 3 weeks; seeding with sludge shortens it."]
  ],
  bwms: [
    ["What does the D-2 standard of the BWM Convention define?", ["Exchange of 95 percent of ballast volume at sea", "Limits on viable organisms and indicator microbes in discharged water", "Minimum distance from land for deballasting", "Maximum ballast pump flow rate"], 1, "D-2 is the performance standard limiting viable organisms and indicator microbes in the discharge."],
    ["Why must most UV-based BWMS also run during deballasting?", ["To neutralise the TRO before discharge", "To backflush the filter at sea", "Because water is treated again at discharge", "To produce hypochlorite for the tanks"], 2, "Most UV systems treat at uptake and again at discharge, so the system must run during deballasting."],
    ["In an electro-chlorination BWMS, what must be proven before the rectifier is energised?", ["Hydrogen ventilation / dilution is working", "The UV lamps have warmed up", "The neutraliser tank is empty", "The ballast tanks are full"], 0, "Hydrogen safety interlocks must prove ventilation / dilution before the rectifier is energised."],
    ["Discharge TRO is above the limit during deballasting. What is a likely cause?", ["Fouled UV quartz sleeves", "High salinity of the ballast water", "Filter backflush running continuously", "Neutraliser empty or dosing pump fault"], 3, "If the neutraliser is empty or its pump fails, discharge TRO exceeds the limit; stop discharge."],
    ["Why are rectifiers and UV lamp drivers a concern for the ship's electrical network?", ["They create harmonic currents and large load steps", "They operate only on DC from batteries", "They reduce generator load during ballasting", "They need no cooling or ventilation"], 0, "They are non-linear loads creating harmonics; check THD and generator capacity, especially on retrofits."],
    ["A low UV intensity / dose alarm occurs. Which is a likely cause?", ["Neutraliser tank low level", "Fouled quartz sleeves or turbid water", "Hydrogen detector fault", "Rectifier overtemperature"], 1, "Fouled sleeves, low UV transmittance water, aged lamps or a faulty sensor reduce UV intensity."],
    ["What must happen when the BWMS treatment is bypassed?", ["Nothing, bypass is a normal operating mode", "The ballast pumps must be stopped permanently", "An alarm must activate and it must be recorded in the BWMS log and BWRB", "Only the chief engineer's log needs an entry"], 2, "Bypass must activate an alarm and be recorded in both the BWMS data log and the BWRB."],
    ["What is a common reason for PSC detentions related to BWMS?", ["Using UV instead of electro-chlorination", "Backflush water discharged at the uptake location", "Ballast pumps fitted with VFDs", "Missing BWRB entries, data log gaps or unrecorded bypass"], 3, "PSC detentions often relate to records: missing BWRB entries, log gaps or unrecorded bypass use."]
  ],
  chiller: [
    ["How is superheat calculated?", ["Suction line temperature minus evaporating saturation temperature", "Condensing temperature minus liquid line temperature", "Discharge temperature minus suction temperature", "Room temperature minus evaporator temperature"], 0, "Superheat is suction line temperature minus the saturation temperature at suction pressure."],
    ["Why must chilled water flow be proven before a chiller compressor runs?", ["To prevent high discharge pressure", "To prevent the evaporator from freezing", "To start the crankcase heater", "To balance the motor phases"], 1, "Without proven chilled water flow the evaporator can freeze."],
    ["What is the purpose of the compressor crankcase heater?", ["To defrost the evaporator coils", "To heat the cold room door frames", "To stop refrigerant dissolving in the oil while stopped", "To raise the discharge temperature"], 2, "It keeps the oil warm so refrigerant does not dissolve in it, preventing foaming and oil loss at start."],
    ["In a provision plant on pump-down control, what stops the compressor when all room solenoids close?", ["The HP switch", "The oil pressure differential switch", "The anti-short-cycle timer", "The LP switch"], 3, "When all solenoids close, suction pressure falls and the LP switch stops the compressor."],
    ["During defrost of a cold room evaporator, what happens to the fans?", ["They stop and restart after a fan delay", "They run at double speed to dry the coil", "They reverse direction to blow off ice", "They keep running normally"], 0, "Fans stop during defrost and restart after a fan delay so water drips off first."],
    ["A chiller trips repeatedly on HP in warm waters. What is a frequent cause?", ["Iced evaporator", "Blocked filter drier", "Fouled condenser on the sea water side", "Low refrigerant charge"], 2, "Condenser fouling on the sea water side is a frequent cause of high-pressure trips in warm waters."],
    ["Why should a hermetic compressor never be meggered while the system is under vacuum?", ["The megger reading is always zero under vacuum", "There is a risk of winding damage", "The oil will foam immediately", "The LP switch will lock out permanently"], 1, "Insulation testing a hermetic compressor under vacuum risks winding damage."],
    ["The man-trapped alarm in a cold room fails its test. What is the correct action?", ["Record it and repair at the next dry dock", "Disconnect it to avoid false alarms", "Rely on the high temperature alarm instead", "Repair it immediately, as it is safety-critical"], 3, "Failed man-trapped alarms have caused fatalities, so they must be repaired immediately."]
  ]
});
window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, {
  esd: [
    ["In a typical ESD hierarchy, what does a higher shutdown level do?", ["Replaces the actions of the lower levels", "Includes all actions of the levels below it", "Only acts on the power system, not valves", "Resets the lower levels automatically"], 1, "Shutdown levels are hierarchical, so a higher level always includes all lower-level actions."],
    ["What does the de-energise-to-trip principle mean for an ESD circuit?", ["Loss of signal or power causes a shutdown", "A trip needs extra power to be applied", "The circuit is normally de-energised in service", "Only the PLC can initiate the trip"], 0, "The healthy circuit is energised, so loss of signal drives the plant to the safe state."],
    ["On loss of instrument air, what do fail-safe spring-return actuators do?", ["ESDVs open and BDVs close", "Both ESDVs and BDVs stay in last position", "ESDVs close and BDVs open", "Both ESDVs and BDVs close"], 2, "Fail-safe actuators close ESD valves and open blowdown valves on loss of air, hydraulics or power."],
    ["After the cause is cleared and an ESD is reset, what happens to the equipment?", ["Valves reopen and motors restart automatically", "The process restarts in the order it tripped", "Only the main generators restart automatically", "Nothing restarts; equipment is restarted locally in sequence"], 3, "Reset only permits restart; equipment is restarted locally and in sequence."],
    ["A line fault alarm appears on a manual ESD push-button circuit. What is a sensible first check?", ["Bridge the push-button to clear the alarm", "Replace the logic solver I/O card at once", "Measure loop resistance and check the end-of-line resistor", "Raise the alarm set-point in the PLC"], 2, "Line faults come from broken cables, wrong EOL resistors or water ingress, found by measuring loop resistance."],
    ["After a spurious ESD trip, how should you find out what tripped first?", ["Use the Sequence of Events / first-out record", "Ask the operators which alarm they saw first", "Reset everything and wait for it to recur", "Replace the most likely transmitter"], 0, "The SOE / first-out record shows the initiating cause, so you do not have to guess."],
    ["During a proof test an ESDV fails to close. What is the correct response?", ["Reset the ESD and repeat until it closes", "Note it and wait for the next planned test", "Bypass the valve until spares arrive", "Report it as a dangerous failure and arrange compensating measures"], 3, "A failure found in proof testing is a dangerous failure that must be reported, risk-assessed and repaired promptly."],
    ["Which statement about manual ESD push-buttons and APS is typical?", ["They can be bypassed by the duty operator", "They are normally not overridable", "They are disabled during start-up bypass", "They act only through the process control system"], 1, "Manual ESD push-buttons and APS are normally not overridable."]
  ],
  firegas: [
    ["Which gas detector type cannot detect hydrogen?", ["Catalytic bead (pellistor)", "Electrochemical H2 cell", "Infrared point detector", "Ultrasonic leak detector"], 2, "IR point detectors respond to hydrocarbon absorption and do not detect hydrogen."],
    ["A catalytic detector reads low when span gas is applied. What is the likely cause?", ["Sensor poisoning by silicone, H2S or lead", "Too much oxygen in the span gas", "The IR window is dirty", "The open-path beam is misaligned"], 0, "Catalytic beads are poisoned by silicones, lead and H2S, reducing sensitivity."],
    ["In F&G voting, what does a 2ooN confirmed detection typically initiate?", ["Only a local beacon in the area", "Executive actions such as ESD and deluge", "A detector self-test sequence", "Automatic inhibit of the detectors"], 1, "Two detectors in the same area confirm fire or gas and trigger executive actions."],
    ["What is a typical low alarm set-point for an H2S detector?", ["1 ppm", "20 ppm", "50 ppm", "5 ppm"], 3, "The guide lists 5 ppm as the typical H2S low alarm, confirmed against the C&E."],
    ["Where should detectors for methane or hydrogen generally be placed?", ["High, because these gases rise", "Low, because these gases sink", "Only at floor drains", "Only in the HVAC exhaust"], 0, "Light gases such as methane and hydrogen rise, so detectors are mounted high."],
    ["Before testing detectors in an area protected by gaseous extinguishing, what must be done?", ["Open all doors to ventilate the room", "Raise the detector alarm set-points", "Only inform the bridge by phone", "Isolate (lock out) the release circuit"], 3, "The release circuit must be isolated before testing to avoid an accidental discharge."],
    ["A 4-20 mA gas detector shows fault below 4 mA. What is a good first check?", ["Recalibrate the span immediately", "Increase the alarm delay in the logic", "Measure supply voltage at the head and loop current", "Swap it with a smoke detector"], 2, "Low current indicates power, cable, water or sensor problems, so check supply and loop first."],
    ["What is the correct way to function-test a heat detector?", ["Use a lighter flame close to the head", "Use a heat tool, never an open flame", "Short its terminals at the panel", "Spray it with test aerosol"], 1, "Heat detectors are tested with a heat tool; open flames must not be used."]
  ],
  safety: [
    ["Which action counts as isolation of an LV motor?", ["Pressing the local stop push-button", "Stopping it from the control station", "Switching off at the remote control panel", "Breaker OFF or racked out at the point of isolation and locked"], 3, "Switching off at a control station or push-button is not isolation."],
    ["What is the correct prove-test-prove sequence?", ["Prove tester on known live, test for dead, re-prove tester", "Test for dead, then prove tester once", "Prove tester, test for dead, then earth only", "Test with a voltage stick, then a multimeter"], 0, "Re-proving shows the tester did not fail during the test."],
    ["What is the correct use of a non-contact voltage stick?", ["To prove dead before touching conductors", "To replace a two-pole voltage detector", "Only as an indication, never to prove dead", "To test HV cables after IR testing"], 2, "Voltage sticks are only an indication and must never be used to prove dead."],
    ["On an insulated (IT) ship system with one earth fault present, what happens?", ["The breaker trips immediately", "Healthy phases rise to line voltage to hull", "All phase voltages fall to zero", "The fault clears itself after reset"], 1, "With one earth fault, the healthy phases rise to line voltage relative to the hull."],
    ["Before touching parts in a VFD after isolation, what should you do?", ["Touch the DC bus with insulated gloves", "Work immediately since the input is off", "Wait the label time, then measure DC+ to DC- below 50 V", "Check only that the display is dark"], 2, "The DC link can hold hundreds of volts for minutes, so wait and measure."],
    ["At shift change under LOTO, what is the correct practice?", ["The new person applies a lock before the leaving person removes theirs", "The leaving person leaves their lock for the new person", "Locks are removed and reapplied by the Chief Engineer", "The danger tag alone is enough during handover"], 0, "Isolation must never be left unprotected during handover."],
    ["Which extinguisher is correct for a fire on live electrical equipment?", ["Water spray", "Foam", "Wet chemical", "CO2 or dry powder"], 3, "CO2 or dry powder are used on live electrical equipment, never water or foam."],
    ["What is the rated sensitivity of a personal-protection RCD?", ["10 mA", "30 mA", "100 mA", "300 mA"], 1, "Personal-protection RCDs are rated at 30 mA."]
  ],
  hazardous: [
    ["Which zone describes an explosive gas atmosphere likely to occur occasionally in normal operation?", ["Zone 0", "Zone 1", "Zone 2", "Zone 21"], 1, "Zone 1 is where a gas atmosphere is likely to occur occasionally in normal operation."],
    ["What is the maximum surface temperature of T4 equipment?", ["135 degrees C", "100 degrees C", "200 degrees C", "85 degrees C"], 0, "T4 equipment has a maximum surface temperature of 135 degrees C."],
    ["Equipment marked IIC may be used in areas of which gas groups?", ["IIC only", "IIA only", "IIB and IIA only", "IIC, IIB and IIA"], 3, "IIC is the most demanding group, so IIC equipment suits IIB and IIA too."],
    ["Which equipment protection level (EPL) is required for Zone 1?", ["Da", "Gc", "Gb", "Db"], 2, "Zone 1 requires EPL Gb, and higher-level Ga equipment may also be used."],
    ["What minimum separation is typically required between IS and non-IS circuits?", ["50 mm or an earthed screen / partition", "10 mm with no partition", "5 mm if cables are blue", "No separation if armoured"], 0, "IS circuits must be kept at least 50 mm from non-IS circuits or separated by an earthed screen."],
    ["How should an unused cable entry on an Ex enclosure be closed?", ["Leave it open for ventilation", "Seal it with silicone compound", "Fit any ordinary plastic plug", "Use a certified blanking / stopping plug"], 3, "Unused entries must be closed with certified blanking or stopping plugs."],
    ["What does an X suffix on an Ex certificate number mean?", ["The device is an Ex component only", "The device is for mines", "Specific conditions of use apply", "The certificate has expired"], 2, "X means specific conditions of use, so read the certificate before installing."],
    ["What is the correct practice before opening an Ex d enclosure?", ["Open it live if it is quick work", "Isolate it, hold a permit and gas-test first", "Remove only half the bolts to reduce gas entry", "Grease the flame path with ordinary grease"], 1, "Ex d enclosures must never be opened energised and need a permit and gas test."]
  ]
});

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { hvsystems: [
  ["Which voltage range does IEC 60092-503 cover for shipboard AC supply systems?", ["Above 400 V up to 1 kV", "Above 690 V up to 6.6 kV", "Above 1 kV up to and including 15 kV", "Above 15 kV up to 52 kV"], 2, "IEC 60092-503 covers shipboard AC supply systems above 1 kV up to and including 15 kV."],
  ["How is the polarisation index (PI) defined in IEEE 43-2013?", ["IR at 10 min divided by IR at 1 min", "IR at 1 min divided by IR at 30 s", "IR at 60 s divided by IR at 15 s", "IR at 1 min multiplied by winding temperature"], 0, "PI is the ratio of the 10-minute insulation resistance to the 1-minute insulation resistance."],
  ["According to IACS UR E11, in an earthed-neutral HV system the earth-fault current must be at least how many times the minimum current needed to operate any earth-fault protection device?", ["One time", "Two times", "Five times", "Three times"], 3, "UR E11 requires the earth-fault current to be not less than three times the minimum operating current of the earth-fault protection."],
  ["What is the recommended minimum PI in IEEE 43-2013 for class B, F and H insulation?", ["1.0", "2.0", "1.5", "4.0"], 1, "IEEE 43-2013 recommends a minimum PI of 2.0 for class B, F and H insulation (1.5 for class A)."],
  ["What frequency range does IEEE 400.2 cover for VLF cable testing?", ["50 Hz to 60 Hz", "0.01 Hz to 1 Hz", "1 Hz to 10 Hz", "DC only"], 1, "IEEE 400.2 VLF testing uses frequencies from 0.01 Hz to 1 Hz, with 0.1 Hz commonly used."],
  ["In the safe isolation sequence, when may the integral earthing switch be closed?", ["Before opening the breaker", "As soon as the truck is racked out, before testing", "Whenever the PMS mimic shows the bus dead", "Only after the circuit has been proven dead with an HV voltage detector"], 3, "Earthing is applied only after isolating, locking and proving dead with an approved HV detector."],
  ["Per IEC 62271-100, the rated short-circuit making current (peak) of a 50 Hz breaker is what multiple of its rated short-circuit breaking current (rms)?", ["2.5", "1.8", "2.6", "3.0"], 0, "The factor is 2.5 for 50 Hz and 2.6 for 60 Hz."],
  ["Which IEC standard covers capacitive-type voltage detectors for use above 1 kV AC?", ["IEC 62271-200", "IEC 60092-503", "IEC 61243-1", "IEEE 43-2013"], 2, "IEC 61243-1 covers capacitive-type voltage detectors for voltages exceeding 1 kV AC."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { protrelays: [
  ["What does selectivity (discrimination) mean in a protection scheme?", ["All breakers trip together to clear the fault quickly", "The generator breaker always trips first on any fault", "Only the protective device nearest to the fault operates", "Upstream devices trip first to protect the source side"], 2, "Selectivity means only the device nearest the fault operates while upstream devices stay closed."],
  ["What must never be done with a CT secondary while primary current flows?", ["Open-circuit it", "Short-circuit it", "Earth it at one point", "Connect it to a relay"], 0, "An open CT secondary lets the core saturate and very high voltages appear, a danger to life and equipment."],
  ["A generator trips on under-voltage or loss of field while the bus is healthy. What is a likely cause?", ["Prime-mover fuel or governor problem", "Grading margin too small with downstream", "Capacitive currents in long cables", "A blown VT fuse or loose VT wiring"], 3, "A blown VT fuse or loose VT wiring can make the relay see false low voltage and cause 27 or 40 operation."],
  ["Which IEEE C37.2 device number is used for generator reverse power protection?", ["Device 27, undervoltage relay", "Device 32, directional power relay", "Device 46, phase-balance relay", "Device 86, lockout relay"], 1, "Device 32 is the directional power relay used for generator reverse power (motoring) protection."],
  ["What does a protective CT class of 5P10 indicate?", ["5 A secondary with 10 VA rated burden", "5 % composite error at 10 x rated primary current", "10 % composite error at 5 x rated primary current", "Accuracy class 5 for measuring up to 10 A"], 1, "5P10 means 5 % composite error at 10 times rated primary current with rated burden connected."],
  ["A numerical relay shows a relay fail / watchdog alarm. What should the ETO assume first?", ["The relay is healthy and the alarm can be reset", "Only the event records have been lost", "The breaker has already opened on a fault", "The protected item is effectively unprotected"], 3, "The guide says to treat the protected item as unprotected, check the supply and repair or replace the relay per the maker."],
  ["How must preferential trip settings relate to the generator overcurrent (51) curve?", ["Below and faster than the generator 51 curve", "Above and slower than the generator 51 curve", "Equal to the generator 51 pick-up and delay", "Set independently of the generator 51 curve"], 0, "Preferential trip must operate before the generator overcurrent protection so the generator breaker does not trip."],
  ["What grading margin between IDMT relays does the page call common practice?", ["Roughly 0.05 to 0.1 s", "Roughly 1.0 to 1.5 s", "Roughly 0.3 to 0.4 s", "Roughly 2.0 to 3.0 s"], 2, "A margin of roughly 0.3 to 0.4 s between IDMT relays is common practice, to be confirmed with the coordination study or maker."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { starters: [
  ["In a star-delta starter, how does the line current in star compare with the DOL starting current?", ["The same", "One third", "Half", "Twice"], 1, "In star the phase voltage is reduced by root 3, so line current and torque are one third of the DOL values."],
  ["Which IEC 60947-4-1 utilisation category covers squirrel-cage motors with starting, plugging and inching?", ["AC-1", "AC-2", "AC-3", "AC-4"], 3, "AC-4 covers starting, plugging and inching of squirrel-cage motors; AC-3 covers starting and switching off during running."],
  ["Under IEC 60947-4-1, which coordination type requires the starter to be suitable for further use after a short-circuit?", ["Type 1", "Type 3", "Type 2", "Type 0"], 2, "Type 2 requires no danger and the starter to be suitable for further use; light contact welding is accepted if contacts can be easily separated."],
  ["A soft starter reduces starting current by which means?", ["Delaying thyristor firing to reduce the RMS voltage", "Changing the supply frequency", "Switching the winding from star to delta", "Inserting rotor resistance"], 0, "Anti-parallel thyristors are fired later in each half-cycle to reduce the voltage; frequency is not changed, so speed cannot be controlled."],
  ["Per IEC 60947-4-1, what is the tripping time range of a class 10 overload relay at 7.2 times the current setting from cold?", ["2 to 10 s", "6 to 20 s", "9 to 30 s", "More than 4 s up to 10 s"], 3, "Class 10 trips in more than 4 s up to 10 s; class 10A is more than 2 s up to 10 s."],
  ["In a Dahlander two-speed motor, how is the winding usually connected for high speed?", ["Delta", "Star", "Double star (YY)", "Open delta"], 2, "The usual Dahlander connection is delta for low speed and double star (YY) for high speed; low speed is half of high speed."],
  ["What should the overload dial of a motor protection circuit breaker (MPCB) be set to?", ["The motor starting current", "The motor full-load current from the nameplate", "13 times the full-load current", "The cable rating"], 1, "The thermal release is set to the motor full-load current; the magnetic release trips instantly at a fixed multiple of the rated current."],
  ["Why do the forward and reverse contactors of a reversing DOL starter have both an electrical and a mechanical interlock?", ["To slow down the reversal", "So both can never be closed together – that would short-circuit two phases", "To halve the starting current", "To keep the overload relay reset"], 1, "Closing both contactors swaps two phases against each other – a phase-to-phase short circuit. The NC auxiliary interlock and the mechanical interlock each prevent it."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { hybrid: [
  ["Which standard covers high voltage shore connection (HVSC) systems?", ["IEC/IEEE 80005-1", "IEC/IEEE 80005-3", "IEC 62620", "IEC 62619"], 0, "IEC/IEEE 80005-1 covers HVSC systems; Part 3 covers LV shore connection."],
  ["Compared with NMC, LFP lithium-ion cells are generally:", ["Higher energy density and less thermally stable", "More thermally stable with lower energy density", "Immune to thermal runaway", "Identical in cell voltage"], 1, "LFP is more thermally stable but has lower energy density than NMC; thermal runaway is still possible."],
  ["In battery spinning reserve mode, the battery:", ["Is always disconnected", "Only charges from shore", "Stands ready to take load instantly if a running generator trips", "Replaces the emergency generator"], 2, "Spinning reserve lets fewer generators run because the battery can take load instantly after a generator trip."],
  ["Which DNV class notation applies where the battery is also used as a power source for propulsion or main power?", ["Battery(Safety)", "Battery(Shore)", "Battery(Hybrid)", "Battery(Power)"], 3, "Battery(Power) adds requirements beyond Battery(Safety) where the battery is used as a power source."],
  ["What does the BMS balancing function do?", ["Equalises cell states of charge", "Synchronises the battery to shore", "Calculates generator start thresholds", "Earths the battery space"], 0, "Balancing equalises cell states of charge so no cell is over- or under-charged."],
  ["In a blackout (dead) transfer to shore power:", ["Generators run in parallel with shore indefinitely", "The ship bus is dead briefly before the shore breaker closes", "No breaker operation is needed", "The battery is always isolated first"], 1, "In a blackout transfer the generators are disconnected, then the shore breaker is closed, causing a short blackout."],
  ["Why must a shore TN supply not be connected directly to a ship IT (insulated) system?", ["It would reverse the phase sequence", "It would change the frequency", "The ship system would be earthed by the shore supply; an isolation transformer is used", "It doubles the voltage"], 2, "An isolation transformer keeps the ship IT system insulated from the shore TN earthing."],
  ["What happens if the HVSC safety (pilot) loop is broken, for example by a plug not fully inserted?", ["Only an alarm sounds", "The frequency converter starts", "The earthing switch opens", "The shore and ship breakers cannot close or are tripped"], 3, "The safety loop runs through the cable and plugs; a broken loop prevents closing or trips the breakers."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { steering: [
  ["Per SOLAS II-1/29, the main steering gear must move the rudder from 35 degrees on either side to 30 degrees on the other side (deepest seagoing draught, maximum ahead service speed) in not more than:", ["15 s", "20 s", "28 s", "60 s"], 2, "SOLAS II-1/29 requires 35 degrees either side to 30 degrees the other side in not more than 28 s."],
  ["Per SOLAS V/26, how often must emergency steering drills take place?", ["At least once every three months", "At least once every month", "At least once a year", "Only at class survey"], 0, "SOLAS V/26 requires emergency steering drills at least once every three months."],
  ["Per SOLAS II-1/30, what must be provided for the circuits and motors of an electric or electro-hydraulic steering gear?", ["An overload trip that stops the motor at 110 % load", "An earth-fault trip only", "Undervoltage release only", "Short-circuit protection and an overload alarm"], 3, "SOLAS II-1/30 requires short-circuit protection and an overload alarm, not a normal overload trip."],
  ["Within how many hours before departure must the steering gear be checked and tested by the crew (SOLAS V/26)?", ["6 hours", "12 hours", "24 hours", "48 hours"], 1, "SOLAS V/26 requires the checks and tests within 12 hours before departure."],
  ["Per SOLAS II-1/29, the auxiliary steering gear must move the rudder from 15 degrees on one side to 15 degrees on the other in not more than:", ["28 s", "60 s", "45 s", "120 s"], 1, "SOLAS II-1/29 requires 15 degrees to 15 degrees in not more than 60 s at half maximum ahead service speed or 7 knots, whichever is greater."],
  ["Per SOLAS II-1/30, where a three-phase supply is used for the steering gear, which alarm is required?", ["High winding temperature", "Low insulation resistance", "Failure of any one supply phase", "Low frequency"], 2, "SOLAS II-1/30 requires an alarm indicating failure of any one of the supply phases."],
  ["The rudder follows in NFU but not in follow-up (FU) mode. Where should the ETO look first?", ["Feedback unit or its linkage, and the FU control card", "The emergency generator governor", "Shore supply phase rotation", "The GPS input of the autopilot"], 0, "FU needs rudder feedback; NFU does not – so feedback and the FU control are the likely fault."],
  ["Why do steering gear motors have an overload alarm instead of a normal overload trip?", ["To save the cost of a thermal relay", "Because steering motors cannot be overloaded", "Because class forbids any motor protection", "So steering is not lost by an automatic trip; the alarm warns the crew"], 3, "SOLAS II-1/30 requires an overload alarm so an essential service is not stopped automatically."],
  ["Which steering system has no rudder and turns the thrust instead?", ["Ram gear with a spade rudder", "Podded drive", "Rotary vane gear", "Gate rudder"], 1, "Azimuth thrusters, pods, Voith-Schneider propellers and waterjets steer with the thrust itself."],
  ["How does a waterjet give astern thrust?", ["The pump reverses", "The engine reverses", "A bucket drops into the jet and deflects it forward", "The inlet closes"], 2, "Wärtsilä encyclopedia: moving the bucket into the jet deflects it forward and reverses the thrust."],
  ["What makes a flap (Becker type) rudder different?", ["A trailing flap turns further than the blade and gives more lift", "It has no rudder stock", "It is fixed to the hull", "It works only when going astern"], 0, "A linkage or hydraulics turns the trailing flap to a larger angle than the blade."],
  ["What replaces the fixed 35 degree limit for azimuth thrusters and waterjets in MSC.1/Circ.1416?", ["45 degrees for every ship", "No limit at all", "The angle chosen by the officer of the watch", "The declared steering angle limits set by the maker for each ship"], 3, "MSC.1/Circ.1416 (2012 text) uses the declared steering angle limits. Rev.1 supersedes it – check the current wording."]
] });
Object.assign(window.ETO_QUIZ, { deckmach: [
  ["What does an ISO 4406 code such as 18/16/13 describe?", ["Oil viscosity grade", "Water content in ppm", "Maximum system pressure in MPa", "Solid particle counts at 4, 6 and 14 micrometres(c) per millilitre"], 3, "ISO 4406 codes solid contamination with three scale numbers for particles of at least 4, 6 and 14 micrometres(c)."],
  ["Which statement about hydraulic accumulators is correct?", ["They can keep the system pressurised after the pump motor is isolated", "They lose all pressure as soon as the motor stops", "They are only used to cool the oil", "They make electrical isolation sufficient on its own"], 0, "Accumulators store energy; the hydraulic side must be depressurised per the maker before opening, electrical isolation alone is not enough."],
  ["Per OCIMF MEG4 principles, what should a mooring winch brake do before the line breaks?", ["Render (slip)", "Lock solid", "Release completely", "Trip the winch motor"], 0, "The brake should render before the line breaks, protecting the line, structure and people."],
  ["On a fail-safe (spring-applied) brake, what happens when release power is lost?", ["The brake releases", "The springs apply the brake", "The drum free-wheels until reset", "The VFD takes over holding"], 1, "Springs apply the brake; power only releases it, so loss of power applies the brake."],
  ["A 4–20 mA hydraulic pressure signal reads close to 0 mA. What does this usually mean?", ["Zero pressure in the system", "An open loop – broken wire or failed transmitter", "Maximum pressure reached", "The oil is very clean"], 1, "0 mA is below the live zero of 4 mA, so it usually indicates an open loop, not zero pressure."],
  ["MEG4 bases the mooring system on which value?", ["Winch motor power in kW", "Windlass safe working load", "Ship Design Minimum Breaking Load (SDMBL) of the lines", "Anchor chain grade"], 2, "Brakes, fittings and lines are matched to the SDMBL of the mooring lines."],
  ["What does a self-tensioning winch do when line tension rises above its set band?", ["Heaves in (recovers)", "Applies the band brake", "Pays out (renders)", "Stops and alarms only"], 2, "If tension rises it pays out; if it falls it heaves in."],
  ["What normal practice does the guide give for mooring with self-tensioning winches?", ["Always moor on auto-tension", "Moor with the clutch disengaged", "Moor with the brake off and the motor running", "Moor on the brake unless the terminal or company procedure says otherwise"], 3, "Common practice is to moor on the brake; MEG4 discusses the limits of self-tensioning winches."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { cyber: [
  ["IACS UR E26 and UR E27 apply to new ships contracted for construction on or after which date?", ["1 July 2024", "1 January 2021", "1 January 2017", "1 July 2026"], 0, "Both URs apply to new ships contracted for construction on or after 1 July 2024."],
  ["Which IACS unified requirement sets supplier / system-level cyber requirements for on-board equipment?", ["UR E26", "UR E27", "UR E11", "UR E10"], 1, "UR E27 covers cyber resilience of on-board systems and equipment; UR E26 is ship level."],
  ["What is the main priority of OT systems such as PMS and DP compared with office IT?", ["Data confidentiality", "Fast automatic patching", "Availability and safety", "Lowest hardware cost"], 2, "OT must keep the process running safely; availability and safety come first."],
  ["In IEC 62443, what is a conduit?", ["A cable tray for network cables", "A group of assets with equal needs", "A security level for safety systems", "A controlled path between zones"], 3, "A conduit is the controlled communication path, e.g. a firewall or gateway, between zones."],
  ["A maker asks for remote access to the DP system. Which practice is correct?", ["Leave access open for future support", "Use any remote-desktop tool available", "Authorise, log, time-limit and close it", "Allow it only outside office hours"], 2, "Remote access must be controlled, logged, time-limited and never permanent."],
  ["During a suspected cyber incident on the PMS, what should be done first?", ["Make safe and isolate the affected zone", "Reboot all PMS stations immediately", "Reinstall the operating system", "Wait for the next class survey"], 0, "Safety first: manual / local control, isolate the zone; do not power-cycle blindly."],
  ["IMO MSC.428(98) expects cyber risk to be addressed in the SMS no later than when?", ["Next dry-docking after 2024", "The next PSC inspection", "Delivery of the next new ship", "First annual DOC verification after 1 Jan 2021"], 3, "MSC.428(98) refers to the first annual verification of the company DOC after 1 January 2021."],
  ["Before applying a maker-approved update to a PMS controller, what must be done?", ["Disable all alarms", "Take and verify a backup", "Update both redundant units at once", "Connect the PMS to crew Wi-Fi"], 1, "Backup first, then update redundant units one at a time under change management."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { gmdss: [
  ["Which VHF channel is used for DSC distress, urgency and safety calling?", ["Channel 70", "Channel 16", "Channel 13", "Channel 6"], 0, "VHF DSC uses channel 70 (156.525 MHz); channel 16 is for distress radiotelephony."],
  ["Per SOLAS IV/13, how long must the reserve source supply the radio installations on a ship whose emergency source fully complies with SOLAS II-1/42 or 43?", ["30 minutes", "1 hour", "6 hours", "18 hours"], 1, "1 hour where the emergency source fully complies (including supply to the radio installations); 6 hours otherwise."],
  ["How many of the three maintenance methods must a ship trading in sea areas A3 and A4 use (SOLAS IV/15)?", ["None, if certified", "At least one", "At least two", "All three"], 2, "A1/A2 ships need at least one method; A3/A4 ships a combination of at least two."],
  ["Within what time must the automatic charger recharge the GMDSS reserve batteries to minimum capacity (SOLAS IV/13)?", ["2 hours", "6 hours", "24 hours", "10 hours"], 3, "SOLAS IV/13 requires automatic charging able to restore minimum capacity within 10 hours."],
  ["What is the maximum interval for shore-based maintenance of a satellite EPIRB (SOLAS IV/15, MSC/Circ.1039)?", ["5 years", "2 years", "12 months", "17 months"], 0, "Satellite EPIRBs need shore-based maintenance at an approved facility at intervals not exceeding 5 years."],
  ["An MF/HF transmitter suddenly will not tune on any frequency. What is the most likely first thing to check?", ["NAVTEX station selection", "Antenna, wet coupler or RF earth", "The ship's MMSI setting", "EPIRB battery expiry date"], 1, "Tuning faults usually point to a damaged antenna, water in the coupler or a broken RF earth strap to the hull."],
  ["A VHF DSC distress alert was sent by mistake. After resetting the equipment, what should be done?", ["Switch the VHF off and wait", "Send a DSC test call to the RCC", "Cancel by voice on channel 16", "Send a second alert on MF"], 2, "IMO guidance: reset the equipment, then cancel by voice on channel 16 to all stations with ship identity and alert time."],
  ["When must the reserve source battery capacity check be carried out (SOLAS IV/13)?", ["Weekly, while at sea", "Every 5 years at dry dock", "Only after a battery alarm", "Within 12 months, not at sea"], 3, "The capacity is checked by an appropriate method at intervals not exceeding 12 months, when the ship is not at sea."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { shipnet: [
  ["In a VSAT installation, which unit converts the modem transmit IF up to the satellite band and amplifies it?", ["The BUC (block up-converter)", "The LNB (low-noise block)", "The ACU (antenna control unit)", "The rotary joint on the pedestal"], 0, "The BUC is the transmitting part; the LNB handles the receive path and the ACU controls the antenna."],
  ["How often must the general emergency alarm system be tested under SOLAS III/20.6?", ["Daily before noon", "Weekly", "Monthly at the drill", "At each annual survey"], 1, "SOLAS III/20.6 (weekly inspection) requires the general emergency alarm system to be tested weekly."],
  ["What is the general emergency alarm signal defined in the LSA Code?", ["Three long blasts on the whistle", "One long blast followed by seven short", "Seven or more short blasts and one long", "Continuous ringing of all alarm bells"], 2, "LSA Code 7.2.1: seven or more short blasts followed by one long blast on the whistle or siren, plus bells / klaxons."],
  ["An IP camera with heater reboots repeatedly on cold nights. What is the most likely cause?", ["Wrong VLAN on the switch port", "DNS server not reachable", "Firewall rule blocking the NVR", "Switch PoE budget exceeded"], 3, "Heater start-up raises PoE demand; if the switch budget is tight, ports drop power and the camera reboots."],
  ["What is the IEEE 802.3 length limit for one copper Ethernet / PoE channel?", ["100 m per channel", "50 m per channel", "200 m per channel", "300 m per channel"], 0, "IEEE 802.3 limits a copper channel to 100 m (commonly 90 m permanent link plus patch cords); use fibre beyond that."],
  ["Why do LEO flat-panel terminals not need a stabilised pedestal?", ["They only work in calm seas", "Their beam is steered electronically", "They use the gyro to tilt the panel", "Satellites stay fixed above the ship"], 1, "LEO terminals are phased arrays with electronic beam steering, so there is no moving dish."],
  ["Internet is down, but pinging a public IP address works. What should you suspect first?", ["The VSAT BUC has failed", "The PoE switch budget", "A DNS (name resolution) fault", "A loudspeaker loop fault"], 2, "If IP connectivity works but names do not resolve, the DNS setting or server is the likely fault."],
  ["Which statement about sound-powered telephones is correct?", ["They need the emergency switchboard", "They run on the IP-PABX and PoE", "They need UPS backup to ring", "They work without any ship power"], 3, "Sound-powered telephones generate their own speech signal (and often a hand-cranked ringer), so they need no ship power."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { gyro: [
  ["Under SOLAS V/19, from which size must a ship carry a gyrocompass (or other non-magnetic heading means)?", ["150 GT and upwards", "300 GT and upwards", "500 GT and upwards", "50 000 GT and upwards"], 2, "SOLAS V/19 requires a gyrocompass or other non-magnetic heading means on ships of 500 GT and upwards."],
  ["Which two correction inputs does a mechanical gyrocompass typically need?", ["Ship speed and latitude", "Wind speed and depth", "Draft and heel angle", "Variation and deviation"], 0, "Speed error and latitude (damping) error are corrected using ship speed and latitude inputs."],
  ["After a black-out without back-up supply, the mechanical gyro heading wanders. Why?", ["The gyro is re-settling", "The repeaters need fluid", "The datum has changed", "The HDOP is too high"], 0, "After restart a mechanical gyro needs its settling time (per maker) before heading is reliable."],
  ["Which physical effect does a fibre-optic gyro use to measure rotation?", ["Faraday induction", "Doppler shift", "Sagnac effect", "Hall effect"], 2, "Light sent both ways round a fibre coil arrives with a phase difference proportional to rotation rate (Sagnac effect)."],
  ["In the ROT sentence, what does a negative rate of turn mean?", ["Turning to starboard", "Turning to port", "Sensor not settled", "Heading is magnetic"], 1, "ROT is in degrees per minute; a negative value means the ship is turning to port."],
  ["A step-type repeater shows a steady heading that differs from the master gyro after a supply dip. What is the action?", ["Replace the gyro sphere", "Change the speed input", "Enter a new variation", "Realign it to the master"], 3, "Step repeaters only count steps and can lose alignment after an interruption; realign per maker."],
  ["The THD heading differs from the gyro by a steady amount. What should be checked first?", ["Latitude input to gyro", "Variation and deviation", "Repeater lamp dimming", "ROT indicator zero"], 1, "A THD on a magnetic compass needs correct variation and deviation to give true heading."],
  ["From which size does SOLAS V/19 require a rate-of-turn indicator?", ["300 GT and upwards", "500 GT and upwards", "3 000 GT and upwards", "50 000 GT and upwards"], 3, "A rate-of-turn indicator (or other means) is required on ships of 50 000 GT and upwards."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { gnss: [
  ["GNSS shows a valid fix, but the ship appears inland and SOG jumps. What is most likely?", ["Low HDOP", "Wrong baud rate", "Wet coax connector", "GNSS spoofing"], 3, "Spoofing gives a seemingly valid but false fix; cross-check with radar, depth and dead reckoning."],
  ["What does a low HDOP value indicate?", ["Good satellite geometry", "Weak antenna supply", "Loss of differential mode", "Wrong datum in use"], 0, "HDOP expresses satellite geometry; low is good, high means poorer accuracy."],
  ["How does an SBAS receiver get its corrections?", ["From an MF radiobeacon", "Via the ship's VSAT link", "From geostationary satellites", "From the AIS base station"], 2, "SBAS broadcasts corrections and integrity from geostationary satellites on the GNSS frequency, with no extra antenna."],
  ["How is an active GNSS antenna normally powered?", ["From a separate 230 V AC feed", "With DC through the coax", "From an internal battery", "From the radar scanner"], 1, "Active antennas have a built-in low-noise amplifier powered with DC through the coax cable."],
  ["All GNSS receivers on board lose fix at the same time. What is the most likely cause?", ["Jamming or interference", "A wet connector on one antenna", "Wrong datum on one receiver", "A blown fuse on one receiver"], 0, "A loss on several receivers at once points at jamming / interference, possibly from an onboard emitter."],
  ["Which datum should the GNSS position output use to match ECDIS and ENCs?", ["A local chart datum", "The ship's own datum", "Mean sea level", "WGS 84"], 3, "Position output should be WGS 84; a wrong local datum setting shifts the position."],
  ["With a splitter feeding two receivers from one antenna, how should antenna DC be supplied?", ["From both receivers at once", "From one receiver only", "From neither receiver", "From the beacon receiver"], 1, "Only one receiver should power the antenna through the splitter; the others are DC-blocked, per maker."],
  ["Which speed does a GNSS receiver provide?", ["Speed through the water", "Speed of the current", "Speed over the ground", "Apparent wind speed"], 2, "GNSS gives SOG and COG only, not speed through the water."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { speedlog: [
  ["An electromagnetic speed log measures which speed?", ["Speed over the ground", "Speed through the water", "Speed of the wind", "Speed of satellites"], 1, "An EM log measures water flowing past the sensor, i.e. speed through the water."],
  ["From which size does SOLAS V/19 require speed over the ground forward and athwartship?", ["300 GT and upwards", "500 GT and upwards", "3000 GT and upwards", "50 000 GT and upwards"], 3, "Ships of 50 000 GT and upwards need speed and distance over the ground in the forward and athwartship direction."],
  ["In Doppler bottom-track mode, which speed is measured?", ["Speed over the ground", "Speed through the water", "Apparent wind speed", "Rate of turn"], 0, "Echoes from the seabed give speed over the ground, while the depth is within the bottom-track range."],
  ["What explains a steady difference between log STW and GNSS SOG?", ["Wrong baud rate", "Gyro not settled", "Current or tidal stream", "Low HDOP value"], 2, "STW and SOG differ by the current; that difference alone is normal."],
  ["Why are calibration runs made in opposite directions?", ["To average out the current", "To test the sea valve", "To warm up the sensor", "To reset the gyro"], 0, "The log measures STW and the reference is over the ground; reciprocal runs average out the current."],
  ["Which NMEA sentence carries dual ground and water speed?", ["DPT", "MWV", "HDT", "VBW"], 3, "VBW carries longitudinal and transverse water and ground speed with status."],
  ["A retractable log suddenly reads zero. What should be checked first?", ["The gyro latitude input", "Whether the sensor is lowered", "The echo sounder offset", "The GNSS antenna cable"], 1, "A retractable sensor must be lowered to its measuring position to work."],
  ["Which bridge system uses log speed to correct its own speed error?", ["Echo sounder", "AIS transponder", "Gyrocompass", "Navigation lights"], 2, "The gyrocompass needs a speed input to correct the speed (steaming) error."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { anemometer: [
  ["What does a mast-mounted anemometer measure directly?", ["True wind", "Apparent (relative) wind", "Wind over the ground", "Average daily wind"], 1, "The sensor measures the wind felt by the moving ship, i.e. apparent wind."],
  ["True wind is wrong but apparent wind is correct. What should be checked first?", ["Anemometer bearings", "Sounder draft offset", "Heading and speed inputs", "GNSS antenna cable"], 2, "True wind is calculated from apparent wind plus heading and speed; a wrong input gives wrong true wind."],
  ["How does an ultrasonic wind sensor measure wind?", ["Transit time difference of sound", "Rotation of a cup rotor", "Pressure in a pitot tube", "Heat loss from a wire"], 0, "Sound pulses travel faster with the wind and slower against it; the time difference gives the wind component."],
  ["In the NMEA MWV sentence, what does the R or T flag show?", ["Rain or temperature", "Range or track", "Radar or transponder", "Relative or true wind"], 3, "MWV carries a reference flag: R for relative, T for true (theoretical) wind."],
  ["What is a main advantage of an ultrasonic sensor over cups and vane?", ["No moving parts to wear", "No power supply needed", "No cable to the bridge", "No alignment needed"], 0, "Ultrasonic sensors have no bearings, rotor or vane."],
  ["Why do some ships carry two wind sensors port and starboard?", ["To double the update rate", "To replace the speed log", "To feed the echo sounder", "Superstructure disturbs the leeward one"], 3, "The superstructure shadows the leeward sensor, so the windward one is used."],
  ["What does the DP system use wind data for?", ["Position reference", "Wind feed-forward", "Heading reference", "Depth monitoring"], 1, "The DP controller counteracts measured wind force before the vessel moves."],
  ["The wind direction stays fixed in cold weather. Likely cause?", ["Wrong speed source", "Wrong unit setting", "Frozen vane or failed heater", "Lost GNSS fix"], 2, "Icing can freeze the vane; check the heater and the vane."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { echosounder: [
  ["The echo sounder shows depth below transducer. What must be set to show depth below keel?", ["Speed of sound only", "Draft offset", "Gain and pulse length", "Datum setting"], 1, "A negative offset (transducer to keel) converts depth below transducer to depth below keel."],
  ["From which size does SOLAS V/19 require an echo-sounding device?", ["300 GT and upwards", "150 GT and upwards", "500 GT and upwards", "50 000 GT and upwards"], 0, "Ships of 300 GT and upwards and all passenger ships must carry an echo-sounding device."],
  ["An echo returns after 0.02 s at 1500 m/s. Depth below transducer?", ["30 m", "7.5 m", "3 m", "15 m"], 3, "Depth = 1500 x 0.02 / 2 = 15 m, because the sound travels down and back."],
  ["Which depth reference needs its offset updated when the draft changes?", ["Depth below keel", "Depth below transducer", "Depth below surface", "None of them"], 2, "The waterline-to-transducer distance changes with draft; the keel offset is fixed."],
  ["Regular stripes appear on the echo history. Likely cause?", ["Wrong keel offset", "Wrong clock setting", "Low supply voltage", "Another acoustic unit interfering"], 3, "Another sounder, Doppler log or sonar at a similar frequency gives regular interference stripes."],
  ["Weak echoes everywhere right after dry-docking. What to suspect?", ["Paint or air at the transducer", "Wrong shallow alarm limit", "Wrong NMEA talker ID", "Wrong VDR time zone"], 0, "Paint on the transducer face or air in the tank weakens the signal."],
  ["In the DPT sentence, what does a negative offset mean?", ["Waterline to transducer", "Range scale in use", "Transducer to keel", "Alarm limit value"], 2, "Positive offset is transducer to waterline; negative is transducer to keel."],
  ["A second echo appears at twice the depth in shallow water. What is it?", ["A soft mud bottom", "A multiple echo", "A thermocline", "A fouled transducer"], 1, "Multiple echoes bounce between seabed and hull; read the first echo."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { radar: [
  ["Which radar band will trigger a radar SART?", ["X-band (9 GHz)", "S-band (3 GHz)", "Both X-band and S-band", "Neither band"], 0, "A radar SART responds only to X-band (9 GHz) radar pulses; it does not respond to S-band."],
  ["Under the IMO radar performance standard MSC.192(79), a radar from standby should be operational within:", ["1 minute", "4 minutes", "5 seconds", "30 seconds"], 2, "MSC.192(79): within 4 minutes from cold switch-on and within 5 seconds from standby."],
  ["Radar picture is weak and small targets are missing. Which is the most likely cause?", ["Scanner safety switch open", "Ageing magnetron or poor tuning", "AIS antenna VSWR high", "ECDIS UPS battery weak"], 1, "An ageing magnetron, poor tuning, dirty antenna or moisture in the waveguide give a weak picture; check the performance monitor."],
  ["From what size does SOLAS V/19 require a second, functionally independent radar?", ["300 GT and upwards", "500 GT and upwards", "3,000 GT and upwards", "10,000 GT and upwards"], 2, "Ships of 3,000 GT and upwards need a 3 GHz radar or, where the Administration agrees, a second 9 GHz radar."],
  ["What does TCPA mean in target tracking?", ["Time to closest point of approach", "True course plotting angle", "Target course plus acceleration", "Track control path alarm"], 0, "Target tracking calculates each target's CPA and TCPA, the time to the closest point of approach."],
  ["What is the main purpose of the radar interswitch?", ["To change the range scale", "To let either display use either transceiver", "To switch between day and night palettes", "To select the gyro heading source"], 1, "The interswitch lets each display use either transceiver so the radars back each other up; every path should be tested."],
  ["Before working aloft at the scanner, the radar should be:", ["Left in standby with the display off", "Set to the shortest range scale", "Running so rotation can be watched", "Transmit off, safety switch open, isolated"], 3, "Transmit off or inhibited, scanner safety switch opened and supply isolated and tagged under the working-aloft permit."],
  ["The radar picture smears and north-up is unstable. What is the most likely cause?", ["Dirty antenna radiating face", "Magnetron near end of life", "Rain clutter setting too low", "Gyro heading input lost or intermittent"], 3, "An intermittent or lost heading input (or a converter out of step) makes the stabilised picture rotate and smear."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { ecdis: [
  ["Which IHO standard is the ENC data protection (encryption and permit) scheme?", ["IHO S-52", "IHO S-63", "IHO S-57", "IHO S-64"], 1, "S-63 is the data protection scheme; S-57 is the data standard, S-52 presentation, S-64 test datasets."],
  ["ECDIS charts suddenly fail to load with a signature error. What is a likely cause?", ["Outdated SA certificate or permit", "Gyro heading input lost", "Radar interswitch set wrong", "AIS static data incorrect"], 0, "Signature errors point to an outdated scheme administrator certificate, wrong user permit or expired cell permits."],
  ["Which IHO standard sets the symbols, colours and display rules used by ECDIS?", ["IHO S-57", "IHO S-63", "IHO S-52", "IHO S-64"], 2, "S-52 covers presentation, including the presentation library."],
  ["How must ENC update files (.001, .002 ...) be applied to a base cell?", ["In any order", "Only the newest one", "Only after a reboot", "In sequence"], 3, "Updates must be applied in sequence to the base cell (.000); a missing update stops later ones applying."],
  ["Which is a common SOLAS back-up arrangement for ECDIS?", ["A second, independent ECDIS", "A radar with chart overlay", "A chart plotter in ECS mode", "A printed route plan only"], 0, "Common back-up arrangements are a second independent ECDIS or an appropriate folio of up-to-date paper charts, as accepted by the flag."],
  ["The 'different geodetic datum' alarm means the position input is not in:", ["ED 50", "WGS 84", "NAD 27", "OSGB 36"], 1, "ENCs use WGS 84; a position input in another datum triggers the alarm."],
  ["The ECDIS reboots every time the supply changes over. What should be checked first?", ["The ENC permit file", "The AIS static data", "The S-52 palette setting", "The UPS and supply routing"], 3, "A weak or bypassed UPS or a supply routing fault lets a changeover reboot the ECDIS."],
  ["Which is good cyber practice for loading chart updates?", ["Use any crew USB stick", "Browse the distributor site on ECDIS", "Use dedicated, scanned media", "Install extra antivirus on ECDIS"], 2, "Use dedicated media scanned on a designated computer; no browsing or unapproved software on the ECDIS."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { ais: [
  ["What are the two default AIS VHF data link channels (ITU-R M.1371)?", ["161.975 and 162.025 MHz", "156.525 and 161.975 MHz", "162.025 and 156.800 MHz", "156.800 and 156.525 MHz"], 0, "AIS 1 is 161.975 MHz and AIS 2 is 162.025 MHz."],
  ["What is the class A dynamic report interval at 14-23 knots when not changing course?", ["2 seconds", "6 seconds", "10 seconds", "3 minutes"], 1, "ITU-R M.1371: 6 seconds at 14-23 knots (2 s when changing course)."],
  ["Which regulation and guideline cover the annual test of AIS?", ["SOLAS IV and STCW Code", "IEC 62388 and IHO S-52", "SOLAS V/18 and MSC.1/Circ.1252", "ITU-R M.585 and IEC 61174"], 2, "The annual AIS test is required under SOLAS V/18, with guidance in MSC.1/Circ.1252."],
  ["An AIS identity beginning with 970 belongs to which type of device?", ["AIS MOB device", "EPIRB-AIS", "Class B transponder", "AIS-SART"], 3, "Per ITU-R M.585: 970 is AIS-SART, 972 AIS MOB and 974 EPIRB-AIS."],
  ["What is the internal GNSS receiver of a class A AIS mainly used for?", ["Timing (slot sync) and fallback position", "Feeding position to the ECDIS", "Correcting the gyro speed error", "Driving the pilot plug output only"], 0, "The internal GNSS provides UTC timing for slot synchronisation and is the fallback position source if the external GNSS is lost."],
  ["A decoded own-ship AIS report shows heading 511. What does this mean?", ["The ship is heading 151 degrees", "Heading not available - gyro input missing", "The ship is turning faster than allowed", "The AIS is in test mode"], 1, "511 is the ITU-R M.1371 'not available' value for heading - check the gyro input to the AIS."],
  ["Other ships see your ship with the wrong name and dimensions. What is the likely cause?", ["Gyro heading input lost", "AIS antenna VSWR too high", "Static data entered wrongly", "Internal GNSS antenna fault"], 2, "Name, dimensions and antenna positions are static data entered at installation; correct them under a documented, password-protected procedure."],
  ["Which ships must carry AIS under SOLAS V/19?", ["Cargo ships of 3,000 GT and upwards only", "Passenger ships on international voyages only", "All ships of 150 GT and upwards", "300 GT+ intl, 500 GT+ cargo non-intl, all passenger"], 3, "SOLAS V/19: 300 GT+ on international voyages, cargo ships 500 GT+ not on international voyages, and all passenger ships irrespective of size."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { autopilot: [
  ["What extra input does a track control system use that a pure heading control system does not?", ["Position and route data, normally via ECDIS", "Rudder angle feedback from the steering gear", "Heading from the gyro compass", "Speed from the speed log"], 0, "Track control keeps the ship on a planned track, so it needs position and route / cross-track data, normally from ECDIS."],
  ["Per SOLAS V/24, when must manual steering be tested?", ["Only at the annual safety equipment survey", "After prolonged autopilot use and before special-caution areas", "Every time the BNWAS raises a stage 1 alarm", "Only after a steering gear power unit is changed"], 1, "SOLAS V/24 requires manual steering to be tested after prolonged use of heading/track control and before entering areas where navigation demands special caution."],
  ["Under SOLAS V/19, which ships must have a heading or track control system?", ["Ships of 500 GT and upwards", "Ships of 3,000 GT and upwards", "Ships of 10,000 GT and upwards", "All passenger ships"], 2, "SOLAS V/19 requires a heading or track control system, or other means, on ships of 10,000 GT and upwards."],
  ["What does the autopilot off-heading alarm do?", ["Takes over steering in NFU mode", "Switches the autopilot to track mode", "Stops the steering gear pumps", "Alerts the OOW but does not take control"], 3, "The off-heading alarm is a monitoring alarm only; it does not take control."],
  ["The autopilot is engaged but the rudder does not move. What is the first action?", ["Change to hand / NFU steering", "Restart the autopilot processor", "Re-align the gyro repeaters", "Switch the BNWAS to Manual ON"], 0, "Bridge safety first: change to hand or NFU steering, then check pumps, selector contacts, output signal and supplies."],
  ["The ship sails with a constant standing rudder offset in calm weather. Likely cause?", ["Gyro speed error not corrected", "Misaligned rudder feedback unit", "Waypoint turn radius too large", "BNWAS dormant period too short"], 1, "A misaligned rudder feedback unit or slack in its linkage gives a standing rudder offset; compare with the rudder angle indicator and re-zero per maker."],
  ["What does SOLAS V/25 require in areas where navigation demands special caution?", ["Autopilot used in track mode only", "Steering in NFU mode only", "More than one power unit running where possible", "Rudder limit set to 10 degrees"], 2, "SOLAS V/25: more than one steering gear power unit in operation when the units are capable of simultaneous operation."],
  ["Per SOLAS V/24, who makes the changeover between automatic and manual steering?", ["Any crew member on the bridge", "The ETO after a steering test", "The pilot whenever on board", "A responsible officer or under one"], 3, "The changeover shall be made by, or under the supervision of, a responsible officer."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { bnwas: [
  ["Per IMO MSC.128(75), the BNWAS dormant period is adjustable within which range?", ["3 to 12 minutes", "1 to 5 minutes", "5 to 20 minutes", "10 to 30 minutes"], 0, "MSC.128(75) gives a dormant period adjustable from 3 min to 12 min."],
  ["In BNWAS Automatic mode, when does the system become active?", ["Whenever the main engine is running", "Only when the master selects it each watch", "When the heading or track control system is engaged", "Whenever the radar is transmitting"], 2, "In Automatic mode the BNWAS is activated by the heading or track control system being engaged, and inhibited when it is not."],
  ["The BNWAS stops alarming when someone holds the reset button down permanently. What is the right view?", ["Normal - holding reset proves bridge activity", "Acceptable if the master has approved it", "Normal in Manual ON mode only", "A defect - continuous reset must not stop the sequence"], 3, "MSC.128(75): continuous activation of any reset device must not prevent the alarm sequence. Repair and raise a defect."],
  ["Per MSC.128(75), when does the first-stage audible alarm sound on the bridge?", ["At the start of the dormant period", "15 s after the first-stage visual indication", "90 s after the visual indication", "Only when the emergency call is pressed"], 1, "The first-stage audible alarm sounds 15 s after the visual indication if the OOW has not reset."],
  ["Where does the stage 2 remote alarm sound?", ["Back-up officer's and/or master's location", "Engine control room only", "All public spaces on board", "Only on the bridge wings"], 0, "Stage 2 sounds in the location of the back-up officer and/or the master, 15 s after the first-stage audible alarm."],
  ["Which ships must carry a BNWAS under SOLAS V/19?", ["Only passenger ships over 500 GT", "All ships of 3,000 GT and upwards", "Cargo ships 150 GT and up, and all passenger ships", "Only ships fitted with track control"], 2, "SOLAS V/19 requires BNWAS on cargo ships of 150 GT and upwards and on passenger ships irrespective of size."],
  ["On a larger vessel, what may the stage 3 delay be set to at installation?", ["Exactly 15 s", "A longer value, up to 3 min", "Any value the OOW chooses", "Up to 12 min like the dormant period"], 1, "Stage 3 is 90 s after stage 2; on larger vessels it may be set at installation to a longer value, up to 3 min."],
  ["The ship is at sea, steered by hand, with the BNWAS in Automatic mode. What is the issue?", ["None - Automatic mode always runs at sea", "The remote alarms sound continuously", "The dormant period doubles automatically", "BNWAS is inhibited because the autopilot is off"], 3, "Automatic mode only runs while heading / track control is engaged. SOLAS V/19 needs the BNWAS in operation at sea, so the master usually sets Manual ON."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { bam: [
  ["Which is the lowest of the four BAM alert priorities?", ["Caution", "Warning", "Alarm", "Emergency alarm"], 0, "MSC.302(87) priorities from highest to lowest: emergency alarm, alarm, warning, caution."],
  ["Which is a typical category A alert?", ["A sensor data invalid alert", "A radar danger-of-collision alert", "An engine room machinery alert", "A loss of printer paper alert"], 1, "Category A alerts need graphical decision-support information at the source task station, e.g. collision on radar or grounding on ECDIS."],
  ["What describes a category C alert?", ["It must be acknowledged at the radar", "It is the highest priority alert", "Cannot be acknowledged on the bridge, info only", "It is always escalated to an alarm"], 2, "Category C alerts cannot be acknowledged on the bridge, but the bridge needs information about their status, e.g. certain engine alerts."],
  ["What does silencing an alert do in the BAM concept?", ["Clears the alert from the alert list", "Acknowledges the alert at all stations", "Transfers it to the engine room", "Stops the audible signal; alert stays active"], 3, "Silencing temporarily stops the audible signal without acknowledging; the alert stays active and visible."],
  ["A collision alert cannot be acknowledged at the CAM-HMI. What is the likely reason?", ["Category A - handle it at the radar", "The CAM-HMI is faulty and must be reset", "Collision alerts cannot be acknowledged", "The BNWAS has blocked the CAM-HMI"], 0, "Category A alerts are acknowledged at the task station showing the decision-support information, such as the radar."],
  ["Alerts from several bridge units disappear from the CAM-HMI at once. Most likely cause?", ["Each unit failed at the same moment", "Common network switch or its supply failed", "The OOW silenced all alerts", "The alert priorities were changed"], 1, "Losing several sources together points to common network equipment such as a switch, serial converter or its power supply."],
  ["What does CAM-HMI stand for?", ["Collision avoidance monitor HMI", "Compass alignment module HMI", "Central alert management HMI", "Cargo alarm management HMI"], 2, "CAM-HMI is the central alert management human-machine interface, where the OOW gets an overview of all alerts."],
  ["Which IMO resolution holds the performance standards for bridge alert management?", ["MSC.128(75)", "MSC.192(79)", "MSC.333(90)", "MSC.302(87)"], 3, "IMO Res. MSC.302(87) contains the performance standards for bridge alert management. MSC.128(75) is the BNWAS standard."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { vdr: [
  ["Which SOLAS Chapter V regulation requires the annual VDR performance test by an approved facility?", ["Regulation 24", "Regulation 26", "Regulation 19", "Regulation 18"], 3, "SOLAS V/18 requires the VDR, including all sensors, to have an annual performance test by an approved testing or servicing facility."],
  ["What does the VDR dedicated reserve power source do on loss of ship's power?", ["Keeps all sensor data recording for 24 hours", "Releases the float-free capsule at once", "Keeps bridge audio recording for 2 hours", "Starts the emergency generator automatically"], 2, "The dedicated reserve power source keeps the VDR recording bridge audio for 2 hours, after which recording stops automatically."],
  ["After a collision, which action could destroy VDR evidence?", ["Pressing the save / data-protect function", "Switching off or rebooting the VDR", "Keeping the VDR powered and recording", "Noting incident time against VDR time"], 1, "Do not switch off, reset, reboot or remove storage after an incident unless instructed - it may destroy evidence."],
  ["Why must VDR data be saved promptly after an incident?", ["It records in a rolling loop and overwrites old data", "The capsule releases automatically after one hour", "The reserve battery fails after a few minutes", "The annual test certificate expires at once"], 0, "The VDR records in a rolling loop, so older data is overwritten unless it is saved."],
  ["Which VDR capsule is released and floats to the surface if the ship sinks?", ["The fixed protective capsule", "The long-term recording medium", "The float-free capsule", "The main / concentrator unit"], 2, "The float-free capsule is released if the ship sinks and has means of indicating its location."],
  ["The VDR shows a storage / capsule fault alarm. What is the right action?", ["Open the capsule and reseat the medium", "Switch the VDR off until the next port", "Ignore it until the annual test", "Check status log and call approved service"], 3, "Check connections and the status log and call the approved service - do not open the capsule."],
  ["Where should the VDR bridge microphones be placed?", ["Only next to the VHF radio handset", "So conversation at the bridge workstations is recorded", "Only in the master's cabin and wheelhouse door", "Anywhere, as long as one microphone works"], 1, "Microphones are placed so that conversation at the workstations (conning position, radar, chart table, radio, bridge wings) is recorded."],
  ["Which SOLAS Chapter V regulation sets the carriage requirement for a VDR?", ["Regulation 20", "Regulation 18", "Regulation 25", "Regulation 26"], 0, "SOLAS V/20 covers VDR carriage for passenger ships and other ships of 3,000 GT and upwards, with construction-date conditions."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { navlights: [
  ["After retrofitting LED navigation lanterns, failed lights are no longer alarmed. What is the probable reason?", ["The LED lanterns need a separate 24 V DC supply", "The panel cannot detect the low LED current", "LED lanterns never fail so no alarm is fitted", "The emergency supply changeover is not working"], 1, "Classic panels monitor lamp current set for incandescent lamps; the low LED current is not detected. Use type-approved LED lanterns with a compatible panel and prove the alarm on every channel."],
  ["Per COLREG Rule 21, over what arc does the masthead light show?", ["225 degrees forward", "135 degrees aft", "112.5 degrees each side", "360 degrees all round"], 0, "The masthead light shows white over 225 degrees, from right ahead to 22.5 degrees abaft the beam on either side."],
  ["Per COLREG Rule 22, what is the minimum sidelight range for a vessel of 50 m or more?", ["1 nautical mile", "6 nautical miles", "3 nautical miles", "5 nautical miles"], 2, "Rule 22 gives 3 nautical miles for sidelights on vessels of 50 m or more."],
  ["Per COLREG Rule 22, what is the minimum masthead light range for a vessel of 50 m or more?", ["2 nautical miles", "3 nautical miles", "4 nautical miles", "6 nautical miles"], 3, "Rule 22 gives 6 nautical miles for the masthead light on vessels of 50 m or more."],
  ["Which document gives positioning, sectors, colour and intensity of navigation lights?", ["COLREG Annex I", "SOLAS Chapter V", "COLREG Rule 27", "The panel maker's manual"], 0, "COLREG Annex I (Positioning and technical details of lights and shapes) covers these items."],
  ["All navigation lights go out during a blackout. What is the likely cause?", ["The lanterns are LED type", "A filter is faded", "The NUC lights were switched on", "Changeover to the second supply failed"], 3, "The panel normally has two supplies with changeover; check the changeover and the emergency supply circuit."],
  ["When replacing a lamp in a navigation lantern, what must be fitted?", ["Any lamp of higher wattage for more range", "An LED bulb of the same base", "Only the lamp type and rating marked on the lantern", "Any lamp from the general lighting stores"], 2, "The lantern is type-approved with its light source; a different lamp changes intensity and colour and can invalidate the approval."],
  ["A navigation light failure alarm is on, but the lamp is burning. What is a likely cause?", ["The sidelight arc is 112.5 degrees", "Wrong lamp rating or high-resistance connection", "The vessel is under 50 m long", "The signalling lamp battery is charged"], 1, "Check the lamp type against the lantern marking, corroded terminals, glands and the panel setting."]
] });

window.ETO_QUIZ = window.ETO_QUIZ || {};
Object.assign(window.ETO_QUIZ, { ctrlcomp: [
  ["What usually decides the VA size of a control transformer?", ["The sealed VA of one coil", "The inrush VA of the coils that pick up together", "The primary fuse rating", "The number of push-buttons"], 1, "Coils draw much more power while closing (inrush) than when held (sealed). Coils that pick up together draw inrush at once, which normally decides the size."],
  ["Contactors chatter or drop out when several motors start together. What should you check first?", ["The overload setting", "The control voltage on the transformer secondary during pull-in", "The motor insulation resistance", "The phase sequence"], 1, "A control transformer too small for the inrush lets the secondary voltage sag, so coils chatter or drop out. Maker charts keep it at about 85–95 % during inrush."],
  ["An on-delay timer's input goes off before the set time has run out. What does the output do?", ["Switches on for the remaining time", "Never switches on", "Switches on at once", "Starts flashing"], 1, "On-delay: the output comes on only if the input is still on when the time runs out, and goes off with the input."],
  ["Which timer function keeps a fan running for a set time after the machine stops?", ["On-delay", "Off-delay", "Interval", "Flasher"], 1, "Off-delay: the output comes on with the input and stays on for the set time after the input goes off."],
  ["When should the function and time range of a multifunction timer relay be changed?", ["While it is timing", "Only with the relay de-energised", "Only with the output on", "At any time – it makes no difference"], 1, "Makers such as Siemens state that a change of function or range only takes effect when made in the de-energised state."],
  ["Most monitoring relays work on the closed-circuit principle. What does that mean?", ["The output relay is energised while the supply is healthy and drops on a fault", "The output relay closes only on a fault", "The relay needs no supply", "The relay closes the main circuit"], 0, "The output is energised in normal service and drops on a fault – so loss of the relay's own supply also stops the motor."],
  ["Why can a simple phase-failure relay miss a lost phase on a running motor?", ["The motor generates a voltage on the failed phase – up to about 90 % of line voltage", "The overload relay masks it", "The phase sequence changes", "The contactor stays closed"], 0, "A running motor feeds back a voltage on the failed phase (Siemens: up to about 90 %). Use a relay model specified to detect this."],
  ["What does a thermistor (PTC) motor protection relay measure?", ["Motor current", "Supply voltage", "Resistance of sensors in the winding, which rises sharply at the rated temperature", "Insulation resistance of the cable"], 2, "PTC sensors in the winding change resistance sharply at their rated temperature; the relay (IEC 60947-8) then trips. It catches overheating that current-based overloads cannot see."],
  ["On a selector switch target table, what does an X mean?", ["The contact is not used", "The contact is closed in that position", "The contact is faulty", "The position is locked out"], 1, "Each row is a contact, each column a position; an X marks the positions in which that contact is closed."],
  ["A heater controlled by a solid-state relay will not switch off. What is the likely cause?", ["Off-state leakage current", "The SSR has failed short-circuited", "The heat sink is too large", "The control voltage is too high"], 1, "The main SSR failure mode is a short circuit, so the output stays on. Leakage current is only a few mA – enough to hold a small relay coil, not to run a heater."]
] });
window.ETO_QUIZ = window.ETO_QUIZ || {}; Object.assign(window.ETO_QUIZ, { proxsensors: [
  ["An inductive sensor has a rated sensing distance sn of 10 mm. Up to what distance is a standard target guaranteed to be detected?", ["10 mm", "8.1 mm", "12 mm", "5 mm"], 1, "The assured sensing distance sa is 0 to 81 % of sn (IEC 60947-5-2), so 8.1 mm."],
  ["Which sensor can be mounted flush in a steel bracket?", ["A non-flush (unshielded) sensor", "A flush (shielded) sensor", "Any inductive sensor", "Only a capacitive sensor"], 1, "A shielded sensor’s field comes out of the face only. A non-flush sensor needs a metal-free zone around its head, or the metal switches it."],
  ["A PNP 3-wire sensor is on. Its black output wire is connected to…", ["L− (0 V)", "L+ through the output stage", "Earth", "Nothing – it floats"], 1, "PNP (sourcing) switches the output to L+; the load (PLC input) sits between the output and L−. NPN switches to L−."],
  ["Standard sensor wire colours: brown, blue, black. What is blue?", ["L+", "Output", "L− (0 V)", "Screen"], 2, "Brown = L+, blue = L−, black = output (NO), white = second / NC output."],
  ["A 2-wire sensor leaves a PLC input on even with no target. What is the likely cause?", ["The sensor is PNP", "Residual (off-state) current too high for the input type", "The target is aluminium", "The sensor is flush-mounted"], 1, "A 2-wire sensor draws its supply through the load, so a small current flows when it is off. The input must be a type that accepts it (IEC 61131-2 Type 2 or 3)."],
  ["What does a NAMUR sensor do when the target is detected?", ["Closes a relay contact", "Its current falls to about 1.2 mA or less", "Its current rises above 6 mA", "It sends an IO-Link message"], 1, "IEC 60947-5-6: damped ≤ 1.2 mA, undamped ≥ 2.1 mA. Very low or very high current lets the amplifier detect a broken wire or a short."],
  ["Why is a positive-opening limit switch used for safety functions?", ["It switches faster", "Its NC contact is forced open by rigid parts, even if welded", "It needs no cable", "It has two NO contacts"], 1, "Positive (direct) opening, IEC 60947-5-1 Annex K: the NC contact is driven apart mechanically, not by a spring."],
  ["An ultrasonic level sensor reads wrongly when the tank is nearly full. What is the likely cause?", ["The level is in the sensor’s blind zone", "The liquid is the wrong colour", "The sensor is PNP", "The tank is steel"], 0, "Right in front of the face an ultrasonic sensor cannot see a target – typically about 5–10 % of its maximum range."],
  ["An incremental encoder lost its supply. What must be done when power returns?", ["Nothing – it remembers its position", "Home the machine – the position is lost", "Replace the encoder", "Swap channels A and B"], 1, "An incremental encoder only counts pulses; after a power loss the count is gone and the machine must be homed. An absolute encoder keeps its position."]
] });
window.ETO_QUIZ = window.ETO_QUIZ || {}; Object.assign(window.ETO_QUIZ, { irtesting: [
  ["Which DC test voltage does IEEE 43-2013 recommend for a 440 V motor winding?", ["250 V", "500 V", "1000 V", "2500 V"], 1, "IEEE 43 Table 1: windings rated below 1000 V are tested at 500 V DC."],
  ["To what base temperature does IEEE 43-2013 correct the 1-minute reading?", ["20 °C", "25 °C", "40 °C", "75 °C"], 2, "IR falls strongly as temperature rises, so readings are referred to 40 °C before comparing."],
  ["How is the polarisation index (PI) calculated?", ["IR at 60 s ÷ IR at 30 s", "IR at 10 min ÷ IR at 1 min", "IR at 1 min ÷ IR at 10 min", "Test voltage ÷ leakage current"], 1, "PI = IR10 ÷ IR1 (IEEE 43). IR60s ÷ IR30s is the DAR."],
  ["A winding reads 20 MΩ at 1 min and 24 MΩ at 10 min. What does it suggest?", ["Clean, dry insulation", "Moisture or contamination", "An open-circuit winding", "A faulty tester"], 1, "PI = 1.2: the steady leakage current swamps the absorption current. Clean, dry and retest."],
  ["What is the IEEE 43 minimum IR1 at 40 °C for most random-wound motors below 1 kV?", ["1 MΩ", "5 MΩ", "100 MΩ", "kV + 1 MΩ"], 1, "5 MΩ for random-wound and form-wound machines below 1 kV; 100 MΩ for most form-wound windings built after about 1970."],
  ["Class test table quoted by MSIS 27: what test voltage and minimum value apply to a 440 V circuit?", ["250 V, 0.5 MΩ", "500 V, 1 MΩ", "880 V, 1 MΩ", "1000 V, 2 MΩ"], 1, "For 250 V < Un ≤ 1000 V: 500 V DC and a minimum of 1 MΩ. For Un ≤ 250 V the test voltage is 2 × Un."],
  ["Why does a long cable read lower than a short one of the same type?", ["The test voltage drops along it", "Its leakage paths are in parallel along its length", "Long cables are always damp", "The tester cannot charge it"], 1, "More length means more leakage paths in parallel, so the total insulation resistance falls. Compare a cable with its own history."],
  ["What does IACS UR E11 require before a new HV cable is put into service?", ["Only a visual check", "An IR test, a voltage withstand test, then the IR test repeated", "A partial discharge test only", "A 24 V continuity test"], 1, "UR E11 7.2.6: withstand test after an IR test (e.g. DC 4 × U0 for 15 min up to 1.8/3 kV), then earth the cable and repeat the IR test."]
] });
window.ETO_QUIZ = window.ETO_QUIZ || {}; Object.assign(window.ETO_QUIZ, { levelflow: [
  ["A hydrostatic level transmitter set up for fresh water is used on a sea-water tank. What happens?", ["It reads correctly", "It reads a little high – sea water is denser", "It reads a little low", "It reads zero"], 1, "p = ρ × g × h: the denser sea water gives more pressure for the same height, so the level reads high unless the density setting is changed."],
  ["How does a radar level gauge find the distance to the surface?", ["From the echo strength", "Distance = speed of light × echo time ÷ 2", "From the pressure at the bottom", "From the temperature of the tank"], 1, "Time of flight: the signal goes down and back, so the distance is c × t ÷ 2. Level = tank height − distance."],
  ["Which radar type copes better with foam and low-dielectric liquids?", ["Non-contact radar", "Guided-wave radar", "Both equally", "Neither works with liquids"], 1, "The probe keeps the guided-wave signal together, so foam and low dielectric constants weaken it less than a free beam."],
  ["Why can a magnetic flow meter not measure fuel oil?", ["Oil is too viscous", "Oil is not electrically conductive enough", "Oil damages the coils", "Oil is too hot"], 1, "The meter needs a conductive liquid – often at least about 5 µS/cm – to generate the voltage at the electrodes. Oils are non-conductive."],
  ["An engine has a fuel return line. How is its fuel consumption measured with flow meters?", ["Supply line only", "Return line only", "Supply flow minus return flow", "Supply plus return"], 2, "Net consumption = flow in the supply line − flow back in the return line."],
  ["Since 1 January 2017, which meter is mandatory for marine fuel oil bunker deliveries in Singapore?", ["Oval gear meter", "Coriolis mass flow meter", "Magnetic flow meter", "Orifice plate"], 1, "MPA requires an approved mass flow metering (Coriolis) system; the requirement was later extended to distillates."],
  ["On a bulk carrier, at which heights must the cargo hold water level detector alarm?", ["Only when the hold is half full", "At 0.5 m and at the lower of 15 % of hold depth or 2 m", "At 1 m and 3 m", "Only at 10 % of capacity"], 1, "SOLAS XII/12: alarms at 0.5 m above the inner bottom and at the lower of 15 % of the hold depth or 2 m; the visual alarm shows which level."],
  ["Which oil fuel tank gauge is not allowed in the machinery space of a cargo ship?", ["A flat-glass gauge with self-closing valves", "A cylindrical gauge glass", "A remote radar gauge", "A sounding pipe"], 1, "SOLAS II-2/4.2.2.3.5: cylindrical gauge glasses are prohibited; flat-glass gauges with self-closing valves are permitted."]
] });
window.ETO_QUIZ = window.ETO_QUIZ || {}; Object.assign(window.ETO_QUIZ, { pidcontrol: [
  ["A controller set to P only settles below the setpoint. Why?", ["The sensor is faulty", "P action needs an error to give an output, so an offset remains", "The derivative is too high", "The valve is too large"], 1, "Proportional action alone always leaves an offset; integral action removes it."],
  ["A controller has a proportional band of 50 %. What is its gain?", ["0.5", "2", "50", "5"], 1, "PB = 100 ÷ gain, so gain = 100 ÷ 50 = 2."],
  ["What does integral (reset) action do?", ["Reacts to the rate of change", "Keeps changing the output as long as an error remains", "Limits the output", "Filters noise"], 1, "Integral action removes the offset by acting on the accumulated error."],
  ["A loop swings above and below the setpoint continuously. What is the most likely tuning cause?", ["Gain too low", "Gain too high or integral too strong", "No derivative", "Setpoint too high"], 1, "Hunting comes from too much gain or too strong integral action – but check the valve and sensor first."],
  ["What is integral windup?", ["Valve wear", "The integral keeps growing while the output is at its limit, causing overshoot later", "A noisy derivative", "A wrong setpoint"], 1, "While the valve is saturated the error persists and the integral builds up; anti-windup stops this."],
  ["In cascade control, what does the outer (master) controller set?", ["The valve position directly", "The setpoint of the inner (slave) controller", "The alarm limits", "The sensor range"], 1, "The master’s output is the slave’s setpoint; the faster inner loop deals with its own disturbances."],
  ["In three-element boiler level control, which signal is the feed-forward?", ["Drum level", "Steam flow", "Feed water temperature", "Drum pressure"], 1, "Steam flow moves the feed demand at once, before shrink and swell confuse the level signal."],
  ["MAN’s project guide keeps the main engine jacket water outlet at which temperature?", ["65 °C", "75 °C", "85 °C", "95 °C"], 2, "A fixed 85 °C, independent of load, held by a three-way thermostatic regulating valve."]
] });
Object.assign(window.ETO_QUIZ, { ctrlvalves: [
  ["What does a valve positioner do?", ["Measures the process variable", "Compares the control signal with the actual stem position and adjusts the actuator air until they match", "Converts air pressure to 4–20 mA", "Sets the controller gain"], 1, "The positioner closes a small loop around the valve position, overcoming friction and process forces."],
  ["Why can an I/P converter alone not hold an accurate valve position?", ["It has no power supply", "It is open loop – it does not know where the valve is", "It only works with HART", "Its output is too high"], 1, "An I/P has no position feedback, so friction, process forces and spring hysteresis go uncorrected."],
  ["An air-to-open control valve loses its air supply. What happens?", ["It stays where it is", "It fails open", "It fails closed", "It hunts"], 2, "The spring closes an air-to-open valve when the air is lost."],
  ["Which characteristic gives equal percentage changes in flow coefficient for equal steps of travel?", ["Linear", "Quick opening", "Equal percentage", "On/off"], 2, "Equal percentage: f = R^(x − 1); the most common choice for throttling."],
  ["As a linear valve opens in a real system, the pressure drop across it usually falls. Its installed characteristic then tends towards…", ["Equal percentage", "Quick opening", "Exactly linear", "Square root of linear"], 1, "Falling valve pressure drop makes a linear valve act more like quick opening, and an equal-percentage valve more like linear."],
  ["Approximately how are Cv and Kv related?", ["Cv ≈ 0.5 × Kv", "Cv ≈ 1.156 × Kv", "Cv ≈ 10 × Kv", "They are equal"], 1, "Kv is m³/h at 1 bar, Cv is US gpm at 1 psi; Cv ≈ 1.156 × Kv."],
  ["A loop cycles steadily and the valve position moves in jumps while the controller output ramps. Most likely cause?", ["Sensor noise", "Valve stiction", "Too much derivative", "Wrong setpoint"], 1, "A sticking valve with integral action gives a limit cycle – check the valve in manual with small steps."],
  ["What must you do before starting a positioner’s automatic set-up (initialisation)?", ["Nothing – it does not move the valve", "Make the process safe or isolate the valve, because it strokes the valve through its full range", "Set the controller to auto", "Remove the feedback arm"], 1, "Automatic set-up strokes the valve fully; isolate it or make the process safe first."]
] });
Object.assign(window.ETO_QUIZ, { ums: [
  ["What is the basic principle of SOLAS II-1 Part E for periodically unattended machinery spaces?", ["The engine room may be unattended only in port", "Safety in all sailing conditions, including manoeuvring, must be equivalent to a ship with manned machinery spaces", "The bridge takes over all engineering duties", "Only alarms for the main engine are needed"], 1, "Reg. 46: safety must be equivalent to that with the machinery spaces manned."],
  ["Where must a machinery alarm be passed when the engine room is unattended?", ["Only the bridge", "The duty engineer’s cabin (at least one connected at any time), the engineers’ public rooms and – where needed – the bridge", "Only the chief engineer’s cabin", "The shore office"], 1, "The alarm system is connected to the duty engineers’ cabins and public rooms, and to the bridge for situations needing the OOW."],
  ["What happens if an alarm is not attended at the ECR within a reasonable time?", ["It resets itself", "The main engine stops", "The engineers’ alarm sounds in the engineers’ accommodation", "Nothing"], 2, "MSN 1671 Sch. 9 para 3(e): the engineers’ alarm is activated."],
  ["When may the safety system automatically shut down the main propulsion machinery?", ["On any alarm", "Only when continued operation would cause serious damage, complete breakdown or an explosion", "Never", "When the duty engineer does not answer"], 1, "Propulsion is protected from needless shutdowns; overrides must be indicated and protected against accidental use."],
  ["With one generator normally supplying the load, what must happen if it trips in UMS?", ["Manual start only", "Automatic start and connection of a standby generator and automatic restart of essential auxiliaries", "Emergency generator takes the whole load", "The ship stops"], 1, "Reg. 53 (MSN 1671 Sch. 9 para 7(b)): standby generator auto-start and sequential restart."],
  ["Which of these must have a fire detector giving an alarm in a UMS ship?", ["Accommodation corridors only", "Boiler air supply casings and uptakes, and main engine scavenge air belts", "The bridge", "Cargo holds"], 1, "Fire precautions (reg. 47) call for detectors in boiler casings and uptakes and in scavenge air belts."],
  ["What does a personnel (dead-man) alarm do?", ["Stops machinery when someone enters", "Indicates the presence and well-being of a person alone in an unmanned machinery space, raising an alarm if not reset", "Tests the fire detectors", "Calls the pilot"], 1, "If the timer is not reset after the pre-warning, the alarm goes to the bridge and accommodation."],
  ["Before switching to UMS, which ETO check matters most?", ["That the ECR lights are off", "That no fire loop, bilge alarm or extension panel is left isolated or in test", "That the printer has paper", "That HART is enabled"], 1, "An isolated detection loop or alarm channel watches nothing while the space is unattended."]
] });
Object.assign(window.ETO_QUIZ, { solasel: [
  ["Which part of SOLAS chapter II-1 covers electrical installations?", ["Part B", "Part C", "Part D", "Part E"], 2, "Part D (regs 40–45); Part E covers periodically unattended machinery spaces."],
  ["How many main generating sets does reg. 41 require, at minimum?", ["One", "Two, with essential services kept with any one set out of service", "Three", "It depends on the cargo"], 1, "At least two sets; with any one out of service, propulsion, safety and minimum habitability must be maintained."],
  ["For how long must the emergency source supply the emergency lighting on a cargo ship?", ["3 h", "12 h", "18 h", "36 h"], 2, "18 hours on cargo ships; 36 hours on passenger ships (may be reduced, not below 12 h, on short voyages)."],
  ["Within what time must an automatically started emergency generator be connected and supplying the services?", ["10 s", "45 s", "2 min", "5 min"], 1, "45 seconds after failure of the main source."],
  ["What does a passenger ship’s transitional source of emergency power consist of, and for how long?", ["A second emergency generator, 18 h", "An accumulator battery, at least half an hour", "The shaft generator, 30 min", "A UPS, 5 min"], 1, "A battery that supplies the required services automatically for at least ½ h, voltage within 12 % of nominal."],
  ["What happens to the interconnector feeder at the ESB when the main source fails?", ["It stays closed", "It is disconnected automatically at the ESB", "It trips the emergency generator", "It is closed by hand"], 1, "It is disconnected automatically so the emergency source supplies the ESB alone."],
  ["What stored starting energy must an automatically started emergency generator have?", ["One start", "Three consecutive starts, plus a second source for three more within 30 minutes", "Ten starts", "Unlimited"], 1, "Reg. 44: three starts, protected against depletion, plus a second source for three more within 30 min (unless independent or manual starting is shown)."],
  ["Which exposed metal parts need not be earthed under the shock precautions?", ["Any switchboard frame", "Equipment at ≤ 50 V, fed by a safety isolating transformer to one device (≤ 250 V), or double insulated", "Motors above 1 kW", "All portable tools"], 1, "Those three exceptions; all other exposed metal that could become live in a fault must be earthed."]
] });
Object.assign(window.ETO_QUIZ, { psc: [
  ["What does an initial PSC inspection cover, as a minimum?", ["Only the cargo", "Certificates and documents, overall condition including engine room, and earlier deficiencies", "A full class survey", "Only crew certificates"], 1, "Certificates and documents, the overall condition of the ship including the engine room and accommodation, and follow-up of deficiencies from the previous inspection."],
  ["What triggers a more detailed inspection?", ["The ship arrives at night", "Clear grounds – evidence the ship, equipment or crew do not substantially meet the conventions", "The ship is new", "The agent asks for it"], 1, "Clear grounds, e.g. missing principal equipment, invalid certificates, serious equipment deficiencies, or crew not familiar with essential procedures."],
  ["How many regional PSC regimes does IMO list (besides the USCG)?", ["Three", "Five", "Nine", "Twelve"], 2, "Nine: eight regional MoUs and the Viña del Mar Agreement. The USCG runs its own regime."],
  ["Which of these is listed as a deficiency that may warrant detention on its own?", ["A dirty cabin lamp", "Failure of the emergency generator, lighting, batteries and switches", "An out-of-date wall calendar", "A missing spare fuse label"], 1, "Emergency generator, lighting, batteries and switches are in the detention criteria."],
  ["In the UK, what happens if a compulsory VDR is not working?", ["Nothing, if it is reported", "The ship must be detained", "A fine only", "The ship sails and repairs within 3 months"], 1, "UK PSC Regulations 2026, reg. 12(6): a ship must be detained if it has no functioning VDR where one is compulsory."],
  ["Can several less serious deficiencies together lead to detention?", ["No, never", "Yes, a combination may warrant detention", "Only on passenger ships", "Only for MARPOL items"], 1, "A combination of deficiencies of a less serious nature may also warrant detention."],
  ["What may a PSCO ask the engineers about the emergency generator?", ["Its paint colour", "Pre-start actions, starting methods with the stored energy, and what to do if first starts fail", "The maker’s share price", "Nothing – only the master is asked"], 1, "The IMO procedures list these familiarity checks for the emergency generator."],
  ["A defect is known but spares are not yet on board. What helps avoid undue delay?", ["Hide the defect", "A safe alternative arrangement in place and the defect reported, spares ordered", "Disconnect the alarm", "Leave port before the PSCO arrives"], 1, "The IMO procedures accept that equipment fails; with safe alternative arrangements the PSCO should not cause undue delay."]] });
Object.assign(window.ETO_QUIZ, { stcw: [
  ["Which STCW regulation covers the certification of electro-technical officers?", ["II/1", "III/1", "III/6", "VI/1"], 2, "Regulation III/6, added by the 2010 Manila amendments. III/7 covers electro-technical ratings."],
  ["Above what main propulsion power must an ETO hold a III/6 certificate of competency?", ["250 kW", "750 kW", "3 000 kW", "Any power"], 1, "Seagoing ships powered by main propulsion machinery of 750 kW propulsion power or more."],
  ["What is the minimum age for an ETO certificate?", ["16", "18", "20", "21"], 1, "Not less than 18 years of age."],
  ["On the approved training route, what is the minimum combined workshop training and sea service?", ["6 months", "12 months, of which at least 6 months at sea", "24 months", "36 months, all at sea"], 1, "At least 12 months combined, at least 6 months of it seagoing service, documented in an approved training record book."],
  ["Without an approved training programme, what is the minimum?", ["12 months", "18 months", "36 months combined, at least 30 months at sea in the engine department", "48 months"], 2, "Otherwise not less than 36 months combined, of which not less than 30 months seagoing service in the engine department."],
  ["How often must a certificate of competency be revalidated under regulation I/11?", ["Every year", "At intervals not exceeding 5 years", "Every 10 years", "Never"], 1, "At intervals not exceeding five years: medical fitness and continued professional competence."],
  ["Which is one UK seagoing-service option for revalidation (MSN 1861)?", ["1 month in the last year", "At least 12 months in total in the preceding 5 years", "6 months in the preceding 10 years", "No sea service needed"], 1, "12 months in 5 years, or 3 months in the last 6 months, or 3 months as supernumerary."],
  ["Which of these is one of the three A-III/6 functions at operational level?", ["Navigation", "Cargo handling and stowage", "Electrical, electronic and control engineering", "Radio communications"], 2, "Electrical, electronic and control engineering; maintenance and repair; controlling the operation of the ship and care for persons on board."]] });
Object.assign(window.ETO_QUIZ, { galley: [
  ["What must happen to a deep-fat fryer’s electrical power when its fire-extinguishing system operates?", ["Nothing", "It is shut off automatically", "It switches to the emergency board", "It reduces to half power"], 1, "SOLAS II-2/10.6.4 requires arrangements for automatically shutting off the electrical power on activation of the extinguishing system."],
  ["How many thermostats does SOLAS require on deep-fat cooking equipment?", ["One", "A primary and a backup, with an alarm if either fails", "Three", "None – a timer is enough"], 1, "A primary and backup thermostat with an alarm to alert the operator in the event of failure of either."],
  ["Which standard does IMO refer to for fryer fire-extinguishing systems?", ["IEC 60092", "ISO 15371", "ISO 9001", "IEC 61850"], 1, "ISO 15371, fire-extinguishing systems for protection of galley cooking equipment."],
  ["Where must the galley exhaust fan be able to be shut off from?", ["Only the bridge", "From within the galley", "Only the engine control room", "Only at the fan itself"], 1, "Arrangements operable from within the galley for shutting off the exhaust fan."],
  ["Which item is NOT required on a galley range exhaust duct through accommodation?", ["Grease trap", "Automatic fire damper at the lower end", "Fixed fire-extinguishing means in the duct", "A UV lamp"], 3, "Grease trap, fire dampers, fan shut-off, fixed extinguishing (CO₂ or water spray) and inspection hatches."],
  ["Why can a galley heating element show low insulation resistance after standing unused?", ["The sheath rusts away", "The magnesium oxide insulation absorbs moisture", "The thermostat drifts", "The breaker ages"], 1, "MgO is hygroscopic; the element usually recovers when dried at reduced power, as the maker allows."],
  ["On an insulated (IT) ship system, what does a single element-to-earth fault usually cause?", ["An immediate breaker trip", "A low-insulation / earth-fault alarm", "A blackout", "Nothing measurable"], 1, "A single earth fault on an insulated system does not trip; it shows on the insulation monitor."],
  ["How do you estimate a healthy element’s cold resistance from its nameplate?", ["R = P / U", "R = U² / P", "R = U × P", "R = P² / U"], 1, "R = U² / P, e.g. 400 V and 4 kW gives 40 Ω (cold resistance is a little lower)."]] });
Object.assign(window.ETO_QUIZ, { laundry: [
  ["What caused the fire that sank the yacht Lady Candida in 2007 (MAIB)?", ["A galley fryer", "Accumulated lint in a tumble dryer’s air outlet", "A battery charger", "An engine-room fuel leak"], 1, "Lint blocked the dryer outlet; the dryer ran longer and the heat ignited the lint."],
  ["Why did Lady Candida’s fire detectors not warn the crew?", ["They were switched to test", "Their batteries were probably flat or removed", "They were heat detectors only", "The panel was in the laundry"], 1, "The MAIB flyer says the batteries in the smoke sensors were probably flat or removed."],
  ["What gives a washer-extractor both slow reversing wash and fast spin from one motor?", ["A star-delta starter", "A VFD", "A gearbox only", "Two separate motors always"], 1, "A variable frequency drive sets the drum speed for wash and extraction."],
  ["When should a washer-extractor’s door lock release?", ["As soon as the programme ends", "Only when the drum has stopped", "At any time if pressed hard", "When the heater switches off"], 1, "The lock is released only after the drum has stopped."],
  ["A dryer’s overheat cut-out keeps tripping. What is the most likely cause?", ["Too little load", "Blocked air flow – lint filter, duct or failed fan", "High supply voltage", "A dry room"], 1, "Restricted air flow lets the air overheat. Clean before resetting."],
  ["Which IEC standard covers commercial washing machines?", ["IEC 60335-2-7", "IEC 60335-2-122", "IEC 60092-101", "IEC 61850"], 1, "IEC 60335-2-122:2023. IEC 60335-2-7 covers household washing machines."],
  ["In the fire-protection rules, what kind of space is a laundry?", ["A control station", "A service space", "A machinery space of category A", "An open deck"], 1, "Laundries and drying rooms are listed among service spaces."],
  ["The laundry is running and a low-insulation alarm appears. What is a likely source?", ["The bridge radar", "A wet heater or water leak in a machine", "The emergency generator", "The gyrocompass"], 1, "Water and heaters make the laundry a usual suspect. Isolate the machines one by one."]] });
Object.assign(window.ETO_QUIZ, { telephones: [
  ["How many means of communicating orders from the bridge to the engine control position are required?", ["One", "Two independent means, one an engine-room telegraph", "Three", "Only a telephone"], 1, "SOLAS II-1/37 (UK reg. 41): two means, independent of each other, one being an engine-room telegraph."],
  ["Where must the engineers’ alarm be clearly audible?", ["On the bridge only", "In the engineers’ accommodation", "In the galley", "On deck"], 1, "SOLAS II-1/38: operated from the engine control position, audible in the engineers’ accommodation."],
  ["What powers a sound-powered telephone?", ["A 24 V battery", "The ship’s 230 V supply", "The speaker’s voice", "The exchange"], 2, "A dynamic transducer generates the signal from the voice – no battery or supply."],
  ["Why do sound-powered telephones have a push-to-talk button?", ["To save battery", "Only one person can talk at a time", "To call the exchange", "To reduce cable size"], 1, "Only one person can talk at a time on the shared talk circuit."],
  ["Which link must be provided to order and respond to steering commands?", ["Bridge – galley", "Bridge – steering gear compartment", "ECR – laundry", "Bridge – mooring deck"], 1, "A means of communication between the navigating bridge and the steering gear compartment."],
  ["On a UMS ship, vocal communication must link which positions?", ["Galley, laundry, bridge", "Engine room / ECR, bridge and engineers’ accommodation", "Only bridge and ECR", "Only ECR and cabins"], 1, "MSN 1671 Schedule 9 para 5."],
  ["Which telephone types does ISO 21792 list?", ["Only VoIP", "Automatic, common battery, battery-less and sound-powered", "Satellite only", "Wireless only"], 1, "ISO 21792:2019 covers these four; digital, LAN and wireless phones are excluded."],
  ["All automatic extensions go dead at once. What do you check first?", ["Each handset cord", "The exchange and its supply", "The sound-powered phones", "The GMDSS"], 1, "The exchange is the common point of failure for all automatic extensions."]] });
Object.assign(window.ETO_QUIZ, { entertainment: [
  ['What does a TVRO antenna’s stabilised pedestal do?', ['Records the CCTV streams', 'Keeps the dish pointed at the satellite as the ship moves', 'Converts the TV signal to IP', 'Powers the cabin receivers'], 1, 'The stabilised, motorised pedestal keeps tracking the satellite while the ship rolls, pitches and turns.'],
  ['Why should a TV antenna not be mounted at the same height as a radar?', ['The radar needs the TV signal', 'Class forbids any two antennas on one mast', 'The dome would block the radar’s GPS', 'Radar energy may overload the antenna'], 3, 'The maker’s guide warns that radar energy may overload the antenna; mount it well above the radar and outside its beam.'],
  ['Which coax does the KVH guide give for runs longer than 23 m (75 ft)?', ['RG-11', 'RG-6', 'RG-58', 'Cat 6'], 0, 'RG-6 for runs up to 23 m, RG-11 beyond that.'],
  ['What is a multiswitch used for?', ['Changing between PAL and NTSC', 'Selecting CCTV cameras on a monitor', 'Letting many receivers share one antenna, each with its own feed', 'Switching the antenna between main and emergency supply'], 2, 'With a quattro or dual LNB, a multiswitch feeds several receivers from one antenna; each acts as if it had its own dish.'],
  ['On UK passenger ships, where must the TV surveillance monitors for ro-ro spaces be fitted, besides the bridge?', ['Steering gear room', 'Engine control room', 'Master’s cabin', 'Crew mess room'], 1, 'Reg. 89 requires the TV surveillance and leakage-detection monitors in the engine control room as well as on the bridge.'],
  ['What maximum power per port does IEEE 802.3at (PoE+) give at the switch?', ['4 W', '100 W', '30 W', '15.4 W'], 2, '802.3af gives up to 15.4 W per port, 802.3at (PoE+) up to 30 W.'],
  ['What did the 2022 MLC amendments (in force 23 December 2024) add to Standard A3.1?', ['A TV in every cabin', 'Free satellite TV subscriptions', 'CCTV in crew areas', 'Social connectivity'], 3, 'Social connectivity was added to the recreational facilities the ship must provide.'],
  ['TV works until the ship turns onto one heading, then the picture drops. Most likely cause?', ['Blockage by a mast, funnel or crane', 'Multiswitch failure', 'Wrong receiver language', 'LNB has no power at all'], 0, 'Masts, funnels and cranes create blocked sectors; note the heading and compare.']
] });

Object.assign(window.ETO_QUIZ, { hotwater: [
  ['What is the job of the circulating pump in a hot water system?', ['Raise the water pressure for showers', 'Keep hot water moving round the loop so the pipes stay hot', 'Drain the calorifier', 'Cool the immersion heater'], 1, 'It returns water to the calorifier so the water does not stand and cool into the range where Legionella grows.'],
  ['In the immersion heater circuit, what does the safety cut-out do?', ['Controls the normal water temperature', 'Switches the circulating pump', 'Cuts the heater if the water overheats, independent of the thermostat', 'Measures insulation resistance'], 2, 'It is an independent high limit if the thermostat fails; find out why it tripped before resetting it.'],
  ['Which hot water storage temperature does UK HSE guidance give for Legionella control?', ['60 °C or above', '40 °C', '45 °C', '30 °C'], 0, 'Store hot water at 60 °C or above and distribute at 50 °C or above (land guidance; follow the company procedure).'],
  ['How do people usually catch Legionnaires’ disease?', ['Drinking cold water', 'Touching hot pipes', 'Eating food from the galley', 'Breathing in fine water spray, e.g. from showers'], 3, 'Inhaling contaminated spray, which is why shower heads and little-used outlets matter.'],
  ['According to MGN 481, which heating medium should not be used for heat transmission within the accommodation?', ['Steam', 'Hot water', 'Warm air', 'Electricity'], 0, 'MGN 481 6.1: hot water, warm air, electricity, steam or equivalent – but not steam within the accommodation.'],
  ['MGN 38 recommends ship AC filters are inspected how often?', ['Yearly', 'Weekly', 'Every 5 years', 'Only at dry dock'], 1, 'Weekly inspection, washing or replacing as needed; system cleaning at intervals of not more than 3 months.'],
  ['On an insulated (IT) system, an immersion heater element develops a fault to earth. What do you expect?', ['The breaker trips at once', 'The thermostat opens', 'An earth-fault alarm, not a trip', 'The pump stops'], 2, 'A single earth fault on an IT system shows on the earth-fault monitor; isolate and test each element.'],
  ['Hot water is hot near the calorifier but lukewarm at far outlets. What do you check first?', ['The galley range', 'The TV antenna', 'The emergency generator', 'That the circulating pump is running and valves are open'], 3, 'A stopped pump, air lock or closed valve lets the far end of the loop cool.']
] });

Object.assign(window.ETO_QUIZ, { cabinelec: [
  ['Under MSN 1671 Schedule 11, what must be marked on or near each overload protective device?', ['The cabin number only', 'The circuit’s current capacity and the device rating or setting', 'The date of the last survey', 'The ETO’s name'], 1, 'Para 8: the current carrying capacity of the circuit and the rating or setting of the device.'],
  ['Why can a shaver supply unit be used without earthing the shaver?', ['It runs on DC', 'It is fused at 1 A', 'It uses a safety isolating transformer supplying one device', 'Shavers never fail'], 2, 'MSN 1671 Sch. 11 para 1(b): up to 250 V from a safety isolating transformer supplying only one consuming device.'],
  ['What does MSN 1671 Schedule 11 say about batteries and sleeping spaces?', ['Batteries must not be installed in sleeping accommodation spaces', 'Only lithium batteries are allowed', 'Batteries need a smoke detector above them', 'Nothing'], 0, 'Para 9: accumulator batteries shall not be installed in sleeping accommodation spaces.'],
  ['According to COSWP, what must a seafarer do before connecting a personal appliance to the ship’s supply?', ['Nothing', 'Test it with a megger', 'Fit a bigger fuse', 'Get a responsible officer’s approval'], 3, 'COSWP 3.12.12.'],
  ['What does COSWP say about charging laptops, phones and e-cigarettes?', ['Charge only at night', 'Do not leave them charging unattended', 'Charge only from shaver sockets', 'Charge only in the engine room'], 1, 'COSWP 5.2.5 and 3.3.4: never leave lithium-ion devices charging unattended; use the correct charger.'],
  ['A fixed cabin space heater must…', ['Be portable so it can be moved', 'Have a timer', 'Be fixed in position with no element exposed so clothing or curtains can be set on fire', 'Be fed from the emergency switchboard'], 2, 'MSN 1671 Sch. 11 para 10; COSWP 5.2.8 adds that guards must stay in position.'],
  ['Where sockets are supplied at different voltages, what is required?', ['They are clearly marked and plugs of one supply do not fit the other', 'They are painted red', 'They are all fitted with RCDs', 'Only one voltage may be used per deck'], 0, '46 CFR 111.79-13 (US) and MGN 629 8.1.8 (UK fishing vessels).'],
  ['On an insulated (IT) system, a cabin light fitting fills with water. What do you expect first?', ['The main breaker trips', 'An earth-fault alarm on the insulation monitor', 'The generator stops', 'Nothing can happen'], 1, 'A single earth fault on an IT system gives an alarm; isolate the fitting and trace the fault.']
] });

Object.assign(window.ETO_QUIZ, { hospcall: [
  ['According to MGN 481, what should each hospital bed have for calling help?', ['A telephone to the bridge', 'An electric bell push communicating with the sleeping room of the person in charge of the patient', 'A PA microphone', 'A fire alarm call point'], 1, 'MGN 481 19.7(d).'],
  ['How bright should the portable lamp in a permanent hospital be (MGN 481)?', ['100 lumens', '200 lumens', '600 lumens', '1000 lumens'], 2, '19.6: 600 lm in a permanent hospital, 400 lm in a hospital ward.'],
  ['On many maker systems, why must someone go to the room to clear a call?', ['The visual alarm stays on until reset in the room', 'The buzzer cannot be silenced anywhere', 'The bridge must log it first', 'The system restarts automatically'], 0, 'Reset is at the bed call unit or a reset unit in the room.'],
  ['Which other call alarm is often part of the same maker system as the hospital call?', ['The engine telegraph', 'The navigation lights alarm', 'The bilge alarm', 'The refrigerated-room (man-trapped) alarm'], 3, 'Makers combine hospital and refrigerator-room alarms in one system.'],
  ['Hospital beds per crew under MGN 481 19.3?', ['One bed per 50 seafarers (or fraction), up to 4', 'One per 10, no limit', 'Two beds always', 'One per 100, up to 2'], 0, '19.3: one bed per 50 seafarers or fraction, up to a maximum of 4.'],
  ['What lighting level does the MGN 481 annex give at general measurement points in a hospital ward?', ['10 lux', '300 lux', '50 lux', '500 lux'], 2, 'Annex: 50 lux general, 100 lux at any washbasin.'],
  ['After a blackout test, what should you do with the hospital call system?', ['Nothing', 'Check it restarted and test a call', 'Replace all call units', 'Switch it off until the next port'], 1, 'Confirm the control unit restarted and that a call reaches the indicators.'],
  ['A bathroom call unit gives false calls. Likely cause?', ['Moisture in the unit', 'Wrong lamp colour', 'Too many beds', 'High ambient light'], 0, 'Moisture, a stuck button or cable damage; dry and reseal wet units.']
] });

Object.assign(window.ETO_QUIZ, { watermist: [
  ['SOLAS II-2/10.5.6 local application systems are required in category A machinery spaces above what volume?', ['100 m³', '500 m³', '1,000 m³', '5,000 m³'], 1, 'Category A machinery spaces above 500 m³ (passenger ships ≥ 500 GT, cargo ships ≥ 2,000 GT).'],
  ['Which of these is NOT listed as an area to protect by local application?', ['Boiler fronts', 'Purifiers for heated fuel oil', 'The steering gear hydraulic unit', 'Fire hazard portions of engines for propulsion and power generation'], 2, 'SOLAS 10.5.6.3: engines, boiler fronts, incinerators and purifiers for heated fuel oil.'],
  ['In a periodically unattended machinery space, how must the local application system be released?', ['Manual only', 'Automatic only', 'Both automatic and manual', 'From shore only'], 2, 'UMS spaces need automatic and manual release; continuously manned spaces need only manual.'],
  ['Where must the local application alarm sound when the system is activated?', ['In the protected space and at continuously manned stations', 'Only in the Master’s cabin', 'Only on deck', 'Nowhere – it is silent'], 0, 'SOLAS 10.5.6.4: visual and distinct audible alarm, naming the system activated.'],
  ['Should activating the local application system require stopping the engine?', ['Yes, always', 'Only on cargo ships', 'Only at night', 'No – it must work without engine shutdown, evacuation or sealing'], 3, 'SOLAS 10.5.6.3 and MSC/Circ.1082.'],
  ['Which IMO circular revised MSC/Circ.913 for local application systems?', ['MSC.1/Circ.1387', 'MSC/Circ.1165', 'A.800(19)', 'MSC.1/Circ.1432'], 0, 'MSC.1/Circ.1387; Circ.1165 is total flooding, A.800(19) accommodation, Circ.1432 maintenance.'],
  ['Minimum enclosure rating for local application components inside the protected space?', ['IP00', 'IPX4', 'IP20', 'No requirement'], 1, 'IPX4, and only for components in the protected space (MSC/Circ.1082 interpretation).'],
  ['A section valve does not open on test, but the pump starts. What do you check first?', ['The fresh water tank level', 'The boiler burner', 'Voltage at the valve actuator and its coil / cable', 'The galley exhaust fan'], 2, 'The pump start proves the panel released; check the output to that section’s valve.']
] });
Object.assign(window.ETO_QUIZ, { co2fixed: [
  ['How many separate controls must be operated to release CO₂ into a protected space (FSS Code ch. 5)?', ['One push-button', 'Two – one opens the pipe valve, one discharges the containers', 'Three key switches', 'None – release is automatic'], 1, 'Two separate controls in a release box: one opens the valve of the piping to the space, the second discharges the gas, and positive means ensure they work only in that order.'],
  ['What is the minimum time the pre-discharge alarm must sound before the gas is released?', ['5 s', '10 s', '20 s', '2 min'], 2, 'The alarm must run for the time needed to evacuate the space and never less than 20 s before release.'],
  ['What typically starts the pre-discharge alarm automatically?', ['Opening the release box door', 'A smoke detector', 'Starting the fire pump', 'The general alarm button'], 0, 'The FSS Code gives opening the release cabinet door as the example of automatic activation.'],
  ['For a machinery space, how much of the CO₂ must the piping deliver within 2 minutes?', ['50 %', '67 %', '100 %', '85 %'], 3, 'FSS Code ch. 5, 2.2.1: 85 % of the gas within 2 minutes for machinery spaces.'],
  ['In the MAIB Eddystone and Red Eagle cases, where did the leaking CO₂ go?', ['Into the engine room', 'Into the CO₂ room, with the distribution valve closed', 'Into the accommodation', 'Overboard'], 1, 'Leaking cylinder valves released gas into the CO₂ room; the engine room valve stayed closed.'],
  ['What is the purpose of the manifold pressure switch on a high-pressure CO₂ bank?', ['To start the fans', 'To measure the fire temperature', 'To alarm on leakage from cylinder valves into the manifold', 'To release the pilot cylinders'], 2, 'It should warn of cylinder valve leakage; MAIB found switches set far too high to raise the alarm.'],
  ['How is each electric refrigerating unit of a low-pressure CO₂ tank supplied?', ['From the main switchboard busbars by a separate feeder', 'From the emergency lighting panel', 'From a UPS only', 'Both from one shared feeder'], 0, 'MSC.206(81): each electric refrigerating unit has its own feeder from the main switchboard busbars.'],
  ['How often must all CO₂ system control valves be internally inspected under MSC.1/Circ.1432?', ['Every year', 'Every 2 years', 'Every 10 years', 'Every 5 years'], 3, 'MSC.1/Circ.1432 calls for internal inspection of all control valves at least every 5 years.']
] });
Object.assign(window.ETO_QUIZ, { firepumps: [
  ['How many independently driven fire pumps must a cargo ship of 1,000 GT and upwards have (SOLAS II-2/10.2.2.2)?', ['One', 'Two', 'Three', 'Four'], 1, 'Cargo ships of 1,000 GT and upwards need at least two independently driven fire pumps.'],
  ['When is an emergency fire pump required on a cargo ship?', ['Always on ships over 500 GT', 'Only on tankers', 'If a fire in one compartment could put all the fire pumps out of action', 'Only on ships with UMS'], 2, 'SOLAS II-2/10.2.2.3.1.2: then an emergency fire pump with its power source and sea connection outside that space is required.'],
  ['What is the minimum capacity of the emergency fire pump (FSS Code ch. 12)?', ['40 % of the total required fire pump capacity, and not less than 25 m³/h (15 m³/h for cargo ships under 2,000 GT)', '100 % of one main fire pump', '10 m³/h', '80 % of the total capacity'], 0, 'FSS Code ch. 12, 2.2.1.1.'],
  ['Where must the fire main isolating valves for the machinery-space section be fitted?', ['Inside the engine control room', 'On the bridge', 'Next to the main fire pumps', 'Outside the machinery spaces, in an easily accessible and tenable position'], 3, 'SOLAS II-2/10.2.1.4.1.'],
  ['A diesel emergency fire pump that cannot be hand-started must allow how many starts?', ['Three in 30 min', 'At least six within 30 min, and at least two within the first 10 min', 'One per hour', 'Unlimited'], 1, 'FSS Code ch. 12, 2.2.2.1.'],
  ['How much fuel must the service tank of a diesel emergency fire pump hold?', ['1 h at full load', '18 h at full load', 'At least 3 h at full load, with reserves for 15 h more outside the category A machinery space', '36 h at half load'], 2, 'FSS Code ch. 12, 2.2.2.2.'],
  ['On a cargo ship with a periodically unattended machinery space, how is immediate water from the fire main provided?', ['By remote start of a main fire pump from the bridge and fire control station, if any, or permanent pressurisation of the fire main', 'By the emergency fire pump only', 'By gravity from a header tank', 'Not required'], 0, 'SOLAS II-2/10.2.1.2.2.2.'],
  ['What does MSC.1/Circ.1388 require for the emergency fire pump suction?', ['A foot valve only', 'A self-priming pump in every case', 'A suction in the engine room', 'Fully submerged in the stated conditions, with NPSH available greater than NPSH required'], 3, 'MSC.1/Circ.1388 interprets FSS Code ch. 12, 2.2.1.3 for cargo ships built on or after 1 January 2012.']
] });
Object.assign(window.ETO_QUIZ, { firedoors: [
  ['What happens to a fire door with a fail-safe hold-back if the holder loses its power supply?', ['It stays open', 'The door is released and closes', 'It locks open until reset', 'It sounds an alarm only'], 1, 'Fail-safe hold-back: loss of supply releases the door. For passenger ship fire doors SOLAS II-2/9.4.1.1.5 requires automatic closing on disruption of the control system or central power.'],
  ['Are hold-back hooks allowed on self-closing fire doors?', ['Yes, always', 'Only in the engine room', 'No – but fail-safe hold-back arrangements with remote release may be used', 'Only on cabin doors'], 2, 'SOLAS II-2/9.4.2.2.'],
  ['Within what time must a hinged passenger ship fire door close from the start of its movement?', ['10 to 40 s', '1 to 5 s', '60 to 90 s', 'Within 2 min'], 0, 'SOLAS II-2/9.4.1.1.5.2: no more than 40 s and no less than 10 s, ship upright.'],
  ['From where must power ventilation of machinery spaces be stoppable?', ['Only from the engine control room', 'Only locally at each fan', 'From the bridge only', 'From two positions, one outside the space, separate from the stops for other spaces'], 3, 'SOLAS II-2/5.2.2.2.'],
  ['What must a fire damper in a steel duct over 0.075 m² through an “A” class division have?', ['Automatic operation, manual closing from both sides and an open / closed indicator', 'Only a manual handle on one side', 'A remote stop on the bridge only', 'Nothing – dampers are optional'], 0, 'SOLAS II-2/9.7.3.1.2.'],
  ['On a cargo ship, where can the galley exhaust fans be shut off from?', ['Only from the bridge', 'From within the galley', 'Only from the engine room', 'They cannot be stopped'], 1, 'SOLAS II-2/9.7.5.2: arrangements operable from within the galley.'],
  ['Where must the main inlets and outlets of ventilation systems be closed from?', ['From inside the space', 'From the funnel', 'From outside the spaces being ventilated, marked and showing open or closed', 'From the fire pump room'], 2, 'SOLAS II-2/5.2.1.1.'],
  ['Which plan shows the fan control positions, dampers and fan identification numbers?', ['The cable schedule', 'The stability booklet', 'The muster list', 'The fire control plan'], 3, 'SOLAS II-2/15.2.4: general arrangement (fire control) plans.']
] });
Object.assign(window.ETO_QUIZ, { drilling: [
  ['What does DNV-OS-E101 require for the electrical power distribution to drilling?', ['One switchboard is enough', 'Split into at least two rooms so one failure does not lose all essential drilling functions', 'All drilling loads on the emergency switchboard', 'Only battery supply'], 1, 'DNV-OS-E101 Ch.2 Sec.4 [2.1.5].'],
  ['Which function must be possible on emergency power to secure the well?', ['Running the galley', 'Full drilling at rated speed', 'Recharging the BOP control system accumulators', 'Charging the lifeboats'], 2, 'DNV-OS-E101 lists transferring and circulating drilling fluids, recharging BOP accumulators, hoisting / lowering in some cases and adjusting riser tension.'],
  ['When the drawworks lowers a heavy string, what does the drive motor do?', ['Works as a generator, feeding energy back to the drive', 'Draws maximum current from the switchboard', 'Stops and the drum free-wheels', 'Reverses its supply phases'], 0, 'Lowering under load: the motor brakes electrically and regenerates energy into the drive.'],
  ['Where does regenerated drawworks energy go if it cannot be used elsewhere?', ['Into the mud pumps', 'Into the cooling water', 'Into the emergency generator', 'Into the braking resistor as heat'], 3, 'The braking chopper sends DC link energy to the braking resistor.'],
  ['What minimum static torque must a friction-only drawworks main brake give (DNV)?', ['100 %', '200 % of the static torque at maximum rated load with full drum', '125 %', '50 %'], 1, 'DNV-OS-E101 Ch.2 Sec.5 [5.2.7].'],
  ['What must the drawworks emergency stop system be able to do if the main brake fails?', ['Only sound an alarm', 'Trip all generators', 'Stop, hold and safely lower the load, independent of the main brake', 'Release the load'], 2, 'DNV-OS-E101 Ch.2 Sec.5 [5.2.8].'],
  ['Lighting and electrical equipment in the derrick must be…', ['Ex-certified or tripped on gas detection', 'IP20', 'Fed only from the emergency switchboard', 'Switched off during drilling'], 0, 'DNV-OS-E101 Ch.2 Sec.5 [2.2.4].'],
  ['An older drilling unit with SCR drives uses which motors for the drawworks and mud pumps?', ['Synchronous motors', 'Stepper motors', 'Single-phase motors', 'DC motors fed with controlled DC from thyristor bridges'], 3, 'SCR systems convert AC to variable DC for DC motors (from search results on drilling SCR systems).']
] });
Object.assign(window.ETO_QUIZ, { ssas: [
  ['What happens on board when an SSAS activation point is operated?', ['The general alarm sounds', 'Nothing – no alarm or indication is raised on board', 'A red lamp flashes on the bridge', 'The VHF sends a DSC call to nearby ships'], 1, 'MSC.147(77) 5.1: the alert is covert.'],
  ['How many SSAS activation points are required at least?', ['One, anywhere', 'Three', 'Two, one of them on the navigation bridge', 'One in every cabin'], 2, 'MSC.147(77) 1.1 and MSC/Circ.1072.'],
  ['What must the SSAS transmission include?', ['Ship identity and current position with date and time', 'Only the ship name', 'A voice message from the master', 'The cargo manifest'], 0, 'MSC.147(77) 6.1.'],
  ['Who is the ship security alert addressed to?', ['All ships within 20 NM', 'The nearest coast radio station by VHF', 'The pilot station', 'A shore station – a competent authority designated by the Administration'], 3, 'MSC.147(77): addressed to a shore station, not to ship stations.'],
  ['What must activation points be protected against?', ['Water only', 'Inadvertent operation – but without seals, lids or covers to break', 'Being used from the bridge', 'Power failure'], 1, 'MSC.147(77) 4.1.'],
  ['If the SSAS is powered from the main source, what else is needed?', ['Nothing', 'A second antenna', 'The ability to operate it from an alternative source of power', 'A dedicated generator'], 2, 'MSC.147(77) 3.1.'],
  ['What must be done before an SSAS test?', ['Notify those concerned so the test does not cause an emergency response', 'Nothing – tests are silent', 'Sound the general alarm', 'Switch off the GMDSS'], 0, 'MSC/Circ.1155 part II.'],
  ['How long does an activated SSAS alert continue?', ['One transmission only', '10 minutes', 'Until the GMDSS is reset', 'Until it is deactivated and / or reset'], 3, 'MSC.147(77) 6.2.']
] });
Object.assign(window.ETO_QUIZ,{bridgewin:[
['SOLAS V/22.1.9.4 asks for a clear view, at all times and regardless of weather, through at least how many bridge front windows?',['One','Two','Three','All of them'],1,'At least two front windows, and more depending on the bridge configuration (IACS Rec 95 B 6.5).'],
['Which bridge windows must NOT be fitted under SOLAS V/22.1.9.3?',['Laminated windows','Heated windows','Polarised and tinted windows','Toughened windows'],2,'Polarised and tinted windows are prohibited; the UK permits only clear, toughened glass (MGN 610).'],
['After the wiper is switched off, what keeps the motor running until the blade is clear of the view?',['The park switch on the motor','The wash pump','The intermittent timer','The dimmer'],0,'A cam-operated park switch keeps feeding the motor until the arm reaches the park position.'],
['IACS Rec 95 says clear-view screens, if fitted, should NOT be in the windows in front of…',['The bridge wings','The chart table','The centre line','The manual steering position and the radars'],3,'Rec 95 B 6.5.2: not in front of the manual steering position and radars, and not more than one each side of the centre line.'],
['What audio band must a sound reception system receive (MSC.86(70))?',['20 Hz – 20 kHz','70 Hz – 820 Hz','1 kHz – 4 kHz','300 Hz – 3.4 kHz'],1,'Sound signals from all directions in the band 70 Hz – 820 Hz.'],
['A sound reception system is required when the bridge is…',['Fitted with a VDR','Above 30 m height','Totally enclosed','Fitted with a clear-view screen'],2,'On a totally enclosed bridge the OOW cannot otherwise hear outside sound signals (SOLAS V/19.2.1.8).'],
['How should the sound reception system volume be adjusted (MSC.86(70))?',['By one volume control only','Separately for each microphone','Automatically only','It must not be adjustable'],0,'One volume control only, able to set the signal at least 10 dB(A) above the bridge noise.'],
['A heated window does not clear and you find the overheat cut-out open. What do you do?',['Bridge the cut-out','Replace the glass at once','Run the heating continuously by hand','Find the cause per the maker’s manual – never bypass the cut-out'],3,'Overheated glass can crack; find the cause (controller, sensor) and follow the maker’s manual.']]});
Object.assign(window.ETO_QUIZ,{whistle:[
['How long is a “prolonged blast” (COLREG Rule 32)?',['About 1 second','4 to 6 seconds','8 to 10 seconds','About 2 seconds'],1,'Short blast about 1 s; prolonged blast 4 to 6 s.'],
['What is the whistle fundamental frequency range for a ship of 200 m or more (Annex III)?',['250 – 700 Hz','130 – 350 Hz','70 – 200 Hz','700 – 2000 Hz'],2,'70–200 Hz for 200 m or more; 130–350 Hz for 75–200 m; 250–700 Hz under 75 m.'],
['A power-driven vessel making way in restricted visibility sounds…',['One prolonged blast at intervals of not more than 2 minutes','Two prolonged blasts every minute','One short blast every 2 minutes','Bell for 5 s every minute'],0,'COLREG Rule 35(a).'],
['What is the limit for the ship’s own whistle at the listening posts (Annex III)?',['90 dB(A)','130 dB','143 dB','110 dB(A), and as far as practicable 100 dB(A)'],3,'Annex III 1(e).'],
['Whistles more than 100 m apart must…',['Be sounded together','Not be sounded simultaneously','Have the same frequency','Be electric'],1,'Annex III 1(f); and only one is used for manoeuvring and warning signals (Rule 34(f)).'],
['On an air whistle, what does the whistle panel operate?',['The air compressor','The reducing valve','A solenoid valve that lets working air to the whistle','The receiver drain'],2,'The panel opens the solenoid valve; the whistle sounds while it is open.'],
['Why is a whistle heater fitted?',['To keep the valve and whistle free of ice','To change the tone','To dry the push buttons','To charge the battery'],0,'Ice in the whistle, valve or air line can silence it.'],
['IACS Rec 95 places whistle control buttons at which bridge-wing workstation?',['Planning','Communication','Safety operations','Docking'],3,'Rec 95 lists whistle control buttons at the docking workstations on the bridge wings.']]});
Object.assign(window.ETO_QUIZ,{helideck:[
['What colour are helideck perimeter lights (MODU Code 13.5.20)?',['White','Green','Yellow','Blue'],1,'Green, omnidirectional, at not more than 3 m intervals around the TLOF.'],
['What does a flashing red helideck status light mean to the pilot?',['Deck ready','Refuelling available','Do not land / move clear of landing area','Wind over limits only'],2,'MODU Code 13.5.26 footnote.'],
['At what rate do status lights flash with no helicopter on deck?',['120 flashes per minute','60 flashes per minute','30 flashes per minute','Steady, not flashing'],0,'120 per minute, reduced to 60 per minute with a helicopter on deck.'],
['How long must the MODU emergency source supply the helideck perimeter and status lights?',['30 min','3 h','4 days','18 h'],3,'MODU Code 5.4.6.1.8 – emergency lighting for 18 h.'],
['If an H₂S alarm at the main control point is not answered, after how long is the status light activated automatically?',['30 s','2 min','5 min','10 min'],1,'MODU Code 9.12.1.'],
['Perimeter lights brighter than 60 cd are allowed only if…',['They are LED','The deck is grated','A control can reduce them to 60 cd for night use','They are flush-fitted'],2,'MODU Code table 13-2 footnote.'],
['What does the helideck motion-sensing system measure or calculate?',['Pitch, roll and heave at the helideck','Only wind speed','Only deck temperature','Rotor speed'],0,'MODU Code 13.6.'],
['Where should the HMS display be located?',['At the helideck edge','In the engine control room','In the HLO cabin','At the aeromobile VHF radio station'],3,'So the information can be relayed to the pilot (MODU Code 13.6).']]});
Object.assign(window.ETO_QUIZ,{lightning:[
['Which masts need lightning protection under DNV Pt.4 Ch.8 I 601?',['All steel masts','Masts or topmasts of non-conductive material','Only radar masts','Only masts over 30 m'],1,'All vessels with masts or topmasts of non-conductive material.'],
['Minimum cross-section of a primary lightning conductor (DNV)?',['5 mm² copper','16 mm² copper','70 mm² copper','2.5 mm² copper'],2,'70 mm² copper, or aluminium with equivalent surge capacity.'],
['How far must the copper spike reach above the mast (DNV)?',['At least 300 mm','At least 50 mm','At least 1 m','It must be flush'],0,'Copper spike of at least 12 mm diameter reaching at least 300 mm above the mast.'],
['On a metal hull, where does the lightning conductor end?',['At the earth bar on the bridge','At a copper plate on deck','At the emergency switchboard','At the nearest point of the metal hull'],3,'DNV I 601 e.'],
['On a non-metal hull the conductor ends at a copper plate of at least…',['0.05 m²','0.25 m², immersed under all conditions of heel','1 m² on deck','0.1 m² inside the hull'],1,'DNV I 601 d.'],
['What is a common sign that a coax surge arrester has worn out?',['The antenna turns red','The breaker trips','High VSWR','The GNSS shows a wrong date'],2,'Arresters often fail as a source of high VSWR rather than an open circuit (general radio guidance).'],
['Why are earth connections arranged so circulating currents do not flow through them?',['To avoid interference with radio, radar, communication and control circuits','To save copper','To reduce cable weight','To allow hull return distribution'],0,'DNV Sec.2 C 103 b (IACS UR E11).'],
['After a lightning strike near the ship, what should the ETO do?',['Nothing if the lights stay on','Only reset the GNSS','Wait for the next survey','Check all nav and radio equipment, conductors and bonds, then record and report'],3,'Damage can appear on equipment far from the strike.']]});
Object.assign(window.ETO_QUIZ,{navtex:[
['On which frequency is the International NAVTEX service broadcast?',['490 kHz','518 kHz','2187.5 kHz','4209.5 kHz only'],1,'518 kHz in English; 490 and 4209.5 kHz are national services.'],
['Which B2 subjects cannot be deselected on the receiver?',['C, E, F','G, H, J','A, B, D and L','Only Z'],2,'NAVTEX Manual 5.3.4.'],
['What does B2 = D mean?',['Search and rescue information, piracy warnings, tsunamis – sounds the alarm','Meteorological forecasts','Ice reports','No message on hand'],0,'D sets off the receiver alarm, reset only manually.'],
['A message numbered B3B4 = 00…',['Is a test message','Is ignored','Is printed only once a day','Cannot be rejected and overrides all selections'],3,'NAVTEX Manual 5.4.3.'],
['What is the designed maximum range of a NAVTEX transmitter?',['50 nm','About 400 nm','1000 nm','Worldwide'],1,'NAVTEX Manual 5.2.3.'],
['Why is a repeated message not printed again?',['The printer is off','The station stops sending','Its identity B1B2B3B4 is stored for about 72 hours','The B2 character changes'],2,'Message identities are stored and erased after 60–72 h.'],
['What marks the start and end of a NAVTEX message?',['ZCZC … NNNN','START … END','SOS … AR','BT … SK'],0,'ZCZC B1B2B3B4 at the start, NNNN at the end.'],
['How long must B1/B2 selections survive a power interruption (MSC.148(77))?',['1 minute','10 minutes','30 minutes','Interruptions shorter than 6 h'],3,'MSC.148(77) 6.3.1.']]});
Object.assign(window.ETO_QUIZ,{vhfmfhf:[
['On which VHF channel is the dedicated DSC watch kept?',['16','70','13','6'],1,'MSC.511(105) A 2.4.6.'],
['What is the VHF transmitter output power range (MSC.511(105))?',['1 to 5 W','50 to 100 W','6 to 25 W, reducible to under 1 W','Exactly 60 W'],2,'MSC.511(105) B 3.'],
['How long must the distress button be held to send a DSC distress alert?',['At least 3 seconds','0.5 seconds','10 seconds','Until a reply is heard'],0,'Flashing light and intermittent sound start at once; the alert goes after 3 s.'],
['What counts as the first of the two independent actions for a distress alert?',['Selecting the channel','Entering the MMSI','Pressing PTT','Lifting the protective lid'],3,'MSC.511(105) A 2.8.'],
['Which is the MF DSC distress frequency?',['2182 kHz','2187.5 kHz','2177 kHz','518 kHz'],1,'2182 kHz is MF voice; 2177 kHz is DSC routine; 518 kHz is NAVTEX.'],
['Minimum MF/HF transmitter output power (MSC.512(105))?',['6 W','25 W','60 W','400 W'],2,'At least 60 W; over 400 W on MF must be reducible to 400 W.'],
['How fast must a scanning MF/HF DSC watch receiver cover all selected channels?',['Within 2 seconds','Within 10 seconds','Within 1 minute','Within 5 minutes'],0,'MSC.512(105) A 2.4.7.'],
['A VHF DSC manual position older than how long triggers an alert?',['10 minutes','1 hour','24 hours','4 hours'],3,'MSC.511(105) D 1.2.7; over 23.5 h it is erased.']]});
Object.assign(window.ETO_QUIZ,{epirbsart:[
['How long must the battery of a 406 MHz EPIRB operate it?',['24 hours','At least 48 hours','96 hours','8 hours'],1,'MSC.471(101) A 2.4.'],
['Before what depth must an installed EPIRB release and float free?',['10 m','20 m','4 m','1 m'],2,'MSC.471(101) A 2.6.3 – at any list or trim.'],
['What should the EPIRB lanyard NOT be tied to?',['The ship or the bracket','A liferaft','A lifeboat','A person in the water'],0,'MSC.471(101) A 2.3.10; MSC.1/Circ.1040/Rev.2 4.15.'],
['A radar SART must work on standby for 96 h and then transmit for how long?',['1 hour','4 hours','48 hours','8 hours'],3,'A.802(19) 2.2, continuously interrogated at 1 kHz.'],
['Within what time after activation must an AIS-SART transmit?',['5 seconds','1 minute','5 minutes','15 minutes'],1,'MSC.246(83) 2.6.'],
['What is the minimum effective radiated power of a survival craft portable VHF?',['1 W','5 W','0.25 W','25 W'],2,'MSC.515(105) 7; above 1 W a switch reduces it to 1 W or less.'],
['How is the expiry date of a portable VHF primary battery worked out?',['Date of manufacture of the cells + shelf life','Date of installation + 5 years','Date of first use + 8 hours','Date of last survey + 12 months'],0,'MSC.515(105) 13.2; a broken seal voids it.'],
['Shore-based maintenance of an EPIRB is required at intervals not exceeding…',['12 months','17 months','2 years','5 years'],3,'SOLAS IV/15; MSC.1/Circ.1039/Rev.1 4.2.']]});
Object.assign(window.ETO_QUIZ,{magcompass:[
['Apart from its lighting, what electrical supply does a magnetic compass need to operate?',['24 V DC','None','The emergency switchboard','A UPS'],1,'A.382(X) 7.2.'],
['What must every THD heading output indicate?',['Magnetic heading','Compass heading','True heading','Heading relative to the bow'],2,'MSC.116(73) 4.2.1.'],
['What must be kept near each magnetic compass?',['Its table or curve of residual deviations','The radio log','The gyro settling log','The VDR test report'],0,'A.382(X) annex I 3.'],
['Equipment installed near the compass must be marked with…',['Its IP rating','Its weight','Its supply voltage','Its minimum safe distance from the compass'],3,'A.694(17) 6.3.'],
['The static error of a THD must be less than…',['±0.2°','±1.0°','±1.5°','±5°'],1,'MSC.116(73) 4.3.2.2.'],
['Steering compass safe distances may be reduced to 65 % of the standard compass values, but not below…',['0.3 m','0.5 m','1 m','3 m'],2,'A.382(X) 8.3.'],
['What illumination must a magnetic compass have?',['Primary and emergency, with dimming','Daylight only','Emergency only','A torch kept nearby'],0,'A.382(X) 7.1.'],
['Which ships must carry a THD (or other means) under SOLAS V/19?',['All ships','Only ships of 50 000 GT and upwards','Only tankers','300 GT and upwards and passenger ships'],3,'Feeds heading to radar, plotting aid and AIS.']]});
Object.assign(window.ETO_QUIZ,{provref:[
['Under SI 1997/1508 reg 31(7), what must be fitted inside every cold store room?',['A CO₂ detector','An internal means of sounding an external alarm','A telephone','A fire extinguisher'],1,'Plus a means of releasing the door fastenings from the inside.'],
['Where is the red warning light for a cold store room?',['Inside the room, on the cooler','In the ECR','Outside the room or group of rooms, in its lighting circuit','On the compressor panel'],2,'SI 1997/1508 reg 31(7).'],
['From where should a cold store room be entered?',['A passageway, galley, pantry or another cold store room','The engine room','An open deck only','A cabin'],0,'Reg 31(4); MGN 481 18.2.'],
['On a pump-down plant, what stops the compressor when all room solenoids are closed?',['The room thermostat','The HP switch','The oil pressure switch','The LP switch'],3,'Suction pressure falls and the LP switch stops it; it restarts when pressure rises.'],
['Why are evaporator fans restarted only after a delay at the end of defrost?',['To save power','So water drips off and the coil cools before air is blown','To reset the timer','To test the alarm'],1,'Fan delay – typical sequence, maker’s settings govern.'],
['What normally ends an electric defrost?',['The man-trapped alarm','The LP switch','The termination thermostat, with a maximum time as back-up','The door switch'],2,'Typical sequence – check the maker.'],
['Water and ice on the floor under a freezer cooler most likely means…',['A failed drain line heater or blocked drain','Too much refrigerant','A failed HP switch','A wrong room temperature setting'],0,'Measure the drain heater current and clear the drain.'],
['How must fire detectors in refrigerated compartments be tested on ships built on or after 1 July 2014?',['They are not tested','Only at dry dock','By the maker every 5 years','With procedures suited to cold spaces'],3,'FSS Code ch. 9 as amended by MSC.339(91).']]});
Object.assign(window.ETO_QUIZ, {
  cableguide: [
    ["What does the rating 0.6/1 kV on a power cable mean?",
      ["0.6 kV between conductors, 1 kV to earth", "0.6 kV conductor-to-earth (U0), 1 kV between conductors (U)", "0.6 kV test voltage, 1 kV breakdown voltage", "0.6 kV continuous, 1 kV for one minute"], 1,
      "U0/U: 0.6 kV is the rated voltage between conductor and earth, 1 kV between conductors."],
    ["Which services need fire-resistant cable where they pass through high fire-risk areas they do not serve (IACS UR E15)?",
      ["Galley ranges and laundry dryers", "Accommodation sockets", "Emergency lighting, fire and general alarms, PA and the emergency fire pump", "Main engine lube oil pumps only"], 2,
      "UR E15 lists services that must work in a fire, such as emergency lighting, fire and general alarms, PA, fire detection and the emergency fire pump."],
    ["How must the braid of a normal multicore power cable be earthed (DNV-OS-D201)?",
      ["At both ends", "At the consumer end only", "Not at all", "Through the neutral conductor"], 0,
      "Metal coverings of power cables are earthed at both ends; one-end earthing applies to single-core AC cables, high-ripple DC cables and instrument screens."],
    ["What is the minimum internal bending radius for a braided 0.6/1 kV cable (DNV-OS-D201 Table 10-2)?",
      ["2 D", "4 D", "12 D", "6 D"], 3,
      "Metal-braided, screened or wire-armoured cables: 6 times the overall diameter."],
    ["In an A, B or F class cable transit, what is the maximum share of the inside cross-section that cables should take up?",
      ["25 %", "40 %", "60 %", "80 %"], 1,
      "DNV-OS-D201 Sec.10 [3.4.5] interpretation: not more than 40 % of the transit's inside cross-section."],
    ["Which statement about high-voltage and low-voltage cables is correct?",
      ["They may share a tray if the HV cables are screened", "They may share a junction box if the terminals are marked", "They must not be bunched together, share a pipe or box, or share a tray", "They may share a pipe below 6.6 kV"], 2,
      "DNV-OS-D201 Sec.10 [3.2.2] (ref. IACS UR E11): no bunching, shared pipes, shared boxes or shared trays."],
    ["What is the minimum insulation resistance for a newly installed 440 V circuit tested at 500 V DC (DNV-OS-D201 Table 10-5)?",
      ["1 MΩ", "0.5 MΩ", "10 MΩ", "100 MΩ"], 0,
      "For 250 V < Un ≤ 1 000 V: test at 500 V, minimum 1 MΩ – an acceptance minimum, not a healthy-trend value."],
    ["Why must a cable be fixed on both sides of a bulkhead penetration?",
      ["To earth the braid to the bulkhead", "To allow the cable to slide through the seal", "So the transit can be uncompressed", "So tray and ship movement does not pull on the seal and chafe the cable"], 3,
      "DNV-OS-D201 Sec.10 [3.3.7] requires mechanical fixing on both sides; penetrations must not take up hull forces or chafe the cable."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  harmguide: [
    ["On a 60 Hz ship, what is the frequency of the 5th harmonic?",
      ["250 Hz", "300 Hz", "120 Hz", "420 Hz"], 1,
      "A harmonic is a whole-number multiple of the supply frequency: 5 × 60 Hz = 300 Hz."],
    ["What is the THD limit for a ship's distribution system in IACS UR E24?",
      ["3 %", "5 %", "8 %", "15 %"], 2,
      "UR E24: total harmonic distortion of the distribution system not to exceed 8 %, unless all equipment is designed and documented for a higher level."],
    ["Which harmonic orders does an ideal 6-pulse rectifier produce?",
      ["5, 7, 11, 13 …", "2, 4, 6, 8 …", "3, 9, 15 …", "11, 13, 23, 25 only"], 0,
      "A p-pulse bridge makes the orders k·p ± 1; for 6-pulse that is 5, 7, 11, 13, 17, 19 …"],
    ["Why does starting a second generator usually reduce busbar voltage distortion?",
      ["It filters out the 5th harmonic", "It raises the frequency", "It switches the drives to 12-pulse", "It lowers the source impedance, so the same harmonic current gives less harmonic voltage"], 3,
      "Harmonic voltage = harmonic current × source impedance; generators in parallel lower the impedance."],
    ["On a ship with harmonic filters on the main busbars, what does UR E24 require for monitoring (newer ships)?",
      ["A yearly shore laboratory test only", "Continuous monitoring of busbar distortion with an alert to the crew", "Monitoring only during sea trials", "A THD meter on each drive only"], 1,
      "UR E24 2.1: continuous monitoring of main busbar distortion, alerting the crew above the limit, with readings logged."],
    ["What must happen when the protection of one phase of a harmonic filter operates (UR E24)?",
      ["Only that phase disconnects", "Nothing until the next survey", "The complete filter disconnects automatically and the crew is alerted", "The generator trips"], 2,
      "UR E24 4: per-phase protection; operation in one phase disconnects the whole filter, with an alarm and independent unbalance detection."],
    ["Above which share of semiconductor load does DNV-OS-D201 require harmonic distortion testing?",
      ["More than 20 % of connected generating capacity", "More than 50 %", "Any drive above 100 kW", "Only on ships with electric propulsion"], 0,
      "DNV-OS-D201 Sec.10 [4.4.7]: testing when more than 20 % of the connected load is semiconductor assemblies relative to generating capacity."],
    ["The neutral of a 230 V lighting and computer supply runs hot. What is the likely cause?",
      ["5th harmonics from a 6-pulse drive", "Low frequency", "Too many generators online", "3rd harmonics from single-phase electronic loads adding in the neutral"], 3,
      "3rd harmonics from single-phase electronic loads add in the neutral instead of cancelling; measure with a true-RMS clamp."]
  ]
});

Object.assign(window.ETO_QUIZ, {
  solarpv: [
    ["In MEPC.1/Circ.896, what solar irradiance is used for the route-average PV output (the 'frad' factor)?",
      ["1000 W/m², so frad = 1.0", "200 W/m² against 1000 W/m² at STC, so frad = 0.2", "500 W/m², so frad = 0.5", "It is measured on each voyage"], 1,
      "Circ.896: the average solar irradiance on the main global shipping routes is taken as 200 W/m², against 1000 W/m² at standard test conditions, giving frad = 0.2."],
    ["What module temperature does MEPC.1/Circ.896 use to calculate the temperature loss?",
      ["25 °C, the STC temperature", "60 °C", "40 °C, giving Ltemp = ftemp × (40 − 25)", "The deck air temperature on the day of survey"], 2,
      "Circ.896 takes the module temperature as 40 °C, so the loss is the module's temperature coefficient times 15 K."],
    ["Which 'other losses' does MEPC.1/Circ.896 allow for a PV system?",
      ["10 % in total: 5 % in the power conditioner and 5 % other", "2 % for cables only", "20 % for dirt and shading", "None – the inverter is counted at 100 %"], 0,
      "Circ.896 uses Lothers = 10 %: 5 % power conditioner loss and 5 % other losses such as cabling."],
    ["You open the DC isolator and the AC breaker of a deck PV array in daylight. What is still live?",
      ["Nothing – the system is isolated", "Only the inverter", "Only the switchboard incoming panel", "The modules and the DC cables up to the isolator"], 3,
      "BRE: parts of the system are always live while the modules are in daylight. Cover the modules or work at night and prove dead."],
    ["In the BRE study of UK fires caused by PV systems, which part was most often where the fire started?",
      ["PV modules", "DC isolators", "AC cables", "Batteries"], 1,
      "DC isolators were the most common origin (16–18 of 46 incidents), mostly from poor installation, often water ingress."],
    ["Which of these does BRE say must never be done with PV DC connectors?",
      ["Use crimped contacts", "Fit them with a tool", "Mix connector halves of different types or makers", "Keep them off the deck surface"], 2,
      "BRE P100874-1006: never mix connector halves of different types or makers – a common cause of connector faults and fires."],
    ["What does the IMO LSA Code (4.4.6.11) allow for charging a lifeboat's batteries?",
      ["A solar battery charger", "Only the ship's mains through a shore cable", "Only the lifeboat engine", "Nothing – batteries must be swapped"], 0,
      "LSA Code 4.4.6.11 allows lifeboat batteries to be charged from the ship's supply or by a solar battery charger."],
    ["Which IEC standard tests PV modules for salt mist corrosion (search only)?",
      ["IEC 61683", "IEC 62446-1", "IEC 61215", "IEC 61701"], 3,
      "IEC 61701 is the salt mist corrosion test for PV modules – relevant to open-deck and offshore installations."]
  ]
});

Object.assign(window.ETO_QUIZ, {
  offmark: [
    ["What character does the main white light of a UK offshore installation show?",
      ["Fixed white", "Morse letter “U” every 15 seconds", "Quick flashing white", "Morse letter “A” every 10 seconds"], 1,
      "DECC Standard Marking Schedule 3.1(a): flashing white, Morse “U” every 15 s."],
    ["When the main white light fails, what must happen (UK schedule)?",
      ["The control room switches a spare lamp in manually", "Nothing until the next inspection", "A secondary light comes on automatically and runs at least 96 h from an independent supply", "The red lights change to white"], 2,
      "Schedule 3.1(f): the secondary lighting system comes on automatically, at least 1,200 cd, at least 96 h from a source independent of the main light’s supply."],
    ["When must the fog signal sound (UK schedule)?",
      ["Whenever visibility in any direction is 2 sea miles or less", "Only at night", "Only when a ship is detected by radar", "Whenever visibility is 5 sea miles or less"], 0,
      "Schedule 4(b): whenever the meteorological visibility in any direction is 2 sea miles or less."],
    ["What is the period of the fog signal’s Morse “U” (UK schedule)?",
      ["6 seconds", "15 seconds", "60 seconds", "30 seconds – 6 s for the letter and 24 s silent"], 3,
      "Schedule 4(c): blast 0.75, silent 1, blast 0.75, silent 1, blast 2.5 (6 s), then 24 s silent – 30 s total."],
    ["From what height does UK ANO article 223 require an aviation light on a wind turbine at sea?",
      ["150 m above ground", "60 m or more above sea level at highest astronomical tide, including the blade tip", "30 m above MHWS", "Any turbine, whatever its height"], 1,
      "ANO 2016 art. 223(1) and (12): 60 m or more above sea level at HAT; height includes the maximum vertical extent of a blade."],
    ["Under ANO article 223, when may the turbine aviation lights be dimmed?",
      ["During daylight only", "Never", "When visibility from every turbine in the group is more than 5 km – to not less than 10 % of minimum peak intensity", "When no aircraft is expected"], 2,
      "ANO 2016 art. 223(8)."],
    ["The main light is found to be much weaker than the schedule requires. Besides repairing it, who must be advised (UK)?",
      ["The UK Hydrographic Office, copied to the Department that issued the consent", "Only the class society", "The nearest coast radio station only", "No one, if the secondary light is working"], 0,
      "Schedule 1(b): advise the UK Hydrographic Office so it can decide on warnings, and copy the report to the Department."],
    ["What must the identification panels of a UK offshore installation show?",
      ["White letters on red", "The flag of the operator", "A QR code for the consent", "Black letters at least 1 m high on yellow, lit unless retro-reflective"], 3,
      "Schedule 5: black letters / figures at least 1 m high on a yellow background, visible from any direction, illuminated unless retro-reflective."]
  ]
});

Object.assign(window.ETO_QUIZ, {
  gasentry: [
    ["Which gases must the SOLAS XI-1/7 portable atmosphere testing instrument measure as a minimum?",
      ["O₂ and CO₂ only", "Oxygen, flammable gases or vapours, hydrogen sulphide and carbon monoxide", "Flammable gas only", "Oxygen and nitrogen"], 1,
      "SOLAS XI-1/7 (MSC.380(94)): at least O₂, flammable gases or vapours, H₂S and CO, with suitable means of calibration."],
    ["What oxygen reading does IMO MSC.581(110) require before entry?",
      ["At least 18 %", "Between 19.5 and 23.5 %", "A steady 20.9 % by volume", "Any value if breathing apparatus is carried"], 2,
      "MSC.581(110) 6.5.3 and 7.4.1: 20.9 % oxygen; less than that means the space is treated as unsafe."],
    ["What flammable gas reading does MSC.581(110) give for safe entry, where flammable gas is possible?",
      ["Less than 1 % of the lower flammable limit", "Less than 10 % LFL", "Less than 50 % LFL", "Less than 100 ppm"], 0,
      "MSC.581(110) 7.4.3: less than 1 % LFL on a suitably sensitive combustible gas indicator."],
    ["Why is the ventilation stopped for about 10 minutes before the pre-entry test?",
      ["To save power", "To cool the space", "Because fans make the detector alarm", "So conditions stabilise and the readings are accurate"], 3,
      "MSC.581(110) 7.6 and permit note 2: test with ventilation stopped after conditions have stabilised."],
    ["How often must crew with entry or rescue duties take part in an enclosed space entry and rescue drill?",
      ["Every month", "At least once every two months", "Every three months", "Once a year"], 1,
      "SOLAS III/19.3.3 (MSC.350(92)): at least once every two months."],
    ["What is the default maximum validity of an enclosed space entry permit in MSC.581(110)?",
      ["24 hours", "One watch (4 hours)", "8 hours", "Until the job is finished"], 2,
      "MSC.581(110) 5.2 and permit note 1: never longer than 8 hours; leaving the space unattended voids the permit."],
    ["What is the ETO’s first step for pumps and valve actuators inside a tank before entry?",
      ["Isolate, lock, tag and prove dead – under an electrical isolation permit where the SMS uses one", "Switch them to manual", "Remove the fuses only after entry", "Nothing – mechanical isolation is enough"], 0,
      "MSC.581(110) 6.5.1 and 5.3: hazards isolated or made safe; permits may include electrical isolation permits."],
    ["Where should a gas detector be calibrated and zeroed?",
      ["Inside the space to match its conditions", "In the engine control room only", "Anywhere – it does not matter", "On deck in clean air, never inside the space"], 3,
      "Common practice and makers’ manuals: zero and calibrate in clean air; SOLAS XI-1/7 requires suitable means of calibration."]
  ]
});

Object.assign(window.ETO_QUIZ, {
  ismcode: [
    ["Who holds the Document of Compliance (DOC) under the ISM Code?",
      ["The ship", "The company – with a copy on board", "The master personally", "The class society"], 1,
      "ISM 13.1 – 13.3: the DOC is issued to the company; a copy is kept on board."],
    ["Within which window is the annual DOC verification carried out?",
      ["Within 1 month of the anniversary date", "Any time in the year", "Within 3 months before or after the anniversary date", "Only at renewal"], 2,
      "ISM 13.4 (MSC.104(73))."],
    ["If only one intermediate verification of a 5-year SMC is done, when must it take place?",
      ["Between the 2nd and 3rd anniversary dates", "In the first year", "Within 6 months of renewal", "In the 5th year"], 0,
      "ISM 13.8 (MSC.104(73))."],
    ["What does ISM section 10.3 require for equipment whose sudden failure may cause hazardous situations?",
      ["Nothing beyond class surveys", "Replacement every 5 years", "A spare on board only", "Specific reliability measures, including regular testing of stand-by arrangements and equipment not in continuous use"], 3,
      "ISM 10.3, integrated in the maintenance routine (10.4)."],
    ["What is the role of the designated person ashore (DPA)?",
      ["To command the ship in emergencies", "Link between company and ship, with direct access to the highest level of management, monitoring safety and pollution prevention", "To issue the SMC", "To sign the oil record book"], 1,
      "ISM section 4."],
    ["Under the ISM Code, who has the overriding authority to make decisions on safety and pollution prevention on board?",
      ["The DPA", "The chief engineer", "The master", "The flag State"], 2,
      "ISM 5.2."],
    ["What must happen to obsolete SMS documents and drawings?",
      ["They are promptly removed", "They are kept next to the new ones for reference", "They are sent to class", "Nothing – any revision may be used"], 0,
      "ISM 11.2.3: valid documents at all relevant locations; changes approved; obsolete documents promptly removed."],
    ["How long may an interim Safety Management Certificate be issued for?",
      ["12 months", "5 years", "3 months", "Up to 6 months – extendable by up to 6 months in special cases"], 3,
      "ISM 14.2 – 14.3 (MSC.104(73))."]
  ]
});

Object.assign(window.ETO_QUIZ, {
  tankgauge: [
    ["What does SOLAS II-2/4.2.2.3.5 require for oil fuel tanks?",
      ["A radar gauge on every tank", "Safe and efficient means of ascertaining the amount of oil fuel in any oil fuel tank", "Only a sounding pipe", "Remote gauging only on passenger ships"], 1,
      "SOLAS II-2/4.2.2.3.5, as quoted by IACS SSE 10/12/1."],
    ["A ballast tank set up for sea water is filled with fresh water. What does a bottom pressure transmitter show?",
      ["The correct level", "A higher level than real", "A lower level than real, because fresh water is less dense", "Zero"], 2,
      "Derived: same height of lighter liquid gives less pressure; with the sea water density set, the level is shown about 2.5 % low."],
    ["Which reference is used to check a remote tank reading?",
      ["A manual sounding through the sounding pipe", "The previous day’s reading", "The IAS trend only", "The draught marks"], 0,
      "Common practice: the manual sounding stays the reference."],
    ["A bubbler gauge reads higher than the sounding. What is a likely cause?",
      ["Broken dip tube", "No purge air", "Wrong tank name in the IAS", "Dip tube partly blocked or purge flow too high"], 3,
      "Typical bubbler faults: restriction or high flow raises the back-pressure."],
    ["Why is a separate high-level switch fitted on a fuel tank that already has a level gauge?",
      ["To save cost", "So one failure does not lose both the reading and the alarm", "Because radar cannot read high levels", "To measure density"], 1,
      "Common design – see Level & Flow Measurement."],
    ["Trim is 1 m by the stern over 100 m. A sensor is 6 m aft of the tank centre. About how much higher does it read than the mean level?",
      ["0.6 m", "1 m", "0.06 m", "0.006 m"], 2,
      "Derived: slope 1 : 100 × 6 m = 0.06 m."],
    ["What converts a corrected level into volume?",
      ["The ship’s approved tank (sounding / ullage) tables", "The density setting", "The 4–20 mA scaling", "The bunker delivery note"], 0,
      "Tank tables give volume for level and trim; density then gives mass."],
    ["A tank reading is stuck at maximum and the loop current is above 20 mA or zero. Where do you look first?",
      ["The tank tables", "The density setting", "The purge air regulator", "The 4–20 mA loop: cable, junction box, IS barrier and sensor"], 3,
      "Frozen or out-of-range readings point to the loop – measure loop current and check barrier and junction box."]
  ]
});

Object.assign(window.ETO_QUIZ, {
  faultrca: [
    ["What is the main aim of a fault investigation, compared with fault-finding?",
      ["To get the equipment running as fast as possible", "To find why it failed so it does not happen again", "To decide who is to blame", "To order spares"], 1,
      "Fault-finding restores; investigation finds the causes and prevents a repeat."],
    ["How does IMO MSC-MEPC.7/Circ.7 define a near miss?",
      ["Any alarm that is acknowledged late", "An accident with no injury", "A sequence of events and/or conditions that could have resulted in loss, prevented only by a fortuitous break in the chain", "A defect found during planned maintenance"], 2,
      "MSC-MEPC.7/Circ.7, 2.1."],
    ["A motor overload relay trips because a dry bearing makes the motor draw high current. The greasing job was never in the PMS. Which is the root cause?",
      ["The missing greasing job in the PMS", "The overload relay", "The high current", "The motor stopping"], 0,
      "The root cause is the deepest cause the ship or company can control and change."],
    ["What should the ETO do first after a breaker trips on a critical consumer, once it is safe?",
      ["Reset it and see if it holds", "Replace the breaker", "Change the protection setting", "Record the trip flags, alarm list and fault records before resetting"], 3,
      "Some fault records are lost on reset – save the evidence first."],
    ["A signal path has six parts. Using half-split, at most how many measurements are needed to find the faulty part?",
      ["Six", "Three", "One", "Twelve"], 1,
      "Derived: 6 → 3 → 2 → 1, three measurements."],
    ["Which tool suits a blackout on a redundant power plant, to show what had to fail together?",
      ["A fishbone diagram", "5-whys", "A fault tree with AND / OR gates", "A spares list"], 2,
      "A fault tree (IEC 61025) breaks the top event into basic events through AND / OR gates."],
    ["According to IMO MSC-MEPC.7/Circ.7, what is a just culture?",
      ["Responsible behaviour and trust, where people report without fear – while acceptable and unacceptable behaviour are still distinguished", "No one is ever held responsible", "Only officers may report", "Reports go only to the flag State"], 0,
      "MSC-MEPC.7/Circ.7, 1.3."],
    ["Which action stops the same cause on other equipment and ships?",
      ["Correction", "Resetting the alarm", "Replacing the failed part", "Preventive action, such as changing the procedure and checking the fleet"], 3,
      "Correction fixes this occurrence; corrective action fixes it here; preventive action fixes it everywhere."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  masterclock: [
    ["Where does a ship’s master clock normally take its correct time from?",
      ["The ship’s gyrocompass", "UTC from the GNSS receiver (e.g. the ZDA or RMC sentence)", "The main engine governor", "The crew’s mobile phones"], 1,
      "The master clock locks to UTC from GNSS and adds the ship’s zone."],
    ["The master orders clocks advanced 1 hour. What should be changed on the master clock?",
      ["The ship’s time zone only", "The UTC time", "Both UTC and the zone", "The GNSS receiver settings"], 0,
      "UTC never changes – only the zone. UTC users (VDR, ECDIS, GMDSS) must not move."],
    ["Under MSC.333(90) 5.5.1, what must the VDR use if its external time source is lost?",
      ["Nothing – it stops recording", "Ship’s time from the master clock", "Its internal clock, with the recording showing which source is in use", "The time of the last alarm"], 2,
      "MSC.333(90) 5.5.1."],
    ["All slave clocks in the accommodation on one line have stopped. What is the likely cause?",
      ["A flat GNSS antenna", "A wrong ship’s time zone", "Every slave clock failed at once", "The line’s fuse or protection tripped – a short or earth fault on that line"], 3,
      "Slave clocks are in parallel on a line, so one line fault stops every clock on it (typical)."],
    ["Why do impulse slave clock lines usually change pulse polarity each time (typical)?",
      ["To save power", "So a stray pulse cannot step the clock twice and clocks stay in step", "To charge the clock battery", "To send the date"], 1,
      "Alternating polarity keeps the stepping movement in step with the master (typical – check the maker’s manual)."],
    ["Which equipment normally keeps working in UTC when ship’s time changes?",
      ["Cabin slave clocks", "Mess room clocks", "VDR, ECDIS and GMDSS radio equipment", "Galley timers"], 2,
      "These work in UTC (typical), so a ship’s time change does not affect them."],
    ["After a ship’s time change, what should the ETO or OOW do?",
      ["Check every area for clocks that did not follow, set them by hand and record the change", "Nothing – the system is automatic", "Restart the VDR", "Change the GNSS antenna"], 0,
      "Common practice: check every area, set any stuck clock and record the change as the company requires."],
    ["The master clock loses its time after every power cut. What is the likely cause?",
      ["The GNSS receiver is set to UTC", "A slave clock line is open", "Too many slave clocks", "The internal back-up / memory battery is flat"], 3,
      "Replace it as the maker recommends (typical)."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  cpp: [
    ["How does a ship with a controllable pitch propeller go astern?",
      ["It stops and reverses the main engine", "It turns the propeller blades – the engine keeps turning the same way", "It uses the bow thruster only", "It reverses the shaft generator"], 1,
      "Everllence: the CPP decouples thrust direction from engine rotation – the blades are turned for astern."],
    ["Which CPP operating mode lets a synchronous shaft generator run without a frequency converter?",
      ["Fixed combinator curve", "Pitch and speed controlled individually", "Constant engine speed", "Zero pitch only"], 2,
      "Everllence, Basic principles of ship propulsion, ch. 3."],
    ["What must the bridge show for a CPP under the SOLAS II-1 machinery-control rules (UK reg. 72(2)(h))?",
      ["Propeller speed and pitch position", "Only engine load", "Only shaft generator frequency", "Servo oil temperature"], 0,
      "Reg. 72(2)(h)(ii)."],
    ["What does the load control in a CPP controller do when the lever is pushed to full ahead at low ship speed?",
      ["Opens the main switchboard", "Stops the engine", "Sets pitch to zero", "Holds pitch back so the engine is not overloaded"], 3,
      "Reg. 72(2)(b): means of preventing overload of the propulsion machinery."],
    ["What should happen if the propulsion remote control system fails (reg. 72(2)(g))?",
      ["Pitch goes to full astern", "An alarm is given and the pre-set speed and direction of thrust are kept until local control is in operation", "The engine stops automatically", "Nothing – it is silent"], 1,
      "Reg. 72(2)(g)."],
    ["Where is the actual pitch usually measured for feedback?",
      ["At the bridge lever", "At the hydraulic pump motor", "At the oil distribution (OD) box", "At the rudder"], 2,
      "The feedback transmitter sits at the OD box (MAN brochure, search only – typical)."],
    ["The bridge, ECR and local pitch indicators disagree. What is a good first check?",
      ["Compare each with the mechanical pitch scale at the OD box", "Replace the propeller", "Change the servo oil", "Reset the PMS"], 0,
      "Common practice: the OD box scale is the reference; then check each indicator loop."],
    ["How many stations may control the propulsion remotely at one time (reg. 72(2)(e))?",
      ["All stations together", "Two – bridge and ECR", "Any station that moves its lever", "One"], 3,
      "Reg. 72(2)(e): only one location at a time, without a significant change of thrust on transfer."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  ervent: [
    ["What two jobs must engine room ventilation do (MAN project guide)?",
      ["Cool the cargo and dry the bilges", "Supply combustion air for all consumers and carry away the heat", "Pressurise the fuel tanks and cool the shaft", "Only remove smoke during a fire"], 1,
      "Ventilator capacity must cover combustion air of all consumers and the air to carry off the heat emission."],
    ["What room pressure does the MAN L16/24 project guide ask the fans to keep in an auxiliary engine room?",
      ["−50 Pa", "0 Pa exactly", "+50 Pa (5 mmWC) in all running conditions", "+5 bar"], 2,
      "MAN project guide B 15 00 0."],
    ["Under SOLAS II-2/5.2.2.2, how must machinery space fan stops be arranged?",
      ["Grouped, operable from two positions with one outside the space, and separate from stops for other spaces", "One stop inside the engine room only", "Combined with the accommodation fan stops", "Only on the bridge"], 0,
      "SOLAS II-2/5.2.2.2 (MSN 1901 Annex C)."],
    ["Why must engine room fans be stopped before a CO₂ release?",
      ["To save power", "To protect the fan motors from CO₂", "So the alarm can be heard", "So the gas is not blown out of the space and the concentration is reached"], 3,
      "Fans stopped and dampers closed first – see the Fixed CO₂ guide."],
    ["A second generator starts and the engine room pressure falls. What does a VFD fan control do?",
      ["Stops the fans", "Raises fan speed until the pressure is back at the set point", "Opens the CO₂ cabinet", "Trips the generator"], 1,
      "Closed-loop pressure control (example in the drawing)."],
    ["Where should the ventilation outlet of a lead-acid battery room be?",
      ["At floor level", "In the middle of the wall", "At the top – hydrogen is lighter than air", "There is no need for ventilation"], 2,
      "See the Battery & UPS Systems guide."],
    ["An axial fan was rewired after motor repair and the room is now hot. What is a likely cause?",
      ["Reversed rotation – an axial fan still moves some air the wrong way or weakly", "The fan runs too fast", "The CO₂ system is armed", "The louvres are too large"], 0,
      "Check rotation against the arrow on the casing (common practice)."],
    ["ISO 8861 (search only) sets total engine room airflow at not less than…",
      ["The boiler air only", "Half the combustion air", "The accommodation airflow", "Combustion air plus 50 %"], 3,
      "ISO 8861:1998 – paid standard, checked by search only."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dieselelectric: [
    ["What turns the propeller in a diesel-electric ship?", ["The diesel engine through a gearbox", "An electric motor fed from the main switchboard", "A steam turbine", "The shaft generator"], 1, "The engines drive generators; electric motors drive the propellers."],
    ["What total electrical chain efficiency does MAN use for a first estimate?", ["About 50 %", "About 75 %", "About 91 %", "About 99.9 %"], 2, "MAN project guide, chapter B 52 00 0: efficiency of the diesel-electric plant typically 91 %."],
    ["One of three generators trips at high propulsion load. What should happen first?", ["The drives cut propulsion power at once", "The emergency generator feeds the propulsion", "All ship loads are tripped", "Nothing until the standby set is on line"], 0, "The remaining sets would be overloaded long before a standby set can take load."],
    ["Why does a 12-pulse drive use a transformer with two secondaries 30 degrees apart?", ["To raise motor speed", "To charge the DC link", "To earth the motor", "To cancel the 5th and 7th harmonic currents"], 3, "MAN: the 30 degree phase shift cancels the dominant 5th and 7th harmonic currents."],
    ["What does SOLAS II-1/41.5 require where the main source of power is needed for propulsion?", ["One undivided busbar", "A main busbar split into at least two parts", "A DC busbar only", "Two emergency generators"], 1, "II-1/41.5.1.3, added by MSC.57(67), for ships constructed on or after 1 July 1998."],
    ["Why must the shaft be stopped from turning before work on a permanent-magnet propulsion motor?", ["To save fuel", "To protect the gearbox oil", "The turning motor makes voltage even with the drive off", "To reset the PMS"], 2, "Water flow can turn the propeller, and the magnets then generate voltage at the terminals."],
    ["A drive has a diode rectifier. Where does the power go in a crash stop?", ["Into a braking resistor", "Back to the main bus", "Into the emergency switchboard", "Into the harmonic filter"], 0, "A diode rectifier cannot return power to the bus, so a braking resistor absorbs it."],
    ["What must you do before testing a propulsion motor cable with an insulation tester?", ["Raise the bus voltage", "Start the cooling pumps", "Close the bus-tie", "Disconnect the drive"], 3, "The test voltage can destroy the drive’s power semiconductors (common practice)."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dpsensors: [
    ["Why does a DP system that depends on heading use three gyros?", ["To share the wear", "So it can reject the one that differs", "To update faster", "To feed three radars"], 1, "With two, the DP sees a difference but cannot know which gyro is wrong."],
    ["A DP 2 vessel has three position references in use. What else must be true?", ["All three are DGNSS", "All three share one UPS", "They are not all of the same type", "They are all relative"], 2, "They must be based on different principles and suit the operating conditions."],
    ["How should sensors and references be spread over the UPSs?", ["In the same way as the control systems they serve", "All on the largest UPS", "On the UPS nearest to the sensor", "On the emergency lighting supply"], 0, "Then the loss of one UPS takes one group only and position keeping continues."],
    ["The position jumps each time the heading changes. What do you suspect first?", ["Flat transponder batteries", "A fogged laser lens", "An old correction subscription", "Wrong antenna or transducer offsets"], 3, "Wrong offsets turn a heading change into a false position change."],
    ["A laser target on an FPSO is set as fixed, and the FPSO moves. What may the DP do?", ["Ignore the laser for ever", "Read the change as its own drift and move off station", "Trip the bus-tie", "Stop the gyros"], 1, "It compensates for the movement of the asset. IMCA links such set-ups to collisions."],
    ["An ETO wants to change a UPS to ECO mode while the vessel is on DP. What comes first?", ["Do it quickly at night", "Remove the batteries", "Tell the bridge and check what the UPS feeds", "Switch off the alarms"], 2, "In a real event this change restarted two gyros and took the vessel down to DP 1."],
    ["Both DGNSS receivers fail in the same second. What is a good first suspect?", ["A common antenna, splitter or correction source", "Two worn wind sensors", "A wrong draught input", "The taut wire"], 0, "Look for the common point. IMCA reports one antenna feeding two receivers."],
    ["When is the best time to calibrate a motion sensor used by the DP?", ["With the gangway connected", "During crane work", "While the DPO is busy", "When the vessel is not on DP and clear of any asset"], 3, "Calibration during live DP work led to a gangway disconnection in a reported event."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dppower: [
    ["What does the worst-case failure decide?", ["The DPO’s watch time", "How much thrust and power remain after one fault", "The colour of the ASOG", "The size of the emergency generator"], 1, "It is the single fault with the greatest harm to DP capability. The vessel must work within what remains."],
    ["Why does a closed bus-tie need more proof than an open one?", ["It uses more fuel", "It needs more DPOs", "A fault can cross to the other group if protection fails", "The voltage is higher"], 2, "It keeps the failure path of the open bus and adds two more through the bus-tie."],
    ["What is a hidden failure?", ["A fault nobody notices until the equipment is needed", "A fault behind a panel", "A fault only the maker may see", "A fault that repairs itself"], 0, "Examples are a trip that does not work or a flat UPS battery. Testing finds them."],
    ["Which thruster failure can cause a drive-off by itself?", ["Fail to zero", "One tripped cooling fan", "Loss of a spare pump", "Fail to full thrust or wrong direction"], 3, "One thruster pushing the wrong way is enough. It needs a fast emergency stop."],
    ["What does loop monitoring do on a thruster emergency stop?", ["Starts a spare thruster", "Gives an alarm if the stop circuit is broken", "Measures the thrust", "Resets the drive"], 1, "Without it, a broken wire would be found only when the stop is needed."],
    ["A back-up 24 V supply is taken from the other redundancy group. What is the danger?", ["Lower battery voltage", "Higher fuel use", "It is a common point: a fault can cross between groups", "None, more supplies are always better"], 2, "Such cross-connections are often poorly tested, and can do as much damage as the main bus-tie."],
    ["In the “domino effect” event, why did DG1 also trip?", ["It took the whole load when DG2 tripped", "Its fuel was closed by mistake", "The emergency generator pushed it off", "A shore cable was connected"], 0, "Both sets were in parallel on one bus. DG2 had a known load limit and tripped first."],
    ["An earth fault alarm comes on a DP supply during operations. What is first?", ["Open the feeder at once", "Raise the alarm limit", "Wait for the next port", "Tell the DPO, then locate it with care"], 3, "Isolate only with the DPO’s agreement and after an ASOG check."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dpfmea: [
    ["What are DP trials for?", ["To train the cook", "To show that the FMEA is true on the real vessel", "To measure fuel use", "To renew the DPO certificates"], 1, "The FMEA is an analysis on paper. Trials prove it and find redundancy that has been lost."],
    ["How far from the anniversary date may the annual DP survey be?", ["One week", "One month", "Three months before or after", "One year"], 2, "Türk Loydu’s DP chapter gives three months before or after the anniversary date."],
    ["The consequence alarm sounds, but nothing has failed. What does it mean?", ["The vessel could lose position if the worst-case failure came now", "The alarm system is faulty", "One gyro has been rejected", "The ASOG has expired"], 0, "It is an early warning. The remaining thrust after the failure would be too small."],
    ["The ASOG goes to yellow after a generator trip. You believe you have fixed the generator. What next?", ["Reconnect it at once", "Reconnect it and tell the bridge later", "Close the bus-tie", "Check the ASOG and wait until the vessel is in a safe position"], 3, "In a real event the generator was put back too early and blacked out the whole port switchboard."],
    ["A company tests a fixed 20 % of its trials programme each year. Is that acceptable?", ["Yes, always", "No, it does not follow IMO and IMCA guidance", "Yes, on DP 3 only", "Yes, if the crew is experienced"], 1, "Rolling tests are chosen parts that do not need a yearly test. They are not a percentage of everything."],
    ["What makes a good independent witness for annual trials?", ["The officer on watch", "The ETO of the vessel", "A qualified person outside the vessel’s daily operation", "Any visitor"], 2, "IMCA asks for a qualified and experienced person who is removed from day-to-day control of the vessel."],
    ["What does an “A” finding mean?", ["The DP system does not meet its class, so correct it before DP work", "All is well", "An idea for next year", "A spelling mistake in the report"], 0, "A is critical. B must be corrected but is no immediate threat, and C is an observation."],
    ["What should be recorded and compared before proving trials?", ["The weather of last year", "The crew’s sea time", "The colour of the cables", "Protection settings and software versions"], 3, "JDP01 asks for this check against the approved record before the trials start."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dpcontrol: [
    ["One operator station freezes, but the vessel holds position. What does this tell you?", ["The thrusters have failed", "The DP computer may still be working", "Both networks are lost", "The UPS is flat"], 1, "The station is the window and the keyboard. The DP computer does the control."],
    ["What is a network storm?", ["Lightning on the antenna", "A broken fibre", "So much traffic that useful data cannot pass", "A slow printer"], 2, "Nothing needs to be broken. A loop or a faulty card can fill the network."],
    ["Why is one patch cable between network A and network B dangerous?", ["A storm on one can then flood both", "It uses a spare port", "It makes the cables warm", "It changes the time"], 0, "The two networks are only redundant as long as they are separate."],
    ["A DP UPS is running on bypass. What is the risk?", ["The battery is charging too fast", "The fan is too loud", "The load is lost at half speed", "The next voltage dip drops the load"], 3, "On bypass there is no battery behind the load. DNV asks for an alarm in the DP system."],
    ["A thruster follows the lever but not the DP. Where do you look?", ["At the propeller", "At the command path: selection, network and I/O output", "At the motor bearings", "At the main breaker"], 1, "The lever proves that thruster control, drive and power are good."],
    ["How should an update be done on two redundant DP computers?", ["Both at once to save time", "During cargo work", "One first, tested and run, then the other", "Only on the standby, and never on the other"], 2, "The same new fault in both is a common point. IMCA’s printer case shows it."],
    ["The main DP and all its UPSs are lost. Why should the independent joystick still work?", ["Its supply does not come from the DP UPSs", "It has no electronics", "It uses the same computer", "It needs no thrusters"], 0, "Both Türk Loydu and DNV ask for an independent supply."],
    ["What must be ready before you connect a replacement managed switch?", ["A new label only", "A longer cable", "The next port call", "Its correct settings, already loaded"], 3, "A switch with factory settings can create a loop or stop the traffic."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dpdrills: [
    ["What is the first question in a DP emergency?", ["Which part failed?", "Who is controlling the vessel now?", "Who made the mistake?", "Where is the spare part?"], 1, "Position first. The cause comes later."],
    ["A thruster goes to full thrust by itself. What is the first answer?", ["Reset the drive", "Start another generator", "Emergency-stop that thruster", "Recalibrate the references"], 2, "This is a drive-off. Take the wrong thrust away."],
    ["What makes a drift-off different from a drive-off?", ["In a drift-off there is too little thrust", "A drift-off is always faster", "A drift-off needs no weather", "A drift-off only happens on DP 1"], 0, "JDP01: a drift-off is insufficient thrust. A drive-off is wrong thrust, and one fault can be enough."],
    ["One group has blacked out and the other holds the vessel. What do you NOT do?", ["Watch the load of the live group", "Tell the bridge", "Check the UPS of the dead group", "Close the bus-tie onto the dead board at once"], 3, "The fault may still be on the dead board. Closing could take the live group too."],
    ["All position references are lost. What does the DP do?", ["It stops all thrusters", "It keeps position by its model for a time, and slowly walks away", "It changes to the back-up station", "It drops the anchor"], 1, "This is dead reckoning. The screen can look calm while the real position moves."],
    ["A thruster drive trips again with the same alarm after a reset. What now?", ["Reset it faster", "Raise the alarm limit", "Keep it out until the cause is found", "Change the operator station"], 2, "In an IMCA case the repeated restarts ended in a partial blackout."],
    ["When may a full blackout drill be done live?", ["Only if the situation is safe and manageable", "Every week beside the platform", "Never, not even as a talk", "Whenever the ETO has time"], 0, "IMCA: it does not have to be a live test. A workshop on board comes first."],
    ["Three UPSs were all fed from the emergency switchboard. What did the real event show?", ["Three UPSs are always redundant", "The batteries were too large", "The UPSs were not needed", "One bad supply upset all three and all thrusters dropped out"], 3, "Trace the input of each UPS. Three with one supply are one."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  dprefs: [
    ["What must be proved before work on a transducer hull unit?", ["That the sonar is loud enough", "That the gate valve is closed and tight", "That the vessel is at full speed", "That the transponder is new"], 1, "It sits behind a hole in the ship's bottom. Flooding comes first."],
    ["Why does a taut wire that touches the hull fool the DP?", ["It makes noise", "It shows a large jump", "It looks perfectly steady, so it may be trusted most", "It empties the battery"], 2, "The gimbal no longer moves. MTS calls this a perfect reference."],
    ["Which targets does MTS recommend for laser systems?", ["Prisms", "White paint", "Lamps", "Reflective jackets"], 0, "Prisms are brighter, so weak false reflections can be filtered out."],
    ["What is the normal limit for the taut wire angle in the MTS guidance?", ["45 degrees", "60 degrees", "30 degrees", "10 degrees"], 3, "Keep it as near to vertical as possible. A larger angle makes the weight drag."],
    ["Acoustic signals drop out whenever the thrusters work hard. What is most likely?", ["A broken gyro", "Air bubbles and noise under the hull", "A wrong chart", "Low sun"], 1, "Compare with thruster direction and load before opening equipment."],
    ["A transponder comes up from the seabed and its housing is getting warm. What do you do?", ["Open it quickly", "Put it in the battery locker", "Keep people away, call the bridge and follow the maker's lithium procedure", "Charge it"], 2, "Water in a lithium battery can cause gas, pressure and an explosion."],
    ["Why does a microwave reference know which target it sees?", ["Each transponder answers with its own code", "It uses a camera", "It measures the water depth", "The DPO points it by hand"], 0, "The code also separates the transponder from sea and steel echoes."],
    ["The vessel turns 90 degrees and one reference draws a circle while the others stay. What is wrong?", ["The weather", "The UPS", "The transponder battery", "The offset of that reference"], 3, "A wrong offset shows when the heading changes."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  slipringguide: [
    ["An earth fault comes only when the crane turns. Where do you look first?", ["At the main switchboard", "At dust and water on the insulating discs of the slip ring", "At the crane driver's seat", "At the anchor winch"], 1, "The fault depends on the angle, so it is on the rings or in the turning cable."],
    ["The ring has an even brown, shiny film. What do you do?", ["Polish it to bright metal", "Paint it", "Wash it with solvent", "Leave it alone"], 3, "This film is what makes the brush slide well."],
    ["What do you use to remove carbon dust?", ["Vacuum cleaner with a plastic nozzle", "Compressed air", "Sea water", "Silicone spray"], 0, "Air blows the dust into gaps and winding. Solvent and silicone harm film and brushes."],
    ["How far is the brush holder from the ring on the WEG motors?", ["It touches the ring", "10 to 15 mm", "2 to 3 mm, never above 4 mm", "25 mm"], 2, "Too high and the brush tilts, chips and chatters."],
    ["What must you do before a 500 V insulation test on crane slip rings?", ["Start the crane", "Disconnect the electronics at both ends", "Wet the rings", "Remove the earth ring"], 1, "PLC, encoder, drive and network cards do not survive 500 V."],
    ["How do you test the rotor of a wound-rotor motor?", ["Brushes down, tester on the motor frame", "Motor running", "Only with a lamp", "Brushes lifted, from the rings to the shaft"], 3, "Connected to the shaft, the test current does not go through the bearings."],
    ["Which ring is easily forgotten, because it carries no current in normal service?", ["The earth ring", "Phase L1", "Phase L2", "The heater"], 0, "If it is open, nobody notices until a fault makes the crane live. Test it in every position."],
    ["Why can both sides of a slip ring be live?", ["Because of the wind", "Because the rings are made of copper", "The turning side can feed back from a UPS, a battery or a second supply", "Because the brushes are black"], 2, "Isolate every supply and test every ring on both sides."]
  ]
});
Object.assign(window.ETO_QUIZ, {
  hatchhold: [
    ["Before grain is loaded. What do you do with the hold lamps?", ["Leave them on for the crane driver", "Circuit off, fuses out or breaker locked, checked dead, written down", "Change to stronger lamps", "Cover them with a rag"], 1, "Cargo on a hot lamp can start to burn. In one report the lamps reached 400 to 500 °C."],
    ["A folding hatch cover stands half open. What holds it?", ["The limit switch", "The emergency stop", "Its own weight", "Only the oil pressure"], 3, "If a hose breaks it falls. Open and locked, or shut."],
    ["The confirm button on the other side of the hatch is released. What happens (one maker's option)?", ["Nothing", "The cover moves faster", "The pressure drops to zero at once", "The cover opens completely"], 2, "So two people must take part all the time."],
    ["Pump does not start. The chain has 24 V before the oil temperature contact and 0 V behind it. Where is the open point?", ["At this contact", "In the motor", "In the contactor coil", "At the emergency stop"], 0, "Measure contact after contact. The voltage ends at the open one."],
    ["You must change a lamp on the hatch cover crane. First step?", ["Climb up quickly between two lifts", "Work with gloves", "Permit, tell the operator, switch off, lock, check dead", "Ask somebody to hold the emergency stop"], 2, "On the Toucan Arrow an electrician died at such a job."],
    ["Pre-alarm of the water level in a hold which should be dry. What is right?", ["Wait for the main alarm", "Reset and clean the sensor tomorrow", "Switch on the override", "Take it as real: bridge informed, hold and bilge sounded"], 3, "First find out if there is water. Then look for a sensor fault."],
    ["When may the water alarm of a hold be overridden?", ["In a hold designed for ballast water, when it is filled", "In every hold in bad weather", "Always during the night", "When the sound is too loud"], 0, "And it must come back by itself when the hold is empty again (MSC.188(79))."],
    ["Electric side-rolling cover: the position control has a fault. What does one real system allow?", ["Full speed by hand", "Manual mode, low speed only", "No movement for ever", "Opening with the crane only"], 1, "The automatic position control is off, so the speed is limited."]
  ],
  rovdive: [
    ["Why does the power go down to a deep ROV with about 3000 V?", ["High voltage is safer to touch", "The sea needs it", "Small current, so a thin cable loses little voltage", "The slip ring works only with high voltage"], 2, "In the example 40 kW needs 7.7 A at 3000 V, but 52 A at 440 V: the cable would lose everything."],
    ["First earth fault in the umbilical. What happens in an unearthed circuit?", ["The insulation monitor warns, the supply does not trip", "The ship blacks out", "Nothing can ever happen", "The ROV gets more power"], 0, "No connection to earth, so no large fault current. Bring the ROV up in a controlled way."],
    ["A conductor in the umbilical is disconnected at both ends. Is it safe?", ["Yes, always", "No, a live neighbour can induce a dangerous voltage", "Yes, if it is thin", "Only if it is red"], 1, "Real case: 360 V AC on an isolated conductor, IMCA SF 07/09."],
    ["How do you earth the conductors before you work?", ["With crocodile clips", "With one finger", "Earthing is not needed after switching off", "With clamps that cannot fall off, at both ends"], 3, "In the real case two crocodile clips had fallen off."],
    ["Insulation is good on deck and falls only when the ROV goes deep. Probable place?", ["Connector or termination under water pressure", "The generator", "The breaker on deck", "The control van heater"], 0, "Pressure pushes water into a weak seal."],
    ["The launch winch starts to creep with the brake applied. What is wrong to do without knowing this winch?", ["Call the supervisor", "Keep people away", "Give the command up at once", "Follow the emergency procedure"], 2, "In IMCA SF 08/01 the command released the brake and the winch ran away."],
    ["ABS 2018: highest voltage for lights and portable tools inside a diving bell or chamber?", ["440 V", "48 V", "230 V", "110 V"], 1, "Fixed power and heating may have up to 250 V."],
    ["Divers are in the water. You want to do the weekly blackout test. What now?", ["Do it fast", "Do it with one generator", "Tell nobody", "Wait until the dive is finished and the diving supervisor agrees"], 3, "No tests and no switching on supplies during a dive."]
  ],
  newbuild: [
    ["Why is the factory test not enough?", ["The factory has no electricity", "It does not prove that the cables between the units on board are right", "The class does not allow factory tests", "It is only about the paint"], 1, "The installation and every connection must be tested again on board (IEEE 45.6)."],
    ["New cable, both ends disconnected. Which order?", ["Connect, switch on, measure", "High voltage test only", "Insulation only, if there is time", "Look and check the number, continuity, insulation, discharge"], 3, "First the right cable, then its condition, then make it safe to touch."],
    ["You measure 1 MΩ on a new, dry cable for a 60 A motor. IEEE 45.6 asks for at least 0.1 MΩ. What do you do?", ["Search for the reason: a new cable normally shows much more", "Accept it, the limit is kept", "Increase the test voltage to 5 kV", "Measure only once more next year"], 0, "The limit is the lowest value for service, not the normal value of a new cable."],
    ["First power on a new switchboard. What is right?", ["All breakers closed, then start the generator", "Start with the biggest motor", "From the source to the load, one breaker after the other, measure each step", "Switch on at night, when nobody is there"], 2, "If something is wrong you know at once in which part."],
    ["Resistance from a motor housing to the hull?", ["0.1 Ω or less", "1 MΩ or more", "10 Ω", "It does not matter"], 0, "IEEE 45.6: 0.1 Ω or less."],
    ["Generator engine: load test on board after IACS UR M51?", ["10 % for one minute", "50 % for 24 hours", "No load test on board", "100 % for at least 60 min and 110 % for at least 10 min"], 3, "Together with load steps and the alarm system."],
    ["Which remark for the punch list is good?", ["Cable bad", "Cable W-201, frame 45 port: sheath cut 30 mm, replace, then insulation test", "Please check all cables", "Electrician was not friendly"], 1, "What, where, and when it is good again."],
    ["The yard gives you a backup of the PLC program. What is missing?", ["Nothing", "A nicer label", "A test that the backup can really be restored, and the version list", "A second printer"], 2, "A backup that was never restored is only a hope."]
  ],
  shaftpower: [
    ["Torque 770 kNm at 58.4 rpm. Shaft power?", ["about 450 kW", "about 47,000 kW", "about 1,500 kW", "about 4,700 kW"], 3, "P = 2π × n × T / 60."],
    ["How does the strain gauge collar on the turning shaft get its power?", ["Without contact, by induction from the fixed ring", "From carbon brushes only", "From a solar cell", "Through the propeller"], 0, "The fixed ring feeds the collar and receives its data."],
    ["Turning gear ahead +12 kNm, astern −8 kNm. Where is the true zero?", ["0", "+12", "+2", "−8"], 2, "The middle: (12 − 8) / 2 = +2 kNm. The rest is bearing friction."],
    ["Why is it not enough to press “zero” on a shaft that only stands still?", ["The meter needs speed", "Bearing friction can hold some twist in the shaft", "The fuel is cold", "The LEDs are off"], 1, "The value can be anywhere between the ahead and the astern reading."],
    ["Supply 3000 kg/h, return 2200 kg/h. Consumption?", ["5200 kg/h", "3000 kg/h", "2200 kg/h", "800 kg/h"], 3, "Consumption = supply − return."],
    ["Why are two fuel meters less accurate at low load?", ["The error stays, but the difference gets small", "The fuel gets lighter", "The pump stops", "Coriolis meters need high speed of the ship"], 0, "Both meters still see the full flow of the pump."],
    ["Fuel meter shows much less than normal, the engine load is the same. First check?", ["Change the meter", "Set a new zero", "The bypass valve of the meter", "The shaft diameter"], 2, "An open or leaking bypass leads the fuel around the meter."],
    ["Who may override a shaft power limit (SHaPoLi)?", ["Anybody in the engine room", "The master or the officer of the watch, for safety", "The maker by e-mail", "Nobody"], 1, "IMO MEPC.335(76). The use must be recorded and reported."]
  ],
  antiheel: [
    ["What does the anti-heeling system do?", ["It stops the rolling at sea", "It pumps water from one side tank to the other to keep the ship upright", "It fills all ballast tanks", "It turns the ship"], 1, "It corrects a steady list, mostly during loading. Rolling is work for stabilisers."],
    ["What must happen first?", ["Pump starts, then valve opens", "Both at the same moment", "It does not matter", "Valve opens, then pump starts"], 3, "So the pump never works against a shut valve."],
    ["Valve is open, but the pump does not start. What must the control do?", ["Shut the valve within seconds", "Wait", "Open more valves", "Reset the inclinometer"], 0, "Otherwise the water runs to the low side and makes the heel larger."],
    ["Why must K1 and K2 never be in together?", ["The pump would run too fast", "The valve would shut", "It is a short circuit between two phases", "The heel would be measured wrong"], 2, "K1 and K2 swap two phases to change the direction."],
    ["Box of 30 t, 15 m from the middle. Tanks are 25 m apart. How much water must move?", ["18 t", "30 t", "50 t", "12 t"], 0, "30 × 15 / 25 = 18 t."],
    ["The pump runs, but the heel gets larger. First action?", ["Wait for the automatic stop", "Raise the alarm angle", "Stop the pump at once", "Clean the level sensor"], 2, "Wrong direction: phases swapped or inclinometer turned."],
    ["Riverdance: why was an open cross-over at sea dangerous?", ["The pump motor could burn", "The stopped pump hardly holds the water back, so water can run to the low side", "The PLC lost its program", "The anode was used up"], 1, "MAIB report 18/2009. The non-return valves were also found stuck open."],
    ["A pipe of the system breaks in a cargo hold. Why does the water not stop when the pump stops?", ["The water still comes down from the tank by gravity", "The pump runs on", "The sea comes in through the anode", "It always stops"], 0, "Shut the valve. And test the hold bilge alarm, it is the one that tells you."]
  ],
  inclinometer: [
    ["Which ships must have an electronic inclinometer (or other means)?", ["All ships", "Tankers above 500 GT", "Container ships and bulk carriers of 3,000 GT and more, constructed from 1 January 2026", "Only passenger ships"], 2, "SOLAS V/19.2.12. Existing ships and general cargo ships with containers on deck are not included."],
    ["What is the roll period?", ["From port maximum to starboard maximum", "From port maximum to the next port maximum", "The time the ship needs to stop rolling", "Ten rolls"], 1, "One full roll. Port to starboard is only half of it."],
    ["The ship rolls 8° to port and 6° to starboard. What can this mean?", ["A list of 1° to port, or a zero error of 1°", "The sensor is broken", "The roll period is wrong", "Nothing, this is always so"], 0, "The middle of the motion is (8 − 6) / 2 = 1° to port. Compare with the draught marks in calm water."],
    ["How often must the heel angle go to the VDR, at least?", ["Once a minute", "Once a second", "Only after an alarm", "5 times a second"], 3, "MSC.363(92): update rate of at least 5 Hz."],
    ["The display says: working normally on main power only. What do you do?", ["Nothing, it works", "Find out why the backup supply is missing", "Change the sensor", "Reset the peak values"], 1, "The system still works, but the next loss of main supply will stop it."],
    ["Calm water, and the display shows 1° starboard. The draught marks give a list of 1° starboard. What do you do?", ["Set the zero so that it shows 0°", "Turn the sensor", "Nothing, the display is right", "Change the display"], 2, "The instrument must show the truth, not zero."],
    ["After work the display shows port when the ship heels to starboard. Most likely?", ["Sensor mounted the wrong way round", "Battery empty", "Wrong baud rate", "Main supply lost"], 0, "The arrows on the sensor must point to bow, port and starboard. An aft-facing display needs the reverse mode."],
    ["Best place for the sensor?", ["On the open deck", "On the radar mast", "Beside the radio transmitter", "Inside, near the centre of the ship, on a stiff structure"], 3, "Near the roll axis, without vibration and away from transmitters."]
  ],
  ipcodes: [
    ["What does the second digit of an IP code describe?", ["Water", "Dust and fingers", "Temperature", "Explosion protection"], 0, "First digit: solid things, fingers and dust. Second digit: water."],
    ["A lamp for the open deck is marked IP67 only. What is the problem?", ["It is not dust-tight", "It is not finger-safe", "It was never tested with a water jet", "There is no problem"], 2, "7 is a test under water. A box marked only IPX7 is called unsuitable for water jets. Take IP66, or a lamp marked IP66/IP67."],
    ["What does IP2X promise?", ["No screwdriver reaches the live part", "A finger does not reach the live part", "No water gets in", "No dust gets in"], 1, "The test uses a jointed finger of 12 mm and a ball of 12.5 mm. A thin tool can still go in."],
    ["Minimum rating for a switch box on the open deck in IEC 60092-201?", ["IP22", "IP44", "IP55", "IP56"], 3, "Open deck: IP56. Only lights may be IP55."],
    ["What does the X in IPX5 mean?", ["No protection against solid things", "Ex equipment", "The first digit is not stated", "Ten"], 2, "X stands for a digit that is not given. It does not mean zero."],
    ["You take an old cable out of an IP56 box. What must you do with the hole?", ["Plug with the same IP rating", "Tape", "Paint", "Leave it, the gasket does the work"], 0, "An open hole lets in water and fingers. Tape is not a rating."],
    ["An IP68 sensor without Ex marking: may it go into a hazardous area?", ["Yes, gas cannot enter IP68", "Yes, if it is dust-tight", "Only on tankers", "No, IP says nothing about explosion protection"], 3, "IP and Ex are two different things. Both must be right in a hazardous area."],
    ["IP68: how deep and how long?", ["Always 1 m for 30 minutes", "As agreed with the maker, see the data sheet", "Always 10 m", "Only for splashes"], 1, "The standard gives no numbers for digit 8. It must only be harder than digit 7."]
  ],
  enginelaptop: [
    ["The program says that it has no contact with the adapter. Where do you look?", ["At the oil pressure sensor", "Between laptop and adapter", "At the engine controller", "At the starter battery"], 1, "USB cable, driver, port and the adapter chosen in the settings. Leave the engine alone."],
    ["The program finds the adapter but no ECM. What is likely?", ["Wrong USB driver", "Screen too small", "Controller without power or a bad plug", "Licence expired"], 2, "The laptop side works, so look at the engine side."],
    ["Battery disconnected. You measure 60 Ω between J1939 high and low. What does it mean?", ["Short circuit", "One resistor missing", "Wire broken", "The line is good"], 3, "Two resistors of 120 Ω side by side make 60 Ω."],
    ["You measure 120 Ω instead. What does it mean?", ["One end resistor missing or a wire broken", "Good", "Three resistors fitted", "Battery empty"], 0, "Only one of the two resistors is seen."],
    ["Plug of a Caterpillar engine looks like the standard J1939 plug. What must you know?", ["Nothing, they are the same", "Battery plus and minus can be on other pins", "It has no battery voltage", "It fits only by force"], 1, "Standard: A minus, B plus. The Caterpillar 9-pin cable has A plus, B minus."],
    ["What do you do before you delete old fault codes?", ["Restart the engine", "Change the sensor", "Save the report and repair the fault", "Load new software"], 2, "The codes are your evidence. Without a report it is gone."],
    ["All other controllers answer, one is missing. What do you check first?", ["USB cable", "Laptop battery", "The adapter driver", "Supply and fuse of the missing one"], 3, "Laptop, adapter and cable work, because the others answer."],
    ["You want to practise with Cat ET. What do you need?", ["Only the program in trainer mode", "A running engine", "An adapter", "The dealer on board"], 0, "Trainer mode needs no engine and no adapter."]
  ],
  testpcb: [
    ["You test a wrist strap from band to clip. What is good?", ["0 Ω", "About 1 MΩ", "OL", "22 Ω"], 1, "The resistor in the cord protects you if you touch a live part."],
    ["Card out, 24 V to 0 V shows 0.3 Ω and does not climb. What do you do?", ["Fit a bigger fuse", "Switch on and look", "Change the card", "Test with 500 V"], 2, "There is a short circuit on the board. A new fuse blows at once."],
    ["Lamps RUN and ERROR of an S7-1500 output card flash together. What does it mean?", ["Card is starting", "24 V is missing", "A program is loading", "Hardware defective, replace"], 3, "Siemens gives this in the lamp table of the card."],
    ["24 V at the input terminal, channel lamp off, program shows 0. Where is the fault?", ["In the card", "In the switch", "In the cable", "In the power supply"], 0, "The signal arrives, but the channel does not read it."],
    ["Output lamp on, 0.4 V at the terminal. You take the load off and 24 V comes back. Where is the fault?", ["In the card", "In the CPU", "In the cable or coil", "In the program"], 2, "The card protected itself against a short circuit outside."],
    ["A 4–20 mA input shows −32768. What does it mean?", ["100 %", "50 %", "Overflow", "Underflow, for example a broken wire"], 3, "Below 1.185 mA the Siemens card gives this number."],
    ["When do you change the memory battery of an ABB AC 800M?", ["With the power off", "While the controller is powered", "Only in dry dock", "Never"], 1, "So the program and clock stay alive."],
    ["An S7-1500 module must be changed. What first?", ["Voltage off", "Pull the front connector", "Take off all wires", "Delete the program"], 0, "Siemens allows it only with the voltage switched off. The wires stay in the front connector."]
  ],
  testpow: [
    ["A power diode in a bridge shows 0.4 V forward. Good or bad?", ["Bad, it must be 0.7 V", "Good, power diodes show 0.2 to 0.5 V", "Bad, it must be OL", "It depends on the fuse"], 1, "Power diodes show less than small silicon diodes."],
    ["Gate to cathode of a thyristor shows 22 Ω. What do you do?", ["Replace it", "Heat it", "Nothing, 10 to 50 Ω is normal", "Test it with 500 V"], 2, "There is a low resistance inside on purpose."],
    ["What does a good thyristor show from A to K?", ["OL both ways", "0.4 V both ways", "0.4 V one way, OL the other", "0 V both ways"], 0, "It blocks in both directions until the gate gets a pulse."],
    ["How do you test a solid-state relay?", ["Ohms at the output", "Diode test at the input", "500 V across the output", "Switch it with a lamp as load and measure across the output"], 3, "The meter gives too little current. Off: supply voltage, on: about 1 V."],
    ["Drive switched off five minutes ago, display dark. What is next?", ["Open and test the IGBTs", "Measure + to − and wait until it is near 0 V", "Touch + and − with a screwdriver", "Test with 500 V"], 1, "The capacitors can still hold more than 500 V when the display is dark."],
    ["The 24 V supply shows 17 V and the yellow lamp is on. First step?", ["Take the loads off one by one", "Change the supply", "Turn the voltage screw up", "Fit a bigger fuse"], 0, "Yellow means overload. The fault is usually outside."],
    ["When do you find a dead UPS battery block?", ["With the UPS switched off", "At the charger", "With ohms", "During the battery test, under load"], 3, "Without load a dead block can still show nearly normal voltage."],
    ["The motor cable must get a 500 V test. What comes first?", ["Switch the drive to manual", "Set the drive to 0 Hz", "Take the cable off the drive", "Join U, V and W at the drive"], 2, "The test voltage destroys the IGBTs."]
  ],
  testcomp: [
    ["A 4.7 kΩ resistor shows 1.8 kΩ in the board. What does it mean?", ["The resistor is bad", "Nothing sure: other parts lie parallel", "The meter battery is empty", "The resistor is open"], 1, "In the board a good resistor can show less, never more. Lift one leg and measure again."],
    ["A silicon diode in the diode test. Which readings are good?", ["0.6 V and OL", "0.0 V and 0.0 V", "OL and OL", "0.4 V and 0.4 V"], 0, "One direction 0.5 to 0.8 V, the other OL."],
    ["A 12 V Zener diode shows OL in reverse. Is it bad?", ["Yes, it is open", "Yes, it is short-circuited", "Only if it is warm", "No, the meter voltage is too low to reach 12 V"], 3, "Test its voltage with 24 V over a resistor."],
    ["The printed value is right, but the top of the capacitor is swollen. What now?", ["Use it", "Turn it round", "Replace it", "Discharge it again"], 2, "Swollen means bad, whatever the meter shows."],
    ["You charged the gate of a MOSFET. Drain to source shows 0.02 V. What do you do before you call it bad?", ["Join gate and source, measure again", "Heat it", "Test it with 500 V", "Change the leads of the meter"], 0, "The gate holds its charge. The part is only switched on."],
    ["How do you test an optocoupler?", ["Only its LED side", "With 500 V across the LED", "Put light current through the LED and see if the other side conducts", "Measure µF"], 2, "A good LED side alone proves little. The LED gets weaker with age."],
    ["What does a good NTC do when you warm it?", ["Its ohms rise", "Its ohms fall", "It stays the same", "It shows OL"], 1, "Negative temperature coefficient: warm means fewer ohms."],
    ["A varistor failed and blew the fuse. Can you leave it out?", ["Yes, it has no use", "Yes, with a bigger fuse", "Yes, on 24 V only", "No, the next voltage peak then hits the electronics"], 3, "The machine works without it, but without protection."]
  ],
  testsens: [
    ["A Pt100 shows 107.8 Ω without the wires. How warm is it?", ["About 8 °C", "About 20 °C", "About 78 °C", "About 108 °C"], 1, "(107.8 − 100) ÷ 0.385 = 20 °C."],
    ["A thermocouple cable is short-circuited. What does the display show?", ["Top of the range", "Zero ohms", "A sensor fault alarm", "About the room temperature"], 3, "0 mV means no temperature difference. No alarm comes, so this fault is dangerous."],
    ["Range 0–10 bar, 4–20 mA. Which current is right at 5 bar?", ["12 mA", "10 mA", "8 mA", "14 mA"], 0, "4 + 16 × 0.5 = 12 mA."],
    ["Where does the red lead go when you measure mA?", ["VΩ socket", "COM socket", "mA socket", "It does not matter"], 2, "And back to VΩ after the test. In the mA socket the meter is nearly a short circuit."],
    ["Lever of the limit switch pushed, 11–12 still closed. What now?", ["Good, it is the NO contact", "Change it at once: it does not stop the machine", "Only clean the roller", "Bridge 11–12"], 1, "11–12 is the NC contact. It must open to stop the crane or door."],
    ["PNP proximity switch: between which wires do you measure the output?", ["Brown and blue", "Brown and case", "Blue and case", "Black and blue"], 3, "Nearly +24 V with steel in front, near 0 V without."],
    ["Highest test voltage for a load cell after Interface?", ["50 V DC", "250 V DC", "500 V DC", "1000 V DC"], 0, "The strain gauges are glued on with a very thin insulation."],
    ["Solenoid coil: voltage right, you feel the field, the valve does not move. Where is the fault?", ["PLC output", "Coil", "In the valve: dirt or diaphragm", "Cable"], 2, "The electrical side is good."]
  ],
  testmot: [
    ["Three windings of a motor show 0.82, 0.82 and 0.61 Ω. What does it mean?", ["Normal difference", "The motor is wet", "Short-circuited turns in one winding", "The links are missing"], 2, "0.61 Ω is 19 % below the average. After a repair about 2 % is allowed."],
    ["Why must the links be off for the insulation test between windings?", ["With links on the windings are joined", "The tester would burn", "The motor would start", "To measure faster"], 0, "Then only the test to earth is possible, and a fault between two phases stays hidden."],
    ["What must you take off before a 500 V test on an alternator?", ["The bearings", "The AVR and other electronics", "The fan", "The nameplate"], 1, "500 V kills the AVR. Also PTC relays, drives and soft starters."],
    ["A rotating diode shows 0.48 V one way and OL the other way. It is …", ["short-circuited", "open", "mounted the wrong way", "good"], 3, "Stamford allows 0.3 to 0.9 V. The final proof is 20 MΩ or more in reverse with 1000 V."],
    ["One of six rotating diodes is bad. What does Stamford tell you to change?", ["All six diodes", "Only this diode", "The AVR", "Three diodes of one plate"], 0, "Same type, same maker, and the varistor too."],
    ["A 205 V DC brake coil shows OL. What will you see on deck?", ["The brake never holds", "Nothing, it is normal", "The brake never opens", "The brake opens twice"], 2, "Springs press the brake on. Without current in the coil it stays on."],
    ["How many ohms should a 3 kW, 230 V element have?", ["About 5 Ω", "About 18 Ω", "About 77 Ω", "About 230 Ω"], 1, "230² ÷ 3000 = 17.6 Ω."],
    ["You want to change an ammeter fed by a CT. First step?", ["Pull the CT wires", "Remove the fuse of the CT", "Earth the ammeter", "Close the short link of the CT"], 3, "An open CT with current in the cable makes a very high voltage."]
  ],
  testsw: [
    ["The multimeter shows 180 Ω over an open contact that is still wired. What do you do?", ["Take one wire off and measure again", "Replace the contact", "Set the meter to volts", "Clean the contact"], 0, "The current goes around through the supply and the coil. Only a free part gives a true reading."],
    ["The tips of the leads touch and the meter shows 0.2 Ω. What is this?", ["A fault in the meter", "The battery is empty", "The resistance of the leads", "The insulation of the leads"], 2, "Subtract it from small readings, or press REL."],
    ["How do you measure the contact of a 250 A MCCB, about 0.4 mΩ?", ["Multimeter on Ω", "Low-ohm meter with four wires", "Insulation tester", "Clamp meter"], 1, "The leads of a multimeter have some 500 times more resistance than the contact."],
    ["What does the TEST button of an MCCB prove?", ["The trip current", "The insulation", "The contact resistance", "The trip mechanism"], 3, "It moves the mechanism. Current settings need an injection test."],
    ["Limit for a general 30 mA RCD at 1 × IΔn?", ["Less than 300 ms", "Less than 3 s", "Exactly 30 ms", "No trip"], 0, "And less than 40 ms at 5 × IΔn. At half the current it must stay on."],
    ["A contactor coil for 220 V AC has 105 Ω, but in service it takes only 0.1 A. Why?", ["The coil is broken", "The meter is wrong", "The closed iron core limits the AC current", "It runs on DC"], 2, "Ohms alone do not give the AC current. If the magnet cannot close, the current stays high and the coil burns."],
    ["You move TEST on an overload relay. What must happen?", ["95–96 closes, 97–98 opens", "Both open", "Nothing without motor current", "95–96 opens, 97–98 closes"], 3, "95–96 stops the contactor, 97–98 gives the alarm. The bimetals are not tested by this."],
    ["The emergency stop is pressed, but contact 11–12 still shows 0 Ω. Most likely cause?", ["Normal for this contact", "The contact block has come off the button", "The meter is on the wrong range", "The control fuse is blown"], 1, "The button moves, the contact does not. The stop does not work: fix it before the machine runs."]
  ],
  accidents: [
    ["On the Dali one loose control wire opened a transformer breaker. Why?", ["The wire carried the load current", "It was part of the circuit of the undervoltage release", "It was the earth wire", "It fed the ammeter"], 1, "The undervoltage release needs its 110 V DC all the time. Without it the breaker opens."],
    ["A wire label sits so low that it covers the collar of the ferrule. What can happen in a spring terminal?", ["Nothing", "The label melts at once", "The wire gets the wrong number", "The ferrule does not go through the clamp"], 3, "The wire is too thick for the hole. The tip only rests on the clamp, and vibration opens the contact."],
    ["Power is back after a blackout. Which question finds the trap for the next blackout?", ["What did not come back by itself?", "Who was on watch?", "How many alarms came?", "Is the coffee machine on?"], 0, "On the Dali the flushing pump did not restart. Without it the generators had no fuel, one minute later."],
    ["The imbalance display of a harmonic filter always showed about 030. Today it shows 000. What do you think?", ["Perfect", "The filter is new", "Perhaps the sensor or its circuit is dead: check it", "The display saves energy"], 2, "On Queen Mary 2 the current transformer was dead and the display showed 000. No alarm could come."],
    ["You inject current with a test set directly into the relay. It trips well. What is still not tested?", ["The relay", "The current transformer and its wires", "The setting", "The delay"], 1, "That needs primary injection: current through the transformer itself."],
    ["You put the breaker of one starter off in a group starter panel. What is still live?", ["Nothing", "Only the motor", "Only the lamp", "The incoming terminals before the breaker"], 3, "On STI Winnie the starter breaker was off. The terminals below still had 440 V."],
    ["A small spring falls into the lower section of a panel. What is the first thing to do?", ["Stop, take the hands out, think about a new isolation", "Use long pliers quickly", "Take off the lower cover", "Use a magnet"], 0, "New job, new risk. Isolate at the feeder, prove dead, then take it out."],
    ["You find a colleague hanging on a live 440 V part. What do you do first?", ["Pull at the shoes", "Pour water", "Switch off the power", "Start heart massage"], 2, "Do not touch before the power is off. The current would go through you too."]
  ],
  drydock: [
    ["The ship stands dry on wooden blocks. What must be connected before the shore power?", ["The telephone", "The hull earth cable", "The ICCP rectifier", "The emergency generator"], 1, "In water the hull is earthed by the sea. On blocks it is not, so a fault can put the whole hull under voltage."],
    ["A 440 V 60 Hz ship gets 440 V 50 Hz. What happens to the motors?", ["They run faster", "Nothing", "They turn backwards", "They get about 20 % more magnetism and become hot"], 3, "Look at V ÷ Hz: 440/60 = 7.3 and 440/50 = 8.8. With 380 V 50 Hz it would be 7.6, which is nearly right."],
    ["Shore power is on. The first pump you start gives no pressure. What do you check first?", ["The phase order", "The insulation monitor", "The power factor", "The fuel"], 0, "With wrong phase order all motors turn backwards. Start one small pump first and look at the direction."],
    ["A bus-tie breaker has its selector on “off”. Is the busbar behind it isolated?", ["Yes", "Yes, if there is a sign", "No. Rack it out, lock it and prove dead", "Yes, during the lunch break"], 2, "In a real case somebody moved the switch to “auto” at lunch, the PMS closed the breaker and an electrician was burnt."],
    ["Where does the return cable of a welding set go?", ["To the nearest pipe", "To the piece that is welded, near the weld", "To the shaft", "Anywhere on the hull"], 1, "Otherwise the current finds its own way through bearings, wire ropes and protective earth wires."],
    ["The painter has covered the echo sounder transducer with tape. When does the tape come off?", ["At the sea trial", "At the next docking", "Never", "Before flooding, with a check and a signature"], 3, "Tape or hull paint on the face stops the sound. Afloat nobody can reach it."],
    ["The dock is filling and the openings are under water. What should happen now?", ["Fill faster", "Start the thrusters", "Stop the water and look for leaks", "Take off the shore cable"], 2, "This is the last moment when a leak can be repaired easily: pump out and close it."],
    ["In the evening the yard goes home. What about the fire alarm loop that was isolated for grinding?", ["Put it back and check", "Leave it until the end of the docking", "Switch off the whole panel", "Take out the detectors"], 0, "On the Iron Maiden the alarm was off, shore power was on and there were no rounds. The fire was found late."]
  ],
  arcflash: [
    ["What decides most how badly an arc burns the person, and can be changed most easily?", ["The colour of the cubicle", "The time until the breaker opens", "The frequency", "The length of the feeder cable"], 1, "The energy is proportional to the time. 50 ms instead of 2.5 s means one fiftieth of the heat."],
    ["Where is the arc flash boundary?", ["At the door of the panel", "Always 1 m from the panel", "Where the heat has dropped to 1.2 cal/cm²", "Where the voltage is zero"], 2, "There a second-degree burn on bare skin can begin. Inside the line everybody wears arc clothing."],
    ["The board has 50 kA short-circuit current. How large is a typical arc current at 400 V?", ["About 30 kA", "Exactly 50 kA", "About 100 kA", "About 1 kA"], 0, "About 60 % (GAMBICA). The breaker sees less than the calculated short circuit and may wait for its delay."],
    ["A panel is tested for internal arc, and you work in it with the door open. What does the test promise?", ["Full protection", "Protection of the hands", "Protection for 0.3 s", "Nothing"], 3, "The test is done with all doors and covers closed and locked."],
    ["You wear rubber gloves for 1,000 V and normal overalls. What are you protected from?", ["Shock and arc", "Shock at the hands only", "Arc only", "Pressure wave"], 1, "Rubber gloves stop the shock. Arc heat needs arc-rated clothing, hood or face shield."],
    ["The maintenance switch of a breaker is on. What must you do after the work?", ["Leave it on, it is safer", "Switch off the busbar", "Turn it off and check the lamp", "Change the breaker"], 2, "With the switch on, the breaker trips without delay and the board loses its selectivity."],
    ["The label says 2.5 cal/cm². Last year a larger transformer was fitted. What do you do?", ["Ask for a new calculation, no live work", "Trust the label", "Double the number", "Remove the label"], 0, "On Statfjord B a label with 2.5 stood on a board with more than 100 cal/cm², after the supply had been changed."],
    ["Somebody was near a small arc, feels only shaken and shows no burn. What is right?", ["Send the person to the cabin to sleep", "Wait until the next port", "Give a cream", "Medical care at once, and report it"], 3, "Burns and eye pain can show hours later. This happened in a real 440 V case."]
  ],
  singlephase: [
    ["A small motor hums and stands still. You turn the shaft and it runs. What is wrong?", ["The main winding is open", "The start circuit is open", "The rotor is broken", "The voltage is too high"], 1, "Without start winding or capacitor the field only goes up and down. Look at capacitor, switch, relay and start winding."],
    ["When does a centrifugal start switch open?", ["At once", "Only when the motor stops", "After five minutes", "At about 80 % of full speed"], 3, "Then the rotor runs on with the main winding alone."],
    ["Which motor fits a compressor that starts against pressure?", ["Capacitor-start", "Shaded pole", "Capacitor-run only", "Any small motor"], 0, "A capacitor-run motor may give only about half of its full load torque at the start."],
    ["You measure 1–2 = 5.2 Ω, 2–3 = 0.6 Ω and 1–3 = 5.8 Ω. Which terminal is common?", ["Terminal 1", "Terminal 3", "Terminal 2", "None"], 2, "The highest reading is between start and run. The terminal that is not in this pair is common."],
    ["How do you reverse a capacitor motor?", ["Swap L1 and L2 at the plug", "Swap the two ends of the start winding", "Turn the capacitor around", "Use a bigger fuse"], 1, "One winding must be turned over against the other. Swapping the supply turns both over and changes nothing."],
    ["A refrigerator stops and is switched on again after one minute. It only hums and trips. What do you do first?", ["Change the compressor", "Fit a bigger start capacitor", "Bridge the thermal protector", "Wait 5 to 10 minutes and try again"], 3, "The PTC must cool and the pressure must become equal."],
    ["A new start capacitor bursts after one day. What is the most likely reason?", ["The start switch does not open", "The fan is too big", "The cable is too thick", "The hull is not earthed"], 0, "A start capacitor is made for seconds only. Find out why it stayed in circuit before you fit another one."],
    ["The thermostat has stopped a 230 V fan motor. Is the motor dead?", ["Yes, always", "Yes, if the fan stands still", "No, on many ships one wire is still live to the hull", "Only at night"], 2, "The thermostat often breaks only one wire. Isolate both and test both."]
  ]
});
