// ─── 2-Level Vehicle Model — CR_BATCH2_PLAN §1–§4 ────────────────────────────
// Authoritative FE config. Mirrors backend/src/modules/vehicle-config/vehicle-config.ts.
// These types are self-contained so GR-CR2-05 can swap types/index.ts independently.

export type VehicleCategory =
  | 'ECONOMY'
  | 'STANDARD'
  | 'PREMIUM'
  | 'FAMILY'
  | 'PEOPLE_CARRIER'
  | 'BUS'
  | 'LUXURY';

export type VehicleType =
  | 'MINI_CAR'
  | 'MINI_VAN'
  | 'SEDAN_CAR'
  | 'HATCHBACK'
  | 'SUV'
  | 'FLAT_ROOF_VAN'
  | 'LONG_HIGH_ROOF_VAN'
  | 'BUS'
  | 'SUPER_LUXURY';

// ─── Category → Types ─────────────────────────────────────────────────────────

export const CATEGORY_TYPES: Record<VehicleCategory, VehicleType[]> = {
  ECONOMY: ['MINI_CAR', 'MINI_VAN'],
  STANDARD: ['SEDAN_CAR', 'HATCHBACK'],
  PREMIUM: ['SUV'],
  FAMILY: ['FLAT_ROOF_VAN'],
  PEOPLE_CARRIER: ['LONG_HIGH_ROOF_VAN'],
  BUS: ['BUS'],
  LUXURY: ['SUPER_LUXURY'],
};

// ─── Type → Category ──────────────────────────────────────────────────────────

export const TYPE_TO_CATEGORY: Record<VehicleType, VehicleCategory> = {
  MINI_CAR: 'ECONOMY',
  MINI_VAN: 'ECONOMY',
  SEDAN_CAR: 'STANDARD',
  HATCHBACK: 'STANDARD',
  SUV: 'PREMIUM',
  FLAT_ROOF_VAN: 'FAMILY',
  LONG_HIGH_ROOF_VAN: 'PEOPLE_CARRIER',
  BUS: 'BUS',
  SUPER_LUXURY: 'LUXURY',
};

// ─── Bid Rank — CR_BATCH2_PLAN §4 ─────────────────────────────────────────────

export const CATEGORY_BID_RANK: Record<VehicleCategory, number> = {
  ECONOMY: 1,
  STANDARD: 2,
  PREMIUM: 3,
  FAMILY: 4,
  PEOPLE_CARRIER: 5,
  BUS: 6,
  LUXURY: 7,
};

// ─── Display Labels ────────────────────────────────────────────────────────────

export const CATEGORY_LABELS: Record<VehicleCategory, string> = {
  ECONOMY: 'Economy',
  STANDARD: 'Standard',
  PREMIUM: 'Premium',
  FAMILY: 'Family',
  PEOPLE_CARRIER: 'People Carrier',
  BUS: 'Bus',
  LUXURY: 'Luxury',
};

export const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  MINI_CAR: 'Mini Car',
  MINI_VAN: 'Mini Van',
  SEDAN_CAR: 'Sedan Car',
  HATCHBACK: 'Hatchback',
  SUV: 'SUV',
  FLAT_ROOF_VAN: 'Flat Roof Van',
  LONG_HIGH_ROOF_VAN: 'Long / High Roof Van',
  BUS: 'Bus',
  SUPER_LUXURY: 'Super Luxury',
};

// ─── Capacity Config — CR_BATCH2_PLAN §2 ──────────────────────────────────────

export type VehicleCapacity = {
  passengers: number;
  luggage: number;
  backpacks: number;
  babySeats: number;
};

export const VEHICLE_CAPACITY: Record<VehicleType, VehicleCapacity> = {
  MINI_CAR: { passengers: 2, luggage: 1, backpacks: 2, babySeats: 1 },
  MINI_VAN: { passengers: 3, luggage: 3, backpacks: 2, babySeats: 1 },
  SEDAN_CAR: { passengers: 3, luggage: 3, backpacks: 3, babySeats: 1 },
  HATCHBACK: { passengers: 3, luggage: 3, backpacks: 3, babySeats: 1 },
  SUV: { passengers: 3, luggage: 3, backpacks: 3, babySeats: 1 },
  FLAT_ROOF_VAN: { passengers: 6, luggage: 6, backpacks: 3, babySeats: 1 },
  LONG_HIGH_ROOF_VAN: { passengers: 10, luggage: 10, backpacks: 5, babySeats: 1 },
  BUS: { passengers: 15, luggage: 15, backpacks: 5, babySeats: 1 },
  SUPER_LUXURY: { passengers: 3, luggage: 3, backpacks: 3, babySeats: 1 },
};

// ─── Minimum Price Per Km (US cents) — CR_BATCH2_PLAN §3 · GR-CR4-03 (DC-4) ───
// US cents/km (USD base from GR-CR4-02). Fallback only — the live values come
// from the commission config API.

export const VEHICLE_MIN_PRICE_PER_KM: Record<VehicleType, number> = {
  MINI_CAR: 23,
  MINI_VAN: 29,
  SEDAN_CAR: 32,
  HATCHBACK: 32,
  SUV: 45,
  FLAT_ROOF_VAN: 42,
  LONG_HIGH_ROOF_VAN: 52,
  BUS: 65,
  SUPER_LUXURY: 81,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function capacityFor(type: VehicleType): VehicleCapacity {
  return VEHICLE_CAPACITY[type];
}

export const ALL_CATEGORIES = Object.keys(CATEGORY_TYPES) as VehicleCategory[];
