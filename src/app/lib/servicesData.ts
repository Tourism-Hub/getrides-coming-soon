export interface ServiceItem {
  key: string;
  slug: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    key: 'airportTransfers',
    slug: 'airport-transfers',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80',
  },
  {
    key: 'cityRides',
    slug: 'city-rides',
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80',
  },
  {
    key: 'executiveChauffeur',
    slug: 'executive-chauffeur',
    image:
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80',
  },
  {
    key: 'dayTours',
    slug: 'day-tours',
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1600&q=80',
  },
  {
    key: 'multiDayRentals',
    slug: 'multi-day-rentals',
    image:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
