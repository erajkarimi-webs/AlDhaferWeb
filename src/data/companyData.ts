import { ServiceDivision } from '../utils/inquiryLogic';
import type { SiteRoute } from './siteContent';

export type PageRoute = SiteRoute;

export interface DivisionCardData {
  id: string;
  number: string;
  route: PageRoute;
  divisionKey: ServiceDivision;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  bullets: string[];
  metricLabel: string;
  metricValue: string;
}

export interface ExecutionPhase {
  id: 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';
  code: string;
  title: string;
  shortTitle: string;
  duration: string;
  photo: string;
  photoOrientation: 'portrait' | 'landscape';
  photoAlt: string;
  photoCaption: string;
  summary: string;
  checklist: string[];
  telemetry: {
    status: string;
    pointsCollected: string;
    clearance: string;
    tolerance: string;
  };
}

export interface FaqItem {
  id: string;
  category: 'Core' | 'Tank Calibration & ATG' | 'Civil & Water Resources';
  question: string;
  answer: string;
}

export const SITE_IMAGES = {
  companyLogo: '/assets/al-dhafer-logo.png',
  heroDroneVideo:
    '/assets/aistudio/Drone_flying_toward_mountains_efe16b1e_08be6382.mp4',
  doverDeviceCutout: '/assets/aistudio/DOVER_FS_3DLS_291df321.png',
  progaugeAtgSuite: '/assets/aistudio/image_bcc8b063.png',
  maglinkConsole: '/assets/aistudio/image_e62dd658.png',
  probeLineup: '/assets/aistudio/image_a23eb099.png',
  probeSingleCutout: '/assets/aistudio/image_05b90874.png',
  atexCertificateTable: '/assets/aistudio/image_803d0aa3.png',
  ceoPortrait: '/assets/aistudio/93352653.jpg_d7417158.jpeg',
  gmPortrait: '/assets/aistudio/Akbar_New_Picture_2024_383e300d.jpg',
  supervisorPortrait: '/assets/arshad-ali.png',
  fieldScanningActive: '/assets/aistudio/IMG_20261120_101311_6ad9f95e.jpg',
  fieldSiteBarricading: '/assets/aistudio/P1_42f2f528.jpg',
  fieldValveChambers: '/assets/aistudio/P2_85685eaa.jpg',
  fieldDeviceSetup: '/assets/aistudio/P7_95232073.jpg',
  oomcoStation: '/assets/aistudio/Upscale_the_uploaded_image_here_9041646e_2K_282c36ef.jpg',
  alMahaStation: '/assets/aistudio/image_ca262625.png',
  astScaffolding: '/assets/aistudio/image_8c374592.png',
  wadiDayqahSatellite: '/assets/aistudio/image_07534342.png',
  wadiDayqahColoredTin:
    '/assets/aistudio/Create_colored_3D_TIN_surface_4d7f618e_2K_6cdbce64.jpg',
  civilWaterHeroCollage:
    '/assets/aistudio/Editing_catchment_image_with_bridge_eb7cd570_2K_e41c3941.jpg',
  wadiDayqahCatchmentMap: '/assets/aistudio/image_b171dc65.png',
  wadiDayqahUpperTin:
    '/assets/aistudio/Create_colored_3D_TIN_surface_4d7f618e_2K_6cdbce64.jpg',
  watershedUrbanMasterPlan:
    '/assets/aistudio/Creating_a_watershed_with_dam_74ae567b_2K_1edbb963.jpg',
  tankCalibrationProcess: '/assets/aistudio/Tank_Calibraton_by_AlDhafer_3DLS_69b970df.webp',
  engineeringWorkflow: '/assets/aistudio/AlDhafer_Workflow_from_Idea_to_Future_664a5ff8.webp',
  advisoryHeroWorkflow: '/assets/aistudio/image_2e56afa5.png',
  gisRasterServices: '/assets/aistudio/GIS_and_Water_Resources_Services_43010ccf.webp',
  multiEnergyStation1: '/assets/aistudio/Multi-Energy_Stations_Concept_for_2030_-_1_3d1e39f8.webp',
  multiEnergyStation2: '/assets/aistudio/Multi-Energy_Stations_Concept_for_2030_-_2_55eaeb9c.webp',
  damReservoirPlan: '/assets/aistudio/Dam_Reservoir_Operation_Plan_6dc19b6d.jpg',
  urbanWaterPhoenix: '/assets/aistudio/Urban_Water_Engineering_1_20529ed1.webp',
  urbanWaterArid: '/assets/aistudio/Urban_Water_Engineering_2_1187f186.webp',
  watershedDigitalTwin: '/assets/aistudio/Watershed_Digital_Twin_6d42cfb1.jpg',
  wastewaterPackageImg: '/assets/aistudio/Wastewater_Treatment_Packages_by_Aldhafer_14a29216.jpg',
  wastewaterPackageVideo:
    '/assets/aistudio/Animate_Wastewater_Treatment_Packages_by_Aldhafer_37425d43.mp4',
  riverEngineering: '/assets/aistudio/River_Engineering_fdb65314.webp',
  scanResultSections: '/assets/aistudio/image_0966f9eb.png',
  scanResultDoverReport: '/assets/aistudio/image_195e192c.png',
  strappingTableDeliverable: '/assets/aistudio/image_55b552d7.png',
  industrialTradingGraphic:
    '/assets/aistudio/Industrial_trading_and_metrology__9e08dbfb_2K_ce75e442.jpg',
  aiQuantumQs: '/assets/aistudio/Quantum_QS_and_Project_Management_dd8664fa.png',
  aiTwinStream: '/assets/aistudio/TwinStream_Inventory_Management_24720777.png',
  aiAquaBalance: '/assets/aistudio/Aqua-AI_Reservoir_Quality_Forecaster_1_91691294.png',
  aiAquaNutrients: '/assets/aistudio/Aqua-AI_Reservoir_Quality_Forecaster_2_6a34a8ab.png',
  aiAquaStratification: '/assets/aistudio/Aqua-AI_Reservoir_Quality_Forecaster_8864b7e7.png',
  aiAquaCalcs: '/assets/aistudio/AquaCalcs_Free_Tool_8db0ccaa.png',
  aiHydroScout: '/assets/aistudio/HydroScout_Drough_Analyzer_3eb7a4ee.png',
  aiHydroRobust: '/assets/aistudio/Hydro-system_AI_Analyzer_0ee3cea9.png',
  aiHydroStoch: '/assets/aistudio/HydroStochastic_Analyser_8a7915dd.png',
  aiFRetailRisk: '/assets/aistudio/CP_Risks_Digital_Twin_a0a636b8.png',
  aiFRetailPlanner: '/assets/aistudio/PetroScope_Planner_77635c61.png',
  aiGeoEnergy: '/assets/aistudio/GeoEnergy_Planner_9b55eee8.png',
  aiLuminaEnergy: '/assets/aistudio/Lumina_Energy_Planner_af62879f.png',
  aiGravityEnergy: '/assets/aistudio/Gravity_Energy_Planner_62ee6092.png',
} as const;

export const TRUST_METRICS = [
  {
    value: '99.95%',
    label: 'Volumetric Accuracy',
    accent: true,
  },
  {
    value: '1.5 Hours',
    label: 'Non-Intrusive Scan / Tank',
    accent: false,
  },
  {
    value: '22+ Years',
    label: 'Engineering Leadership',
    accent: false,
  },
  {
    value: 'OOMCO · Al Maha · Shell',
    label: 'Energy Retail Partners',
    accent: false,
  },
] as const;

export const CORE_DIVISIONS: DivisionCardData[] = [
  {
    id: 'calibration-atg',
    number: '01',
    route: 'tank-calibration',
    divisionKey: 'tank-calibration',
    title: 'Fuel Tank Scanning & Smart Inventory',
    subtitle: 'DOVER FS 3DLS · ProGauge ATG · TwinStream',
    image: SITE_IMAGES.oomcoStation,
    imageAlt:
      'Live DOVER FS 3DLS laser calibration tripod deployed over an underground fuel tank manhole at an OOMCO station in Oman',
    imageFit: 'cover',
    bullets: [
      'Non-intrusive 3D laser tank calibration (~1.5h / tank)',
      'ProGauge ATG audits & wetstock shift reconciliation',
    ],
    metricLabel: 'Track Record',
    metricValue: '1,000+ Tanks',
  },
  {
    id: 'civil-water',
    number: '02',
    route: 'civil-water',
    divisionKey: 'civil-water',
    title: 'Civil & Water Resources Engineering',
    subtitle: 'Hydrology · Stormwater · Blue Horizon JV',
    image: SITE_IMAGES.riverEngineering,
    imageAlt:
      'Integrated dam spillway, river basin corridor, city water infrastructure, and irrigated plains engineering visualization',
    imageFit: 'cover',
    bullets: [
      'Flood risk, dam rule curves & watershed digital twins',
      'Solar WWTP packages & turnkey industrial structures',
    ],
    metricLabel: 'Analytical Suite',
    metricValue: 'WEAP · HEC-RAS · GAMS',
  },
  {
    id: 'feasibility-training',
    number: '03',
    route: 'advisory-trading',
    divisionKey: 'advisory-training',
    title: 'Feasibility Studies & Training',
    subtitle: '2030 Multi-Energy Hubs · Advisory · QHSE',
    image: SITE_IMAGES.multiEnergyStation2,
    imageAlt:
      '2030 Multi-Energy Mobility Station combining conventional fuel, EV fast charging, hydrogen dispensers, and solar canopy',
    imageFit: 'cover',
    bullets: [
      '2030 Multi-Energy station concepts (Fuel · EV · H₂ · Solar)',
      'Bankable feasibility & hydrology / ATEX field training',
    ],
    metricLabel: 'Coverage',
    metricValue: 'Oman · GCC · Asia',
  },
  {
    id: 'industrial-trading',
    number: '04',
    route: 'advisory-trading',
    divisionKey: 'industrial-trading',
    title: 'Industrial & Petrochemical Trading',
    subtitle: 'Metrology Hardware · Strategic Commodities',
    image: SITE_IMAGES.industrialTradingGraphic,
    imageAlt:
      'Al-Dhafer Precision Metrology Hardware and Strategic Commodities: Industrial & Petrochemical Trading covering FCO/ICPO/LOI documentation, EN590 diesel, urea, sulphur, bitumen, petrochemicals, ATG hardware, and end-to-end logistics',
    imageFit: 'cover',
    bullets: [
      'OEM metrology, ATG & oilfield hardware supply',
      'Bitumen, EN590, petrochemicals & turnkey logistics',
    ],
    metricLabel: 'Supply Chain',
    metricValue: 'ATEX · ISO OEMs',
  },
];

export const FIRQ_EXECUTION_PHASES: ExecutionPhase[] = [
  {
    id: 'phase-1',
    code: 'Phase 01',
    title: '01 · Site Safety & Barricading',
    shortTitle: 'Site Safety & Barricading',
    duration: '00:00 – 00:20',
    photo: SITE_IMAGES.fieldSiteBarricading,
    photoOrientation: 'portrait',
    photoAlt:
      'Real site safety barricading with Men At Work signage, traffic cones, and caution tape around fuel tank calibration zone',
    photoCaption: 'HSE Barricading · Cones & Gas Clearance',
    summary:
      'ATEX hazard zoning, LEL gas testing, and forecourt perimeter control.',
    checklist: [
      'LEL gas-free clearance & dispenser isolation',
      'Safety cones, earthing & riser datum check',
    ],
    telemetry: {
      status: 'HSE Permit Active',
      pointsCollected: '0 pts (Pre-Scan)',
      clearance: 'Zero Confined Entry',
      tolerance: 'ATEX Zone 0 Certified',
    },
  },
  {
    id: 'phase-2',
    code: 'Phase 02',
    title: '02 · Manhole Scanner Setup',
    shortTitle: 'Manhole Scanner Deployment',
    duration: '00:20 – 00:40',
    photo: SITE_IMAGES.fieldDeviceSetup,
    photoOrientation: 'portrait',
    photoAlt:
      'Real ProGauge 3D Ex DOVER FS laser mast mounted on tripod over open underground fuel tank manhole',
    photoCaption: '3DLS Mast · Indexed Over Tank Manhole',
    summary:
      'Telescopic DOVER FS 3DLS head plumbed cleanly through the manhole.',
    checklist: [
      'Mount 3DLS vertical mast on calibrated tripod',
      'Lock optical datum against gauge hatch',
    ],
    telemetry: {
      status: 'Datum Locked',
      pointsCollected: '120K Reference Mesh',
      clearance: '25K–80K Tank Span',
      tolerance: '±0.2 mm Vertical Plumb',
    },
  },
  {
    id: 'phase-3',
    code: 'Phase 03',
    title: '03 · 1.5h Point-Cloud Scan',
    shortTitle: '1.5-Hour 3D Point-Cloud Scan',
    duration: '00:40 – 01:30',
    photo: SITE_IMAGES.fieldScanningActive,
    photoOrientation: 'portrait',
    photoAlt:
      'Active DOVER FS ProGauge 3D Ex ATEX laser scanner operating over underground fuel tank manhole in Oman',
    photoCaption: 'Live 3DLS Scan · Full Internal Point Cloud',
    summary:
      '360° LiDAR sweep captures shell tilt, ovality, and end-caps for API MPMS charts.',
    checklist: [
      'Capture 4.8M internal 3D geometry points',
      'Verify internal weld seams & baffle clearances',
    ],
    telemetry: {
      status: '360° LiDAR Scanning',
      pointsCollected: '4.8M 3D Points',
      clearance: '99.95% Accuracy',
      tolerance: 'API MPMS Compliant',
    },
  },
  {
    id: 'phase-4',
    code: 'Phase 04',
    title: '04 · Strapping Table Ready',
    shortTitle: 'Certified 3D Scan & Strapping Chart',
    duration: '01:30',
    photo: SITE_IMAGES.strappingTableDeliverable,
    photoOrientation: 'landscape',
    photoAlt:
      'DOVER FS 3DLS forecourt installation paired with completed orthogonal X-Y, X-Z, and Z-Y tank point clouds and strapping chart export',
    photoCaption: 'Saved Scan Output · X-Z, X-Y & Z-Y Tank Sections',
    summary:
      'Verified 3D point cloud exported into 1 mm / 1 cm ATG strapping tables.',
    checklist: [
      'Verify orthogonal X-Z, X-Y & Z-Y end-cap sections',
      'Upload 1 mm strapping table to forecourt ATG console',
    ],
    telemetry: {
      status: 'Deliverable Ready',
      pointsCollected: '4.8M Verified Mesh',
      clearance: '99.95% Accuracy',
      tolerance: '1 mm Strapping Chart',
    },
  },
];

export const FIELD_PHOTO_GALLERY = [
  {
    title: 'DOVER FS ProGauge 3D Ex',
    caption: 'ATEX Zone 0 telescopic laser mast',
    image: SITE_IMAGES.doverDeviceCutout,
    fit: 'contain' as const,
  },
  {
    title: '3DLS Manhole Mounting',
    caption: 'Pit alignment & collar preparation',
    image: SITE_IMAGES.fieldValveChambers,
    fit: 'cover' as const,
  },
  {
    title: 'Al Maha Field Operation',
    caption: 'Live forecourt scan & console audit',
    image: SITE_IMAGES.alMahaStation,
    fit: 'cover' as const,
  },
  {
    title: 'OOMCO Station Calibration',
    caption: 'Non-intrusive UST manhole calibration',
    image: SITE_IMAGES.oomcoStation,
    fit: 'cover' as const,
  },
  {
    title: 'End-of-Scan 3D Sections',
    caption: 'X-Z, X-Y & Z-Y internal point clouds',
    image: SITE_IMAGES.scanResultSections,
    fit: 'contain' as const,
  },
  {
    title: 'Certified Calibration Report',
    caption: 'Official axis views & strapping chart',
    image: SITE_IMAGES.scanResultDoverReport,
    fit: 'contain' as const,
  },
];

export interface ExhibitItem {
  title: string;
  tag: string;
  caption: string;
  image: string;
  fit: 'cover' | 'contain-dark' | 'contain-white' | 'tin-map';
}

export const LASER_SCANNING_GALLERY: ExhibitItem[] = [
  {
    title: 'DOVER FS ProGauge 3D Ex Hardware',
    tag: 'OEM Metrology Unit',
    caption: 'ATEX Zone 0 certified telescopic laser mast with precision wheeled tripod.',
    image: SITE_IMAGES.doverDeviceCutout,
    fit: 'contain-white',
  },
  {
    title: 'Active Manhole Laser Scanning',
    tag: 'Live Field Scan',
    caption: 'ProGauge 3D Ex operating over open fuel tank manhole with remote data tether.',
    image: SITE_IMAGES.fieldScanningActive,
    fit: 'contain-dark',
  },
  {
    title: 'ProGauge 3D Ex Device Setup',
    tag: 'Datum Alignment',
    caption: 'Laser mast centered and plumbed directly above the underground tank pit.',
    image: SITE_IMAGES.fieldDeviceSetup,
    fit: 'contain-dark',
  },
  {
    title: 'HSE Site Barricading & Isolation',
    tag: 'Safety Perimeter',
    caption: 'Live forecourt traffic cones, caution tape, and Men At Work safety signage.',
    image: SITE_IMAGES.fieldSiteBarricading,
    fit: 'contain-dark',
  },
  {
    title: 'Site Preparation & 3DLS Manhole Installation',
    tag: 'Manhole Mounting',
    caption:
      'Field crew preparing the tank pit and installing the DOVER FS 3DLS unit directly onto the manhole.',
    image: SITE_IMAGES.fieldValveChambers,
    fit: 'contain-dark',
  },
  {
    title: 'Al Maha Petroleum Forecourt Calibration',
    tag: 'Station Project',
    caption: 'Non-intrusive 3DLS calibration on active Al Maha station island.',
    image: SITE_IMAGES.alMahaStation,
    fit: 'cover',
  },
  {
    title: 'OOMCO Fuel Station Calibration',
    tag: 'Station Project',
    caption: 'Oman Oil Marketing UST volumetric calibration and chart verification.',
    image: SITE_IMAGES.oomcoStation,
    fit: 'cover',
  },
  {
    title: 'Aboveground Storage Tank (AST) Scaffolding',
    tag: 'AST Metrology',
    caption: 'Engineered scaffolding access for horizontal aboveground storage tanks.',
    image: SITE_IMAGES.astScaffolding,
    fit: 'cover',
  },
];

export const CALIBRATION_RESULTS_EXHIBITS: ExhibitItem[] = [
  {
    title: 'Completed 3D Tank Scan & Orthogonal Sections (X-Z, X-Y, Z-Y)',
    tag: 'End-of-Scan Point Cloud',
    caption:
      'Live DOVER FS scan completion (.ecs) resolving horizontal shell geometry, dished end-caps, bottom floor profile, and manhole neck across X-Z, X-Y, and Z-Y planes.',
    image: SITE_IMAGES.scanResultSections,
    fit: 'contain-dark',
  },
  {
    title: 'Certified DOVER FS / ProGauge Calibration Report & Strapping Table',
    tag: 'Official Deliverable',
    caption:
      'Verified Omanoil Jabreen Tank 2 report showing measured dimensions (D = 2.425 m, H = 2.270 m, L = 9.993 m, 41,395 L), axis projections, TQR chart, and cm-by-cm volume table.',
    image: SITE_IMAGES.scanResultDoverReport,
    fit: 'contain-white',
  },
];

export const ATG_AUDIT_EXHIBITS: ExhibitItem[] = [
  {
    title: 'Station Console & Dip-Chart Reconciliation',
    tag: 'MagLink LX Console',
    caption: 'Calibrated 1 mm strapping tables uploaded to MagLink LX consoles for zero variance.',
    image: SITE_IMAGES.maglinkConsole,
    fit: 'contain-white',
  },
  {
    title: '3DLS Manhole Installation & ATG Datum Alignment',
    tag: 'Site Prep & Datum',
    caption:
      'Aligning the 3DLS optical datum on the manhole with existing ATG probe hatches and water-bottom offsets.',
    image: SITE_IMAGES.fieldValveChambers,
    fit: 'contain-dark',
  },
  {
    title: 'OOMCO Network Volumetric Compliance',
    tag: 'OOMCO Network',
    caption: 'End-to-end delivery audit reconciling tanker bills against 3DLS tank volume.',
    image: SITE_IMAGES.oomcoStation,
    fit: 'cover',
  },
];

export const HYDROLOGICAL_MODELING_EXHIBITS: ExhibitItem[] = [
  {
    title: 'Wadi Dayqah Reservoir 3D Satellite Model',
    tag: '3D TIN Surface Model',
    caption: 'Colored 3D TIN terrain & dam elevation model of Wadi Dayqah Dam and upstream catchment in Muscat Governorate.',
    image: SITE_IMAGES.wadiDayqahColoredTin,
    fit: 'contain-white',
  },
  {
    title: 'Wadi Dayqah Catchment & Drainage Delineation',
    tag: 'GIS Watershed',
    caption: 'Watershed boundary, stream network hierarchy, and reservoir lake extent modeled in GIS.',
    image: SITE_IMAGES.wadiDayqahCatchmentMap,
    fit: 'contain-white',
  },
  {
    title: 'Multi-Dam TIN Terrain & Pumped-Storage Siting',
    tag: 'Upper Dams TIN',
    caption: 'Triangulated Irregular Network (TIN) elevation model for Dam Sites 1, 2, and 3.',
    image: SITE_IMAGES.wadiDayqahUpperTin,
    fit: 'tin-map',
  },
  {
    title: 'Dam Reservoir Rule Curves & Inflow Uncertainty',
    tag: 'Reservoir Operations',
    caption:
      'Flood-control and active storage zones governed by dry/wet-year target storage rule curves.',
    image: SITE_IMAGES.damReservoirPlan,
    fit: 'contain-white',
  },
  {
    title: 'GIS Raster Analytics & GAMS Optimization',
    tag: 'QGIS · ArcGIS · GAMS',
    caption:
      'DEM terrain slope, hillshade, stream extraction, and operations-research resource allocation.',
    image: SITE_IMAGES.gisRasterServices,
    fit: 'contain-white',
  },
  {
    title: 'Watershed Digital Twin & Demand-Node Balancing',
    tag: 'Basin Digital Twin',
    caption:
      'Sub-basin hydrology coupling supply nodes, withdrawal arcs, wetlands, and urban demand centers.',
    image: SITE_IMAGES.watershedDigitalTwin,
    fit: 'contain-white',
  },
];

export const URBAN_WATER_RESILIENCE_EXHIBITS: ExhibitItem[] = [
  {
    title: 'Integrated Dam, Spillway & River Corridor Engineering',
    tag: 'River & Basin Infrastructure',
    caption:
      'Coordinated dam spillway conveyance, municipal intakes, bridges, and precision agricultural canals.',
    image: SITE_IMAGES.riverEngineering,
    fit: 'cover',
  },
  {
    title: 'Arid-Climate Stormwater Pipes, Box Culverts & Dry Wells',
    tag: 'Arid Flash-Flood Drainage',
    caption:
      'Engineered box culverts, gravity drainage tunnels, sedimentation basins, bioswales, and retention ponds.',
    image: SITE_IMAGES.urbanWaterArid,
    fit: 'cover',
  },
  {
    title: 'Municipal Stormwater Network & Weir Structures',
    tag: 'Urban Flood Control',
    caption:
      'Subsurface storm conduits, control gates, open channels, and peak-flow detention basin hydraulics.',
    image: SITE_IMAGES.urbanWaterPhoenix,
    fit: 'cover',
  },
];

export const MULTI_ENERGY_ADVISORY_EXHIBITS: ExhibitItem[] = [
  {
    title: '2030 Multi-Energy Mobility Hub Concept',
    tag: 'Fuel · EV · H₂ · Solar',
    caption:
      'Next-generation forecourt architecture integrating conventional fuels, ultra-fast EV bays, hydrogen fueling, and rooftop PV.',
    image: SITE_IMAGES.multiEnergyStation2,
    fit: 'cover',
  },
  {
    title: 'Low-Carbon Sustainable Mobility Station Layout',
    tag: 'Transition Master Plan',
    caption:
      'Modular canopy layout balancing gasoline/diesel dispensers, EV charging islands, H₂ refueling, and retail hubs.',
    image: SITE_IMAGES.multiEnergyStation1,
    fit: 'cover',
  },
];

export const FEASIBILITY_TRADING_EXHIBITS: ExhibitItem[] = [
  {
    title: 'Hydro-Energy & Upper Dams Feasibility Siting',
    tag: 'Bankable Advisory',
    caption: 'TIN terrain and multi-dam pumped-storage evaluation upstream of Wadi Dayqah Dam.',
    image: SITE_IMAGES.wadiDayqahUpperTin,
    fit: 'tin-map',
  },
  {
    title: 'Strategic Water & Urban Master Planning',
    tag: 'Watershed Policy',
    caption: 'Integrated dam, basin hydrology, and urban-agricultural water master planning.',
    image: SITE_IMAGES.watershedUrbanMasterPlan,
    fit: 'cover',
  },
  {
    title: 'Industrial Terminal & QHSE Technical Training',
    tag: 'Capacity Building',
    caption: 'Hands-on training in engineered scaffolding, ATEX metrology, and tank safety protocols.',
    image: SITE_IMAGES.astScaffolding,
    fit: 'cover',
  },
  {
    title: 'ATEX Metrology & ATG Hardware Supply',
    tag: 'Industrial Trading',
    caption: 'Direct OEM procurement of DOVER FS 3DLS scanners, ProGauge ATG probes, and consoles.',
    image: SITE_IMAGES.doverDeviceCutout,
    fit: 'contain-white',
  },
];

export const CLIENT_PARTNERS = [
  { name: 'OOMCO (Oman Oil)', sector: 'Fuel Retail Network · Oman' },
  { name: 'Al Maha Petroleum', sector: 'Fuel Retail & Depots · Oman' },
  { name: 'Shell Oman', sector: 'Service Stations · Oman' },
  { name: 'Mazaya Fueling', sector: 'Downstream Retail · Saudi Arabia' },
  { name: 'Petroley & Petrolat', sector: 'Fuel Distribution · Saudi Arabia' },
  { name: 'Modern Blue Horizon', sector: 'Civil & Construction JV · Oman' },
];

export const LEADERSHIP_CREDENTIALS = [
  'Ph.D. & M.Sc. Civil Engineering (Water Resources) — Sharif University of Technology',
  'Licensed Professional Engineer (PEng) & University Faculty (NUST Muscat)',
  'DOVER FS Factory-Trained 3D Laser Calibration Lead (Milan, Italy — 2018)',
  '22+ Years in Reservoir Optimization, Flood Risk & Energy Metrology',
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-accuracy',
    category: 'Core',
    question: 'How accurate is DOVER 3D laser underground tank calibration?',
    answer:
      'DOVER FS 3DLS achieves 99.95% volumetric accuracy in ~1.5 hours per tank without confined-space entry, capturing shell ovality and tank tilt to generate API MPMS strapping tables.',
  },
  {
    id: 'faq-industries',
    category: 'Core',
    question: 'Which industries does Al-Dhafer International serve in Oman?',
    answer:
      'We serve major fuel retailers (OOMCO, Al Maha, Shell Oman, plus Mazaya Fueling and Petroley in Saudi Arabia), petrochemical terminals, water authorities, and industrial developers.',
  },
  {
    id: 'faq-civil',
    category: 'Core',
    question: 'Do you provide turnkey civil and water infrastructure consultancy?',
    answer:
      'Yes. Our PhD and Chartered (PEng) engineers deliver flood modeling, dam optimization, wastewater systems, desalination, and turnkey construction via Modern Blue Horizon JV.',
  },
  {
    id: 'faq-certification',
    category: 'Tank Calibration & ATG',
    question: 'Does Al-Dhafer International hold DOVER FS and ATEX certifications?',
    answer:
      'Yes. Factory-trained by DOVER FS in Milan (2018), our teams operate ATEX Zone 0 certified laser scanners meeting European EN and ISO metrology standards.',
  },
  {
    id: 'faq-warranty',
    category: 'Tank Calibration & ATG',
    question: 'What is the warranty duration on 3D laser strapping tables?',
    answer:
      'All strapping tables carry a 12-month accuracy warranty, provided tank physical geometry and ground stability remain undisturbed.',
  },
  {
    id: 'faq-wefe',
    category: 'Civil & Water Resources',
    question: 'How does your WEFE Nexus methodology support regional projects?',
    answer:
      'Using WEAP, HEC-RAS, MODFLOW, and Aqua-AI, we co-optimize water security, pumped-storage hydro and solar energy, agricultural allocation, and ecological targets.',
  },
];

export const TANK_CALIBRATION_SPECS = [
  { label: 'Primary Metrology System', value: 'DOVER FS ProGauge 3D Ex Laser Scanner' },
  { label: 'Volumetric Accuracy', value: '99.95% (≤ 0.05% residual band)' },
  { label: 'UST Scan Cycle Time', value: 'Approx. 1.5 hours per underground tank' },
  { label: 'Aboveground Capacity Span', value: '25,000 L to 80,000+ L & Terminal ASTs' },
  { label: 'Hazardous Area Compliance', value: 'ATEX Zone 0 Approved · ISO & API MPMS' },
  { label: 'ATG Integration', value: 'ProGauge & Major Forecourt Consoles' },
  { label: 'Chart Warranty', value: '12 Months (undisturbed tank geometry)' },
  { label: 'Regional Track Record', value: '1,000+ Tanks (OOMCO, Al Maha, Shell Oman & KSA)' },
];

export const CIVIL_WATER_PRACTICES = [
  {
    code: '01',
    title: 'Hydrological & Flood Risk Modeling',
    tools: 'HEC-HMS · HEC-RAS · ArcGIS / QGIS',
    description:
      'Catchment runoff modeling, wadi flash-flood inundation mapping, and urban stormwater drainage master planning across Oman.',
  },
  {
    code: '02',
    title: 'Dam Safety & Multi-Reservoir Optimization',
    tools: 'WEAP · MODSIM · GAMS . Aqua-AI',
    description:
      'Reservoir operating rule curves under inflow uncertainty, spillway hydraulics, and pumped-storage hydro siting.',
  },
  {
    code: '03',
    title: 'Desalination & Decentralized Wastewater',
    tools: 'RO Process · Solar WWTP · EIAs',
    description:
      'Low-brine Reverse Osmosis desalination concepts, modular solar WWTP reuse packages, and full environmental assessments.',
  },
  {
    code: '04',
    title: 'Turnkey Building & Industrial Structures',
    tools: 'Modern Blue Horizon International JV',
    description:
      'Architectural design, structural engineering, and turnkey construction for warehouses, logistics hubs, and commercial developments.',
  },
];

export const ADVISORY_PROGRAMS = [
  {
    category: 'Bankable Feasibility Studies',
    items: [
      'Strategic Water & Urban Master Planning (demand forecasting, watershed policy)',
      'Renewable Energy & Storage (Pumped-Storage Hydro, Solar/Wind Farms, Gravity Storage)',
      'Industrial Manufacturing (Base Oil, Composite Materials, Glaze Powder Factories)',
      'Waste-to-Value, Port Logistics & Petrochemical Market-Entry Due Diligence',
    ],
  },
  {
    category: 'Professional Engineering Training',
    items: [
      'Fundamentals & Advanced Water/Urban Master Planning (GIS, Hydraulic Modeling & AI)',
      'Bankable Feasibility Study Methodologies, Financial Modeling & Risk Assessment',
      '3D Laser Tank Calibration Field Execution & Safe Scaffolding / QHSE Protocols',
      'Customized Corporate Technical Workshops for Ministries & Energy Operators',
    ],
  },
  {
    category: 'Industrial & Petrochemical Trading',
    items: [
      'Supply & commissioning of ProGauge ATG consoles, probes, and metrology sensors',
      'International sourcing of petrochemicals, bitumen, and base industrial commodities',
      'Agricultural & foodstuff bulk import/export logistics across Oman, Asia, and Africa',
      'End-to-end customs clearance, technical documentation & after-sales support',
    ],
  },
];

export interface TeamMemberProfile {
  name: string;
  role: string;
  photo: string;
  credentials: string;
  summary: string;
  highlights: string[];
  safetyPassports: string;
}

export const TEAM_LEADERSHIP: TeamMemberProfile[] = [
  {
    name: 'Mohammad Abdulilah Saad Omer',
    role: 'Chief Executive Officer (CEO)',
    photo: SITE_IMAGES.ceoPortrait,
    credentials: 'B.Sc. Mechatronics Engineering — Caledonian College, Oman',
    summary:
      'Leading Al-Dhafer International since 2017 across 3D laser tank calibration, ATG commissioning, CAD/CNC engineering, and client operations in Oman.',
    highlights: [
      'Directs UST & AST 3D Laser Calibration and ATG field execution',
      'Proficient in AutoCAD, MATLAB, CNC systems & instrumentation',
      'Bilingual executive project management (Arabic & English)',
    ],
    safetyPassports: 'Shell-CBRE HSE · PDO HSE Passport',
  },
  {
    name: 'Dr. Akbar Karimi, PhD, PEng',
    role: 'General Manager & Technical Lead',
    photo: SITE_IMAGES.gmPortrait,
    credentials: 'Ph.D. Water Resources (Sharif Univ.) · Chartered PEng (EA)',
    summary:
      'Principal consultant with 22+ years across 1,000+ calibrated fuel tanks, TRC award-winning reservoir research, and NUST Muscat academic leadership.',
    highlights: [
      'DOVER FS Factory-Trained 3DLS Lead (Milan, Italy — 2018)',
      '27 journal papers (524 citations) & Wadi Dayqah TRC Grant PI',
      'Expert in HEC-RAS, WEAP, MODFLOW, ArcGIS & AI forecasting',
    ],
    safetyPassports: 'Shell-CBRE HSE · SCABA · Chartered PEng',
  },
  {
  name: "Mohammad Pakseresht",
  role: "Project Manager",
  photo: "/images/leadership/mohammad-pakseresht.jpg",
  credentials: "Field Operations & Engineering Execution Lead",
  summary: "Managing field execution, site calibration logistics, and operational coordination for Al-Dhafer International's petroleum and metrology projects.",
  highlights: [
    "Forecourt & Tank Calibration Project Management",
    "Client Liaison & On-Site Safety Oversight"
  ],
  safetyPassports: "HSSE Compliance Specialist"
},
  {
    name: 'Arshad Ali',
    role: 'Technical Supervisor',
    photo: SITE_IMAGES.supervisorPortrait,
    credentials: 'Forecourt Piping, STP, Dispenser & 3DLS Supervision (22+ Years)',
    summary:
      'Lead Technical Supervisor overseeing tank calibration, STPs, dispensers, and piping—backed by senior forecourt roles at Al Maha Petroleum (2012–2018).',
    highlights: [
      'Supervises DOVER 3DLS setups, ATG risers & Red Jacket/FE Petro STPs',
      'Mastery of Wayne, Gilbarco & Tatsuno dispensers + UPP/NUPI piping',
      'Enforces LEL gas-free clearance, MICC cabling & ATEX barricading',
    ],
    safetyPassports: 'Shell-CBRE HSE Passport',
  },
];

export interface CompanyProductLine {
  title: string;
  description: string;
  route: PageRoute;
  sectionId?: string;
}

export const COMPANY_PRODUCT_LINES: CompanyProductLine[] = [
  {
    title: 'DOVER FS ProGauge 3D Ex Tank Calibration',
    description:
      'ATEX Zone 0 non-intrusive laser metrology producing API MPMS strapping tables at 99.95% volumetric accuracy within ~1.5 hours per tank.',
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
  },
  {
    title: 'ProGauge MagLink LX & Magnetostrictive ATG Probes',
    description:
      'Complete supply, commissioning, and reconciliation audits for XMT-SI-RF wireless, XMT-SI-RS485, and explosion-proof XMT-EXd tank gauging probes.',
    route: 'tank-calibration',
    sectionId: 'atg-audits',
  },
  {
    title: 'Civil, Hydraulic & Water Resources Consultancy',
    description:
      'Wadi flood risk modeling, multi-reservoir pumped-storage optimization, desalination engineering, and turnkey structures with Modern Blue Horizon JV.',
    route: 'civil-water',
    sectionId: 'hydrological-modeling',
  },
  {
    title: 'Feasibility Studies, Training & Industrial Supply',
    description:
      'Bankable GCC investment due diligence, customized QHSE/hydrology corporate training, and certified metrology & petrochemical trading.',
    route: 'advisory-trading',
    sectionId: 'feasibility-studies',
  },
];

export const ATEX_CERTIFICATION_DETAILS = [
  {
    label: 'Certificate Number',
    value: 'AR 17 ATEX 084 START ITALIANA',
  },
  {
    label: 'ATEX Directives',
    value: '2014/34/UE · 2004/30/UE',
  },
  {
    label: 'European Standards',
    value: 'EN 60079-0:2012/A11:2013 · EN 60079-2:2014 · EN 60079-28:2015 · EN ISO 80079-36/-37:2016',
  },
];

export interface ProductSpecItem {
  id: 'atg' | 'consoles' | 'probes' | 'digital-twins';
  sectionId: string;
  code: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  imageFit: 'contain-white' | 'cover';
  highlights: string[];
  specs: { label: string; value: string }[];
  actionRoute: PageRoute;
  actionSectionId?: string;
  actionLabel: string;
}

export const PRODUCT_CATALOG: ProductSpecItem[] = [
  {
    id: 'atg',
    sectionId: 'product-atg',
    code: 'Product 01',
    name: 'ATG Systems & DOVER ProGauge 3D Ex Metrology',
    category: 'Automatic Tank Gauging Architecture',
    tagline: 'End-to-end forecourt wetstock instrumentation & 3DLS integration',
    summary:
      'Unified Automatic Tank Gauging ecosystem pairing ATEX-certified ProGauge probes, MagLink consoles, and 3D laser calibration strapping tables.',
    image: SITE_IMAGES.progaugeAtgSuite,
    imageAlt:
      'ProGauge MagLink LX console, XMT magnetostrictive probes, and complete forecourt ATG architecture diagram',
    imageFit: 'contain-white',
    highlights: [
      'Seamless link from tank probes to POS and cloud head-office ERP',
      'Direct upload of 1 mm / 1 cm DOVER FS 3DLS strapping charts',
      'Continuous delivery verification, water detection & leak compliance',
    ],
    specs: [
      { label: 'Certification', value: 'ATEX Zone 0 · CE · OIML' },
      { label: 'Capacity Span', value: 'UST & AST Fuel Networks' },
      { label: 'Integration', value: '3DLS + Console + TwinStream' },
    ],
    actionRoute: 'tank-calibration',
    actionSectionId: 'atg-audits',
    actionLabel: 'Explore ATG Audit Services',
  },
  {
    id: 'consoles',
    sectionId: 'product-consoles',
    code: 'Product 02',
    name: 'Consoles — ProGauge MagLink LX Series',
    category: 'Forecourt Gauging & Reconciliation Consoles',
    tagline: 'Touchscreen multi-tank control, alarms & POS reconciliation',
    summary:
      'High-visibility ATG consoles monitoring up to 32 tanks per station with automated delivery reports, ullage alarms, and TCP/IP telemetry.',
    image: SITE_IMAGES.maglinkConsole,
    imageAlt:
      'ProGauge MagLink LX Ultimate touchscreen ATG console displaying live inventory across 9 underground fuel tanks',
    imageFit: 'contain-white',
    highlights: [
      'Real-time gross, 15 °C net volume, water-bottom & ullage tracking',
      'Automated tanker delivery logs & static/dynamic leak alarms',
      'Multi-protocol POS integration & central fleet SCADA reporting',
    ],
    specs: [
      { label: 'Models', value: 'MagLink LX4 · LX Ultimate · LX Plus' },
      { label: 'Connectivity', value: 'Ethernet · RS485 · RF · Modbus' },
      { label: 'Forecourts', value: 'OOMCO · Al Maha · Shell Oman' },
    ],
    actionRoute: 'tank-calibration',
    actionSectionId: 'atg-audits',
    actionLabel: 'Run Station Reconciliation Audit',
  },
  {
    id: 'probes',
    sectionId: 'product-probes',
    code: 'Product 03',
    name: 'Probes — XMT Magnetostrictive Level Probes',
    category: 'Hazardous-Area Tank Sensors',
    tagline: 'XMT-SI-RF wireless, XMT-SI-RS485 wired & XMT-EXd flameproof',
    summary:
      'Sub-millimeter magnetostrictive level, water-interface, and 5-point RTD temperature probes built for GCC fuel storage tanks.',
    image: SITE_IMAGES.probeLineup,
    imageAlt:
      'ProGauge XMT-SI-RF wireless, XMT-SI-RS485 wired, and XMT-EXd flameproof magnetostrictive tank level probes',
    secondaryImage: SITE_IMAGES.probeSingleCutout,
    secondaryImageAlt:
      'ProGauge XMT-SI-RS485 wired magnetostrictive fuel level and water interface probe assembly',
    imageFit: 'contain-white',
    highlights: [
      'XMT-SI-RF wireless option avoids forecourt trenching on retrofits',
      'Simultaneous fuel level, bottom water & 5-point temperature sensing',
      'Ex ia & Ex d stainless steel housings for gasoline, diesel & jet fuel',
    ],
    specs: [
      { label: 'Variants', value: 'XMT-SI-RF · RS485 · XMT-EXd' },
      { label: 'Resolution', value: '0.01 mm Level · ±0.1 °C Temp' },
      { label: 'Protection', value: 'IP68 · ATEX Zone 0' },
    ],
    actionRoute: 'about',
    actionSectionId: 'company-leadership',
    actionLabel: 'Inspect ATEX Certification',
  },
  {
    id: 'digital-twins',
    sectionId: 'product-digital-twins',
    code: 'Product 04',
    name: 'Digital Twins — AI Operational & Predictive Platforms',
    category: 'AI-Backed Software Products',
    tagline: 'TwinStream · FRetailRisk · FRetailPlanner · GeoEnergy Planner',
    summary:
      'Proprietary AI Digital Twins linking field metrology and geospatial risk telemetry for wetstock accuracy, cyclone resilience, and network ROI.',
    image: SITE_IMAGES.aiTwinStream,
    imageAlt:
      'TwinStream Fuel Inventory Digital Twin software interface displaying live tank verification and calibration kernels',
    imageFit: 'contain-white',
    highlights: [
      'TwinStream: continuous wetstock verification cutting error by 77%+',
      'FRetailRisk & FRetailPlanner: climate hazard twins & CAPEX optimization',
      'GeoEnergy Planner: clean energy & gravity/hydrogen siting platform',
    ],
    specs: [
      { label: 'Modules', value: 'TwinStream · FRetailRisk · FRetailPlanner · GeoEnergy' },
      { label: 'Deployment', value: 'Cloud SaaS & On-Premise' },
      { label: 'Data Feeds', value: '3DLS · ATG Probes · OpenGIS' },
    ],
    actionRoute: 'digital-tools',
    actionSectionId: 'digital-twins',
    actionLabel: 'Open Full Digital Twins Showcase',
  },
];

export type DigitalToolCategory =
  | 'digital-twins'
  | 'energy-planners'
  | 'aqua-engineering'
  | 'hydro-qs';

export interface DigitalToolScreenshot {
  label: string;
  image: string;
  alt: string;
}

export interface DigitalToolItem {
  id: string;
  sectionId: string;
  name: string;
  badgeLabel: string;
  category: DigitalToolCategory;
  categoryLabel: string;
  headline: string;
  description: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
  screenshots: DigitalToolScreenshot[];
}

export const DIGITAL_TOOLS_CATALOG: DigitalToolItem[] = [
  {
    id: 'twinstream',
    sectionId: 'tool-twinstream',
    name: 'TwinStream',
    badgeLabel: 'Digital Twin · Smart Fuel Inventory',
    category: 'digital-twins',
    categoryLabel: 'Digital Twins',
    headline: 'Fuel Inventory Digital Twin & Wetstock Verification Engine',
    description:
      'AI wetstock twin reconciling ATG levels, 3rd-degree polynomial / kNN calibration kernels, and 15 °C thermal variance across M91, M95, and Diesel tanks.',
    capabilities: [
      '3rd-Degree Polynomial, Segmented Lookup Table & Local kNN Regression kernels',
      'Live T1–T4 underground tank health cards tracking ullage, influx & net variance',
      '77.4% MAE uncertainty reduction compared to legacy static strapping charts',
    ],
    metrics: [
      { label: 'Precision Lift', value: '-77.4% Error' },
      { label: 'Twin AI MAE', value: '23.8 L vs 105.6 L' },
      { label: 'Lookback Windows', value: '7D · 14D · 30D' },
    ],
    screenshots: [
      {
        label: 'Live Inventory & Neural Calibration Kernel Console',
        image: SITE_IMAGES.aiTwinStream,
        alt: 'TwinStream Fuel Inventory Digital Twin dashboard showing 1,281,392 L net inventory, polynomial/kNN kernels, and M91/M95/Diesel tank telemetry',
      },
    ],
  },
  {
    id: 'fretail-risk',
    sectionId: 'tool-fretailrisk',
    name: 'FRetailRisk',
    badgeLabel: 'Digital Twin · Climate & Hazard Resilience',
    category: 'digital-twins',
    categoryLabel: 'Digital Twins',
    headline: 'Oman Fuel Retail Climate & Operational Risk Digital Twin',
    description:
      'Couples OpenStreetMap GIS telemetry with Cyclone Shaheen+ rainfall, wadi surge vectors, and forecourt risk scoring across Oman stations.',
    capabilities: [
      'Real-time High-Risk vs. Resilient classification across national retail nodes',
      'Evaluates wadi flash surge (+1.85 m MSL), station age, pump count & car-wash exposure',
      'Interactive IT CSV handoff and AI multi-hazard risk scoring (0–100 index)',
    ],
    metrics: [
      { label: 'Active Scenario', value: 'Cyclone Shaheen+' },
      { label: 'Monitored Nodes', value: '15 Oman Stations' },
      { label: 'GIS Layers', value: 'OSM · Wadi Flood Surge' },
    ],
    screenshots: [
      {
        label: 'Oman GIS Hazard Radar & Node Telemetry',
        image: SITE_IMAGES.aiFRetailRisk,
        alt: 'FRetailRisk Oman Fuel Retail Climate & Operational Digital Twin showing Sultanate GIS risk map, Muscat Coastal Central telemetry, and 89/100 hazard index',
      },
    ],
  },
  {
    id: 'fretail-planner',
    sectionId: 'tool-fretailplanner',
    name: 'FRetailPlanner (PetroScope)',
    badgeLabel: 'Digital Twin · Capital & Network Planning',
    category: 'digital-twins',
    categoryLabel: 'Digital Twins',
    headline: 'Fuel Retail Network Optimization & Capital Investment Twin',
    description:
      'GIS forecourt radar and CAPEX optimization twin for OOMCO, Al Maha, and Shell Oman network expansion across Oman corridors.',
    capabilities: [
      'Site sequence optimization for 3, 5, 7, or 10 candidate service station builds',
      'Instant CAPEX, Annual EBITDA Net, Payback Period, IRR & 10-Year NPV calculations',
      'UST fuel storage sizing, revenue mix breakdown & executive investor PDF dossiers',
    ],
    metrics: [
      { label: 'Projected IRR', value: '45% Portfolio' },
      { label: 'Capital Payback', value: '2.5 Years' },
      { label: 'Networks Modeled', value: 'Al Maha · OOMCO · Shell' },
    ],
    screenshots: [
      {
        label: 'PetroScope Executive Investor & Forecourt Command Center',
        image: SITE_IMAGES.aiFRetailPlanner,
        alt: 'FRetailPlanner PetroScope Oman dashboard displaying 5-station capital optimization, 2934k OMR CAPEX, 45% IRR, OpenStreetMap radar, and 5-year break-even curve',
      },
    ],
  },
  {
    id: 'geoenergy-planner',
    sectionId: 'tool-geoenergy',
    name: 'GeoEnergy Planner Suite',
    badgeLabel: 'Digital Twin · Renewable & Storage Siting',
    category: 'energy-planners',
    categoryLabel: 'Energy Planners',
    headline: 'GeoEnergy Analyst, Lumina & Gravity Energy Spatial Planners',
    description:
      'Three-module geospatial energy suite screening Solar PV, Wind, Wave, Hydro, Pumped-Storage, Gravity Energy, and Green Hydrogen siting.',
    capabilities: [
      'GeoEnergy Analyst: Global interactive region suitability for 7 clean generation & storage modes',
      'Lumina Energy Planner: Parcel polygon siting comparing Solar, Wind, Pumped Hydro, Li-ion & H₂',
      'Gravity Energy Planner: Physics-based modular gravity storage & hourly renewable curve simulation',
    ],
    metrics: [
      { label: 'Modules Included', value: 'GeoEnergy · Lumina · Gravity' },
      { label: 'Technologies', value: 'Solar · Wind · H₂ · Gravity' },
      { label: 'Output Formats', value: 'PDF Report · PNG · Telemetry' },
    ],
    screenshots: [
      {
        label: 'GeoEnergy Analyst — Global Multi-System Suitability',
        image: SITE_IMAGES.aiGeoEnergy,
        alt: 'GeoEnergy Analyst platform showing Solar PV, Wind, Wave, Hydropower, Pumped Storage, Gravity Storage, and Green Hydrogen siting map',
      },
      {
        label: 'Lumina Energy Planner — Parcel Spatial Optimization',
        image: SITE_IMAGES.aiLuminaEnergy,
        alt: 'Lumina Energy Planner spatial map with Solar, Wind, Gravity, Pumped-Storage Hydro, Hydrogen, and Battery Storage layers',
      },
      {
        label: 'Gravity Energy Planner — Topography & Storage Simulator',
        image: SITE_IMAGES.aiGravityEnergy,
        alt: 'Gravity Energy Planner simulator interface for modular gravity-based energy storage scenarios and map area selection',
      },
    ],
  },
  {
    id: 'aqua-ai',
    sectionId: 'tool-aqua-ai',
    name: 'Aqua-AI',
    badgeLabel: 'AI-Backed · Reservoir & Lake Quality Forecaster',
    category: 'aqua-engineering',
    categoryLabel: 'Aqua-AI & Engineering',
    headline: 'AI-Backed Reservoir & Lake Water Quality Modeling & Prediction',
    description:
      'Predicts reservoir water balance, thermal stratification, dissolved oxygen, trophic status, and hydropower releases—demonstrated on Wadi Dayqah Dam.',
    capabilities: [
      'AI narrative diagnosis coupling storage balance, evaporation & monthly release optimization',
      'Depth-resolved vertical profiles for Temperature, Phosphate, Nitrate, BOD & Dissolved Oxygen',
      'Hydropower head-loss simulation (Additive / Inclusive / Exclusive release modes) & CSV/PNG export',
    ],
    metrics: [
      { label: 'Case Model', value: 'Wadi Dayqah Reservoir' },
      { label: 'Water Quality Ions', value: 'DO · BOD · NO₃ · PO₄' },
      { label: 'Thermal Layers', value: 'Epilimnion · Thermocline' },
    ],
    screenshots: [
      {
        label: 'Water Balance Forecast & AI Diagnosis (Wadi Dayqah)',
        image: SITE_IMAGES.aiAquaBalance,
        alt: 'Aqua-AI Reservoir Quality Forecaster displaying Wadi Dayqah Model AI Summary and Monthly Water Balance table',
      },
      {
        label: 'July Nutrient & Dissolved Oxygen Depth Profiles',
        image: SITE_IMAGES.aiAquaNutrients,
        alt: 'Aqua-AI Nutrient and DO vertical depth curves for Phosphate, Nitrate, BOD, and Dissolved Oxygen',
      },
      {
        label: 'Eutrophication Status, Stratification & Hydropower',
        image: SITE_IMAGES.aiAquaStratification,
        alt: 'Aqua-AI Hydropower Operations, Mesotrophic status card, Nutrient Trends chart, and Vertical Temperature Profile',
      },
    ],
  },
  {
    id: 'engineering-tools',
    sectionId: 'tool-engineering-tools',
    name: 'Engineering Tools (AquaCalcs)',
    badgeLabel: 'Engineering Suite · 28+ Verified Calculators',
    category: 'aqua-engineering',
    categoryLabel: 'Aqua-AI & Engineering',
    headline: 'AquaCalcs: Water, Energy & Environment Engineering Calculators',
    description:
      'Browser suite of 28+ engineering calculators covering water quality, reservoir sizing, wastewater design, geo-energy yield, and WEF Nexus.',
    capabilities: [
      'Instant SI / US unit switching with multilingual EN / FA / ES interface',
      'Referenced against 15+ international water, wastewater & hydraulic design standards',
      'Zero-login access for field engineers, utility planners & university researchers',
    ],
    metrics: [
      { label: 'Active Calculators', value: '28+ Peer-Reviewed Tools' },
      { label: 'Standards Referenced', value: '15+ International Codes' },
      { label: 'Engineering Community', value: '10,000+ Practitioners' },
    ],
    screenshots: [
      {
        label: 'AquaCalcs Engineering Suite Landing & Standards Hub',
        image: SITE_IMAGES.aiAquaCalcs,
        alt: 'AquaCalcs web platform showing 28+ free engineering calculators for water, energy, and environment',
      },
    ],
  },
  {
    id: 'quantum-qs',
    sectionId: 'tool-quantum-qs',
    name: 'Quantum-QS',
    badgeLabel: 'AI-Backed · Quantity Surveying & FIDIC PM',
    category: 'hydro-qs',
    categoryLabel: 'Quantum-QS & Hydro-Analyst',
    headline: 'Quantum-QS: CESMM4 / FIDIC Quantity Surveying & Project Management',
    description:
      'CESMM4 civil cost engineering platform for BOQ takeoffs, inflation/contingency modeling, physical progress, and FIDIC Red Book claims.',
    capabilities: [
      'Direct BOQ cost vs. adjusted market total modeling (inflation, FX & contingency buffers)',
      'Integrated FIDIC Red Book risk register, claims approval & physical progress dashboards',
      'Instant PDF brief & structured XLSX workbook export for infrastructure tenders',
    ],
    metrics: [
      { label: 'Contract Standard', value: 'CESMM4 · FIDIC Red Book' },
      { label: 'Example Dam BOQ', value: 'USD 103.1M / 118.5M' },
      { label: 'AI Integration', value: 'Built-in AI QS Co-pilot' },
    ],
    screenshots: [
      {
        label: 'Al-Hadithah RCC Dam BOQ, Risk & Financial Dashboard',
        image: SITE_IMAGES.aiQuantumQs,
        alt: 'Quantum-QS v2.5 dashboard showing Al-Hadithah RCC Dam & Reservoir Direct BOQ Cost, Adjusted Market Total, Physical Progress, and FIDIC Risks & Claims',
      },
    ],
  },
  {
    id: 'hydro-analyst',
    sectionId: 'tool-hydro-analyst',
    name: 'Hydro-Analyst Suite',
    badgeLabel: 'AI-Backed · Stochastic, Drought & Robustness Analytics',
    category: 'hydro-qs',
    categoryLabel: 'Quantum-QS & Hydro-Analyst',
    headline: 'HydroRobust AI, HydroScout Drought & HydroStoch Ensemble Analyzer',
    description:
      'Three-module hydrological suite uniting inflow volatility robustness, extended design-drought synthesis, and Periodic AR(1) stochastic inflow ensembles.',
    capabilities: [
      'HydroRobust AI: Evaluates basin inflow, downstream release, hydropower & storage robustness',
      'HydroScout: Identifies historical worst droughts and synthesizes extended design-drought series',
      'HydroStoch: Generates 50+ 35-year synthetic ensembles preserving mean, SD, lag-1 & seasonality',
    ],
    metrics: [
      { label: 'Ensemble Match', value: '99.4% Mean · 99.3% Lag-1' },
      { label: 'Drought Engine', value: 'Monthly · Annual · Synthetic' },
      { label: 'Horizon', value: '35-Year / 50+ Traces' },
    ],
    screenshots: [
      {
        label: 'HydroRobust AI — System Uncertainty & Volatility Analyzer',
        image: SITE_IMAGES.aiHydroRobust,
        alt: 'HydroRobust AI interface mapping Inflow, Release, Energy, and Storage CSV datasets for system robustness',
      },
      {
        label: 'HydroScout — Design Drought & Synthetic Severity Generator',
        image: SITE_IMAGES.aiHydroScout,
        alt: 'HydroScout Drought Analyzer displaying 2220 months statistics, 469 droughts, and +20% synthetic extended drought series',
      },
      {
        label: 'HydroStoch — Multi-Trace Periodic AR(1) Ensemble Generator',
        image: SITE_IMAGES.aiHydroStoch,
        alt: 'HydroStoch Generator plotting 50 synthetic hydrological inflow traces with 99.4% annual mean and seasonality validation',
      },
    ],
  },
];


