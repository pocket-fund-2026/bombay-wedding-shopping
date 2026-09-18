/* The six shopping quarters rated on the homepage's Buyer Score. This editorial content
   used to live only inside index.html's #areas anchor section (not independently indexable
   or linkable). Pulled out here so each quarter gets its own real URL (/markets/[slug]),
   while the homepage section still renders from the same source of truth.
   "notableNames" are editorial, hand-picked recommendations of well-known shops in each
   quarter -- NOT scraped/verified entries from data/stores.js, and the page must say so.
   "areaKeys" map a quarter to the real AREAS/store `area` values used to pull genuine
   directory listings for that quarter; some quarters (Zaveri Bazaar, Colaba) have no
   matching entries in the scraped dataset yet -- the page must say that honestly rather
   than force a bad match or fabricate one. */
const MARKETS = [
  {
    slug: 'zaveri-bazaar',
    name: 'Zaveri Bazaar',
    score: 4.3,
    blurb: "The city's jewellery spine since the 18th century — deepest stock of bridal gold, kundan and diamond anywhere.",
    description: "Zaveri Bazaar, Mumbai's gold and diamond spine since the 18th century, rated 4.3/5 on the Bombay Bride Buyer Score. It has the deepest stock of bridal gold sets, kundan and diamond in the city — bring someone who can read a hallmark, and expect the first quote to move.",
    bestFor: 'bridal gold sets, kundan, diamond',
    // Real stores here are classified under the same 'Kalbadevi' area value as the Mulji Jetha
    // quarter below (no finer-grained sub-area exists in the scraped data) -- categoryKeys
    // disambiguates the two by store type (jewellery vs. textile/clothing) instead.
    areaKeys: ['Kalbadevi'],
    categoryKeys: ['jewellery'],
    notableNames: [
      { name: 'Tribhovandas Bhimji Zaveri (TBZ)', note: 'the flagship most brides start with' },
      { name: 'Waman Hari Pethe Jewellers', note: 'old-guard gold, trading since 1909' },
    ],
    faq: { q: 'Where is the best place to buy bridal jewellery in Mumbai?', a: 'Zaveri Bazaar, Mumbai\'s gold and diamond spine since the 18th century, rated 4.3/5 on our Buyer Score. It has the deepest stock of bridal gold sets, kundan and diamond in the city — start with long-standing houses like TBZ, P N Gadgil & Sons or Waman Hari Pethe, and bring someone who can read a hallmark.' },
  },
  {
    slug: 'mulji-jetha-kalbadevi',
    name: 'Mulji Jetha & Kalbadevi',
    score: 3.9,
    blurb: "Mumbai's wholesale saree and fabric core — Banarasi, Paithani and Kanjeevaram, sold by the metre.",
    description: "For wholesale bridal sarees, fabric and dupattas, Mulji Jetha & Kalbadevi is the city's textile core — Banarasi, Paithani and Kanjeevaram, sold by the metre, with the widest range of blouse-piece haggling in Mumbai.",
    bestFor: 'bridal sarees, fabric by the metre, dupattas',
    areaKeys: ['Kalbadevi'],
    categoryKeys: ['indian-wear', 'fashion'],
    notableNames: [
      { name: 'Mulji Jetha Cloth Market', note: 'the wholesale hall itself' },
      { name: 'Kimatrai Fabrics', note: 'bridal fabric and dupatta specialists' },
    ],
    faq: null,
  },
  {
    slug: 'dadar-matunga',
    name: 'Dadar–Matunga',
    score: 4.0,
    blurb: "Maharashtrian and South Indian bridal wear, temple jewellery, and the city's best last-minute garland run.",
    description: "Dadar–Matunga is Mumbai's quarter for Maharashtrian and South Indian bridal wear — nauvari and Kanjeevaram silk, temple jewellery, and Kabutar Khana's flower stalls for a last-minute garland or mandap phool run.",
    bestFor: "nauvari & Kanjeevaram silk, temple jewellery, phool",
    areaKeys: ['Dadar-Matunga'],
    notableNames: [
      { name: 'Nalli Silk Sarees, Matunga', note: "the Chennai Kanjeevaram flagship's Mumbai branch" },
      { name: "Kabutar Khana's flower stalls", note: 'garlands and mandap phool' },
    ],
    faq: null,
  },
  {
    slug: 'crawford-market-lalbaug',
    name: 'Crawford Market & Lalbaug',
    score: 3.6,
    blurb: 'Not glamorous, but unbeatable for décor, invitation cards and the hundred small things a list forgets.',
    description: "Crawford Market & Lalbaug isn't glamorous, but it's unbeatable for décor, invitation cards, gifting and the hundred small things a wedding list forgets — dry fruit, mandap trims, and wholesale blouse-piece runs.",
    bestFor: 'décor, cards, gifting, mandap trims',
    areaKeys: ['Crawford Market'],
    notableNames: [
      { name: 'Crawford Market', note: 'dry fruit, gifting and trim wholesalers' },
      { name: 'Mangaldas Market', note: 'textile and blouse-piece wholesale hall' },
    ],
    faq: null,
  },
  {
    slug: 'bandra-hill-linking-road',
    name: 'Bandra — Hill & Linking Road',
    score: 4.1,
    blurb: 'Designer ateliers and boutique studios — fixed prices and the shortest tailoring turnaround in the city.',
    description: "Bandra's Hill & Linking Road quarter is Mumbai's designer-atelier belt — fixed prices, the shortest tailoring turnaround in the city, and the strongest pick for a made-to-measure groom's sherwani or a styled fitting. Our directory also carries real listings from the adjoining Santacruz and Khar studios that share the same footfall.",
    bestFor: "designer lehenga, groom's sherwani, styled fittings",
    areaKeys: ['Bandra', 'Santacruz', 'Khar'],
    notableNames: [
      { name: 'FabIndia, Hill Road', note: 'ready and semi-stitched occasion wear' },
      { name: 'Appointment-only ateliers along Chapel Road', note: 'call ahead in season' },
    ],
    faq: { q: 'Which Mumbai market is best for a groom\'s sherwani?', a: 'Bandra\'s Hill & Linking Road quarter, for made-to-measure sherwanis and suiting with the shortest tailoring turnaround in the city if you\'re paying for it. Lalbaug is a budget-friendlier alternative.' },
  },
  {
    slug: 'colaba-causeway',
    name: 'Colaba Causeway',
    score: 3.3,
    blurb: 'Export-surplus stalls and the widest range of guest-outfit jewellery per rupee — accessories, not the main list.',
    description: "Colaba Causeway is best treated as accessory shopping, not the main wedding list — export-surplus stalls, independent mehendi artists near the Cusrow Baug corner, and the widest range of guest-outfit jewellery per rupee in the city.",
    bestFor: 'guest jewellery, mehendi, statement accessories',
    areaKeys: ['Colaba'],
    notableNames: [
      { name: 'Street stalls along the Causeway', note: 'costume jewellery' },
      { name: 'Independent mehendi artists', note: 'near the Cusrow Baug corner' },
    ],
    faq: { q: 'Is Colaba Causeway good for wedding shopping?', a: 'Best treated as accessory shopping, not the main list — export-surplus stalls, mehendi artists and the widest range of guest-outfit jewellery per rupee in the city, rated 3.3/5 on our Buyer Score.' },
  },
];
