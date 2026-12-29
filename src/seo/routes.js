/*
 * Per-route document head.
 *
 * Every URL gets its own title, description and canonical. Before this file
 * existed all four routes shipped the homepage canonical, which told Google the
 * inner pages were duplicates and kept them out of the index.
 *
 * Keep titles 45-60 chars and descriptions 120-160 chars.
 */

import { TOPICS } from '../data/topics';
import { FAMILY_COUNT } from '../data/applicationFamilyIndex';
import { hubFor } from '../data/scenarioHubs';

export const SITE_URL = 'https://tenmaypcba.com';

export const ROUTE_HEADS = {
  '/': {
    title: 'PCBA Contract Manufacturer in Shenzhen | TENMAY PCBA',
    description:
      'PCBA contract manufacturer in Shenzhen since 2008. Eight Yamaha YSM20/YSM10 lines, SMT from 01005, in-line SPI/AOI/X-ray, three-day standard lead time.',
    ogTitle: 'TENMAY — PCBA Contract Manufacturer, Shenzhen',
    ogDescription:
      'Eight production lines, 5,000,000 placement points a day, three-day standard lead time. High-mix low-volume PCBA from fifty pieces upward.',
  },
  '/board-analysis': {
    title: 'Sample Board to PCBA: Files, Sample, or Gaps | TENMAY',
    description:
      'A contract manufacturer, not a design house. Send files, a sample board, or an incomplete set. Documentation in three working days, SMT build in three more.',
    ogTitle: 'A sample board is enough — TENMAY PCBA',
    ogDescription:
      'No Gerber, no BOM. We document the board you own, quote the rebuild, and assemble it here. Most documentation is free; hard boards are credited back on the first order.',
  },
  '/team': {
    title: 'Debin Qin, Founder of TENMAY PCBA in Shenzhen | TENMAY',
    description:
      'The person behind every note here: his role, the two name forms on the license and the business card, twenty years in PCB assembly, and the notes he signed.',
    ogTitle: 'Debin Qin — Founder, TENMAY',
    ogDescription:
      'One name on every note, defined on one page: the license record, the two spellings of it, and six notes that state a limit rather than a capability.',
  },
  '/ems': {
    title: 'Board-Level EMS: Electronic Manufacturing Services | TENMAY',
    description:
      'Electronic manufacturing services at board level: SMT, through-hole, inspection, coating, programming, packing. What is in scope, what is refused, and why.',
    ogTitle: 'Board-level EMS — TENMAY PCBA',
    ogDescription:
      'SMT, through-hole, inspection, coating and packing from fifty pieces. No enclosure fitting, no cable harnesses, no final integration — stated before the quote.',
  },
  '/assembly': {
    title: 'PCBA Assembly Services — SMT, THT, Coating | TENMAY',
    description:
      'SMT from 01005, 0.3 mm IC pitch, boards to 800 x 480 mm, through-hole and selective solder, conformal coating, programming and board packing.',
    ogTitle: 'PCBA Assembly — SMT, Through-Hole, Coating',
    ogDescription:
      'Turnkey and consignment PCBA: paste print, placement, reflow, in-line SPI/AOI/X-ray, through-hole, coating, programming and board packing.',
  },
  '/applications': {
    title: `PCBA by Application — ${FAMILY_COUNT} Board Families | TENMAY`,
    description:
      'VFD, servo, EV charger, jump starter, drone flight controller, rugged radio, thermal core, robot joint and AI server power boards: process for each.',
    ogTitle: `PCBA by Application — ${FAMILY_COUNT} Board Families`,
    ogDescription:
      'Board families this floor is set up for, grouped by sector, with the process fit, batch band, inspection call and the cases where we are the wrong shop.',
  },
  '/applications/vfd': {
    title: 'VFD Control Board PCBA — Three Boards per Drive | TENMAY',
    description:
      'Control, IGBT power and keypad boards for VFDs and inverters: 50 to 500 sets, conformal coating in-house, three-day build, X-ray on the power joints.',
    ogTitle: 'VFD and Inverter Board Assembly — TENMAY',
    ogDescription:
      'Three boards per drive, three different process profiles, one ship date. Where a VFD build strains an assembly line, and what inspection proves.',
  },
  '/applications/jump-starter': {
    title: 'Jump Starter PCBA with Air Compressor Board | TENMAY',
    description:
      'Main board and compressor drive for 12 V jump starters: heavy copper, X-ray on the clamp terminals, conformal coating, 100 to 1,000 units.',
    ogTitle: 'Jump Starter and Air Compressor PCBA — TENMAY',
    ogDescription:
      'Battery management, clamp switching and boost on one board, motor drive on the other. Where the solder joint decides field survival.',
  },
  '/applications/treadmill': {
    title: 'Treadmill Control Board Assembly — PCBA | TENMAY',
    description:
      'Motor-drive and console boards for treadmills and fitness equipment: boards to 800 x 480 mm, conformal coating, 200 to 2,000 sets, three-day build.',
    ogTitle: 'Treadmill Control Board Assembly — TENMAY',
    ogDescription:
      'A large through-hole power board in the base, a dense console board in the mast, quoted separately so a console change does not touch the power approval.',
  },
  '/applications/ebike': {
    title: 'E-bike Controller PCBA — BMS, Motor Drive, Display | TENMAY',
    description:
      'Controller and display boards for e-bikes and e-scooters: 6S to 13S BMS, MOSFET bridge, through-hole terminals, coating or potting, 200 to 2,000 sets.',
    ogTitle: 'E-bike and E-scooter Controller PCBA — TENMAY',
    ogDescription:
      'A 6S to 13S BMS and a MOSFET bridge on one board, a display on the other. Where the potting mask and the sense harness decide field failures.',
  },
  '/applications/power-station': {
    title: 'Portable Power Station PCBA — BMS and Inverter | TENMAY',
    description:
      'BMS, pure-sine inverter control and display boards for portable power stations: boards to 800 x 480 mm, coating in-house, 100 to 500 units.',
    ogTitle: 'Portable Power Station Board Assembly — TENMAY',
    ogDescription:
      'Three assemblies with three failure modes. Where the inverter board actually hurts, and why the realistic entry work is second-source production.',
  },
  '/applications/robot-vacuum': {
    title: 'Robot Vacuum Mainboard Assembly — Dense SMT | TENMAY',
    description:
      'Main control, motor drive, sensor and charging boards for robot vacuums and pool cleaners: 01005, double-sided, 500 to 5,000 sets. ICT not in-house.',
    ogTitle: 'Robot Vacuum and Pool Cleaner PCBA — TENMAY',
    ogDescription:
      'The densest consumer board on this floor, and the family where the buying decision turns on test coverage rather than on placement capability.',
  },
  '/applications/servo': {
    title: 'Servo Drive Board Assembly — Gate Drive, Encoder | TENMAY',
    description:
      'Gate-drive, current-sense, MCU and encoder interface boards for servo drives and soft starters: 50 to 500 sets, X-ray on power joints, coating in-house.',
    ogTitle: 'Servo Drive and Soft Starter PCBA — TENMAY',
    ogDescription:
      'A servo drive shares its stack with a VFD, but the encoder interface decides whether the assembly is any good. Where it fails, and only at speed.',
  },
  '/applications/hmi': {
    title: 'PLC I/O Module and HMI Board Assembly | TENMAY',
    description:
      'Industrial HMI, gateway and PLC I/O module boards: isolation spacing held through assembly, castellated module joints, 01005, 100 to 1,000 units.',
    ogTitle: 'Industrial HMI and PLC I/O Module PCBA — TENMAY',
    ogDescription:
      'Not a dense board, a spacing board. How isolation survives assembly, and why the written DFM answer is what wins this family.',
  },
  '/applications/led-driver': {
    title: 'LED Drivers and PD Fast Chargers PCBA | TENMAY',
    description:
      'AC-DC front end, PFC and secondary regulation for LED drivers and USB-C chargers: mains isolation, potting in-house, 1,000 to 10,000 pieces.',
    ogTitle: 'LED Driver and PD Charger Board Assembly — TENMAY',
    ogDescription:
      'Mains isolation is the design and potting is the thermal path. Also the most price-compressed family here, which is stated rather than avoided.',
  },
  '/applications/dashcam': {
    title: 'Dashcam PCBA — Sensor Carrier, Mainboard, Display | TENMAY',
    description:
      'Image-sensor carrier, encoder mainboard and display boards for dashcams and mirror displays: double-sided 01005, X-ray on the SoC, 500 to 5,000 pieces.',
    ogTitle: 'Dashcam and Mirror Display Board Assembly — TENMAY',
    ogDescription:
      'A dense double-sided build with a fine-pitch SoC, plus the one step that is not assembly at all: active alignment of sensor and lens.',
  },
  '/applications/parking-sensor': {
    title: 'Parking Sensor and LED Headlight Driver PCBA | TENMAY',
    description:
      'Ultrasonic front ends and constant-current LED drivers: small boards, heavy panelization, potting in-house, 500 to 5,000 pieces per order.',
    ogTitle: 'Parking Sensor and Headlight Driver PCBA — TENMAY',
    ogDescription:
      'The long-tail family: many buyers, small boards, frequent model changes. Why the potting sequence and the panel decide the outcome.',
  },
  '/applications/evse': {
    title: 'EV Charging Point Control Board Assembly | TENMAY',
    description:
      'EVSE control boards for AC charging points: pilot signal, residual-current detection, contactor drive and metering, with the records an audit asks for.',
    ogTitle: 'EV Charging Point (EVSE) Control Board PCBA — TENMAY',
    ogDescription:
      'Three safety jobs on one board, and a buyer who audits the build record before ordering. What that record set has to contain.',
  },
  '/applications/uav': {
    title: 'Drone Flight Controller and ESC Board PCBA | TENMAY',
    description:
      'Flight controller, 4-in-1 ESC and payload boards for UAVs: fine-pitch inertial sensors, heavy-copper power stages, X-ray on the joints, 100 to 1,000 sets.',
    ogTitle: 'UAV and Drone Flight Controller PCBA — TENMAY',
    ogDescription:
      'Dense control electronics beside a heavy-copper ESC on one order. Where the inertial sensor changes the process, and what inspection cannot prove.',
  },
  '/applications/rugged-radio': {
    title: 'Rugged Handheld and Radio Board Assembly | TENMAY',
    description:
      'Rugged handheld, two-way radio and field terminal boards: conformal coating to a masking drawing, shield cans on the reflow pass, 01005, 100 to 1,000 sets.',
    ogTitle: 'Rugged Handheld and Radio PCBA — TENMAY',
    ogDescription:
      'On a field terminal the coating is the product. How the masking drawing and the shield cans decide both the yield and the repair path.',
  },
  '/applications/thermal-imaging': {
    title: 'Thermal and Night-Vision Core Board Assembly | TENMAY',
    description:
      'Detector interface and processing boards for thermal cores: low-noise analogue, fine-pitch BGA, rigid-flex to the detector, masked window. 50-500 sets.',
    ogTitle: 'Thermal Imaging Core PCBA — TENMAY',
    ogDescription:
      'A microvolt front end makes cleanliness and masking part of the process. What is built here, and which calibration steps stay with the buyer.',
  },
  '/applications/humanoid': {
    title: 'Robot Joint and Actuator Board Assembly | TENMAY',
    description:
      'One driver board per robot joint, twelve to forty per unit: circular boards, GaN or MOSFET bridges, 0.3 mm pitch, per-panel paste data, 100 to 1,000 boards.',
    ogTitle: 'Humanoid and Service Robot Joint PCBA — TENMAY',
    ogDescription:
      'Small in sets and large in identical pieces. Why repeatability, not placement density, is the requirement a robot program is buying.',
  },
  '/applications/smart-glasses': {
    title: 'AI and AR Smart Glasses Board Assembly | TENMAY',
    description:
      'Rigid main board, hinge-crossing rigid-flex and camera boards for AI glasses: 01005, HDI microvias, port masking, 500 to 5,000 sets.',
    ogTitle: 'AI and AR Smart Glasses PCBA — TENMAY',
    ogDescription:
      'A rigid-flex inside a five millimetre temple. Where the fold-cycle life is decided, and why the microphone keep-outs are the real risk.',
  },
  '/applications/ai-power': {
    title: 'AI Server Power Shelf and BBU Board PCBA | TENMAY',
    description:
      'Rectifier module and battery-backup boards for rack power shelves: 48 V busbar, press-fit and heavy copper, X-ray on power joints, 100 to 1,000 modules.',
    ogTitle: 'AI Server Power Shelf and BBU PCBA — TENMAY',
    ogDescription:
      'Heavy-copper conversion with a busbar bolted through it. Why voiding decides the yield, and which test and certification stay outside.',
  },
  '/applications/bess': {
    title: 'BESS and PCS Control Board Assembly — BMS | TENMAY',
    description:
      'Pack BMU, rack master and conversion control boards for energy storage: isolation spacing, THT contactors, coating, per-lot records. 100-1,000 sets.',
    ogTitle: 'Energy Storage (BESS) Board Assembly — TENMAY',
    ogDescription:
      'Many identical BMUs and a few isolation-critical masters. Why the assembly argument on storage is a record set, not a unit price.',
  },
  '/applications/residential-storage': {
    title: 'Residential and Stackable Storage Board Assembly | TENMAY',
    description:
      'Home battery boards: module BMU, hybrid inverter control, stack master and comms. 200-2,000 pcs. No pack test, grid-code approval or standby-current test.',
    ogTitle: 'Residential Storage Board Assembly — TENMAY',
    ogDescription:
      'A home battery is judged on the days it does nothing. Microamp standby, sensing that has to stay honest, and the grid-code file that belongs to the brand.',
  },
  '/applications/storage-safety': {
    title: 'Storage Safety & Suppression Board Assembly | TENMAY',
    description:
      'Pack-level detection heads, latching controllers and one-shot trigger drivers for storage safety. 300-3,000 pcs. No live-actuator firing, no EN 54 or UL 9540A.',
    ogTitle: 'Storage Safety and Suppression Control Boards — TENMAY',
    ogDescription:
      'A board that has to be boring until the one second it is not: dormant logic, a one-shot output, and the evidence that has to come from aged samples.',
  },
  '/applications/power-tool': {
    title: 'Brushless Power Tool Controller PCBA Assembly | TENMAY',
    description:
      'Brushless tool and garden controllers: heavy-copper bridge under a heatsink, through-hole motor tabs soldered in-house, X-ray on power joints. 1,000-5,000 sets.',
    ogTitle: 'Brushless Power Tool Controller Assembly — TENMAY',
    ogDescription:
      'A power board that lives inside a handle: what the bridge and the motor tabs take, and why the tool test stays with the brand.',
  },
  '/applications/amr-agv': {
    title: 'AMR and AGV Controller Board Assembly | TENMAY',
    description:
      'Drive, battery and sensor boards for autonomous mobile robots: isolation spacing, through-hole contactors and connectors, coating, 100 to 1,000 sets.',
    ogTitle: 'AMR and AGV Robot Board Assembly — TENMAY',
    ogDescription:
      'A few difficult boards per robot, then a fleet: why the connector and the isolation gap decide the outcome, not placement accuracy.',
  },
  '/applications/medical': {
    title: 'Medical Device PCBA Assembly Without ISO 13485 | TENMAY',
    description:
      'Acquisition, main and panel boards for patient monitors and diagnostic instruments: guarded analog front ends, lot device records. 100-1,000 sets.',
    ogTitle: 'Medical Device Board Assembly — TENMAY',
    ogDescription:
      'The board is ordinary; the record is not. What this floor can be inside a medical program, and the certification it does not hold.',
  },
  '/applications/telecom': {
    title: 'Telecom and 5G Edge Board Assembly | TENMAY',
    description:
      'Line card and edge unit boards with controlled impedance, heavy ground copper, shield cans and coax connectors. 100-1,000 sets at 0.30 mm pitch, X-ray on pads.',
    ogTitle: 'Telecom and 5G Edge Board Assembly — TENMAY',
    ogDescription:
      'Impedance is a stackup decision; shielding is an assembly one. Where this floor helps on a dense board, and where carrier volume goes elsewhere.',
  },
  '/applications/instruments': {
    title: 'Test and Measurement Instrument PCBA | TENMAY',
    description:
      'Front-end, control and panel boards for bench instruments: guarded inputs, sealed relays and BNC connectors, 01005 and 0.30 mm pitch, 50 to 500 sets.',
    ogTitle: 'Test Instrument Board Assembly — TENMAY',
    ogDescription:
      'Fifty to five hundred, and mostly revisions: why high-mix low-volume is the product here, and why calibration stays with the instrument maker.',
  },
  '/applications/sensors': {
    title: 'Pressure Transmitter and Sensor PCBA Assembly | TENMAY',
    description:
      'Low-drift analog transmitter boards with ceramic cells and two-wire terminal blocks. 100-1,000 sets, coating with port masking. No potting or calibration.',
    ogTitle: 'Sensor and Transmitter Board Assembly — TENMAY',
    ogDescription:
      'The op-amp is the easy part. Where the assembly stops, and why potting, sealing and calibration belong to the sensor maker.',
  },
  '/applications/wearables': {
    title: 'Wearable and Hearable PCBA Assembly | TENMAY',
    description:
      'Miniature rigid-flex boards with 01005 passives and 0.30 mm pitch, charging-case boards and sensor carriers. 500-5,000 sets. No in-house ICT or RF test.',
    ogTitle: 'Wearables and Hearables Board Assembly — TENMAY',
    ogDescription:
      'Almost nothing on the board, and almost no room for a second attempt. Underfill by DFM agreement, and the tests this floor does not run.',
  },
  '/applications/gnss': {
    title: 'GNSS and Telemetry Board Assembly | TENMAY',
    description:
      'Receiver and ground-station boards with shielded RF sections, SMA and TNC pigtails and rugged connectors. 50-500 sets, coating with shield masking. No RF test.',
    ogTitle: 'GNSS and Telemetry Board Assembly — TENMAY',
    ogDescription:
      'The RF section is what assembly can quietly ruin. Shield seating, coax heat and coating masking — and the antenna work that happens elsewhere.',
  },
  '/applications/led-display': {
    title: 'LED Display Receiver Card PCBA Assembly | TENMAY',
    description:
      'Long narrow receiver and sending cards with eight ribbon headers, through-hole fill control and panel pricing. 1,000-10,000 pcs. Color calibration not held.',
    ogTitle: 'LED Display and Receiver Card Assembly — TENMAY',
    ogDescription:
      'The joint that fails is a connector, three years in, on a wall nobody can reach. What this floor controls, and the calibration it never does.',
  },
  '/applications/off-highway': {
    title: 'Off-Highway and Agricultural Controller PCBA | TENMAY',
    description:
      'Coated control and power boards in sealed castings: CAN, valve drivers, heavy copper, sealed tails. 100-1,000 sets. No IP, EMC or safety certification.',
    ogTitle: 'Off-Highway and Agricultural Controller Assembly — TENMAY',
    ogDescription:
      'Judged in a field six months later. Why coating under the power devices and the connector joints decide the field failure rate — and what is not proven here.',
  },
  '/applications/car-audio': {
    title: 'Car Audio Amplifier Board PCBA Assembly | TENMAY',
    description:
      'Class-D car amplifier boards with heavy copper, bus bars, snap-in electrolytics and clamped power devices. 500-5,000 pcs, X-ray on power joints. No audio test.',
    ogTitle: 'Car Audio and Class-D Amplifier Board Assembly — TENMAY',
    ogDescription:
      'A power supply with an audio problem. Voiding under the power devices is the yield number, and the thermal path is half mechanical and half unmeasured.',
  },
  '/applications/dc-charger': {
    title: 'DC Charging Power Module PCBA Assembly | TENMAY',
    description:
      'PFC, isolated DC-DC and control boards for 20-40 kW charging modules: heavy copper, laminated bus bars, cold-plate mounting. 100-1,000 modules. No load bank.',
    ogTitle: 'DC Charging Power Module Assembly — TENMAY',
    ogDescription:
      'Everything a buyer wants to know about a power module is measured on a load this floor does not have. What the assembly does control, and where the proof happens instead.',
  },
  '/applications/pos-terminal': {
    title: 'POS and Payment Terminal Board Assembly | TENMAY',
    description:
      'Payment terminal main boards with tamper mesh, secure element, printer and keypad boards. 500-5,000 pcs. No scheme approval or key injection, no card test.',
    ogTitle: 'POS and Payment Terminal Board Assembly — TENMAY',
    ogDescription:
      'One trace that must never be nicked. Tamper mesh as an assembly feature, the parts that get abused, and the certification this floor does not hold.',
  },
  '/applications/induction-drive': {
    title: 'Induction Cooker and Appliance Drive Board Assembly | TENMAY',
    description:
      'Resonant inverter boards with IGBT half-bridge, resonant capacitors and heavy copper, plus control and display boards. 1,000-10,000 pcs. No coil load or EMC.',
    ogTitle: 'Induction Cooker and Appliance Drive Board Assembly — TENMAY',
    ogDescription:
      'The resonant tank decides the cost and the failure. Tab flatness, thermal interface and creepage — and the three tests that need a pan, which this floor does not have.',
  },
  '/applications/ip-camera': {
    title: 'IP Camera and Access Control Board Assembly | TENMAY',
    description:
      'Camera main boards with BGA SoC, PoE magnetics and sensor connectors, plus access-control readers. 500-5,000 pcs. No image tuning, functional or EMC testing.',
    ogTitle: 'IP Camera and Access Control Board Assembly — TENMAY',
    ogDescription:
      'Easy to assemble and hard to prove, because the proof is an image. SoC reflow, board flatness and the parts installers pull — and the tuning that is not done here.',
  },
  '/applications/pv-inverter': {
    title: 'Solar Inverter and Microinverter PCBA Assembly | TENMAY',
    description:
      'String and microinverter boards: HV isolation held by spacing, slots and coating, heavy copper, X-ray on power joints. 100-1,000 sets. No hipot test here.',
    ogTitle: 'Solar Inverter and Microinverter Board Assembly — TENMAY',
    ogDescription:
      'The isolation barrier is drawn into the board and the array is never connected here. What assembly controls, and the grid-code file that belongs to a laboratory.',
  },
  '/applications/heat-pump': {
    title: 'Heat Pump and Inverter HVAC Control Board PCBA | TENMAY',
    description:
      'Compressor drive, control and display boards for outdoor units: heavy copper, selective solder, coating to a masking drawing. 500-5,000 sets. No EMC scan.',
    ogTitle: 'Heat Pump and Inverter HVAC Board Assembly — TENMAY',
    ogDescription:
      'An appliance drive at a higher current, in a box expected to last fifteen years outdoors. Coating, connector seating and the refrigerant circuit that is not here.',
  },
  '/applications/robot-mower': {
    title: 'Robot Lawn Mower PCBA — Main, Blade and Dock | TENMAY',
    description:
      'Main, blade-drive and dock boards for sealed outdoor robots: coating to a masking drawing, three motor bridges, X-ray on the power joints. 500-5,000 sets.',
    ogTitle: 'Robot Lawn Mower Board Assembly — TENMAY',
    ogDescription:
      'A sealed robot is not a dry robot. Coating and connector masking, the current path under the blade drive, and the IP testing that belongs to the enclosure.',
  },
  '/applications/smart-lock': {
    title: 'Smart Lock and Access Control Board PCBA | TENMAY',
    description:
      'Battery lock boards with BLE or NFC antennas, keypad boards and reader boards. Antenna keep-outs held at coating, 01005 assembly. 1,000-10,000 pcs.',
    ogTitle: 'Smart Lock and Access Control Board Assembly — TENMAY',
    ogDescription:
      'Microamp standby and radio range are both partly decided at assembly and neither is measured here. Residue, keep-outs and the key injection that is not included.',
  },
  '/applications/poe-switch': {
    title: 'PoE Switch Board PCBA — 48 V Port Isolation | TENMAY',
    description:
      'Switch and PoE boards: magnetics and creepage repeated per port, controlled-impedance digital sections, heavy-copper power side. 100-1,000 pcs. No traffic test.',
    ogTitle: 'Network Switch and PoE Board Assembly — TENMAY',
    ogDescription:
      'A barrier repeated once per port makes this a drawing-control family. Plus the 48 V thermal path, and the EMC gate that needs a laboratory rather than a bench.',
  },
  '/applications/optical-module': {
    title: 'Optical Transceiver Module PCBA Assembly | TENMAY',
    description:
      'Transceiver boards with gold-finger edges, fine-pitch DSP and shield cans. Finger zone held clear of paste, panels supported against bow. 500-5,000 pcs.',
    ogTitle: 'Optical Transceiver Module Board Assembly — TENMAY',
    ogDescription:
      'The connector is a gold finger on the board edge. Edge discipline, thin-board reflow and the honest answer on 800G, wire bonding and bit-error-rate testing.',
  },
  '/applications/lidar': {
    title: 'LiDAR and Depth Sensing Module PCBA Assembly | TENMAY',
    description:
      'Ranging boards with a microamp receive chain and a pulsed laser driver: controlled cleaning, masked detector window, X-ray on the driver joints. 100-1,000 sets.',
    ogTitle: 'LiDAR and Depth Sensing Board Assembly — TENMAY',
    ogDescription:
      'A receive chain that works in nanoamps and a driver that switches in nanoseconds, on one assembly. Contamination, voiding and the bench that is not in this building.',
  },
  '/applications/smart-meter': {
    title: 'Smart Meter and Utility Metering Board PCBA | TENMAY',
    description:
      'Metrology and comms boards for sealed meters: Kelvin shunt geometry, mains isolation by slot and coating, selective solder on current paths. 1,000-10,000 pcs.',
    ogTitle: 'Smart Meter and Utility Metering Board Assembly — TENMAY',
    ogDescription:
      'A shunt front end that must not drift over fifteen years, in a box nobody opens. Layout held here, accuracy class and MID approval held by the meter maker.',
  },
  '/applications/edge-gateway': {
    title: 'Industrial Edge Gateway Carrier Board PCBA | TENMAY',
    description:
      'Carrier boards for computing modules, with board-to-board connectors and isolated IO. Coplanarity held at reflow. 100-1,000 pcs. No functional test.',
    ogTitle: 'Industrial Edge Gateway Board Assembly — TENMAY',
    ogDescription:
      'A carrier for a module designed elsewhere: coplanarity, wide-temperature joints and coating. Why the connector, not the silicon, is the assembly risk on this family.',
  },
  '/applications/power-bank': {
    title: 'Power Bank and USB-C PD Board Assembly | TENMAY',
    description:
      'Protection chain, boost converter and USB-C receptacles: anchored shells, controlled fill on the current path, small panels. 1,000-10,000 pcs. No cell testing.',
    ogTitle: 'Power Bank and USB-C PD Board Assembly — TENMAY',
    ogDescription:
      'The simplest board on this site and the one where a joint matters most. Protection-chain joints, flexed USB-C shells and the safety file that is not held here.',
  },
  '/insights': {
    title: 'PCBA Process Notes and Engineering Insights | TENMAY',
    description:
      'Process limits, quoting arithmetic and BOM problems, written from the assembly line: 01005 yield, small-batch costing and BOM substitution checks.',
    ogTitle: 'Insights — Notes from the PCBA Line',
    ogDescription:
      'Engineering notes on fine-pitch placement, small-batch economics and BOM substitution, from a high-mix PCBA floor in Shenzhen.',
  },
  '/rfq': {
    title: 'Request a PCBA Quote — Send Gerber and BOM | TENMAY',
    description:
      'Send Gerber, BOM and centroid for an itemized PCBA price. Fifty pieces upward, three working days once the kit is complete, DFM note included.',
    ogTitle: 'Request a PCBA Quote — TENMAY',
    ogDescription:
      'One form to an assembly engineer: DFM note plus itemized price, with component lead time stated rather than hidden.',
  },
  '/company': {
    title: 'Company Record — Registration and Certificates | TENMAY',
    description:
      'Who TENMAY is in law: the registered Chinese name, unified social credit code, ISO 9001 certificate holder, founding date and what this plant does not do.',
    ogTitle: 'Company Record — TENMAY',
    ogDescription:
      'License fields, the three name forms of one entity, the certificate edition status and the listings we are retiring.',
  },
  '/privacy': {
    title: 'Privacy Policy — What We Collect and Why | TENMAY',
    description:
      'What Tenmay collects when you request a PCBA quote: your email, company, quantity and notes. How long it is kept, who receives it and how to have it removed.',
    ogTitle: 'Privacy Policy — TENMAY',
    ogDescription:
      'Quote-form data, analytics behind a consent default of denied, retention periods and your rights, stated in plain English.',
  },
  '/terms': {
    title: 'Terms of Use — Quotes, Files and Liability | TENMAY',
    description:
      'How a TENMAY quote becomes an order, what our lead times do and do not cover, how Gerber and BOM files are treated, and which law governs the contract.',
    ogTitle: 'Terms of Use — TENMAY',
    ogDescription:
      'Site terms for a PCBA supplier: quotes are not offers, files stay confidential, and general capability pages are not a specification for your design.',
  },
  '/cookies': {
    title: 'Cookie Policy — Analytics and Your Choice | TENMAY',
    description:
      'Every cookie and storage entry this site uses: one GA4 analytics tool, off until you accept, plus the consent record and the file cache. No ad pixel.',
    ogTitle: 'Cookie Policy — TENMAY',
    ogDescription:
      'One analytics tool, denied by default, no remarketing and no cross-site tracking. Change your choice at any time from this page.',
  },
  /* A hub over four defense, aerospace and robotics families. Its head lives
   * here rather than in data/topics.js because its members are family pages,
   * not notes; the copy still sits with the page it describes. */
  '/defence-robotics': {
    title: 'Defense & Robotics PCBA — Standards, In Writing | TENMAY',
    description:
      'Flight controllers, rugged radios, thermal cores, robot joint and GNSS boards. ISO 9001 held; AS9100, NADCAP and ITAR registration are not, and each is named.',
    ogTitle: 'Defense, Aerospace and Robotics PCBA',
    ogDescription:
      'What this floor holds, what it does not, and the four conditions that put a program outside it — stated before the price.',
  },
  /* Vertical scenario hub: energy storage. Its members are family pages, not
   * notes, so the copy lives in data/scenarioHubs.js and only the head is here.
   * Further hubs of the same shape get one block each, not a new page. */
  '/energy-storage': {
    title: 'Energy Storage PCBA: BESS, Home Battery, Safety | TENMAY',
    description:
      'BESS BMU, rack master, home storage and detection boards: what a storage build record needs, and the UL, grid-code and EN 54 approvals this floor does not hold.',
    ogTitle: 'Energy Storage PCBA — Where the Safety Chain Is Decided',
    ogDescription:
      'Four board families, four deciding steps, and the five program conditions that put a storage build outside this floor — stated before the price.',
  },
  '/industrial-drives': {
    title: 'Drive & Motion PCBA: VFD, Servo, AMR, Induction | TENMAY',
    description:
      'VFD, servo, AMR and induction boards: which acceptance test this floor cannot run, what is held (ISO 9001) and what is not (IATF 16949, EMC, PL or SIL).',
    ogTitle: 'Drives and Motion PCBA — The Test Bench That Is Not Here',
    ogDescription:
      'Four drive families, one shared gap: the motor, the chassis and the pan are the test bench. What is built here, and what stays with the machine builder.',
  },
  '/medical-instruments': {
    title: 'Instrument, Medical & Telecom PCBA: Who Calibrates | TENMAY',
    description:
      'Instrument front ends, medical acquisition and line cards: who produces the calibration figure, what ISO 9001 covers here, and why ISO 13485 and NEBS are not held.',
    ogTitle: 'Instruments, Medical and Telecom PCBA — Who Signs the Number',
    ogDescription:
      'Three families whose certificate number is produced elsewhere: a front end, a lot record and a controlled stackup. What is built and inspected here, and what is metrology.',
  },
  '/facts': {
    title: 'PCBA Capability Facts: Every Figure on One Page | TENMAY',
    description:
      'Placement, board limits, stencil, inspection, batch and lead time in one table, each figure held to the process that enforces it. Reviewed December 2026.',
    ogTitle: 'PCBA Capability Facts',
    ogDescription:
      'Every figure this floor quotes, on one page, each tied to the process that holds it.',
  },
  '/capabilities': {
    title: 'PCBA Manufacturing Capabilities & Equipment | TENMAY',
    description:
      'Eight Yamaha YSM20/YSM10 lines, in-line SPI, AOI and X-ray, 01005 placement, 0.3 mm pitch, ISO 9001. What this floor can and cannot build.',
    ogTitle: 'PCBA Capabilities and Equipment',
    ogDescription:
      'Placement, inspection, coating and board limits stated as they are, including what we do not do in-house.',
  },
  '/dfm-guidelines': {
    title: 'PCBA DFM Guidelines — Design Rules and Tolerances | TENMAY',
    description:
      'Fiducials, tooling rails, V-score web thickness, stencil apertures, area ratio 0.66, reflow profile and five inspection gates — the rules this floor builds to.',
    ogTitle: 'PCBA Design Rules and DFM Tolerances',
    ogDescription:
      'The clearances, apertures and gate limits that decide whether a board yields here, written for the engineer laying it out.',
  },

  /* The four topic hubs. Their heads live in data/topics.js so the page copy
   * and the <title> cannot drift apart; spreading them here keeps one map for
   * every route that is not generated from Markdown. */
  ...Object.fromEntries(
    TOPICS.map((t) => [
      t.path,
      {
        title: t.title,
        description: t.description,
        ogTitle: t.ogTitle,
        ogDescription: t.ogDescription,
      },
    ])
  ),
};

export function headFor(path) {
  return ROUTE_HEADS[path] || ROUTE_HEADS['/'];
}

// The static host only serves the prerendered file at a real file path, so the
// canonical form of an inner page carries the .html extension.
//
// Every internal <a href> has to be written in this same form. The host answers
// /rfq and /rfq.html with the same 200 body, so a link written without the
// extension still lands on the right page — but it names a URL that the page it
// lands on disowns in its own canonical. That leaves two URLs per inner page in
// a crawler's graph, and the one the link names is the wrong one.
export function canonicalFor(path) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}.html`;
}
