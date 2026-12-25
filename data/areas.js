/* Areas actually represented in the seed store data below.
   Coordinates are real neighbourhood centers (public geography), not store locations. */
const REGIONS = [
  { key: 'south-mumbai', label: 'South Mumbai' },
  { key: 'central-mumbai', label: 'Central Mumbai' },
  { key: 'western-mumbai', label: 'Western Mumbai' },
  { key: 'eastern-mumbai', label: 'Eastern Mumbai' },
  { key: 'mumbai-region', label: 'Mumbai Metropolitan Region' },
];

const AREAS = [
  { key: 'Zaveri Bazaar', region: 'south-mumbai', center: [72.8317, 18.9508] },
  { key: 'Kalbadevi', region: 'south-mumbai', center: [72.8270, 18.9518] },
  { key: 'Crawford Market', region: 'south-mumbai', center: [72.8342, 18.9470] },
  { key: 'Colaba', region: 'south-mumbai', center: [72.8147, 18.9067] },
  { key: 'Dadar-Matunga', region: 'central-mumbai', center: [72.8480, 19.0210] },
  { key: 'Lower Parel', region: 'central-mumbai', center: [72.8300, 19.0000] },
  { key: 'Worli', region: 'central-mumbai', center: [72.8162, 19.0176] },
  { key: 'Bandra', region: 'western-mumbai', center: [72.8295, 19.0596] },
  { key: 'Juhu', region: 'western-mumbai', center: [72.8263, 19.1075] },
];
