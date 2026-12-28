const BASE = import.meta.env.BASE_URL;

export const IMAGES = {
  logo: `${BASE}images/logo.webp`,
  heroSmartAgriculture: `${BASE}images/hero-smart-agriculture.webp`,
  barrenLandAssessment: `${BASE}images/barren-land-assessment.webp`,
  landTransformation: `${BASE}images/land-transformation.webp`,
  greenhouseFarming: `${BASE}images/greenhouse-farming.webp`,
  dripIrrigation: `${BASE}images/drip-irrigation.webp`,
  cropMarketing: `${BASE}images/crop-marketing.webp`,
  soilTesting: `${BASE}images/soil-testing.webp`,
  solarWaterPump: `${BASE}images/solar-water-pump.webp`,
  agricultureDrone: `${BASE}images/agriculture-drone.webp`,
  satelliteFieldAnalysis: `${BASE}images/satellite-field-analysis.webp`,
  modernFarmingEquipment: `${BASE}images/modern-farming-equipment.webp`,
  farmerAdvisory: `${BASE}images/farmer-advisory.webp`,
  sprinklerIrrigation: `${BASE}images/sprinkler-irrigation.webp`,
  farmPondRainwater: `${BASE}images/farm-pond-rainwater.webp`,
  organicCompostMulch: `${BASE}images/organic-compost-mulch.webp`,
  orchardDripRows: `${BASE}images/orchard-drip-rows.webp`,
  weatherStationField: `${BASE}images/weather-station-field.webp`,
  harvestGradingCrates: `${BASE}images/harvest-grading-crates.webp`,
  contourBundingDryland: `${BASE}images/contour-bunding-dryland.webp`,
  vermicompostBeds: `${BASE}images/vermicompost-beds.webp`,
  polyhouseNurseryTrays: `${BASE}images/polyhouse-nursery-trays.webp`,
  milletHarvestField: `${BASE}images/millet-harvest-field.webp`,
  pulseIntercropping: `${BASE}images/pulse-intercropping.webp`,
  irrigationControlValve: `${BASE}images/irrigation-control-valve.webp`,
} as const;

export type ImageKey = keyof typeof IMAGES;

export function resolveImage(key?: string): string {
  if (!key) return IMAGES.heroSmartAgriculture;
  if (key in IMAGES) {
    return IMAGES[key as ImageKey];
  }
  return key;
}
