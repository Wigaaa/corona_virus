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
      "kW sharing by speed droop is typically 3-5 %."]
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
    ["What do red flashing helideck status lights indicate?",
      ["The deck is unsafe for landing", "The helicopter may land now", "Refuelling is in progress", "The wind sock light has failed"], 0,
      "Status lights flash red to warn that the deck is unsafe for landing, e.g. gas release."],
    ["What is the main source of earth faults on ship lighting systems according to the guide?",
      ["LED driver harmonics", "Overloaded lighting transformers", "Wrong MCB curves", "Water ingress into deck fittings and junction boxes"], 3,
      "Water ingress into deck fittings is the main source of earth faults; maintain gaskets and glands."],
    ["MCBs trip when a circuit of new LED fittings is switched on. What is the likely cause?",
      ["Low power factor of the drivers", "Capacitive driver inrush with too many fittings per circuit", "Wrong colour temperature", "Photocell failure"], 1,
      "Capacitive LED drivers give high inrush, so too many fittings per MCB can cause trips."],
    ["What colour are helideck perimeter lights?",
      ["Red", "White", "Amber", "Green"], 3,
      "Perimeter lights are green and define the landing area edge at night."],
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
    ["Why do DP2 / DP3 vessels normally fit three gyros and three MRUs?", ["Three units give a faster heading update rate to the controller", "With three, median voting can identify and reject the faulty one", "Class requires one sensor for each switchboard section in use", "Two sensors cannot be powered from separate UPS supplies"], 1, "With two sensors the DP only sees disagreement; three allow it to reject the one that differs."],
    ["How many position references should be simultaneously available on DP2 / DP3?", ["Two, provided both are DGNSS receivers", "Two, one absolute and one relative reference", "At least three, not all based on the same principle", "At least four, including one acoustic system"], 2, "The guide states at least three references, not all using the same principle."],
    ["Which thruster failure mode is described as the most dangerous?", ["Fail to zero thrust", "Fail as set (frozen command)", "Loss of thruster feedback signal", "Fail to full thrust or wrong direction"], 3, "Failure to full thrust or wrong direction causes drive-off and needs a fast thruster emergency stop."],
    ["A position jumps every time the vessel changes heading. What is a likely cause?", ["DGNSS correction subscription has expired", "Wrong lever-arm offsets for the antenna or transducer", "Wind sensor shadowed by the helideck structure", "Too few generators online for the thrust demand"], 1, "Incorrect lever-arm offsets cause position jumps when the heading changes."],
    ["What is the typical minimum battery autonomy for DP UPS units stated in the guide?", ["10 minutes", "15 minutes", "30 minutes", "60 minutes"], 2, "The guide gives UPS autonomy of at least 30 minutes per redundancy group."],
    ["An earth fault appears on a DP-related supply during operations. What should the ETO do?", ["Isolate the faulty feeder at once to protect the switchboard", "Ignore it until the DP operation has been completed", "Reset the insulation monitor and log the alarm only", "Locate it with care and isolate only with DPO agreement and ASOG check"], 3, "Earth faults on DP-critical systems are located carefully and isolated only with DPO agreement."],
    ["What does the ASOG Yellow alert status require?", ["Stop the activity and prepare to move to a safe position", "Continue normally while informing the client of the trend", "Abort immediately and disconnect from the installation", "Carry out a risk assessment and continue the task"], 0, "Yellow means degraded: stop the activity and prepare to move to safe position."]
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
  ["Per IEEE 43-2013, what DC test voltage is recommended for a winding rated below 1000 V?", ["250 V", "500 V", "1000 V", "2500 V"], 1, "IEEE 43-2013 Table 1 recommends 500 V DC for windings rated less than 1000 V."],
  ["To what base temperature does IEEE 43-2013 refer insulation resistance readings?", ["20 °C", "25 °C", "40 °C", "75 °C"], 2, "IEEE 43-2013 corrects the 1-minute insulation resistance to a common base of 40 °C."],
  ["What is the IEEE 43-2013 recommended minimum PI for a thermal class F winding?", ["2.0", "1.0", "1.25", "1.5"], 0, "IEEE 43-2013 gives a minimum PI of 2.0 for class B, F and H; 1.5 for class A."],
  ["Under IEC 60947-4-1, which coordination type requires the starter to be suitable for further use after a short-circuit?", ["Type 1", "Type 3", "Type 2", "Type 0"], 2, "Type 2 requires no danger and the starter to be suitable for further use; light contact welding is accepted if contacts can be easily separated."],
  ["A soft starter reduces starting current by which means?", ["Delaying thyristor firing to reduce the RMS voltage", "Changing the supply frequency", "Switching the winding from star to delta", "Inserting rotor resistance"], 0, "Anti-parallel thyristors are fired later in each half-cycle to reduce the voltage; frequency is not changed, so speed cannot be controlled."],
  ["Per IEC 60947-4-1, what is the tripping time range of a class 10 overload relay at 7.2 times the current setting from cold?", ["2 to 10 s", "6 to 20 s", "9 to 30 s", "More than 4 s up to 10 s"], 3, "Class 10 trips in more than 4 s up to 10 s; class 10A is more than 2 s up to 10 s."]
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
  ["Why do steering gear motors have an overload alarm instead of a normal overload trip?", ["To save the cost of a thermal relay", "Because steering motors cannot be overloaded", "Because class forbids any motor protection", "So steering is not lost by an automatic trip; the alarm warns the crew"], 3, "SOLAS II-1/30 requires an overload alarm so an essential service is not stopped automatically."]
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
