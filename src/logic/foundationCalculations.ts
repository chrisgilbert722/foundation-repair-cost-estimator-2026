export type IssueType = 'minor-cracks' | 'major-cracks' | 'settling' | 'bowed-walls' | 'water-damage';
export type FoundationType = 'slab' | 'crawl-space' | 'basement';
export type RepairMethod = 'crack-sealing' | 'piering' | 'wall-anchors' | 'carbon-fiber' | 'waterproofing';
export type HomeSize = 'small' | 'medium' | 'large';
export type LocationIndex = 'low' | 'average' | 'high';

export interface FoundationInput {
  issueType: IssueType;
  foundationType: FoundationType;
  repairMethod: RepairMethod;
  homeSize: HomeSize;
  locationIndex: LocationIndex;
  engineerReport: boolean;
  emergencyDamage: boolean;
}

export interface FoundationResult {
  totalLow: number;
  totalHigh: number;
  laborLow: number;
  laborHigh: number;
  materialsLow: number;
  materialsHigh: number;
  engineeringLow: number;
  engineeringHigh: number;
  emergencyLow: number;
  emergencyHigh: number;
  timeframeDays: string;
}

const BASE_COSTS: Record<RepairMethod, { low: number; high: number }> = {
  'crack-sealing': { low: 500, high: 2000 },
  'waterproofing': { low: 2000, high: 6000 },
  'carbon-fiber': { low: 3000, high: 8000 },
  'wall-anchors': { low: 5000, high: 15000 },
  'piering': { low: 10000, high: 40000 }
};

const ISSUE_MODIFIERS: Record<IssueType, number> = {
  'minor-cracks': 0.8,
  'major-cracks': 1.0,
  'settling': 1.3,
  'bowed-walls': 1.4,
  'water-damage': 1.2
};

const FOUNDATION_MODIFIERS: Record<FoundationType, number> = {
  'slab': 1.0,
  'crawl-space': 1.1,
  'basement': 1.25
};

const SIZE_MODIFIERS: Record<HomeSize, number> = {
  'small': 0.9,
  'medium': 1.0,
  'large': 1.2
};

const LOCATION_MODIFIERS: Record<LocationIndex, number> = {
  'low': 0.9,
  'average': 1.0,
  'high': 1.25
};

const TIMEFRAMES: Record<RepairMethod, string> = {
  'crack-sealing': '1–2 days',
  'waterproofing': '2–5 days',
  'carbon-fiber': '1–3 days',
  'wall-anchors': '3–7 days',
  'piering': '1–3 weeks'
};

export function calculateFoundationCost(input: FoundationInput): FoundationResult {
  const base = BASE_COSTS[input.repairMethod];
  const issueMod = ISSUE_MODIFIERS[input.issueType];
  const foundationMod = FOUNDATION_MODIFIERS[input.foundationType];
  const sizeMod = SIZE_MODIFIERS[input.homeSize];
  const locationMod = LOCATION_MODIFIERS[input.locationIndex];

  const combinedModifier = issueMod * foundationMod * sizeMod * locationMod;

  let baseLow = Math.round(base.low * combinedModifier);
  let baseHigh = Math.round(base.high * combinedModifier);

  // Engineer report: $500–$2,000
  let engineerLow = 0;
  let engineerHigh = 0;
  if (input.engineerReport) {
    engineerLow = 500;
    engineerHigh = 2000;
  }

  // Emergency: $1,000–$5,000
  let emergencyLow = 0;
  let emergencyHigh = 0;
  if (input.emergencyDamage) {
    emergencyLow = 1000;
    emergencyHigh = 5000;
  }

  const totalLow = baseLow + engineerLow + emergencyLow;
  const totalHigh = baseHigh + engineerHigh + emergencyHigh;

  // Breakdown allocation: Labor 45%, Materials 35%, Engineering/permits/urgency 20%
  const laborLow = Math.round(baseLow * 0.45);
  const laborHigh = Math.round(baseHigh * 0.45);
  const materialsLow = Math.round(baseLow * 0.35);
  const materialsHigh = Math.round(baseHigh * 0.35);
  const engineeringLow = Math.round(baseLow * 0.20) + engineerLow;
  const engineeringHigh = Math.round(baseHigh * 0.20) + engineerHigh;

  return {
    totalLow,
    totalHigh,
    laborLow,
    laborHigh,
    materialsLow,
    materialsHigh,
    engineeringLow,
    engineeringHigh,
    emergencyLow,
    emergencyHigh,
    timeframeDays: TIMEFRAMES[input.repairMethod]
  };
}
