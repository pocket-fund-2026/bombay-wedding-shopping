const PRIMARY_CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'fashion', label: 'Fashion' },
  { key: 'indian-wear', label: 'Indian Wear' },
  { key: 'wedding', label: 'Wedding' },
  { key: 'jewellery', label: 'Jewellery' },
  { key: 'beauty', label: 'Beauty' },
  { key: 'home', label: 'Home' },
  { key: 'vintage', label: 'Vintage' },
  { key: 'markets', label: 'Markets' },
];

const SECONDARY_CATEGORIES = {
  fashion: [['luxury', 'Luxury'], ['designer', 'Designer'], ['contemporary-indian', 'Contemporary Indian'], ['western', 'Western'], ['accessories', 'Accessories']],
  'indian-wear': [['lehenga', 'Lehengas'], ['saree', 'Sarees'], ['anarkali', 'Anarkali'], ['salwar', 'Salwar Suits'], ['sharara', 'Sharara'], ['gharara', 'Gharara'], ['indo-western', 'Indo-Western'], ['sherwani', 'Sherwani'], ['kurta', 'Kurta']],
  wedding: [['bridal', 'Bride'], ['groom', 'Groom'], ['guest', 'Guest'], ['bridesmaid', 'Bridesmaid'], ['custom', 'Custom / Bespoke'], ['tailoring', 'Tailoring'], ['embroidery', 'Embroidery'], ['styling', 'Styling']],
  jewellery: [['bridal', 'Bridal'], ['gold', 'Gold'], ['diamond', 'Diamond'], ['polki', 'Polki'], ['kundan', 'Kundan'], ['jadau', 'Jadau'], ['meenakari', 'Meenakari'], ['silver', 'Silver'], ['artificial', 'Artificial']],
  beauty: [['bridal-makeup', 'Bridal Makeup'], ['hair', 'Hair'], ['mehendi', 'Mehendi'], ['nail', 'Nail'], ['skincare', 'Skincare']],
};

/* No price/type filter here: the real dataset has no verified price-level or store-type field,
   so we don't fabricate one. Region and product are both grounded in real fields (region from
   geocoding, product from keyword matches on the real listing text). */
const FILTER_DRAWER = {
  region: [['south-mumbai', 'South Mumbai'], ['central-mumbai', 'Central Mumbai'], ['western-mumbai', 'Western Mumbai']],
  product: [['lehenga', 'Lehenga'], ['saree', 'Saree'], ['sherwani', 'Sherwani'], ['gown', 'Gown'], ['anarkali', 'Anarkali']],
};
