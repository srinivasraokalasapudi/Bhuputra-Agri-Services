import type {
  CropRecommendationResult,
  GalleryPhoto,
  NewsArticle,
  NewsCategory,
  ServiceItem,
  SiteSettings,
} from '../types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: 'Bhuputra Agri Services',
  tagline: 'Transforming Barren Lands into Productive Agricultural Lands.',
  phone: '+91 7396379891',
  whatsapp: '917396379891',
  instagram: 'https://www.instagram.com/koteswararao_2025?bqrl=MXZqaHBkcGhyOTEwdA==',
  email: '[Email Address Placeholder]',
  address: '[Office Address Placeholder — City, District, State, PIN]',
  mapsNote: '[Google Maps Location Placeholder — Embed coordinates once office address is finalized]',
  newsApiNote:
    'Live news feeds can be connected via an authorized server-side RSS or News API proxy. Below are verified official agricultural portals and admin-published bulletins.',
  aboutMission:
    'To connect farmers and landowners with practical agricultural knowledge, reliable soil and water planning, modern farming technologies, and direct market access.',
  aboutVision:
    'To build an accessible digital agriculture ecosystem that turns unused and underutilized lands into well-managed, productive agricultural assets.',
  aboutSpecialty:
    'Transforming barren, fallow, and degraded lands into productive agricultural lands through methodical assessment, soil restoration, water planning, and crop suitability guidance.',
};

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'barren-land-development',
    title: 'Barren Land Development',
    category: 'Core',
    shortDescription:
      'Structured site evaluation, leveling plans, soil restoration, and phased cultivation roadmaps for unused land.',
    fullDescription:
      'Our flagship service helps landowners and farmers evaluate fallow, stony, saline, or rainfed plots systematically. We document topography, drainage, soil chemistry, and water options before proposing practical phased development plans tailored to local conditions.',
    deliverables: [
      'Initial field inspection and land-use suitability note',
      'Contour leveling, bunding, and drainage layout guidance',
      'Soil amendment and organic matter recovery plan',
      'Phased crop zoning (dryland, orchard, or irrigated blocks)',
    ],
    idealFor: 'Landowners holding idle acreage, FPOs, and farmers planning long-term reclamation.',
    imageKey: 'barrenLandAssessment',
    imageAlt: 'Aerial view of dry barren land parcels bordered by foothills',
  },
  {
    id: 'satellite-field-analysis',
    title: 'Satellite Field Analysis',
    category: 'Technology',
    shortDescription:
      'Topographic parcel mapping, vegetation boundary review, and seasonal land-cover observation.',
    fullDescription:
      'High-resolution aerial and satellite review helps identify moisture-retention zones, slope direction, erosion channels, and uneven crop growth across larger parcels prior to investing in ground works.',
    deliverables: [
      'Parcel boundary and block layout visualization',
      'Drainage and low-lying waterlogging risk observation',
      'Canopy uniformity review across cropping cycles',
    ],
    idealFor: 'Medium to large farms, orchards, and barren land feasibility studies.',
    imageKey: 'satelliteFieldAnalysis',
    imageAlt: 'Top-down aerial view of geometric farmland parcels and irrigation channels',
  },
  {
    id: 'solar-pump-systems',
    title: 'Solar Pump Systems',
    category: 'Irrigation & Water',
    shortDescription:
      'Daytime solar pumping design matched to borewell yield, head height, and seasonal water demand.',
    fullDescription:
      'We help assess solar-powered DC/AC pumping options for off-grid and low-reliability power regions, including pump sizing concepts, panel placement orientation, and government subsidy scheme awareness (such as PM-KUSUM).',
    deliverables: [
      'Daily water requirement and head-loss calculation worksheet',
      'Panel array siting and shading assessment',
      'Pump-to-drip manifold compatibility planning',
    ],
    idealFor: 'Remote dryland plots, horticulture blocks, and diesel-replacement projects.',
    imageKey: 'solarWaterPump',
    imageAlt: 'Solar panel array powering an agricultural water pump beside a stone irrigation canal',
  },
  {
    id: 'water-management',
    title: 'Water Management',
    category: 'Irrigation & Water',
    shortDescription:
      'Farm pond siting, rainwater harvesting channels, recharge pits, and storage planning.',
    fullDescription:
      'Productive agriculture starts with disciplined water conservation. We plan runoff capture, farm ponds, percolation trenches, and piped distribution so every millimeter of monsoon rainfall supports dry-season crops.',
    deliverables: [
      'Catchment and farm pond location guidance',
      'Borewell recharge pit and contour trench layouts',
      'Seasonal water budgeting for multi-crop rotation',
    ],
    idealFor: 'Semi-arid and rainfed districts dependent on monsoon storage.',
    imageKey: 'contourBundingDryland',
    imageAlt: 'Stone contour bunds and check-dam trenches capturing rainwater across sloped farmland',
  },
  {
    id: 'drip-irrigation',
    title: 'Drip Irrigation',
    category: 'Irrigation & Water',
    shortDescription:
      'Precision micro-irrigation layout, lateral spacing, filtration, and fertigation planning.',
    fullDescription:
      'Targeted root-zone delivery reduces evaporation losses, limits weed pressure, and supports uniform nutrient application across vegetables, pulses, orchards, and protected cultivation.',
    deliverables: [
      'Mainline, sub-main, and lateral line spacing plans',
      'Sand/disc filtration and flush valve recommendations',
      'Fertigation scheduling guidelines by crop stage',
    ],
    idealFor: 'Vegetables, horticulture orchards, sugarcane, cotton, and red-soil farms.',
    imageKey: 'dripIrrigation',
    imageAlt: 'Drip irrigation lines running along rows of healthy green crops inside a shade net',
  },
  {
    id: 'greenhouse-farming',
    title: 'Greenhouse Farming',
    category: 'Protected Farming',
    shortDescription:
      'Polyhouse, shade-net, and grow-bag layout planning for controlled-environment cultivation.',
    fullDescription:
      'Protected structures help insulate high-value crops from extreme heat, heavy rain, and pest migration. We advise on ventilation, cladding selection, grow-bag substrates, and crop scheduling.',
    deliverables: [
      'Polyhouse vs. shade-net suitability assessment',
      'Bed layout, irrigation loop, and trellis planning',
      'Seasonal ventilation and humidity management checklist',
    ],
    idealFor: 'High-value vegetables, nurseries, floriculture, and compact acreage.',
    imageKey: 'greenhouseFarming',
    imageAlt: 'Commercial greenhouse interior with uniform rows of white grow bags',
  },
  {
    id: 'agriculture-drones',
    title: 'Agriculture Drones',
    category: 'Technology',
    shortDescription:
      'Advisory on compliant aerial spraying workflows, scouting sorties, and labor reduction.',
    fullDescription:
      'Agricultural drones assist with uniform foliar application and quick visual scouting over tall or dense fields while minimizing operator exposure and water consumption. All flights follow local DGCA rules.',
    deliverables: [
      'Operational feasibility and plot obstacle check',
      'Nozzle calibration and wind-window safety checklists',
      'Coordination with certified drone service operators',
    ],
    idealFor: 'Paddy, maize, cotton, sugarcane, and orchard clusters.',
    imageKey: 'agricultureDrone',
    imageAlt: 'Precision agricultural drone spraying fine mist evenly across green crop rows',
  },
  {
    id: 'precision-agriculture',
    title: 'Filtration & Control Valves',
    category: 'Technology',
    shortDescription:
      'Pressurized disc/sand filters, manifold gauges, and valve zoning for uniform flow control.',
    fullDescription:
      'Clean filtration and calibrated head-unit manifolds prevent emitter clogging, keep pressure even across sloped blocks, and extend micro-irrigation system lifespan.',
    deliverables: [
      'Disc vs. sand filter sizing for water quality',
      'Pressure gauge & air-release valve checklist',
      'Zone-wise flushing and maintenance calendar',
    ],
    idealFor: 'Drip-irrigated orchards, commercial farms, and polyhouse clusters.',
    imageKey: 'irrigationControlValve',
    imageAlt: 'Modern agricultural drip irrigation pressure filter manifold and control valves',
  },
  {
    id: 'soil-testing',
    title: 'Soil Testing',
    category: 'Core',
    shortDescription:
      'Representative soil sampling protocol, lab coordination, and practical amendment notes.',
    fullDescription:
      'Balanced soil nutrition begins with proper sampling. We guide composite sample collection for pH, EC, organic carbon, NPK, and key micronutrients through accredited laboratories.',
    deliverables: [
      'Grid/zig-zag composite soil sampling instructions',
      'Interpretation of pH, salinity, and organic carbon values',
      'Gypsum, lime, green-manure, or compost corrective notes',
    ],
    idealFor: 'Pre-sowing planning and newly reclaimed barren lands.',
    imageKey: 'soilTesting',
    imageAlt: 'Agronomist testing dark soil sample with portable pH meter in the field',
  },
  {
    id: 'modern-farming-equipment',
    title: 'Modern Farming Equipment',
    category: 'Technology',
    shortDescription:
      'Implement selection guidance covering seed drills, rotavators, mulch layers, and harvesters.',
    fullDescription:
      'Mechanization saves critical sowing windows and lowers drudgery. We advise on matching tractor horsepower, seed drills, bed planters, and inter-row cultivators to soil type and plot width.',
    deliverables: [
      'Implement suitability comparison for soil texture',
      'Custom hiring center (CHC) planning checklist',
      'Tillage reduction and residue incorporation guidance',
    ],
    idealFor: 'Row-crop farmers, land preparation contractors, and cooperatives.',
    imageKey: 'modernFarmingEquipment',
    imageAlt: 'Modern tractor pulling a precision seed drill across straight furrowed soil',
  },
  {
    id: 'dryland-agriculture',
    title: 'Dryland Millet & Sorghum',
    category: 'Advisory',
    shortDescription:
      'Drought-resilient grain cropping systems suited to low-rainfall semi-arid acreage.',
    fullDescription:
      'Where irrigation is limited or seasonal, dryland agronomy balances drought-tolerant millets and sorghum with deep ploughing, farmyard manure, and crop-residue mulching.',
    deliverables: [
      'Drought-tolerant millet & sorghum variety matrix',
      'In-situ moisture conservation & mulch guidelines',
      'Contingent sowing plan for delayed monsoon',
    ],
    idealFor: 'Rainfed landholdings across Deccan plateau and arid belts.',
    imageKey: 'milletHarvestField',
    imageAlt: 'Mature drought-resilient pearl millet and sorghum crop rows in dryland farmland',
  },
  {
    id: 'sprinkler-irrigation',
    title: 'Sprinkler Irrigation Systems',
    category: 'Irrigation & Water',
    shortDescription:
      'Overhead rotary and mini-sprinkler layout design for leafy vegetables, pulses, and uniform cooling.',
    fullDescription:
      'Sprinkler systems deliver rain-like uniform coverage across uneven terrain and close-spaced crops. We help plan nozzle throw radius, pump pressure matching, and wind-aware operating windows.',
    deliverables: [
      'Nozzle spacing and pressure head calculation',
      'Portable vs. fixed riser layout options',
      'Operating schedule to minimize evaporation drift',
    ],
    idealFor: 'Groundnut, pulses, fodder, leafy greens, and gently sloped plots.',
    imageKey: 'sprinklerIrrigation',
    imageAlt: 'Rotary sprinkler irrigation spraying morning water arcs across green vegetable rows',
  },
  {
    id: 'farm-pond-rainwater',
    title: 'Farm Pond & Rainwater Harvesting',
    category: 'Irrigation & Water',
    shortDescription:
      'Catchment siting, stone bunding, pond excavation guidance, and monsoon runoff storage.',
    fullDescription:
      'Storing peak monsoon runoff on-site creates a dependable buffer during dry spells. We outline inlet silt traps, embankment slopes, lining options, and solar pump suction points.',
    deliverables: [
      'Catchment runoff direction & pond footprint plan',
      'Inlet silt-trap and spillway safety notes',
      'Storage-to-crop acreage budgeting worksheet',
    ],
    idealFor: 'Dryland holdings, rocky contours, and low-rainfall districts.',
    imageKey: 'farmPondRainwater',
    imageAlt: 'Aerial view of a constructed rainwater harvesting farm pond surrounded by crop beds',
  },
  {
    id: 'orchard-drip-planning',
    title: 'Orchard & Perennial Drip Planning',
    category: 'Irrigation & Water',
    shortDescription:
      'Ring-drip basin layouts, pit sizing, and mulched sapling management for long-term fruit orchards.',
    fullDescription:
      'Perennial horticulture converts fallow land into structured multi-year assets. We plan pit spacing, ring-drip emitter counts per tree age, and pulse intercropping during early establishment.',
    deliverables: [
      'High-density and standard orchard grid layouts',
      'Ring-drip emitter sizing by growth stage',
      'Windbreak border and basin mulching checklist',
    ],
    idealFor: 'Mango, guava, pomegranate, citrus, and drumstick blocks.',
    imageKey: 'orchardDripRows',
    imageAlt: 'Symmetrical young horticulture orchard in red soil with drip tubing around mulched basins',
  },
  {
    id: 'organic-soil-mulching',
    title: 'Vermicompost & Soil Restoration',
    category: 'Core',
    shortDescription:
      'Brick-bed vermicompost production and organic carbon rebuilding for degraded soils.',
    fullDescription:
      'Degraded soils need living organic matter to retain water and nutrients. We guide on-farm vermicompost units, compost incorporation, cover crops, and raised-bed preparation.',
    deliverables: [
      'Vermicompost bed sizing and moisture care guide',
      'Dosage and incorporation schedule per acre',
      'Biological seed treatment & soil cover steps',
    ],
    idealFor: 'Reclaimed barren plots, vegetable growers, and natural farming blocks.',
    imageKey: 'vermicompostBeds',
    imageAlt: 'Rural brick-walled vermicompost beds producing dark crumbly organic compost humus',
  },
  {
    id: 'protected-nursery-trays',
    title: 'Protected Seedling Nurseries',
    category: 'Protected Farming',
    shortDescription:
      'Raised-bench protray nursery planning for uniform, disease-free vegetable and orchard saplings.',
    fullDescription:
      'Strong uniform seedlings reduce field mortality and give newly prepared plots an even start. We advise on insect-proof mesh houses, coco-peat substrate mixes, and bench hygiene.',
    deliverables: [
      'Galvanized bench and walkway spacing layout',
      'Coco-peat sterilization and tray watering guide',
      'Hardening schedule prior to field transplanting',
    ],
    idealFor: 'Commercial vegetable blocks, FPO nurseries, and contract growers.',
    imageKey: 'polyhouseNurseryTrays',
    imageAlt: 'Raised galvanized nursery benches filled with uniform vegetable seedling protrays',
  },
  {
    id: 'pulse-intercropping',
    title: 'Intercropping & Pulse Systems',
    category: 'Advisory',
    shortDescription:
      'Structured pigeonpea and groundnut row pairing to protect soil and balance nutrient demand.',
    fullDescription:
      'Alternating nitrogen-fixing pulses with oilseeds or millets improves canopy cover, reduces weed growth, and lowers single-crop weather risk on dryland soils.',
    deliverables: [
      'Row-ratio spacing guidelines (e.g., 1:5 or 1:7)',
      'Rhizobium seed inoculation protocol',
      'Staggered harvest & residue return notes',
    ],
    idealFor: 'Red loam, semi-arid rainfed belts, and newly developed dryland blocks.',
    imageKey: 'pulseIntercropping',
    imageAlt: 'Alternating rows of pigeonpea and leafy groundnut intercropped in red soil',
  },
  {
    id: 'field-weather-monitoring',
    title: 'On-Farm Weather Stations',
    category: 'Technology',
    shortDescription:
      'Solar micro-weather sensor placement for localized rainfall, humidity, and wind tracking.',
    fullDescription:
      'Micro-climate readings help fine-tune irrigation timing, disease scouting, and safe spray windows directly on larger farms and FPO clusters.',
    deliverables: [
      'Open-field sensor siting and mounting checklist',
      'Rain gauge & wind speed threshold guide',
      'Integration with digital crop scheduling logs',
    ],
    idealFor: 'Large orchards, polyhouse clusters, and research/FPO farms.',
    imageKey: 'weatherStationField',
    imageAlt: 'White solar-powered agricultural weather station mast standing beside green farmland',
  },
  {
    id: 'post-harvest-grading',
    title: 'Post-Harvest Grading & Dispatch',
    category: 'Advisory',
    shortDescription:
      'Crate sorting, field-heat cooling, curing, and dispatch preparation to minimize transit loss.',
    fullDescription:
      'Better post-harvest handling preserves freshness and reduces rejection at wholesale mandis and direct buyer docks.',
    deliverables: [
      'Ventilated crate sorting & moisture checks',
      'Curing and shade-storage checklists by crop',
      'Direct buyer dispatch documentation templates',
    ],
    idealFor: 'Tomato, chilli, onion, vegetable, and fruit producers.',
    imageKey: 'harvestGradingCrates',
    imageAlt: 'Freshly harvested tomatoes, chillies, and onions sorted in stacked ventilated crates',
  },
];

export const HOME_GALLERY: GalleryPhoto[] = [
  {
    id: 'hg-1',
    title: 'Rotary Sprinkler Irrigation',
    category: 'Irrigation',
    caption: 'Uniform morning water distribution across vegetable and row-crop plots.',
    imageKey: 'sprinklerIrrigation',
    alt: 'Rotary sprinkler irrigation spraying water arcs over green vegetable rows at sunrise',
  },
  {
    id: 'hg-2',
    title: 'Rainwater Harvesting Farm Pond',
    category: 'Water Storage',
    caption: 'Monsoon runoff capture supporting dry-season micro-irrigation.',
    imageKey: 'farmPondRainwater',
    alt: 'Aerial view of a stone-bunded agricultural rainwater harvesting farm pond',
  },
  {
    id: 'hg-3',
    title: 'Orchard Ring-Drip Layout',
    category: 'Horticulture',
    caption: 'Red-soil young orchard established with drip basins and organic mulch.',
    imageKey: 'orchardDripRows',
    alt: 'Young fruit orchard planted in symmetrical red soil rows with drip irrigation rings',
  },
  {
    id: 'hg-4',
    title: 'Commercial Greenhouse Grow-Bags',
    category: 'Protected Farming',
    caption: 'Controlled-environment vegetable cultivation on uniform fertigation lines.',
    imageKey: 'greenhouseFarming',
    alt: 'Interior of a commercial white grow-bag greenhouse with neat crop rows',
  },
  {
    id: 'hg-5',
    title: 'Solar-Powered Water Pumping',
    category: 'Renewable Irrigation',
    caption: 'Off-grid solar array feeding stone irrigation channels during daytime.',
    imageKey: 'solarWaterPump',
    alt: 'Solar panel array powering a water pump beside a stone farm irrigation channel',
  },
  {
    id: 'hg-6',
    title: 'Precision Agriculture Drone',
    category: 'Smart Farming',
    caption: 'Even aerial foliar application reducing water usage and manual exposure.',
    imageKey: 'agricultureDrone',
    alt: 'Agricultural spraying drone hovering above neat green crop rows',
  },
  {
    id: 'hg-7',
    title: 'Organic Compost & Straw Mulch',
    category: 'Soil Health',
    caption: 'Moisture-locking raised beds rebuilt with organic carbon and straw mulch.',
    imageKey: 'organicCompostMulch',
    alt: 'Raised soil beds layered with dark compost and golden straw mulch',
  },
  {
    id: 'hg-8',
    title: 'Harvest Grading & Dispatch',
    category: 'Crop Marketing',
    caption: 'Ventilated crate sorting to protect produce quality before buyer pickup.',
    imageKey: 'harvestGradingCrates',
    alt: 'Stacked ventilated farm crates holding sorted tomatoes, chillies, and onions',
  },
];

export const BARREN_LAND_GALLERY: GalleryPhoto[] = [
  {
    id: 'blg-1',
    title: 'Contour Bunding & Check Trenches',
    category: '01 · Watershed',
    caption: 'Stone contour ridges slowing runoff across sloped semi-arid plots.',
    imageKey: 'contourBundingDryland',
    alt: 'Stone contour bunds and check-dam trenches curving across sloped farmland',
  },
  {
    id: 'blg-2',
    title: 'Satellite Parcel Mapping',
    category: '02 · Planning',
    caption: 'Geometric block layout separating bunds, roads, and drainage channels.',
    imageKey: 'satelliteFieldAnalysis',
    alt: 'Top-down aerial view of geometric farmland parcels and water channels',
  },
  {
    id: 'blg-3',
    title: 'Soil Sampling & pH Testing',
    category: '03 · Soil Check',
    caption: 'Composite sample verification for pH, salinity, and nutrient balance.',
    imageKey: 'soilTesting',
    alt: 'Agronomist collecting soil sample beside a portable pH meter',
  },
  {
    id: 'blg-4',
    title: 'Vermicompost Soil Restoration',
    category: '04 · Amendments',
    caption: 'On-farm humus production rebuilding microbial life in poor soils.',
    imageKey: 'vermicompostBeds',
    alt: 'Brick-walled vermicompost beds producing rich dark organic compost',
  },
  {
    id: 'blg-5',
    title: 'Farm Pond Storage Build',
    category: '05 · Water',
    caption: 'Harvesting seasonal rainwater for reliable protective irrigation.',
    imageKey: 'farmPondRainwater',
    alt: 'Aerial rainwater harvesting farm pond surrounded by cultivated beds',
  },
  {
    id: 'blg-6',
    title: 'Solar Pump Installation',
    category: '06 · Power',
    caption: 'Daytime renewable pumping designed for off-grid rural acreage.',
    imageKey: 'solarWaterPump',
    alt: 'Solar panels powering water delivery into a stone irrigation channel',
  },
  {
    id: 'blg-7',
    title: 'Orchard & Drip Establishment',
    category: '07 · Planting',
    caption: 'Low-evaporation drip rings guiding early sapling growth on red soil.',
    imageKey: 'orchardDripRows',
    alt: 'Young fruit saplings in red soil with black drip tubing rings',
  },
  {
    id: 'blg-8',
    title: 'Dryland Millet Harvest',
    category: '08 · Outcome',
    caption: 'Drought-resilient pearl millet and sorghum maturing on reclaimed dryland.',
    imageKey: 'milletHarvestField',
    alt: 'Mature pearl millet and sorghum grain crop rows in sunny dryland farmland',
  },
];

export const SMART_IRRIGATION_GALLERY: GalleryPhoto[] = [
  {
    id: 'sig-1',
    title: 'Rotary Sprinkler Lines',
    category: 'Overhead Irrigation',
    caption: 'Balanced morning spray coverage suited to pulses, greens, and fodder.',
    imageKey: 'sprinklerIrrigation',
    alt: 'Rotary sprinklers watering lush green rows in early daylight',
  },
  {
    id: 'sig-2',
    title: 'Filtration & Valve Manifold',
    category: 'Control Head',
    caption: 'Disc filters and pressure gauges ensuring clog-free uniform flow.',
    imageKey: 'irrigationControlValve',
    alt: 'Drip irrigation galvanized disc filter manifold and control valves',
  },
  {
    id: 'sig-3',
    title: 'Solar Pumping Array',
    category: 'Clean Energy',
    caption: 'Diesel-free daytime irrigation aligned with peak sunlight hours.',
    imageKey: 'solarWaterPump',
    alt: 'Solar photovoltaic array beside an agricultural pump house and channel',
  },
  {
    id: 'sig-4',
    title: 'Monsoon Farm Pond',
    category: 'Conservation',
    caption: 'On-farm surface storage buffer capturing seasonal runoff water.',
    imageKey: 'farmPondRainwater',
    alt: 'Constructed farm pond reflecting clouds amid green farmland',
  },
  {
    id: 'sig-5',
    title: 'On-Farm Weather Station',
    category: 'Micro-Climate',
    caption: 'Localized wind, humidity, and rain monitoring for spray safety.',
    imageKey: 'weatherStationField',
    alt: 'White solar-powered agricultural weather station mast in green fields',
  },
  {
    id: 'sig-6',
    title: 'Agricultural Drone Operations',
    category: 'Aerial Tech',
    caption: 'Targeted foliar application minimizing drift and operator exposure.',
    imageKey: 'agricultureDrone',
    alt: 'Matte-black agricultural spraying drone flying above crop rows',
  },
  {
    id: 'sig-7',
    title: 'Protected Seedling Nursery',
    category: 'Nursery Tech',
    caption: 'Uniform protray saplings raised on clean galvanized mesh benches.',
    imageKey: 'polyhouseNurseryTrays',
    alt: 'Seedling protrays on raised metal benches inside a bright mesh nursery house',
  },
  {
    id: 'sig-8',
    title: 'Smart Aerial Farm Grid',
    category: 'Overview',
    caption: 'Integrated plot design linking irrigation, monitoring, and access roads.',
    imageKey: 'heroSmartAgriculture',
    alt: 'Wide aerial view of structured smart agriculture fields and center-pivot irrigation',
  },
];

export const OFFICIAL_NEWS_PORTALS: NewsArticle[] = [
  {
    id: 'portal-pib-agri',
    title: 'Press Information Bureau — Ministry of Agriculture & Farmers Welfare Releases',
    category: 'Latest Agriculture News',
    date: 'Official Portal',
    source: 'pib.gov.in',
    summary:
      'Official Government of India announcements covering kharif/rabi advisories, policy updates, Minimum Support Price notifications, and digital agriculture initiatives.',
    url: 'https://pib.gov.in/indexd.aspx',
    imageKey: 'heroSmartAgriculture',
    isOfficialPortal: true,
  },
  {
    id: 'portal-pm-kisan',
    title: 'PM-KISAN Samman Nidhi Official Farmer Portal',
    category: 'Government Agriculture Schemes',
    date: 'Official Portal',
    source: 'pmkisan.gov.in',
    summary:
      'Check scheme guidelines, beneficiary registration documentation, e-KYC procedures, and official state nodal updates.',
    url: 'https://pmkisan.gov.in/',
    imageKey: 'farmerAdvisory',
    isOfficialPortal: true,
  },
  {
    id: 'portal-enam',
    title: 'e-NAM — National Agriculture Market Live Mandi Platform',
    category: 'Market News',
    date: 'Official Portal',
    source: 'enam.gov.in',
    summary:
      'Pan-India electronic trading portal connecting APMC mandis for transparent price discovery and commodity arrival reports.',
    url: 'https://www.enam.gov.in/',
    imageKey: 'cropMarketing',
    isOfficialPortal: true,
  },
  {
    id: 'portal-soil-health',
    title: 'Soil Health Card Scheme & Accredited Lab Directory',
    category: 'Soil Health',
    date: 'Official Portal',
    source: 'soilhealth.dac.gov.in',
    summary:
      'Access official soil testing guidelines, nutrient status cards, district testing lab contacts, and balanced fertilizer recommendations.',
    url: 'https://soilhealth.dac.gov.in/',
    imageKey: 'soilTesting',
    isOfficialPortal: true,
  },
  {
    id: 'portal-icar',
    title: 'ICAR — Indian Council of Agricultural Research Updates',
    category: 'Crop Updates',
    date: 'Official Portal',
    source: 'icar.org.in',
    summary:
      'Peer-reviewed crop research, newly released drought- and disease-tolerant seed varieties, and Krishi Vigyan Kendra (KVK) extension bulletins.',
    url: 'https://icar.org.in/',
    imageKey: 'pulseIntercropping',
    isOfficialPortal: true,
  },
  {
    id: 'portal-agmarknet',
    title: 'Agmarknet — Daily Agricultural Marketing & Commodity Prices',
    category: 'Market News',
    date: 'Official Portal',
    source: 'agmarknet.gov.in',
    summary:
      'Official daily mandi arrival volumes and wholesale modal price archives across Indian states and commodities.',
    url: 'https://agmarknet.gov.in/',
    imageKey: 'harvestGradingCrates',
    isOfficialPortal: true,
  },
  {
    id: 'portal-organic',
    title: 'Paramparagat Krishi Vikas Yojana (PKVY) & Natural Farming Resources',
    category: 'Organic Farming',
    date: 'Official Portal',
    source: 'naturalfarming.dac.gov.in',
    summary:
      'Cluster-based organic certification, natural input preparation manuals, and farmer training materials from the Ministry of Agriculture.',
    url: 'https://naturalfarming.dac.gov.in/',
    imageKey: 'vermicompostBeds',
    isOfficialPortal: true,
  },
  {
    id: 'portal-mechanization',
    title: 'Sub-Mission on Agricultural Mechanization (SMAM) Portal',
    category: 'Agricultural Machinery',
    date: 'Official Portal',
    source: 'agrimachinery.nic.in',
    summary:
      'Official equipment subsidy eligibility, Custom Hiring Center guidelines, and farm machinery test reports.',
    url: 'https://agrimachinery.nic.in/',
    imageKey: 'modernFarmingEquipment',
    isOfficialPortal: true,
  },
  {
    id: 'portal-drone-didi',
    title: 'Agricultural Drone Safety, DGCA Compliance & Kisan Drone Guidelines',
    category: 'Drone Technology',
    date: 'Official Portal',
    source: 'digitalsky.dgca.gov.in',
    summary:
      'Civil aviation regulatory guidance, operator certification rules, and approved spraying SOPs for agricultural drone operations in India.',
    url: 'https://digitalsky.dgca.gov.in/',
    imageKey: 'agricultureDrone',
    isOfficialPortal: true,
  },
  {
    id: 'portal-pm-kusum',
    title: 'PM-KUSUM Solar Water Pump & Grid-Connected Farm Solar Guide',
    category: 'Modern Farming Technologies',
    date: 'Official Portal',
    source: 'pmkusum.mnre.gov.in',
    summary:
      'Official Ministry of New and Renewable Energy guidelines for standalone solar agriculture pumps and farmer-level solar installations.',
    url: 'https://pmkusum.mnre.gov.in/',
    imageKey: 'solarWaterPump',
    isOfficialPortal: true,
  },
];

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Latest Agriculture News',
  'Government Agriculture Schemes',
  'Modern Farming Technologies',
  'Crop Updates',
  'Market News',
  'Organic Farming',
  'Soil Health',
  'Agricultural Machinery',
  'Drone Technology',
];

export const BARREN_LAND_STEPS = [
  {
    number: '01',
    title: 'Barren Land',
    summary: 'Document current condition, vegetation cover, stoniness, erosion gullies, and ownership boundaries.',
  },
  {
    number: '02',
    title: 'Land Assessment',
    summary: 'Review slope, drainage paths, historical rainfall, road access, and neighboring crop performance.',
  },
  {
    number: '03',
    title: 'Soil Improvement',
    summary: 'Test pH, salinity, and organic carbon; plan gypsum/lime correction, deep tillage, and green manuring.',
  },
  {
    number: '04',
    title: 'Water Management',
    summary: 'Identify farm pond sites, contour bunds, borewell recharge, solar pumping, and drip distribution.',
  },
  {
    number: '05',
    title: 'Crop Selection',
    summary: 'Match soil depth, water availability, and local demand to realistic dryland, pulse, or orchard crops.',
  },
  {
    number: '06',
    title: 'Cultivation',
    summary: 'Follow phased sowing, mulching, balanced nutrition, pest monitoring, and weather-aware irrigation.',
  },
  {
    number: '07',
    title: 'Productive Farmland',
    summary: 'Stabilize soil organic matter, track input costs honestly, and link produce to direct buyers and mandis.',
  },
];

export const BARREN_LAND_CAPABILITIES = [
  { title: 'Barren Land Assessment', text: 'Site walk-through checklists documenting topography, rock outcrop, and access constraints.' },
  { title: 'Land Development Planning', text: 'Phased clearing, contour bunding, and block layout planning suited to available capital.' },
  { title: 'Soil Testing & Improvement', text: 'Lab sampling coordination with organic carbon recovery and pH/salinity remediation notes.' },
  { title: 'Water Resource Assessment', text: 'Catchment runoff mapping, percolation checks, and realistic borewell/pond expectations.' },
  { title: 'Solar-Powered Irrigation Planning', text: 'Off-grid pumping sizing concepts reducing diesel dependence in sunny rural districts.' },
  { title: 'Suitable Crop Selection', text: 'Low-risk starter crops (green manure, millets, pulses) transitioning toward higher-value perennials.' },
  { title: 'Drip Irrigation', text: 'Root-zone micro-irrigation engineered to stretch limited groundwater supply.' },
  { title: 'Greenhouse Cultivation', text: 'Focused protected beds for compact, high-management horticultural blocks where water permits.' },
  { title: 'Dryland Farming Solutions', text: 'Mulching, drought-tolerant varieties, and intercropping systems for rainfed parcels.' },
  { title: 'Crop Marketing & Opportunities', text: 'Direct listing visibility and mandi price-portal awareness without unrealistic income promises.' },
];

export const ADVISORY_TOPICS = [
  {
    title: 'Crop Cultivation Guidance',
    description: 'Seed treatment, sowing depth, plant population, and seasonal stage calendars.',
  },
  {
    title: 'Soil Management Information',
    description: 'Managing soil pH, salinity, compaction, organic carbon, and cover cropping.',
  },
  {
    title: 'Pest & Disease Management',
    description: 'Integrated pest management (IPM), scouting thresholds, and safe spray timing.',
  },
  {
    title: 'Fertilizer Management Guidance',
    description: 'Balancing basal doses, split nitrogen application, and micronutrient sprays.',
  },
  {
    title: 'Irrigation Planning',
    description: 'Critical crop moisture stages, drip run times, and monsoon drainage care.',
  },
  {
    title: 'Harvesting Information',
    description: 'Maturity indices, grading, curing, moisture control, and post-harvest storage.',
  },
  {
    title: 'Government Scheme Information',
    description: 'Orientation to official portals for soil cards, solar pumps, and micro-irrigation subsidies.',
  },
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Telangana',
  'Karnataka',
  'Maharashtra',
  'Tamil Nadu',
  'Madhya Pradesh',
  'Gujarat',
  'Rajasthan',
  'Uttar Pradesh',
  'Punjab',
  'Haryana',
  'Bihar',
  'Odisha',
  'West Bengal',
  'Kerala',
  'Chhattisgarh',
];

export const SOIL_TYPES = [
  'Red Soil',
  'Black Cotton Soil (Regur)',
  'Alluvial Soil',
  'Sandy Loam',
  'Clay Loam',
  'Laterite Soil',
  'Saline / Alkaline Soil (Reclamation)',
];

export const WATER_OPTIONS = [
  'Rainfed Only (Limited)',
  'Seasonal Borewell / Well',
  'Assured Borewell + Drip',
  'Canal / Tank Irrigation',
  'Farm Pond + Solar Pump',
];

export const SEASONS = ['Kharif (Monsoon)', 'Rabi (Winter)', 'Zaid (Summer)', 'Perennial / Annual'];

export const PRESET_LOCATIONS = [
  { name: 'Hyderabad', region: 'Telangana', lat: 17.385, lon: 78.4867 },
  { name: 'Vijayawada', region: 'Andhra Pradesh', lat: 16.5062, lon: 80.648 },
  { name: 'Warangal', region: 'Telangana', lat: 17.9689, lon: 79.5941 },
  { name: 'Nagpur', region: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
  { name: 'Bengaluru', region: 'Karnataka', lat: 12.9716, lon: 77.5946 },
  { name: 'Pune', region: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
];

export function getCropRecommendations(params: {
  soilType: string;
  waterAvailability: string;
  season: string;
}): CropRecommendationResult[] {
  const { soilType, waterAvailability, season } = params;
  const isRainfed = waterAvailability.includes('Rainfed');
  const isAssured =
    waterAvailability.includes('Assured') ||
    waterAvailability.includes('Canal') ||
    waterAvailability.includes('Farm Pond');

  const results: CropRecommendationResult[] = [];

  if (soilType.includes('Saline')) {
    results.push(
      {
        name: 'Dhaincha (Green Manure Reclamation)',
        season: 'Kharif / Pre-sowing',
        duration: '45–55 days',
        waterNeed: 'Low to Moderate',
        soilSuitability: 'Ideal starter biomass crop to lower surface salinity before cash cropping.',
        spacingNote: 'Broadcast at ~20–25 kg/acre; incorporate at flowering.',
        cultivationTip: 'Pair with lab-guided gypsum application and improved field drainage before sowing.',
      },
      {
        name: 'Pearl Millet (Bajra)',
        season: 'Kharif (Monsoon)',
        duration: '80–95 days',
        waterNeed: 'Low',
        soilSuitability: 'Tolerates mild salinity and low organic carbon better than fine cereals.',
        spacingNote: '45 × 15 cm rows.',
        cultivationTip: 'Apply well-decomposed farmyard manure prior to land preparation.',
      },
      {
        name: 'Barley (Saline-tolerant varieties)',
        season: 'Rabi (Winter)',
        duration: '110–125 days',
        waterNeed: 'Low to Moderate',
        soilSuitability: 'Recognized for tolerance in moderately saline soils.',
        spacingNote: '22.5 cm line sowing.',
        cultivationTip: 'Confirm exact variety suitability with local KVK or state agricultural university.',
      },
    );
    return results;
  }

  if (season.includes('Kharif')) {
    if (soilType.includes('Black')) {
      results.push({
        name: 'Red Gram (Pigeonpea / Tur)',
        season: 'Kharif (Monsoon)',
        duration: '150–180 days',
        waterNeed: isRainfed ? 'Low (Rainfed suited)' : 'Low to Moderate',
        soilSuitability: 'Deep moisture-holding black soils support deep taproots.',
        spacingNote: '90–120 × 20–30 cm.',
        cultivationTip: 'Avoid waterlogging; provide gentle drainage furrows in heavy clay.',
      });
      results.push({
        name: isAssured ? 'Cotton (Drip-assisted)' : 'Soybean / Green Gram',
        season: 'Kharif (Monsoon)',
        duration: isAssured ? '150–170 days' : '65–105 days',
        waterNeed: isAssured ? 'Moderate' : 'Low to Moderate',
        soilSuitability: 'Classic pairing for well-drained black cotton soil.',
        spacingNote: isAssured ? '90–120 × 45–60 cm' : '30–45 × 10 cm.',
        cultivationTip: isAssured
          ? 'Use pheromone traps and IPM scouting to reduce unnecessary spraying.'
          : 'Inoculate pulse/oilseed seeds with Rhizobium before sowing.',
      });
      results.push({
        name: 'Sorghum (Jowar)',
        season: 'Kharif (Monsoon)',
        duration: '100–115 days',
        waterNeed: 'Low',
        soilSuitability: 'Performs reliably across black and medium loam soils.',
        spacingNote: '45 × 15 cm.',
        cultivationTip: 'Intercropping with pulses improves land utilization and nitrogen cycling.',
      });
    } else if (soilType.includes('Red') || soilType.includes('Sandy') || soilType.includes('Laterite')) {
      results.push({
        name: 'Groundnut (Peanut)',
        season: 'Kharif (Monsoon)',
        duration: '105–120 days',
        waterNeed: isRainfed ? 'Low to Moderate' : 'Moderate',
        soilSuitability: 'Loose, well-drained red and sandy loam soils aid easy pegging.',
        spacingNote: '30 × 10 cm.',
        cultivationTip: 'Gypsum application at flowering supports pod filling in calcium-deficient soils.',
      });
      results.push({
        name: 'Finger Millet (Ragi) / Foxtail Millet',
        season: 'Kharif (Monsoon)',
        duration: '90–115 days',
        waterNeed: 'Low',
        soilSuitability: 'Thrives on undulating red, gravelly, and reclaimed dryland soils.',
        spacingNote: '25–30 × 10 cm.',
        cultivationTip: 'Add composted farmyard manure to compensate for low organic matter.',
      });
      results.push({
        name: isAssured ? 'Tomato / Chilli (Drip + Mulch)' : 'Castor / Horse Gram',
        season: 'Kharif (Monsoon)',
        duration: isAssured ? '110–150 days' : '110–160 days',
        waterNeed: isAssured ? 'Moderate (Consistent drip)' : 'Low',
        soilSuitability: isAssured
          ? 'Well-drained red loam with raised beds works well under drip.'
          : 'Drought-hardy option suited to newly developed dryland plots.',
        spacingNote: isAssured ? '90–120 × 45–60 cm' : '60–90 × 30–60 cm.',
        cultivationTip: isAssured
          ? 'Install yellow/blue sticky traps and raised beds to prevent root rot.'
          : 'Maintain contour furrows to maximize rainwater infiltration.',
      });
    } else {
      results.push({
        name: 'Maize (Grain / Silage)',
        season: 'Kharif (Monsoon)',
        duration: '95–115 days',
        waterNeed: 'Moderate',
        soilSuitability: 'Well-drained alluvial and clay loam soils produce uniform stands.',
        spacingNote: '60 × 20 cm.',
        cultivationTip: 'Ensure drainage channels during heavy monsoon spells and split nitrogen doses.',
      });
      results.push({
        name: 'Black Gram (Urad) / Green Gram (Moong)',
        season: 'Kharif (Monsoon)',
        duration: '65–85 days',
        waterNeed: 'Low to Moderate',
        soilSuitability: 'Loamy soils with neutral pH support rapid canopy cover.',
        spacingNote: '30 × 10 cm.',
        cultivationTip: 'Ideal short-duration rotation crop improving soil nitrogen.',
      });
      results.push({
        name: isAssured ? 'Paddy (Direct Seeded / SRI)' : 'Pearl Millet (Bajra)',
        season: 'Kharif (Monsoon)',
        duration: isAssured ? '120–140 days' : '80–95 days',
        waterNeed: isAssured ? 'High' : 'Low',
        soilSuitability: isAssured
          ? 'Clay loam with moisture retention suits rice systems.'
          : 'Reliable rainfed cereal on lighter soils.',
        spacingNote: isAssured ? '20–25 × 20–25 cm (SRI)' : '45 × 15 cm.',
        cultivationTip: isAssured
          ? 'Check water table sustainability before committing full acreage to paddy.'
          : 'Intercrop with cluster bean or moong for soil cover.',
      });
    }
  } else if (season.includes('Rabi')) {
    results.push({
      name: 'Bengal Gram (Chickpea / Chana)',
      season: 'Rabi (Winter)',
      duration: '95–115 days',
      waterNeed: 'Low',
      soilSuitability: 'Excellent on residual moisture in black, clay loam, and red loam soils.',
      spacingNote: '30 × 10 cm.',
      cultivationTip: 'Limit irrigation to pre-flowering/pod stage to avoid excessive vegetative growth.',
    });
    results.push({
      name: 'Sunflower / Mustard',
      season: 'Rabi (Winter)',
      duration: '90–120 days',
      waterNeed: 'Low to Moderate',
      soilSuitability: 'Broadly adaptable oilseeds for medium and light loam soils.',
      spacingNote: '45–60 × 20–30 cm (Sunflower).',
      cultivationTip: 'Bee-friendly field borders enhance pollination and seed set.',
    });
    results.push({
      name: isAssured ? 'Onion / Leafy Vegetables (Drip)' : 'Safflower / Rabi Sorghum',
      season: 'Rabi (Winter)',
      duration: isAssured ? '100–130 days' : '115–130 days',
      waterNeed: isAssured ? 'Moderate' : 'Low',
      soilSuitability: isAssured
        ? 'Fertile well-drained loam supports uniform bulb sizing.'
        : 'Deep-rooted drought-resilient options for low-moisture winters.',
      spacingNote: isAssured ? '15 × 10 cm raised bed' : '45 × 15–20 cm.',
      cultivationTip: isAssured
        ? 'Stop irrigation 10–15 days prior to harvest for better shelf life.'
        : 'Conserve residual monsoon soil moisture with timely shallow harrowing.',
    });
  } else if (season.includes('Zaid')) {
    results.push({
      name: 'Summer Green Gram (Moong)',
      season: 'Zaid (Summer)',
      duration: '60–70 days',
      waterNeed: 'Moderate',
      soilSuitability: 'Suitable for sandy loam to medium loam with light irrigation.',
      spacingNote: '25–30 × 10 cm.',
      cultivationTip: 'Short crop cycle improves organic matter between main seasons.',
    });
    results.push({
      name: isAssured ? 'Watermelon / Muskmelon (Mulched Drip)' : 'Sesame (Til)',
      season: 'Zaid (Summer)',
      duration: isAssured ? '75–90 days' : '85–100 days',
      waterNeed: isAssured ? 'Moderate' : 'Low to Moderate',
      soilSuitability: isAssured
        ? 'Warm sandy/red loams yield well under plastic mulch and drip.'
        : 'Tolerates warm weather with minimal irrigation requirement.',
      spacingNote: isAssured ? '180–240 × 60 cm' : '30 × 10 cm.',
      cultivationTip: isAssured
        ? 'Check local market demand before planting perishable melons.'
        : 'Avoid waterlogging at any growth stage.',
    });
    results.push({
      name: 'Fodder Cowpea / Sorghum',
      season: 'Zaid (Summer)',
      duration: '55–70 days',
      waterNeed: 'Low to Moderate',
      soilSuitability: 'Adapts across dryland and partially irrigated farms.',
      spacingNote: '30 × 10 cm.',
      cultivationTip: 'Supports livestock fodder gaps during hot dry months.',
    });
  } else {
    results.push({
      name: 'Mango / Guava / Pomegranate (Orchard Block)',
      season: 'Perennial',
      duration: '3–5 years to commercial bearing',
      waterNeed: isAssured ? 'Moderate (Drip mandatory)' : 'Low–Moderate (Initial 2 years critical)',
      soilSuitability: 'Well-drained red, laterite, and medium loam soils.',
      spacingNote: 'Varies by canopy (3×3 m high-density guava up to 10×10 m mango).',
      cultivationTip: 'Dig pits in summer, fill with compost & neem cake, and intercrop pulses during early years.',
    });
    results.push({
      name: 'Drumstick (Moringa)',
      season: 'Perennial / Annual',
      duration: '7–9 months first harvest',
      waterNeed: 'Low to Moderate',
      soilSuitability: 'Hardy tree suited to reclaimed barren and red/sandy soils.',
      spacingNote: '2.5 × 2.5 m or 3 × 3 m.',
      cultivationTip: 'Strong choice for dryland agroforestry boundaries and phased reclamation.',
    });
    results.push({
      name: 'Neem / Timber Agroforestry Border',
      season: 'Perennial',
      duration: 'Long-term asset',
      waterNeed: 'Very Low',
      soilSuitability: 'Stabilizes degraded soil, acts as windbreak, and reduces evaporation.',
      spacingNote: 'Boundary rows at 4–6 m spacing.',
      cultivationTip: 'Confirm local forest transit rules before selecting commercial timber species.',
    });
  }

  return results;
}
