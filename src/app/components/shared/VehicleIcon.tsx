import React from 'react';
import type { VehicleType } from '../../lib/vehicleConfig';

interface VehicleIconProps {
  type: VehicleType | 'ANY' | string;
  className?: string;
  fallbackSizeClass?: string;
  /** 'standard' uses /images/vehicles/; 'alternative' uses /images/vehicles-alt/ */
  set?: 'standard' | 'alternative';
}

// Standard set: only types that have an exact filename match under /images/vehicles/.
// Types without a matching file (FLAT_ROOF_VAN, LONG_HIGH_ROOF_VAN, BUS,
// SUPER_LUXURY) are intentionally absent so the emoji fallback is shown.
const VEHICLE_PNGS: Partial<Record<string, string>> = {
  MINI_CAR: '/images/vehicles/mini_car.png',
  MINI_VAN: '/images/vehicles/mini_van.png',
  SEDAN_CAR: '/images/vehicles/sedan_car.png',
  HATCHBACK: '/images/vehicles/hatchback.png',
  SUV: '/images/vehicles/suv.png',
  FLAT_ROOF_VAN: '/images/vehicles/flat_roof_kdh_van.png',
  LONG_HIGH_ROOF_VAN: '/images/vehicles/long_high_roof_van.png',
  BUS: '/images/vehicles/bus.png',
  SUPER_LUXURY: '/images/vehicles/land_cruiser_v8.png',
};

// Alt set retains hand-mapped fallbacks so bid cards / admin pages always show
// an image even when an exact-named file does not exist.
const VEHICLE_PNGS_ALT: Partial<Record<string, string>> = {
  MINI_CAR: '/images/vehicles-alt/mini_car.png',
  MINI_VAN: '/images/vehicles-alt/mini_van.png',
  SEDAN_CAR: '/images/vehicles-alt/sedan_car.png',
  HATCHBACK: '/images/vehicles-alt/hatchback.png',
  SUV: '/images/vehicles-alt/suv.png',
  FLAT_ROOF_VAN: '/images/vehicles-alt/van.png',
  LONG_HIGH_ROOF_VAN: '/images/vehicles-alt/long_van.png',
  BUS: '/images/vehicles-alt/bus.png',
  SUPER_LUXURY: '/images/vehicles-alt/luxury.png',
};

const VEHICLE_EMOJIS: Partial<Record<string, string>> = {
  MINI_CAR: '🚗',
  MINI_VAN: '🚐',
  SEDAN_CAR: '🚙',
  HATCHBACK: '🚗',
  SUV: '🚙',
  FLAT_ROOF_VAN: '🚐',
  LONG_HIGH_ROOF_VAN: '🚌',
  BUS: '🚌',
  SUPER_LUXURY: '🏎️',
  ANY: '🚗',
};

const DEFAULT_EMOJI = '🚗';

export const VehicleIcon: React.FC<VehicleIconProps> = ({
  type,
  className = 'w-6 h-6 object-contain inline-block',
  fallbackSizeClass = 'text-xl',
  set = 'alternative',
}) => {
  const images = set === 'standard' ? VEHICLE_PNGS : VEHICLE_PNGS_ALT;
  const src = images[type];

  if (!src) {
    return <span className={fallbackSizeClass}>{VEHICLE_EMOJIS[type] ?? DEFAULT_EMOJI}</span>;
  }

  return (
    <img
      src={src}
      alt={`${type} vehicle`}
      className={className}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
        const parent = e.currentTarget.parentElement;
        if (parent) {
          const existingFallback = parent.querySelector('.vehicle-emoji-fallback');
          if (!existingFallback) {
            const fallbackSpan = document.createElement('span');
            fallbackSpan.className = `vehicle-emoji-fallback ${fallbackSizeClass}`;
            fallbackSpan.innerText = VEHICLE_EMOJIS[type] ?? DEFAULT_EMOJI;
            parent.appendChild(fallbackSpan);
          }
        }
      }}
    />
  );
};

export default VehicleIcon;
