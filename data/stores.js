/* REAL store listings, supplied by the user from Google Maps search results and parsed/
   geocoded for this prototype (tools/parse_and_geocode.py, OpenStreetMap Nominatim).
   name, address, phone, publicRating, publicReviewCount, sourceCategory and reviewQuote
   are the real values as pasted. Coordinates are geocoded from the address text, not
   confirmed against the storefront -- treat as approximate. Neither we nor the user has
   independently re-verified these are current (hours/phone/stock can change); no curated
   editorial score is attached to these -- see the site's own six-quarter Buyer Score for
   that. The last 10 (from tools/parsed-stores-3.json) were researched via web search
   against public directory/review sites rather than pasted Google Maps results -- same
   honesty rules apply: no rating/review count/quote invented where none was found. */
/* Records with a sourceUrl were added by the every-3-days job (verified against that page). */
const STORES = [
  {
    "id": "aza-fashions-bandra-mumbai",
    "slug": "aza-fashions-bandra-mumbai",
    "name": "Aza Fashions, Bandra, Mumbai.",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "24 Turner Road",
    "phone": "098332 81197",
    "lat": 19.059521,
    "lng": 72.836645,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 1500,
    "sourceCategory": "Clothing Shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "gaurav-gupta-couture-mumbai-kala-ghoda",
    "slug": "gaurav-gupta-couture-mumbai-kala-ghoda",
    "name": "Gaurav Gupta Couture - Mumbai, Kala Ghoda",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "opposite Bharat house",
    "phone": "096996 93434",
    "lat": 18.92232,
    "lng": 72.83457,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 87,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "asbaab-by-madiha-farooq",
    "slug": "asbaab-by-madiha-farooq",
    "name": "Asbaab by Madiha farooq",
    "area": "Vile Parle",
    "region": "western-mumbai",
    "address": "Pandit Jawaharlal Nehru Rd",
    "phone": "098199 54540",
    "lat": 19.09991,
    "lng": 72.844004,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 1900,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "Perfect place for wedding shopping ❤️ Love their collection!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "bmby-wear",
    "slug": "bmby-wear",
    "name": "Bmby Wear",
    "area": "Malad West",
    "region": "western-mumbai",
    "address": "Prabhu Plaza, Swami Vivekanand Rd, next to Natraj Market, Malad West, Mumbai 400064",
    "phone": "084339 60640",
    "lat": 19.187908,
    "lng": 72.846929,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 2500,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "Their service made our wedding shopping quick, smooth, and stress-free.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "3m-fashion-wedding-collection-bridal-wear-lehenga-choli-indo",
    "slug": "3m-fashion-wedding-collection-bridal-wear-lehenga-choli-indo",
    "name": "3M Fashion - Wedding Collection Bridal Wear Lehenga Choli Indo Western Chaniya Choli Pre Wedding Gown on hire on rent",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop No. 8, Vikram Apartments, New",
    "phone": "098339 89897",
    "lat": 19.07,
    "lng": 72.8729,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "gown",
      "indo-western",
      "sharara",
      "custom"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 541,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "manpasand-bridal",
    "slug": "manpasand-bridal",
    "name": "MANPASAND BRIDAL",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Dharod Terrace 9, B1 & B2, Dada Saheb Phalke Marg",
    "phone": "082919 42790",
    "lat": 19.03045,
    "lng": 72.84164,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 640,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "Amazing lehenga collection for all wedding functions at reasonable prices.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "feathership-design-couture-best-bridal-store-in-santacruz-mu",
    "slug": "feathership-design-couture-best-bridal-store-in-santacruz-mu",
    "name": "Feathership Design Couture: Best Bridal Store in Santacruz, Mumbai",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "3rd Floor, Le Magasin, Swami Vivekanand Rd, near Podar School",
    "phone": "070451 09911",
    "lat": 19.076517,
    "lng": 72.837937,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "designer"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 334,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": "... for anyone looking for classy and stylish wedding wear.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "roopkala-heritage",
    "slug": "roopkala-heritage",
    "name": "Roopkala Heritage",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "Le Magazine, Roopkala Heritage, 3/102/103, Swami Vivekanand Rd",
    "phone": "022 6865 6600",
    "lat": 19.07627,
    "lng": 72.83804,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 2200,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": "Highly recommend this store for affordable wedding outfits.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "shan-wedding-designer-clothes",
    "slug": "shan-wedding-designer-clothes",
    "name": "Shan Wedding & Designer Clothes",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "Under skywalk, Unit No.4/A, 1st Floor, Masrani Industrial Estate CST Road, Santacruz – Chembur Link Rd",
    "phone": "098201 58126",
    "lat": 19.07929,
    "lng": 72.84463,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "designer"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 711,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "chamee-and-palak",
    "slug": "chamee-and-palak",
    "name": "Chamee and Palak",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "103, ML SPACES, Dashrathlal Joshi Rd, opp. Jain temple, above bank of Baroda",
    "phone": "099307 82891",
    "lat": 19.030275,
    "lng": 72.841943,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 647,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": "Great experience for wedding shopping, highly recommend!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "shobhna-designer-wear-womens-anarkali-gowns-salwar-kameez-we",
    "slug": "shobhna-designer-wear-womens-anarkali-gowns-salwar-kameez-we",
    "name": "Shobhna Designer Wear - Womens Anarkali Gowns, Salwar Kameez, Wedding Wear, Gharara with kurta's, Casuals cottons n muslin",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "C/25, Elco Arcade,, Hill Road, Bandra West",
    "phone": "098336 90700",
    "lat": 19.05569,
    "lng": 72.83596,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion",
      "gown",
      "anarkali",
      "kurta",
      "salwar",
      "designer"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 267,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "lasa-wedding-gown",
    "slug": "lasa-wedding-gown",
    "name": "Lasa wedding gown",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "43, Hill Rd, opp. Elco Market",
    "phone": "098205 88827",
    "lat": 19.05499,
    "lng": 72.83596,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "gown"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 351,
    "sourceCategory": "Wedding store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "zarkash-bridals",
    "slug": "zarkash-bridals",
    "name": "Zarkash bridals",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "4th Marine St",
    "phone": "098191 83510",
    "lat": 18.943849,
    "lng": 72.827084,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 141,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "heritage-bridal-gown",
    "slug": "heritage-bridal-gown",
    "name": "Heritage Bridal Gown",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Maharashtra",
    "phone": "098334 78956",
    "lat": 19.0748,
    "lng": 72.8789,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "gown",
      "designer"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 466,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": "Best designer wedding gown in mumbai the designer is polite and attentive.",
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "wear-it-once-store",
    "slug": "wear-it-once-store",
    "name": "Wear It Once Store",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "1st Floor, Rahat Manzil, Dr Ambedkar Rd, opp. St. Elias High School",
    "phone": "077450 40057",
    "lat": 19.024258,
    "lng": 72.853035,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 607,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "aari",
    "slug": "aari",
    "name": "Aari",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Kunj vihar, D Joshi Marg, next to bank of baroda",
    "phone": "098200 17584",
    "lat": 19.029925,
    "lng": 72.841943,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 8600,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": "Amazing collection, especially for wedding wear.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "pernia-s-pop-up-studio-fort-mumbai",
    "slug": "pernia-s-pop-up-studio-fort-mumbai",
    "name": "Pernia's Pop-Up Studio, Fort, Mumbai",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Flora Fountain, Hutatma Chowk, 381, Ismail Building, Dr Dadabhai Naoroji Rd",
    "phone": "082913 59246",
    "lat": 18.935408,
    "lng": 72.833309,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 2200,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "Had a fantastic experience with Aarti for my wedding shopping at Pernias!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "seasons",
    "slug": "seasons",
    "name": "Seasons",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "175, Plaza Asiad Ground Floor Junction of S.V. Road, and, Santacruz Railway Station Rd",
    "phone": "022 6145 9999",
    "lat": 19.079048,
    "lng": 72.844963,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.1,
    "publicReviewCount": 4100,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "fashion-designer-studio-x-risa-by-rinkesh-and-sanchi",
    "slug": "fashion-designer-studio-x-risa-by-rinkesh-and-sanchi",
    "name": "Fashion Designer Studio x RISA BY RINKESH AND SANCHI",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "x RISA G-15, Fashion Designer Studio, Kothari Milestone, Swami Vivekanand Rd, next to Shanker Mandir",
    "phone": "090826 23584",
    "lat": 19.076023,
    "lng": 72.837937,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "designer"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 588,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "Perfect wedding shop .. high quality 👌 and timely delivery 👌",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "styleyug-bridal-wear-lehengas-sarees-salwar-suits-and-gowns",
    "slug": "styleyug-bridal-wear-lehengas-sarees-salwar-suits-and-gowns",
    "name": "Styleyug - Bridal Wear Lehengas, Sarees, Salwar Suits And Gowns Store In Santacruz",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "Shop No.5, Santacruz Railway Station Rd, below Bohri Masjid",
    "phone": "077384 60485",
    "lat": 19.078657,
    "lng": 72.844836,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "gown",
      "salwar"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 262,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": "Must visit if you looking for outfits this wedding season!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "jain-collection",
    "slug": "jain-collection",
    "name": "Jain Collection",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Hira Manek Pragati Enclave , Dadi Seth, 1st Agiary Ln",
    "phone": "091522 01151",
    "lat": 19.0398,
    "lng": 72.843616,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "custom",
      "groom"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 2900,
    "sourceCategory": "Wedding dress rental service",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "They provide wedding clothes on rent for bride and groom",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "manish-malhotra-flagship-bridal-store",
    "slug": "manish-malhotra-flagship-bridal-store",
    "name": "Manish Malhotra Flagship Bridal Store",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Showroom no 2/3/4/5 Vishnudham CHS, Corner of 14th Road, &, Linking Rd",
    "phone": "022 2605 0724",
    "lat": 19.07843,
    "lng": 72.83429,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.0,
    "publicReviewCount": 172,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "karleo",
    "slug": "karleo",
    "name": "Karleo",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "96, Ground Floor, Krishna Niwas, Senapati Bapat Marg",
    "phone": "074001 58311",
    "lat": 19.02061,
    "lng": 72.84326,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "gown"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 127,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": "Karleo made my wedding gown experience absolutely magical!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "novelty-exclusive-lehenga-store",
    "slug": "novelty-exclusive-lehenga-store",
    "name": "Novelty - Exclusive Lehenga Store",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Shop No. 72-73, Gandhi Market, King Circle East, Dr Babasaheb Ambedkar Rd",
    "phone": "098198 20930",
    "lat": 19.024258,
    "lng": 72.853035,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 33,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "gangore-bridal-studio-best-ethnic-wear-store-gown-shop-and-d",
    "slug": "gangore-bridal-studio-best-ethnic-wear-store-gown-shop-and-d",
    "name": "Gangore Bridal Studio - Best Ethnic Wear Store, Gown shop and Designer Lehenga Shop in Mumbai",
    "area": "Malad East",
    "region": "western-mumbai",
    "address": "B-1 & 2, off Rani Sati Road",
    "phone": "097699 85047",
    "lat": 19.183665,
    "lng": 72.855196,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "gown",
      "designer"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 242,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "Excellent place for bridal wedding shopping",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "brides-r-us",
    "slug": "brides-r-us",
    "name": "Brides R Us",
    "area": "Crawford Market",
    "region": "south-mumbai",
    "address": "Shop Number 4,280, Lokmanya Tilak Rd, opposite G.T.Hospital",
    "phone": "099206 35309",
    "lat": 18.9477,
    "lng": 72.83451,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 224,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "Good collection but very expensive",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "vivaaha",
    "slug": "vivaaha",
    "name": "Vivaaha",
    "area": "Malad West",
    "region": "western-mumbai",
    "address": "Shop no. 30, 1st Flr, Natraj Market, Swami Vivekanand Rd, Malad West, Mumbai 400064",
    "phone": "097698 47979",
    "lat": 19.187908,
    "lng": 72.846929,
    "categories": [
      "fashion",
      "markets"
    ],
    "tags": [
      "markets",
      "fashion"
    ],
    "publicRating": 4.2,
    "publicReviewCount": 562,
    "sourceCategory": "Outlet mall",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "Highly recommend coming here for all your wedding shopping",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "rajkumari-by-richa-haware",
    "slug": "rajkumari-by-richa-haware",
    "name": "Rajkumari by Richa Haware",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Navi Mumbai, Maharashtra",
    "phone": "022 2087 0200",
    "lat": 19.15145,
    "lng": 72.99954,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 429,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "Amazing collection, must visit for all type of wedding attire ✨",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "beautiful-bride",
    "slug": "beautiful-bride",
    "name": "Beautiful Bride",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Ahead of Mariam Dairy, Supreme Building, Sahar Church, Supreme Bldg, Ground floor, Road no 3",
    "phone": "098337 72257",
    "lat": 19.109807,
    "lng": 72.833437,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 105,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 6 pm",
    "reviewQuote": "Its a one stop for getting your wedding dream dress...",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "sony-bridals",
    "slug": "sony-bridals",
    "name": "Sony Bridals",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Shop No 8 , Ground Floor, 1, Atmaram Merchant Rd, near kabutar Khana",
    "phone": "098923 41344",
    "lat": 18.94961,
    "lng": 72.82794,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 1100,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": "The collection is awesome For bridal and siders for the wedding 🥰",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "tulsi-studio",
    "slug": "tulsi-studio",
    "metaTitle": "Tulsi Studio, Thane West: Reviews, Phone and Hours",
    "metaDescription": "Tulsi Studio is a bridal shop in Thane West rated 4.8/5 from about 12,000 public ratings. See its address, phone number and listed closing time.",
    "name": "Tulsi Studio",
    "area": "Thane",
    "region": "mumbai-region",
    "address": "Rutu Business Park, Service Road, Thane West",
    "phone": "099304 07588",
    "lat": 19.2103405,
    "lng": 72.9823647,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "designer"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 12000,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": "Hospitality is superb and the designer is top notch for bridal.",
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "khan-s-collection",
    "slug": "khan-s-collection",
    "name": "Khan`s Collection",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Floor Shop no.1, 61, Tauhid Mansion, Mohammed Ali Road, 2,3, Zakeria Masjid St",
    "phone": "090823 44733",
    "lat": 18.949435,
    "lng": 72.828243,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 60,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "ayra-bridal-couture",
    "slug": "ayra-bridal-couture",
    "name": "Ayra Bridal Couture",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "First Floor, Poddar Building, Swami Vivekanand Rd, opp. Asha Parekh Hospital",
    "phone": "099870 07909",
    "lat": 19.076023,
    "lng": 72.837443,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "designer"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 357,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "christian-heritage",
    "slug": "christian-heritage",
    "name": "Christian Heritage",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Maharashtra",
    "phone": "098334 78956",
    "lat": 19.0844,
    "lng": 72.8765,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 51,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "ghazali-bridals",
    "slug": "ghazali-bridals",
    "name": "Ghazali bridals",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Yasmin tower, sane guruji marg, ghas gali, Agripada",
    "phone": "091369 23105",
    "lat": 18.949085,
    "lng": 72.828243,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 43,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "pernia-s-pop-up-studio-linking-road-santacruz-west",
    "slug": "pernia-s-pop-up-studio-linking-road-santacruz-west",
    "name": "Pernia's Pop-up Studio, Linking Road, Santacruz West",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "CTS No. G-136, Junction of Vallabhbhai Patel Road (Linking Road), and JK Mehta Rd",
    "phone": "091521 00964",
    "lat": 19.078657,
    "lng": 72.844424,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 1600,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": "I had the best experience shopping for my wedding outfits here!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "7aatrang",
    "slug": "7aatrang",
    "name": "7aatrang",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop no 6, new nagri building, 2nd Hasnabad Ln",
    "phone": "093266 44537",
    "lat": 19.054979,
    "lng": 72.84022,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 33,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "The collection is very nice but its expensive",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "white-maison-de-couture",
    "slug": "white-maison-de-couture",
    "name": "White Maison de Couture",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop No. 1, Sukhmani Apartment, 10th Rd",
    "phone": null,
    "lat": 19.073312,
    "lng": 72.836732,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "designer"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 60,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "adrian-paul-house-of-bridal",
    "slug": "adrian-paul-house-of-bridal",
    "name": "Adrian Paul - House of Bridal",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "Chuim Village Rd, opp Ahmed chicken shop, Khar",
    "phone": "098196 62924",
    "lat": 19.073568,
    "lng": 72.826034,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "gown"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 77,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": "I had a great experience shopping for my wedding gown from here!",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "q-s-bridal",
    "slug": "q-s-bridal",
    "name": "Q's bridal",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "B-11, Ground Floor, Aidun Building, Plot 12, opp. David & Company",
    "phone": "098336 02168",
    "lat": 19.0724,
    "lng": 72.8753,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 93,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 6:30 pm",
    "reviewQuote": "I found my perfect wedding dress here.",
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "jajobaa",
    "slug": "jajobaa",
    "name": "Jajobaa",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "Petit Hall, 1-A, Nepean Sea Rd",
    "phone": "098206 33367",
    "lat": 18.959058,
    "lng": 72.803524,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 138,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "janamaakshar",
    "slug": "janamaakshar",
    "name": "Janamaakshar",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Mumbai",
    "phone": "073733 53573",
    "lat": 19.0772,
    "lng": 72.8729,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 377,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": "Must shop here for any wedding functions.",
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "raj-gharana",
    "slug": "raj-gharana",
    "name": "Raj Gharana",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "2nd Floor, Jagdale Avesa, 201, Pokharan Rd No. 2",
    "phone": "077180 61966",
    "lat": 19.068241,
    "lng": 72.840041,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 870,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": "Amazing collection, did all my wedding shopping from here.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "vaibhavlaxmi-designer-saree-dresses",
    "slug": "vaibhavlaxmi-designer-saree-dresses",
    "name": "VaibhavLaxmi Designer Saree & Dresses",
    "area": "Govandi",
    "region": "eastern-mumbai",
    "address": "Shop No. 2, Rajaput, Kori Dnyati Mahal, Govandi Station Rd",
    "phone": "092209 80780",
    "lat": 19.048351,
    "lng": 72.918121,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree",
      "designer"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 56,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "aliishadliima-the-bridal-studio",
    "slug": "aliishadliima-the-bridal-studio",
    "name": "Aliishadliima - The Bridal Studio",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "702, Movie Time Cinema, Ramchandra Ln",
    "phone": "098198 19027",
    "lat": 19.189097,
    "lng": 72.836759,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 77,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": "... me so well, and I received many compliments at the wedding.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "the-wedding-knot",
    "slug": "the-wedding-knot",
    "name": "The Wedding Knot",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Shop no 3, Mukund Mansion, CP Tank Cir, near Chandaramji high school",
    "phone": "097734 09641",
    "lat": 18.94891,
    "lng": 72.82794,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "custom"
    ],
    "publicRating": 4.1,
    "publicReviewCount": 51,
    "sourceCategory": "Fashion designer",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "mehr-by-pretty",
    "slug": "mehr-by-pretty",
    "name": "Mehr by Pretty",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "142, Waterfield Road",
    "phone": "093729 10351",
    "lat": 19.059348,
    "lng": 72.83416,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 14,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "popin-kandivali",
    "slug": "popin-kandivali",
    "name": "POPIN - KANDIVALI",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "2nd floor, Super Shopping Complex, 6/B, Bajaj Cross Road, near Ghare Jewellers",
    "phone": "089765 56699",
    "lat": 19.205276,
    "lng": 72.850708,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 3200,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "queenie-bridal-shoppe",
    "slug": "queenie-bridal-shoppe",
    "name": "Queenie Bridal Shoppe",
    "area": "Crawford Market",
    "region": "south-mumbai",
    "address": "280, Ramachandra Building, No.5, near Crawford Market, L.T. Marg, opp. GT Hospital",
    "phone": "098208 55989",
    "lat": 18.947175,
    "lng": 72.834813,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.0,
    "publicReviewCount": 69,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 7:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "brides-laaces",
    "slug": "brides-laaces",
    "name": "Brides & Laaces",
    "area": "Crawford Market",
    "region": "south-mumbai",
    "address": "Shop No 2, 274, Carmellos House, Lokmanya Tilak Rd, opp. G. T. Hospital",
    "phone": "022 2208 8811",
    "lat": 18.947175,
    "lng": 72.834207,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 57,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "Worth visit place for wedding shopping",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "payal-singhal",
    "slug": "payal-singhal",
    "name": "Payal Singhal",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "Shop No.3, Raj Mahal, Altamount Rd",
    "phone": "090821 12095",
    "lat": 18.96473,
    "lng": 72.80786,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 94,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "tajore",
    "slug": "tajore",
    "name": "Tajore",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "K3, Ground Floor Old Sonal Industrial Estate, New Link Rd, opp. Bikaji Sweet House",
    "phone": "090762 22206",
    "lat": 19.1176,
    "lng": 72.83397,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 167,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": "I felt like a modern royal bride must visit for every wedding shopper.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "forever-pretty",
    "slug": "forever-pretty",
    "name": "Forever Pretty",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Navi Mumbai, Maharashtra",
    "phone": "098197 34541",
    "lat": 19.15075,
    "lng": 72.99954,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 1200,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "natraj-market",
    "slug": "natraj-market",
    "name": "NATRAJ MARKET",
    "area": "Malad West",
    "region": "western-mumbai",
    "address": "Shop No 01, opp. Kasturba Talkies, near Natraj Market, Malad West, Mumbai 400064",
    "phone": "082917 76824",
    "lat": 19.187908,
    "lng": 72.846929,
    "categories": [
      "markets"
    ],
    "tags": [
      "markets",
      "lehenga"
    ],
    "publicRating": 4.2,
    "publicReviewCount": 8700,
    "sourceCategory": "Market",
    "openingHoursNote": "Open 24 hours",
    "reviewQuote": "Good place for wedding shopping lehenga starts from rs 1500",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "eliperi-fashion-india-pvt-ltd",
    "slug": "eliperi-fashion-india-pvt-ltd",
    "name": "Eliperi Fashion (India) Pvt. Ltd.",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Shop No.24/25A, opp. Adani Western Heights",
    "phone": "091376 62911",
    "lat": 19.117075,
    "lng": 72.834273,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 399,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": "Shop has good, fabulous materials and superb quality dresses",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "kulswamini-paithani",
    "slug": "kulswamini-paithani",
    "name": "Kulswamini Paithani",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Shop No 2 Ground Floor, Kulswamini Paithani, Jivan Prakash, Senapati Bapat Marg, opp. Matunga Road Railway Station",
    "phone": "077009 94656",
    "lat": 19.02975,
    "lng": 72.84164,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 111,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "retail-mills-cloth-stores",
    "slug": "retail-mills-cloth-stores",
    "name": "Retail Mills Cloth Stores",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "1, Ram Niwas Bldg, Jerbai Wadia Road, Hindamata Flyover",
    "phone": "093219 85124",
    "lat": 19.029925,
    "lng": 72.841337,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.2,
    "publicReviewCount": 791,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "fantasy-collections",
    "slug": "fantasy-collections",
    "name": "Fantasy Collections",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop No. 5, Twin Tower, 2nd Cross Rd",
    "phone": "074004 63634",
    "lat": 18.954525,
    "lng": 72.838772,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 129,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": "Open · Closes 10:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "veera",
    "slug": "veera",
    "name": "VEERA",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "SIGMA 2 ESTATE, Sayani Rd",
    "phone": null,
    "lat": 18.99603,
    "lng": 72.83028,
    "categories": [
      "fashion",
      "markets"
    ],
    "tags": [
      "markets",
      "fashion",
      "kurta"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 248,
    "sourceCategory": "Shopping mall",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": "They have best collection in kurtas to wedding",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "tirumala-shopping-centre",
    "slug": "tirumala-shopping-centre",
    "name": "Tirumala Shopping Centre",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Adani Western Height, JP Rd",
    "phone": "098194 89453",
    "lat": 19.117075,
    "lng": 72.833667,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.1,
    "publicReviewCount": 5200,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": "Clothes are expensive but the quality and design are amazing.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "bombaim",
    "slug": "bombaim",
    "name": "Bombaim",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "off Forbes Street",
    "phone": "098756 05414",
    "lat": 18.921795,
    "lng": 72.834873,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 46,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "house-of-masaba-palladium-mall",
    "slug": "house-of-masaba-palladium-mall",
    "name": "House of Masaba - Palladium Mall",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "14B, 41&47, Phoenix Palladium Mall, S-41, 2nd Floor Block No.34, Senapati Bapat Marg",
    "phone": "098674 12760",
    "lat": 19.0,
    "lng": 72.82831,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 46,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "aashni-co",
    "slug": "aashni-co",
    "name": "Aashni + Co",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Ador House, 6, K Dubash Marg",
    "phone": "091521 25954",
    "lat": 18.926433,
    "lng": 72.833799,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 224,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": "The best luxury fashion boutique for designer Indian wear.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "aza-fashions-altamount-road-mumbai",
    "slug": "aza-fashions-altamount-road-mumbai",
    "name": "Aza Fashions, Altamount Road, Mumbai.",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "21, Prithvi Apartment African Consulate, Altamount Rd, opp. South",
    "phone": "022 2353 0212",
    "lat": 18.96403,
    "lng": 72.80786,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 824,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "riyaz-gangji-libas-designer-clothes-shworoon-in-mumbai",
    "slug": "riyaz-gangji-libas-designer-clothes-shworoon-in-mumbai",
    "name": "RIYAZ GANGJI LIBAS - Designer Clothes Shworoon in Mumbai",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "2, Sukh Shanti Building, 19, Dr Gopalrao Deshmukh Marg",
    "phone": "098690 54756",
    "lat": 18.95851,
    "lng": 72.80337,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 126,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "mulmul-mumbai-lower-parel",
    "slug": "mulmul-mumbai-lower-parel",
    "name": "Mulmul - Mumbai Lower Parel",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Unit No.4, Ground Floor, Prathmesh Towers, Raghuvanshi Mills Compound, Senapati Bapat Marg",
    "phone": "081301 03516",
    "lat": 18.999868,
    "lng": 72.828584,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 214,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "sandhya-shah-designer-clothing-store",
    "slug": "sandhya-shah-designer-clothing-store",
    "name": "Sandhya Shah Designer clothing store",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "471/A, Bhanu Kunj, Ground Floor, Adenwala Road, Kings Cir, next to banana leaf",
    "phone": "081698 74540",
    "lat": 19.022487,
    "lng": 72.854367,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 370,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "nishly-fashion-house",
    "slug": "nishly-fashion-house",
    "name": "Nishly Fashion House",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Plot no. 27",
    "phone": "080806 42642",
    "lat": 19.067065,
    "lng": 72.922759,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 323,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "mogra-mumbai",
    "slug": "mogra-mumbai",
    "name": "Mogra Mumbai",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Senapati Bapat Marg",
    "phone": "085918 74284",
    "lat": 19.01991,
    "lng": 72.84326,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 3.6,
    "publicReviewCount": 58,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 9:45 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "status-india-fashion",
    "slug": "status-india-fashion",
    "name": "Status India Fashion",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "3rd floor, 2, Sigma Estate, 1028, Sayani Rd",
    "phone": "022 2430 7294",
    "lat": 18.99568,
    "lng": 72.83063,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion",
      "accessories"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 37,
    "sourceCategory": "Clothing Accessories Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "ayesha-designer-studio",
    "slug": "ayesha-designer-studio",
    "name": "Ayesha Designer Studio",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Shop no 04, Ahmed Manzil, 132, ME Sarang Marg, opp. Ambika Jewellers, near Bismillah Hotel",
    "phone": "084510 84580",
    "lat": 18.949085,
    "lng": 72.827637,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion",
      "designer"
    ],
    "publicRating": 4.8,
    "publicReviewCount": 221,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "nikhaar-creations",
    "slug": "nikhaar-creations",
    "name": "Nikhaar Creations",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "1, Joswil Apartments, 14th Rd",
    "phone": "098693 05108",
    "lat": 19.06516,
    "lng": 72.832555,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "custom",
      "tailoring"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 218,
    "sourceCategory": "Tailor",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "ritu-kumar",
    "slug": "ritu-kumar",
    "name": "Ritu Kumar",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "3rd floor, SN T 1, Senapati Bapat Marg, near Phoenix Mills Compound",
    "phone": "022 6666 9901",
    "lat": 18.999572,
    "lng": 72.828651,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 3.5,
    "publicReviewCount": 13,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "le-mill",
    "slug": "le-mill",
    "name": "Le Mill",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "1st Floor, Pheroze Building, Chhatrapati Shivaji Maharaj Marg",
    "phone": "085919 07690",
    "lat": 18.924319,
    "lng": 72.83314,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 69,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "indian-art-ethnic-wear",
    "slug": "indian-art-ethnic-wear",
    "name": "Indian Art Ethnic Wear",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop no 5, Makwabi Bldg 3, opp. Tilak Bhavan",
    "phone": "096645 55878",
    "lat": 19.082,
    "lng": 72.8825,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 31,
    "sourceCategory": "Men's clothing store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": "Good quality with good collection and good price.",
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "sds-satyam-designer-studio",
    "slug": "sds-satyam-designer-studio",
    "name": "SDS SATYAM DESIGNER STUDIO",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "8,9,13,14, Mahatma Gandhi Market Gate 6, Dr Babasaheb Ambedkar Road, next to Kings Circle",
    "phone": "076662 77004",
    "lat": 19.030275,
    "lng": 72.841337,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 96,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "insha-s-fashion-hub",
    "slug": "insha-s-fashion-hub",
    "name": "Insha's Fashion Hub",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Building Plot no 22, 24 Samant, Shop no-3, City Arcade, Samantbhai Nanji Marg",
    "phone": "098336 80923",
    "lat": 19.076,
    "lng": 72.8837,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 58,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "deepika-arora",
    "slug": "deepika-arora",
    "name": "Deepika Arora",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "1st Floor, Raghuvanshi Mills Compound, Unit Block 12, Senapati Bapat Marg",
    "phone": "098200 00541",
    "lat": 18.999335,
    "lng": 72.828462,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 26,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "stylein-studio",
    "slug": "stylein-studio",
    "name": "Stylein Studio",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Patel Building, 66, New Kazi St",
    "phone": "070456 68746",
    "lat": 18.955392,
    "lng": 72.831102,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 354,
    "sourceCategory": "Men's clothing store",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "aisha-rao-kala-ghoda-mumbai",
    "slug": "aisha-rao-kala-ghoda-mumbai",
    "name": "Aisha Rao, Kala Ghoda, Mumbai",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "06, 14/18, Yashwant Chambers, Military Square Lane",
    "phone": "090042 75094",
    "lat": 18.921795,
    "lng": 72.834267,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 25,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "arha-world-designer-studio",
    "slug": "arha-world-designer-studio",
    "name": "ARHA world - Designer Studio",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "Mansarovar, 5, Swami Vivekanand Rd, opp. standard charted bank",
    "phone": "098205 43501",
    "lat": 19.07627,
    "lng": 72.83734,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 158,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 7:30 pm",
    "reviewQuote": "The best place for the most gorgeous designer Indian wear.",
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "fuel-the-fashion-store",
    "slug": "fuel-the-fashion-store",
    "name": "Fuel The Fashion Store",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "No. 539, Ground Floor, Chowpatty View Building, Sandhurst Bridge Road, opposite Sukh Sagar",
    "phone": "093212 65741",
    "lat": 18.95781,
    "lng": 72.80337,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion",
      "designer"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 395,
    "sourceCategory": "Boutique",
    "openingHoursNote": "Open · Closes 7:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "kalki-flagship-store-santacruz",
    "slug": "kalki-flagship-store-santacruz",
    "name": "KALKI Flagship Store Santacruz",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "Prime Plaza, 101, Swami Vivekanand Rd",
    "phone": "022 4890 0247",
    "lat": 19.076517,
    "lng": 72.837443,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.5,
    "publicReviewCount": 6200,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 9 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "desi-india",
    "slug": "desi-india",
    "name": "Desi India",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Mumbai, Maharashtra",
    "phone": "089288 66110",
    "lat": 19.0832,
    "lng": 72.8801,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 23,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "mitesh-lodha",
    "slug": "mitesh-lodha",
    "name": "MITESH LODHA",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "G6, Vasan Udyog Bhavan, Senapati Bapat Marg, opp. Phoenix Mall",
    "phone": "098330 00027",
    "lat": 18.999335,
    "lng": 72.828158,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 44,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "ginza-room",
    "slug": "ginza-room",
    "name": "GINZA ROOM",
    "area": "Worli",
    "region": "central-mumbai",
    "address": "Shop no. 7, Kakad Estate, Dr RG Thadani Marg, opposite HP Petrol pump",
    "phone": "098924 59305",
    "lat": 19.011739,
    "lng": 72.817871,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 16,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "jaypore-store-hsp-mumbai",
    "slug": "jaypore-store-hsp-mumbai",
    "name": "Jaypore Store, HSP Mumbai",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Unit No G 21,22,23 and 24, Phoenix Palladium, Senapati Bapat Marg",
    "phone": "022 6808 6809",
    "lat": 18.999572,
    "lng": 72.827969,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 33,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "ziaaz-designs",
    "slug": "ziaaz-designs",
    "name": "Ziaaz Designs",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Bawla building, attar gulli, near Bismillah hotel, Mohammed Ali Road",
    "phone": "092233 93399",
    "lat": 18.949435,
    "lng": 72.827637,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 3.0,
    "publicReviewCount": 77,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 10:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "pravi-collection",
    "slug": "pravi-collection",
    "name": "Pravi Collection",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "silk saree, Laxmi Chawl, Kumbharwada Rd",
    "phone": "096881 91527",
    "lat": 18.960782,
    "lng": 72.828155,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 16,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 10:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "krish-sanghvi",
    "slug": "krish-sanghvi",
    "name": "Krish Sanghvi",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Shop no.15, Ground, Sun Mill Compound, opposite Phoenix Mall",
    "phone": "099678 57257",
    "lat": 18.99533,
    "lng": 72.83028,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 7,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "simran",
    "slug": "simran",
    "name": "Simran",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Shop No 4-5, Waman Hari Pethe Building, Ranade Rd",
    "phone": "080808 00404",
    "lat": 19.019372,
    "lng": 72.842709,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 208,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "hs-sara-fashion-boutique",
    "slug": "hs-sara-fashion-boutique",
    "name": "HS SARA Fashion Boutique",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop No 7, Build 01, Ground Floor, Lady Ratan Complex, Dainik Shivner Marg",
    "phone": null,
    "lat": 18.996905,
    "lng": 72.822349,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion",
      "designer"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 4,
    "sourceCategory": "Boutique",
    "openingHoursNote": "Open 24 hours",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "lp-designer-studio",
    "slug": "lp-designer-studio",
    "name": "Lp designer studio",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop no 247, 6th lane",
    "phone": "097687 57955",
    "lat": 18.964363,
    "lng": 72.826656,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion",
      "designer"
    ],
    "publicRating": 4.9,
    "publicReviewCount": 120,
    "sourceCategory": "Clothing store",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "rareism-senapati-bapat-marg",
    "slug": "rareism-senapati-bapat-marg",
    "name": "Rareism, Senapati Bapat Marg",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Palladium Mall, LGF 17, Senapati Bapat Marg",
    "phone": "080660 85236",
    "lat": 18.999868,
    "lng": 72.828036,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.7,
    "publicReviewCount": 233,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 9:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "kunal-rawal",
    "slug": "kunal-rawal",
    "name": "Kunal Rawal",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Building Bhadekaru CPS Ltd, 1st Floor, Forbes St",
    "phone": "097690 01537",
    "lat": 18.928266,
    "lng": 72.832847,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "custom"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 21,
    "sourceCategory": "Fashion designer",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "label-bhavik",
    "slug": "label-bhavik",
    "name": "Label Bhavik",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Giriraj Residency, S14C1, Sardar Vallabhbhai Patel Rd, near Airtel Gallery",
    "phone": "094492 20786",
    "lat": 19.174655,
    "lng": 72.958887,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 26,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "label-ritu-kumar",
    "slug": "label-ritu-kumar",
    "name": "Label Ritu Kumar",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Phoenix Mills Compound, Unit No. T 5A6, Third Floor, Phoenix Palladium",
    "phone": "022 4964 6569",
    "lat": 18.99568,
    "lng": 72.82993,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 3.7,
    "publicReviewCount": 73,
    "sourceCategory": "Women's clothing store",
    "openingHoursNote": "Open · Closes 10 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "tausha-design-s",
    "slug": "tausha-design-s",
    "name": "Tausha design's",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop no. 6, Sant Kutir Building, 24th Road, Linking Rd, near vijay sales",
    "phone": "022 7966 0370",
    "lat": 19.07773,
    "lng": 72.83429,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": 4.6,
    "publicReviewCount": 81,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": "Open · Closes 8:30 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "jade-by-monica-and-karishma",
    "slug": "jade-by-monica-and-karishma",
    "name": "JADE by Monica and Karishma",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Mumbai, Maharashtra",
    "phone": "098331 15000",
    "lat": 19.0724,
    "lng": 72.8729,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "custom"
    ],
    "publicRating": 4.4,
    "publicReviewCount": 91,
    "sourceCategory": "Fashion designer",
    "openingHoursNote": "Open · Closes 8 pm",
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "tribhovandas-bhimji-zaveri-tbz-the-original",
    "slug": "tribhovandas-bhimji-zaveri-tbz-the-original",
    "name": "Tribhovandas Bhimji Zaveri (TBZ) - The Original",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "241, 243 Sheikh Memon St, near Mangaldas Market, Zaveri Bazaar, Kalbadevi, Mumbai 400002",
    "phone": null,
    "lat": 18.9542,
    "lng": 72.8282,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "kewalram-ghanshamdas-popley-jewellers",
    "slug": "kewalram-ghanshamdas-popley-jewellers",
    "name": "Kewalram Ghanshamdas Popley Jewellers",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "82-84 Zaveri Bazar, Opposite Mumbadevi Temple, Kalbadevi Road, Mumbai 400002",
    "phone": null,
    "lat": 18.948431,
    "lng": 72.828853,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": 4.1,
    "publicReviewCount": 23,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "waman-hari-pethe-jewellers-girgaon",
    "slug": "waman-hari-pethe-jewellers-girgaon",
    "name": "Waman Hari Pethe Jewellers, Girgaon",
    "area": "Girgaon",
    "region": "south-mumbai",
    "address": "Pethe Building, First Floor, J.S.S. Road, Girgaon, Mumbai 400004",
    "phone": "93214 08989",
    "lat": 18.965968,
    "lng": 72.823856,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "manubhai-jewellers",
    "slug": "manubhai-jewellers",
    "name": "Manubhai Jewellers",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Lokmanya Tilak Rd, Mini Zaveri Bazaar, Mhatre Wadi, Borivali West, Mumbai 400092",
    "phone": "88281 00222",
    "lat": 19.2331,
    "lng": 72.8615,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "p-n-gadgil-sons-prabhadevi",
    "slug": "p-n-gadgil-sons-prabhadevi",
    "name": "P N Gadgil & Sons, Prabhadevi",
    "area": "Prabhadevi",
    "region": "central-mumbai",
    "address": "1-2, Sanskruti Building, Opp. Rachana Sansad, Shankar Ghanekar Road, Prabhadevi, Mumbai 400025",
    "phone": null,
    "lat": 19.0116,
    "lng": 72.8368,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "sabyasachi-kala-ghoda",
    "slug": "sabyasachi-kala-ghoda",
    "name": "Sabyasachi, Fort",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "ICP Fort Heritage, Veer Nariman Road, off Horniman Circle, Mumbai 400001",
    "phone": null,
    "lat": 18.9322,
    "lng": 72.8347,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "pernia-s-pop-up-studio-juhu",
    "slug": "pernia-s-pop-up-studio-juhu",
    "name": "Pernia's Pop-Up Studio, Juhu",
    "area": "Juhu",
    "region": "western-mumbai",
    "address": "30B, High Tide, Juhu Tara Rd, Juhu, Mumbai 400049",
    "phone": "91360 91163",
    "lat": 19.087569,
    "lng": 72.827304,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "kimaya-juhu",
    "slug": "kimaya-juhu",
    "name": "Kimaya, Juhu",
    "area": "Juhu",
    "region": "western-mumbai",
    "address": "B-2, Asha Colony, Opp. Hotel Sea Princess, Juhu Tara Road, Juhu, Mumbai 400049",
    "phone": null,
    "lat": 19.087569,
    "lng": 72.827304,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level"
  },
  {
    "id": "dmode",
    "slug": "dmode",
    "name": "DMODE",
    "area": "Mahim",
    "region": "central-mumbai",
    "address": "84 Kakad Udyog Bhavan, Off Lady Jamshedji Rd, BN Bhavan, Mahim, Mumbai 400016",
    "phone": null,
    "lat": 19.0362,
    "lng": 72.8445,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 5.0,
    "publicReviewCount": 20,
    "sourceCategory": "Men's clothing store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "benzer-for-men",
    "slug": "benzer-for-men",
    "name": "Benzer for Men",
    "area": "Breach Candy",
    "region": "south-mumbai",
    "address": "49, Bhulabhai Desai Marg, Breach Candy, Cumballa Hill, Mumbai 400026",
    "phone": null,
    "lat": 18.9593,
    "lng": 72.8081,
    "categories": [
      "fashion"
    ],
    "tags": [
      "fashion"
    ],
    "publicRating": 4.3,
    "publicReviewCount": 1600,
    "sourceCategory": "Men's clothing store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level"
  },
  {
    "id": "manyavar-and-mohey-sv-road-borivali",
    "slug": "manyavar-and-mohey-sv-road-borivali",
    "name": "Manyavar and Mohey - SV Road - Borivali",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Shop No. 4, Ground Floor, Aura Biplex, S.V. Road, Borivali West, Mumbai, Maharashtra 400092",
    "phone": "9892913329",
    "lat": 19.241024,
    "lng": 72.847098,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "groom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.manyavar.com/en-in/store-india/maharashtra/mumbai/manyavar-and-mohey-sv-road-borivali-VFPLNPBV",
    "addedOn": "2026-12-01"
  },
  {
    "id": "dhaaga",
    "slug": "dhaaga",
    "name": "Dhaaga",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "A/401, Mahavideh Co-operative Housing Society, Chandavarkar Cross Road 1, Roshan Nagar, Borivali West, Mumbai, 400092",
    "phone": null,
    "lat": 19.241324,
    "lng": 72.847298,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "gown",
      "saree",
      "indo-western",
      "anarkali",
      "custom",
      "tailoring"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/dhaaga--e86836",
    "addedOn": "2026-12-01"
  },
  {
    "id": "shubh-wedding-collection",
    "slug": "shubh-wedding-collection",
    "name": "Shubh Wedding Collection",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "10, Akshata Avenue, Holy Cross Road, IC Colony, Borivali West 400092, Mumbai",
    "phone": null,
    "lat": 19.241624,
    "lng": 72.847498,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "sharara",
      "gown"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/shubh-wedding-collection--e104126",
    "addedOn": "2026-12-01"
  },
  {
    "id": "niki-jewels",
    "slug": "niki-jewels",
    "name": "Niki Jewels",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "5/6, Om Rishikesh, Haridas Nagar, Shimpoli Road, Borivali West, 400092, Mumbai",
    "phone": null,
    "lat": 19.241924,
    "lng": 72.847698,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/niki-jewels--e131312",
    "addedOn": "2026-12-01"
  },
  {
    "id": "waman-hari-pethe-sons-borivali-west",
    "slug": "waman-hari-pethe-sons-borivali-west",
    "name": "Waman Hari Pethe Sons, Borivali West",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Jeevan Mandir, Shimpoli Road, Borivali West, Mumbai 400092",
    "phone": null,
    "lat": 19.242224,
    "lng": 72.847898,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/waman-hari-pethe-sons-borivali-west--e97514",
    "addedOn": "2026-12-01"
  },
  {
    "id": "sunita-gupta-jewellery",
    "slug": "sunita-gupta-jewellery",
    "name": "Sunita Gupta Jewellery",
    "area": "Juhu",
    "region": "western-mumbai",
    "address": "12, Third Floor, Rain Basera, 1st Gulmohar Cross Road, JVPD, Juhu 400049, Mumbai",
    "phone": null,
    "lat": 19.107021,
    "lng": 72.827528,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/sunita-gupta-jewellery--e131290",
    "addedOn": "2026-12-01"
  },
  {
    "id": "chheda-jewellers",
    "slug": "chheda-jewellers",
    "name": "Chheda Jewellers",
    "area": "Vile Parle",
    "region": "western-mumbai",
    "address": "28/B, Shyam Kamal, Monghibhai Road, Vile Parle East, Mumbai 400057",
    "phone": null,
    "lat": 19.102846,
    "lng": 72.849798,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "kundan",
      "polki",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/chheda-jewellers--e50727",
    "addedOn": "2026-12-01"
  },
  {
    "id": "anita-dongre-khar-flagship-store",
    "slug": "anita-dongre-khar-flagship-store",
    "name": "Anita Dongre Khar Flagship Store",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "Ground Floor, Everest Classic Building, Linking Rd, Khar West, Mumbai, Maharashtra 400052",
    "phone": null,
    "lat": 19.065413,
    "lng": 72.834333,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal",
      "groom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://anitadongre.com/anita-dongre-khar-flagship-store.html",
    "addedOn": "2026-12-01"
  },
  {
    "id": "arpita-mehta",
    "slug": "arpita-mehta",
    "name": "Arpita Mehta",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "Rajgir Apartment, Road no 8., Khar West, Mumbai 400052",
    "phone": "+91 75066 33202",
    "lat": 19.065801,
    "lng": 72.834432,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-01"
  },
  {
    "id": "mubarak-baug-by-abu-jani-sandeep-khosla",
    "slug": "mubarak-baug-by-abu-jani-sandeep-khosla",
    "name": "Mubarak Baug by Abu Jani Sandeep Khosla",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Framjee Cawasjee Institute, Opposite Metro Cinema, Dhobitalao, Marine Lines, Pathak Wadi, Sonapur, Kalbadevi, Mumbai 400002",
    "phone": "+91 91670 44177",
    "lat": 18.953221,
    "lng": 72.832372,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-01"
  },
  {
    "id": "pushkar-bridal",
    "slug": "pushkar-bridal",
    "name": "Pushkar Bridal",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Units 1 & 2, Shroff Tower, Sodawala Lane corner, Borivali West, Mumbai 400092",
    "phone": null,
    "lat": 19.242524,
    "lng": 72.848098,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "gown",
      "anarkali"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/pushkar-bridal--e72822",
    "addedOn": "2026-12-04"
  },
  {
    "id": "elle-bridal-creations",
    "slug": "elle-bridal-creations",
    "name": "Elle Bridal Creations",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Divine Crest, Shop 3, Opp Silver Coin Restaurant, I.C. Colony, Borivali West, Mumbai 400103",
    "phone": null,
    "lat": 19.241326,
    "lng": 72.849813,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "gown",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/elle-bridal-creations--e54543",
    "addedOn": "2026-12-04"
  },
  {
    "id": "sagarcouture",
    "slug": "sagarcouture",
    "name": "SagarCouture",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "Sagar, 1st Floor, Jai Mahal, Linking Road, Khar W, Mumbai 400052",
    "phone": null,
    "lat": 19.065655,
    "lng": 72.834678,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "indo-western",
      "sharara",
      "gown",
      "anarkali"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/sagarcouture--e47578",
    "addedOn": "2026-12-04"
  },
  {
    "id": "jet-gems",
    "slug": "jet-gems",
    "name": "Jet Gems",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Unit 2, No. 36 Turner Road, Bandra West, Mumbai 400050",
    "phone": null,
    "lat": 19.059476,
    "lng": 72.836869,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/jet-gems--e354589",
    "addedOn": "2026-12-04"
  },
  {
    "id": "golecha-jewels",
    "slug": "golecha-jewels",
    "name": "Golecha Jewels",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop 4, 65, Sankalp Building, Turner Rd, Bandra West, Mumbai 400050",
    "phone": null,
    "lat": 19.059464,
    "lng": 72.831819,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/golecha-jewels--e6935",
    "addedOn": "2026-12-04"
  },
  {
    "id": "jaipur-jewels",
    "slug": "jaipur-jewels",
    "name": "Jaipur Jewels",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "G-1, Swapnalok, 47, Nepean Sea Road, Mumbai 400036",
    "phone": null,
    "lat": 18.959358,
    "lng": 72.803724,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "jadau",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/jaipur-jewels--e40407",
    "addedOn": "2026-12-04"
  },
  {
    "id": "only-paithani",
    "slug": "only-paithani",
    "name": "Only Paithani",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "509, 6th Floor, Ecstasy, City of Joy Business Park, J.S.D Marg, Mulund West, Mumbai 400080",
    "phone": null,
    "lat": 19.175206,
    "lng": 72.951211,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/only-paithani--e46916",
    "addedOn": "2026-12-04"
  },
  {
    "id": "manoranjan-sarees",
    "slug": "manoranjan-sarees",
    "name": "Manoranjan Sarees",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "Pachrasta, Purushottam Kheraj Rd, Mulund, Mumbai 400080",
    "phone": null,
    "lat": 19.168927,
    "lng": 72.945461,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree",
      "lehenga",
      "gown",
      "indo-western"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/manoranjan-sarees--e48185",
    "addedOn": "2026-12-04"
  },
  {
    "id": "textures-design-studio",
    "slug": "textures-design-studio",
    "name": "Textures Design Studio",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "35, Vallab Society, 90 Feet Road, Ghatkopar East, Mumbai 400075",
    "phone": null,
    "lat": 19.085871,
    "lng": 72.916312,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "indo-western",
      "gown"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/textures-design-studio--e53127",
    "addedOn": "2026-12-04"
  },
  {
    "id": "ghatkopar-cloth-stores",
    "slug": "ghatkopar-cloth-stores",
    "name": "Ghatkopar Cloth Stores",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "A-25, Gayatri Dham, MG Road, Ghatkopar East, Mumbai 400077",
    "phone": null,
    "lat": 19.080247,
    "lng": 72.906818,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "gown"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/ghatkopar-cloth-stores--e46995",
    "addedOn": "2026-12-04"
  },
  {
    "id": "lehjaa-ethnic-house",
    "slug": "lehjaa-ethnic-house",
    "name": "Lehjaa Ethnic House",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "C/201, Vishwavilla Apartments, Ram Chandra Lane, SV Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.188954,
    "lng": 72.840124,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/lehjaa-ethnic-house--e131304",
    "addedOn": "2026-12-07"
  },
  {
    "id": "mamta-creation",
    "slug": "mamta-creation",
    "name": "Mamta Creation",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "A 301, Kiran Apartment, Bandar Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 18.953447,
    "lng": 72.839132,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/mamta-creation--e406335",
    "addedOn": "2026-12-07"
  },
  {
    "id": "ashu-collections-malad-west",
    "slug": "ashu-collections-malad-west",
    "name": "Ashu Collections, Malad West",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "8, Pooja Cooperative Society, Valeram 3, Evershine Nagar, Off Link Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.141572,
    "lng": 72.836077,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/ashu-collections-malad-west--e216787",
    "addedOn": "2026-12-07"
  },
  {
    "id": "suman-rungta",
    "slug": "suman-rungta",
    "name": "Suman Rungta",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "A-1&2, Rolex Apartment, S.V. Road, Near Sainath Shopping Centre, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.117991,
    "lng": 72.844891,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/suman-rungta--e125542",
    "addedOn": "2026-12-07"
  },
  {
    "id": "neeru-s-infiniti-mall",
    "slug": "neeru-s-infiniti-mall",
    "name": "Neeru's, Infiniti Mall",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "214-A, Second Floor, Infiniti Mall, Link Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.21617,
    "lng": 72.839456,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/neerus-infiniti-mall-mumbai--e214069",
    "addedOn": "2026-12-07"
  },
  {
    "id": "dezaki-andheri-lokhandwala",
    "slug": "dezaki-andheri-lokhandwala",
    "name": "Dezaki, Andheri Lokhandwala",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Unit 18, RNA Arcade, Lokhandwala Complex, Andheri West, Mumbai 400053",
    "phone": null,
    "lat": 19.13838,
    "lng": 72.828872,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/dezaki-andheri-lokhandwala--e274425",
    "addedOn": "2026-12-07"
  },
  {
    "id": "soniya-creation",
    "slug": "soniya-creation",
    "name": "Soniya Creation",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Flat 403, 4th Floor, New Akash Ganga Building, Yamuna Nagar, Andheri West, Mumbai 400053",
    "phone": null,
    "lat": 19.13868,
    "lng": 72.829072,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/soniya-creation--e126718",
    "addedOn": "2026-12-07"
  },
  {
    "id": "bharti-s",
    "slug": "bharti-s",
    "name": "Bharti's",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "901, Vastu Precinct, Lokhandwala Complex Road, Andheri West, Mumbai 400053",
    "phone": null,
    "lat": 19.144449,
    "lng": 72.824092,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/bhartis--e47462",
    "addedOn": "2026-12-07"
  },
  {
    "id": "zohra-textiles-corporation",
    "slug": "zohra-textiles-corporation",
    "name": "Zohra Textiles Corporation",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "B/408, Kohenoor Apartments, 4th Floor, Bandivali Village, Station Road, Jogeshwari (West), Mumbai 400102",
    "phone": null,
    "lat": 19.116488,
    "lng": 72.829184,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/zohra-textiles-corporation--e48915",
    "addedOn": "2026-12-07"
  },
  {
    "id": "rj-jeweller",
    "slug": "rj-jeweller",
    "name": "RJ Jeweller",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "Shop no-3, Pranav Commercial Plaza, Mulund West, Mumbai 400080",
    "phone": null,
    "lat": 19.175506,
    "lng": 72.951411,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/rj-jeweller--e47470",
    "addedOn": "2026-12-07"
  },
  {
    "id": "mads-fashion-house",
    "slug": "mads-fashion-house",
    "name": "Mads Fashion House",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "Shop 20, Vikas Paradise, Bhakti Marg, Mulund, Mumbai 400080",
    "phone": null,
    "lat": 19.181111,
    "lng": 72.949462,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "gown",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/mads-fashion-house-mumbai--e242957",
    "addedOn": "2026-12-10"
  },
  {
    "id": "waman-hari-pethe-sons-mulund",
    "slug": "waman-hari-pethe-sons-mulund",
    "name": "Waman Hari Pethe Sons, Mulund",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "Vikas Paradise, Bhakti Marg, Off LBS Marg, Mulund, Mumbai 400080",
    "phone": null,
    "lat": 19.181411,
    "lng": 72.949662,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/waman-hari-pethe-sons-mulund--e54853",
    "addedOn": "2026-12-10"
  },
  {
    "id": "tribhovandas-bhimji-zaveri-ghatkopar",
    "slug": "tribhovandas-bhimji-zaveri-ghatkopar",
    "name": "Tribhovandas Bhimji Zaveri, Ghatkopar",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "G-02 & 03, Ground Floor, Manratana Business Park, Opposite Food Spot, Junction of Tilak Road, Ghatkopar, Mumbai 400077",
    "phone": null,
    "lat": 19.080553,
    "lng": 72.907013,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tribhovandas-bhimji-zaveri-ghatkopar--e206151",
    "addedOn": "2026-12-10"
  },
  {
    "id": "kalyan-jewellers-ghatkopar-east",
    "slug": "kalyan-jewellers-ghatkopar-east",
    "name": "Kalyan Jewellers, Ghatkopar East",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "G Square, CTS 4915 To 4924, Jawahar Road, Ghatkopar East, Mumbai 400077",
    "phone": null,
    "lat": 19.084376,
    "lng": 72.906823,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/kalyan-jewellers-ghatkopar-east--e98074",
    "addedOn": "2026-12-10"
  },
  {
    "id": "waman-hari-pethe-sons-dadar",
    "slug": "waman-hari-pethe-sons-dadar",
    "name": "Waman Hari Pethe Sons, Dadar",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Ranade Road, Dadar, Mumbai 400028",
    "phone": null,
    "lat": 19.01972,
    "lng": 72.842956,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/waman-hari-pethe-sons--e207033",
    "addedOn": "2026-12-10"
  },
  {
    "id": "riwaaya",
    "slug": "riwaaya",
    "name": "Riwaaya",
    "area": "Goregaon",
    "region": "western-mumbai",
    "address": "B-45/177, Siddha CHSL, Road 8, Swami Vivekananda Road, Siddhartha Nagar, Goregaon West, Mumbai 400104",
    "phone": null,
    "lat": 19.163328,
    "lng": 72.8412,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "saree",
      "gown",
      "sharara",
      "anarkali"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://weddingwire.in/bridal-lehenga/riwaaya--e147669",
    "addedOn": "2026-12-10"
  },
  {
    "id": "aura-design-studio",
    "slug": "aura-design-studio",
    "name": "Aura Design Studio",
    "area": "Goregaon",
    "region": "western-mumbai",
    "address": "409, Atlanta Estate, Near Viwani Industrial Estate, Off Western Express Highway, Goregaon East, Mumbai 400063",
    "phone": null,
    "lat": 19.169018,
    "lng": 72.861684,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "gown",
      "indo-western"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/aura-design-studio--e437690",
    "addedOn": "2026-12-10"
  },
  {
    "id": "shreeya-ethnic-couture",
    "slug": "shreeya-ethnic-couture",
    "name": "Shreeya Ethnic Couture",
    "area": "Chembur",
    "region": "eastern-mumbai",
    "address": "Silvanto Co-Operative Housing Society, Beside Indusland Bank, Central Avenue Road, Chembur, Mumbai 400071",
    "phone": null,
    "lat": 19.053297,
    "lng": 72.900901,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "gown",
      "sharara",
      "anarkali",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/shreeya-ethnic-couture-mumbai--e260175",
    "addedOn": "2026-12-10"
  },
  {
    "id": "ensemble-santacruz-west",
    "slug": "ensemble-santacruz-west",
    "metaTitle": "Ensemble, Santacruz West: Address and Map",
    "metaDescription": "Ensemble in Santacruz West is a designer clothing store at 11, Span Center, South Avenue, Mumbai 400054. See the map and other bridal shops nearby.",
    "name": "Ensemble, Santacruz West",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "11, Span Center, South Avenue, Santacruz (W), Mumbai 400054",
    "phone": null,
    "lat": 19.08303,
    "lng": 72.837027,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "papa-don-t-preach",
    "slug": "papa-don-t-preach",
    "name": "Papa Don't Preach",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "No. 1, Raheja Silver Rock, Turner Rd, opposite Yes Bank, Bandra West, Mumbai 400050",
    "phone": null,
    "lat": 19.059819,
    "lng": 72.832019,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "mahalaxmi-jewellers-india-pvt-ltd",
    "slug": "mahalaxmi-jewellers-india-pvt-ltd",
    "name": "Mahalaxmi Jewellers India Pvt Ltd",
    "area": "Chembur",
    "region": "eastern-mumbai",
    "address": "Bhairavkripa Building, Opposite Laxmi Market, Near Flyover, Narayan Gajanan Acharya Marg, Sawan Bazar, Chembur Gaothan, Mumbai 400071",
    "phone": null,
    "lat": 19.062881,
    "lng": 72.898976,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/mahalaxmi-jewellers-india-pvt-ltd--e242963",
    "addedOn": "2026-12-10"
  },
  {
    "id": "maisolos",
    "slug": "maisolos",
    "name": "Maisolos",
    "area": "Chembur",
    "region": "eastern-mumbai",
    "address": "B-106, Arjun center, BS Devashi Marg, Mumbai 400088",
    "phone": null,
    "lat": 19.046196,
    "lng": 72.920961,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/maisolos--e446304",
    "addedOn": "2026-12-10"
  },
  {
    "id": "s-kumar-jewellers",
    "slug": "s-kumar-jewellers",
    "name": "S. Kumar Jewellers",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "Shivaji Chowk, Mulund Colony, Mulund West, Mumbai 400082",
    "phone": null,
    "lat": 19.16908,
    "lng": 72.933702,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/s-kumar-jewellers-mulund--e128492",
    "addedOn": "2026-12-10"
  },
  {
    "id": "unnati-doshi",
    "slug": "unnati-doshi",
    "name": "Unnati Doshi",
    "area": "Mulund",
    "region": "eastern-mumbai",
    "address": "Shop 2, Shree Rameshwar Apartment, Murar Road, Mulund West, Mumbai 400080",
    "phone": null,
    "lat": 19.174892,
    "lng": 72.949028,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/unnati-doshi--e150785",
    "addedOn": "2026-12-10"
  },
  {
    "id": "de-elite-multidesigner-fashion-studio",
    "slug": "de-elite-multidesigner-fashion-studio",
    "name": "De Elite Multidesigner Fashion Studio",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "105, 1st Floor, Sanghvi Square, M G Road, Ghatkopar West, Mumbai 400084",
    "phone": null,
    "lat": 19.106402,
    "lng": 72.910271,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/de-elite-multidesigner-fashion-studio--e129966",
    "addedOn": "2026-12-10"
  },
  {
    "id": "viraj-jewellers",
    "slug": "viraj-jewellers",
    "name": "Viraj Jewellers",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "3-A, Gayatri Dham, M.G. Road, Ghatkopar (E), Mumbai 400077",
    "phone": null,
    "lat": 19.080847,
    "lng": 72.907218,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/viraj-jewellers--e40575",
    "addedOn": "2026-12-10"
  },
  {
    "id": "ootd-fashion-studio",
    "slug": "ootd-fashion-studio",
    "name": "OOTD Fashion Studio",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "B-13, Twin House, Near Fire Station, Vikhroli West, Mumbai 400079",
    "phone": null,
    "lat": 19.107052,
    "lng": 72.921155,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/ootd-fashion-studio--e155335",
    "addedOn": "2026-12-10"
  },
  {
    "id": "sangeeta-jewellers",
    "slug": "sangeeta-jewellers",
    "name": "Sangeeta Jewellers",
    "area": "Vile Parle",
    "region": "western-mumbai",
    "address": "Monghibai Road, Vile Parle East Marg, Mumbai 400057",
    "phone": null,
    "lat": 19.103146,
    "lng": 72.849998,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/sangeeta-jewellers--e48656",
    "addedOn": "2026-12-10"
  },
  {
    "id": "ghanasingh-fine-jewels",
    "slug": "ghanasingh-fine-jewels",
    "name": "Ghanasingh Fine Jewels",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "50/52 Hemdev House, Hughes Road, Mumbai 400007",
    "phone": null,
    "lat": 18.959663,
    "lng": 72.809544,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/ghanasingh-fine-jewels--e122586",
    "addedOn": "2026-12-10"
  },
  {
    "id": "tribhovandas-bhimji-zaveri-lower-parel",
    "slug": "tribhovandas-bhimji-zaveri-lower-parel",
    "name": "Tribhovandas Bhimji Zaveri, Lower Parel",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Unit F-5, Block 2, First Floor, 462, Phoenix Mills Compound, Senapati Bapat Marg, Lower Parel, Mumbai 400013",
    "phone": null,
    "lat": 18.99797,
    "lng": 72.827431,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tribhovandas-bhimji-zaveri-lower-parel--e130708",
    "addedOn": "2026-12-10"
  },
  {
    "id": "meena-bazaar-ghatkopar",
    "slug": "meena-bazaar-ghatkopar",
    "name": "Meena Bazaar, Ghatkopar",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "12 B, Second Floor, R City Mall, Ghatkopar 400086",
    "phone": null,
    "lat": 19.088152,
    "lng": 72.903921,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/meena-bazaar-ghatkopar--e227043",
    "addedOn": "2026-12-10"
  },
  {
    "id": "sia-jewellery-ghatkopar",
    "slug": "sia-jewellery-ghatkopar",
    "name": "SIA Jewellery, Ghatkopar",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "9-A, Second Floor, R City Mall, LBS Marg, Ghatkopar - Vikhroli, Mumbai 400086",
    "phone": null,
    "lat": 19.095261,
    "lng": 72.914264,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/sia-jewellery-ghatkopar--e205719",
    "addedOn": "2026-12-10"
  },
  {
    "id": "orra-ghatkopar",
    "slug": "orra-ghatkopar",
    "name": "Orra, Ghatkopar",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "G-71, Ground Floor, Phase-II, R- City Mall, LBS Marg, Ghatkopar (West), Mumbai 400086",
    "phone": null,
    "lat": 19.095561,
    "lng": 72.914464,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/orra-ghatkopar--e131484",
    "addedOn": "2026-12-10"
  },
  {
    "id": "kalki-fashion-goregaon",
    "slug": "kalki-fashion-goregaon",
    "name": "Kalki Fashion, Goregaon",
    "area": "Goregaon",
    "region": "western-mumbai",
    "address": "Ease Zone Mall, Opposite Rustomjee Tower, Sunder Nagar, Goregoan 400064",
    "phone": null,
    "lat": 19.189254,
    "lng": 72.840323,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-lehenga/kalki-fashion-goregaon--e221063",
    "addedOn": "2026-12-10"
  },
  {
    "id": "sneha-parekh",
    "slug": "sneha-parekh",
    "name": "Sneha Parekh",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "Sanjana Bldg, Shop no. 1, Borivali - Kandivali, Mumbai 400067",
    "phone": null,
    "lat": 19.207447,
    "lng": 72.838453,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-lehenga/sneha-parekh--e47471",
    "addedOn": "2026-12-10"
  },
  {
    "id": "lustrous-gems",
    "slug": "lustrous-gems",
    "name": "Lustrous Gems",
    "area": "Breach Candy",
    "region": "south-mumbai",
    "address": "Navroji Gamadia Road, 17, 400026 Breach Candy, Mumbai",
    "phone": null,
    "lat": 18.974724,
    "lng": 72.807287,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/lustrous-gems--e40570",
    "addedOn": "2026-12-10"
  },
  {
    "id": "tanya-rossi",
    "slug": "tanya-rossi",
    "name": "Tanya Rossi",
    "area": "Breach Candy",
    "region": "south-mumbai",
    "address": "Hormuz Mansion, B Desai Road 72, Breach Candy, Mumbai 400026",
    "phone": null,
    "lat": 18.971167,
    "lng": 72.808329,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tanya-rossi--e19739",
    "addedOn": "2026-12-10"
  },
  {
    "id": "jhaveris",
    "slug": "jhaveris",
    "name": "Jhaveris",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "6, Juhu Ruturaj, Juhu Road, Santacruz West 400054",
    "phone": null,
    "lat": 19.084229,
    "lng": 72.836288,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/jhaveris--e125410",
    "addedOn": "2026-12-10"
  },
  {
    "id": "senco-gold-diamonds-lokhandwala",
    "slug": "senco-gold-diamonds-lokhandwala",
    "name": "Senco Gold & Diamonds, Lokhandwala",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Unit No 8 To 11, 35 & 36, Karthik Complex, New Link Road, Opposite Laxmi Industrial Estate, Andheri West, Mumbai - 400053",
    "phone": "7605087458",
    "lat": 19.139032,
    "lng": 72.829277,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://showrooms.sencogoldanddiamonds.com/jewellery-stores/maharashtra/mumbai/lokhandwala-c060",
    "addedOn": "2026-12-10"
  },
  {
    "id": "senco-gold-diamonds-borivali",
    "slug": "senco-gold-diamonds-borivali",
    "name": "Senco Gold & Diamonds, Borivali",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Shop No. 1 & 2, Ground Floor, Nakshtra Tower, Chandavarkar Lane, Lokmanya Tilak Nagar, Borivali West, Mumbai - 400092",
    "phone": "022 3512 0443",
    "lat": 19.242824,
    "lng": 72.848298,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://showrooms.sencogoldanddiamonds.com/jewellery-stores/maharashtra/mumbai/borivali-co80",
    "addedOn": "2026-12-10"
  },
  {
    "id": "carma",
    "slug": "carma",
    "name": "Carma",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Shop No. 13 & 14, Ground Floor, Sir Vithaldas Chambers, Mumbai Samachar Marg, Fort, Mumbai 400001",
    "phone": "+91 96190 66578",
    "lat": 18.933152,
    "lng": 72.834531,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "kresha-bajaj",
    "slug": "kresha-bajaj",
    "name": "Kresha Bajaj",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Ground Floor, Manuel Gonsalves Rd, Bandra West, Mumbai 400050",
    "phone": "+91 98920 88000",
    "lat": 19.055093,
    "lng": 72.829991,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "rahul-mishra",
    "slug": "rahul-mishra",
    "name": "Rahul Mishra",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "298, Ground Floor, City ICE Building, Perin Nariman Street, Fort, Mumbai 400001",
    "phone": null,
    "lat": 18.933242,
    "lng": 72.83588,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "tarun-tahiliani",
    "slug": "tarun-tahiliani",
    "name": "Tarun Tahiliani",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Dubash House, JN Heredia Rd, Ballard Estate, Fort, Mumbai 400001",
    "phone": null,
    "lat": 18.933566,
    "lng": 72.834715,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "jayanti-reddy",
    "slug": "jayanti-reddy",
    "name": "Jayanti Reddy",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Crossley House, Ground Floor, British Hotel Lane, Fort, Mumbai 400001",
    "phone": "+91 98210 04830",
    "lat": 18.928826,
    "lng": 72.833106,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "tilfi",
    "slug": "tilfi",
    "name": "Tilfi",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Vakils House, Ballard Estate, Fort, Mumbai 400001",
    "phone": "+91 82917 46806",
    "lat": 18.933866,
    "lng": 72.834915,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/best-designer-boutiques-for-ethnic-wedding-wear",
    "addedOn": "2026-12-10"
  },
  {
    "id": "fizzy-goblet-khar",
    "slug": "fizzy-goblet-khar",
    "name": "Fizzy Goblet, Khar",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "Bharat Bhuvan, Plot No 711, Ground floor, Linking Road, Khar West, Mumbai -400052",
    "phone": "9324959680",
    "lat": 19.078068,
    "lng": 72.834394,
    "categories": [
      "fashion",
      "wedding"
    ],
    "tags": [
      "fashion",
      "wedding",
      "bridal",
      "accessories"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Clothing Accessories Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.fizzygoblet.com/pages/store-locator",
    "addedOn": "2026-12-10"
  },
  {
    "id": "fizzy-goblet-oberoi-mall",
    "slug": "fizzy-goblet-oberoi-mall",
    "name": "Fizzy Goblet, Oberoi Mall",
    "area": "Goregaon",
    "region": "western-mumbai",
    "address": "Shop No.37, 1st Floor, Oberoi Mall, Goregaon East, Mumbai 400063",
    "phone": "7715810514",
    "lat": 19.169361,
    "lng": 72.862029,
    "categories": [
      "fashion",
      "wedding"
    ],
    "tags": [
      "fashion",
      "wedding",
      "bridal",
      "accessories"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Clothing Accessories Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.fizzygoblet.com/pages/store-locator",
    "addedOn": "2026-12-10"
  },
  {
    "id": "shagun-jewels",
    "slug": "shagun-jewels",
    "name": "Shagun Jewels",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "L.K. Market, Zaveri Bazaar 400004 Mumbai",
    "phone": null,
    "lat": 18.960853,
    "lng": 72.824657,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/shagun-jewels--e16808",
    "addedOn": "2026-12-10"
  },
  {
    "id": "tribhovandas-bhimji-zaveri-charni-road",
    "slug": "tribhovandas-bhimji-zaveri-charni-road",
    "name": "Tribhovandas Bhimji Zaveri, Charni Road",
    "area": "Girgaon",
    "region": "south-mumbai",
    "address": "Maharshi Karve Road, Charni Road East 400004 Mumbai",
    "phone": null,
    "lat": 18.951767,
    "lng": 72.818892,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tribhovandas-bhimji-zaveri-charni-road--e66509",
    "addedOn": "2026-12-10"
  },
  {
    "id": "monika-srivastava",
    "slug": "monika-srivastava",
    "name": "Monika Srivastava",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "404, A Wing, 57, Galaxy Heights, New Mhada Tower, Ganesh Nagar Mahada, near Atharva College, Mumbai 400067",
    "phone": null,
    "lat": 19.207747,
    "lng": 72.838653,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/monika-srivastava-kandivali-west--e265971",
    "addedOn": "2026-12-13"
  },
  {
    "id": "sushila-enterprises",
    "slug": "sushila-enterprises",
    "name": "Sushila Enterprises",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "A-5, Society 12, Akurli Godavari CHS. Ltd., Near Lokhandwala Complex, Mhada Colony, Road 1, Kandivali East 400101",
    "phone": null,
    "lat": 19.205196,
    "lng": 72.862617,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/sushila-enterprises--e89424",
    "addedOn": "2026-12-13"
  },
  {
    "id": "new-designer-fashion",
    "slug": "new-designer-fashion",
    "name": "New Designer Fashion",
    "area": "Malad East",
    "region": "western-mumbai",
    "address": "Shop 5, Sea Bird, Marve Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.189554,
    "lng": 72.840523,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-lehenga/new-designer-fashion--e129364",
    "addedOn": "2026-12-13"
  },
  {
    "id": "manyavar-and-mohey-infiniti-mall-malad",
    "slug": "manyavar-and-mohey-infiniti-mall-malad",
    "name": "Manyavar and Mohey - Infiniti Mall Malad",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Unit No. FF-225, Near Goregaon Sports Club, Linking Road, Malad (W), Mumbai, Maharashtra 400064",
    "phone": "02247138362",
    "lat": 19.078368,
    "lng": 72.834594,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "groom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.manyavar.com/en-in/store-india/mumbai/manyavar-and-mohey-sv-road-santacruz-VFPLAVS3",
    "addedOn": "2026-12-13"
  },
  {
    "id": "manyavar-and-mohey-lower-parel-opp-palladium-phoenix",
    "slug": "manyavar-and-mohey-lower-parel-opp-palladium-phoenix",
    "name": "Manyavar and Mohey - Lower Parel Opp Palladium Phoenix",
    "area": "Lower Parel",
    "region": "central-mumbai",
    "address": "Janata Industrial Estate, 1/162, Senapati Bapat Marg, Gala No. 15/20, Lower Parel, Mumbai, Maharashtra 400013",
    "phone": "91 8879526907",
    "lat": 19.009059,
    "lng": 72.833075,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga",
      "groom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.manyavar.com/en-in/store-india/mumbai/manyavar-and-mohey-sv-road-santacruz-VFPLAVS3",
    "addedOn": "2026-12-13"
  },
  {
    "id": "new-sangam-cloth-store",
    "slug": "new-sangam-cloth-store",
    "name": "New Sangam Cloth Store",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "3/12, Opposite Estrella Battery Company, Labour Camp, Matunga, Brahmanwada, Mumbai 400019",
    "phone": null,
    "lat": 19.024666,
    "lng": 72.854905,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/new-sangam-cloth-store--e47116",
    "addedOn": "2026-12-13"
  },
  {
    "id": "png-jewellers-prabhadevi",
    "slug": "png-jewellers-prabhadevi",
    "name": "PNG Jewellers, Prabhadevi",
    "area": "Prabhadevi",
    "region": "central-mumbai",
    "address": "1-2, Sanskruti Building, Opposite Rachana Sansad, Shankar Ghanekar Road, Mumbai 400025",
    "phone": null,
    "lat": 19.015418,
    "lng": 72.828827,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/png-jewellers-prabhadevi--e124762",
    "addedOn": "2026-12-13"
  },
  {
    "id": "tanishq-r-city-mall",
    "slug": "tanishq-r-city-mall",
    "name": "Tanishq, R City Mall",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "G-68, Ground Floor, R City Mall, 146, Lal Bahadur Shastri Road, Ghatkopar West, Mumbai 400086",
    "phone": "+912266424731",
    "lat": 19.095186,
    "lng": 72.914033,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://magicpin.in/Mumbai/R-City-Mall/Fashion/Tanishq/store/61ab54",
    "addedOn": "2026-12-13"
  },
  {
    "id": "chikoo-bridal",
    "slug": "chikoo-bridal",
    "name": "Chikoo Bridal",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "Shop 2, Building 7, Excel Plaza, 90 Feet Road, Mumbai 400075",
    "phone": null,
    "lat": 19.086171,
    "lng": 72.916512,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/chikoo-bridal-ghatkopar-east--e102828",
    "addedOn": "2026-12-13"
  },
  {
    "id": "nalli-oberoi-mall",
    "slug": "nalli-oberoi-mall",
    "name": "Nalli, Oberoi Mall",
    "area": "Goregaon",
    "region": "western-mumbai",
    "address": "Shop No. 23, Second Floor, Oberoi Mall, Goregaon East, Mumbai, Maharashtra 400063",
    "phone": null,
    "lat": 19.169818,
    "lng": 72.862173,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.district.in/stores/nalli-oberoi-mall-goregaon-east-mumbai-SDP-69733822",
    "addedOn": "2026-12-13"
  },
  {
    "id": "tribhovandas-bhimji-zaveri-bandra",
    "slug": "tribhovandas-bhimji-zaveri-bandra",
    "name": "Tribhovandas Bhimji Zaveri, Bandra",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "36, Turner Road, Bandra West, Mumbai 400050",
    "phone": null,
    "lat": 19.059407,
    "lng": 72.83534,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tribhovandas-bhimji-zaveri-bandra--e130704",
    "addedOn": "2026-12-16"
  },
  {
    "id": "kohar-by-kanika",
    "slug": "kohar-by-kanika",
    "name": "Kohar By Kanika",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop, Sankalp Apartments, 4, Turner Road, Bandra, Mumbai 400050",
    "phone": null,
    "lat": 19.059707,
    "lng": 72.83554,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/kohar-by-kanika--e401655",
    "addedOn": "2026-12-16"
  },
  {
    "id": "laxmi-jewellers",
    "slug": "laxmi-jewellers",
    "name": "Laxmi Jewellers",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "1, Prabhu Kunj, Near Hotel Jewel Palace, 5th Road, Khar (West), Mumbai 400052",
    "phone": null,
    "lat": 19.071336,
    "lng": 72.838132,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/laxmi-jewellers--e41543",
    "addedOn": "2026-12-16"
  },
  {
    "id": "jouels-by-jewel-india",
    "slug": "jouels-by-jewel-india",
    "name": "Jouels by Jewel India",
    "area": "Khar",
    "region": "western-mumbai",
    "address": "The Store, Road 14, Khar (West), Next to Fuel Store, Bombay 400052",
    "phone": null,
    "lat": 19.05735,
    "lng": 72.827106,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/jouels-by-jewel-india--e54184",
    "addedOn": "2026-12-16"
  },
  {
    "id": "house-of-jade",
    "slug": "house-of-jade",
    "name": "House of Jade",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Botawala Chambers, Mint Road Precinct, Ballard Estate, Fort, Mumbai 400001",
    "phone": "+91 98330 02000",
    "lat": 18.934166,
    "lng": 72.835115,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.timeout.com/mumbai/shopping/house-of-jade",
    "addedOn": "2026-12-16"
  },
  {
    "id": "kalki-mumbai-kala-ghoda",
    "slug": "kalki-mumbai-kala-ghoda",
    "name": "KALKI Mumbai Kala Ghoda",
    "area": "Fort",
    "region": "south-mumbai",
    "address": "Jehangir Building, 133, Mahatma Gandhi Road, Kala Ghoda, Fort, Mumbai, Maharashtra 400001",
    "phone": "022-489-77877",
    "lat": 18.927155,
    "lng": 72.831358,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://in.kalkifashion.com/pages/our-stores/mumbai-kala-ghoda",
    "addedOn": "2026-12-16"
  },
  {
    "id": "tiptop-point-borivali",
    "slug": "tiptop-point-borivali",
    "name": "TipTop Point Borivali",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Shop 8, Satra Park, Shimpoli Road, Borivali (W), Mumbai 400092",
    "phone": null,
    "lat": 19.243052,
    "lng": 72.848377,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tiptop-point-borivali--e69819",
    "addedOn": "2026-12-16"
  },
  {
    "id": "jewel-palace",
    "slug": "jewel-palace",
    "name": "Jewel Palace",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "G-77, Moksh Plaza, Jambli Gali, 92, Swami Vivekananda Rd, Borivali West, Mumbai 400092",
    "phone": null,
    "lat": 19.243352,
    "lng": 72.848577,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/jewel-palace--e490943",
    "addedOn": "2026-12-16"
  },
  {
    "id": "png-jewellers-borivali-west",
    "slug": "png-jewellers-borivali-west",
    "name": "PNG Jewellers, Borivali West",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "1-2-3-4-5-11, New Shangrilla Apartment 2, Lokmanya Tilak Road, Borivali, Mumbai 400092",
    "phone": null,
    "lat": 19.243652,
    "lng": 72.848777,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/png-jewellers-borivali-west--e205457",
    "addedOn": "2026-12-16"
  },
  {
    "id": "vijayshree-saree",
    "slug": "vijayshree-saree",
    "name": "Vijayshree Saree",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "6, Shri Krisna Building, Dada Saheb Phalke Road, Dadar East, Mumbai 400014",
    "phone": null,
    "lat": 19.017815,
    "lng": 72.849556,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/vijayshree-sare--e218185",
    "addedOn": "2026-12-16"
  },
  {
    "id": "kalyan-jewellers-andheri-west",
    "slug": "kalyan-jewellers-andheri-west",
    "name": "Kalyan Jewellers, Andheri West",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Idea Square, B-42, Opposite RBL Bank, Off New Link Road, Veera Desai Industrial Estate, Andheri West, Mumbai, 400053",
    "phone": null,
    "lat": 19.139248,
    "lng": 72.829433,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/kalyan-jewellers-andheri-west--e194083",
    "addedOn": "2026-12-19"
  },
  {
    "id": "p-k-jewellers",
    "slug": "p-k-jewellers",
    "name": "P.K. Jewellers",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "Osia Paradise 1, Dawood Baug Road, Andheri West 400058",
    "phone": null,
    "lat": 19.124896,
    "lng": 72.837984,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/p-k-jewellers--e40631",
    "addedOn": "2026-12-19"
  },
  {
    "id": "malabar-gold-diamonds",
    "slug": "malabar-gold-diamonds",
    "name": "Malabar Gold & Diamonds",
    "area": "Andheri West",
    "region": "western-mumbai",
    "address": "G1, Landmark Building, New Link Road, Andheri West, Mumbai, 400053",
    "phone": null,
    "lat": 19.139548,
    "lng": 72.829633,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/malabar-gold-&-diamonds--e96668",
    "addedOn": "2026-12-19"
  },
  {
    "id": "joyalukkas-bandra-west",
    "slug": "joyalukkas-bandra-west",
    "name": "Joyalukkas, Bandra West",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "36, Ground Floor, Turner Road, Bandra (Mumbai), 400050",
    "phone": null,
    "lat": 19.059965,
    "lng": 72.835768,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://weddingwire.in/bridal-jewellery/joyalukkas-bandra-west--e93996",
    "addedOn": "2026-12-19"
  },
  {
    "id": "shobha-shringar-jewellers",
    "slug": "shobha-shringar-jewellers",
    "name": "Shobha Shringar Jewellers",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "Mulchand Bhuvan, Ground Floor, 2/4 Walkeshwar Road, 400006 Mumbai",
    "phone": null,
    "lat": 18.955277,
    "lng": 72.80779,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/shobha-shringar-jewellers--e68229",
    "addedOn": "2026-12-19"
  },
  {
    "id": "orra-bandra",
    "slug": "orra-bandra",
    "name": "Orra, Bandra",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop 1 & 2 Zainab Villa, 187 Water Field Road, 400050 Bandra (Mumbai)",
    "phone": null,
    "lat": 19.057628,
    "lng": 72.829831,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/orra-bandra--e131476",
    "addedOn": "2026-12-19"
  },
  {
    "id": "mahesh-notandass",
    "slug": "mahesh-notandass",
    "name": "Mahesh Notandass",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Notan Plaza, 898, Turner Road, Bandra West, 400050, Bandra (Mumbai)",
    "phone": null,
    "lat": 19.060265,
    "lng": 72.835968,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/mahesh-notandass--e10884",
    "addedOn": "2026-12-19"
  },
  {
    "id": "notandas-jewellers",
    "slug": "notandas-jewellers",
    "name": "Notandas Jewellers",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Mangal Darshan, Waterfield Road, Bandra West, 400050 Bandra (Mumbai)",
    "phone": null,
    "lat": 19.064066,
    "lng": 72.834692,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/notandas-jewellers--e47085",
    "addedOn": "2026-12-19"
  },
  {
    "id": "rajneesh-nx",
    "slug": "rajneesh-nx",
    "name": "Rajneesh NX",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Shop 112/113, Mahatma Gandhi Market, Kings Circle, Flank Road, 400022 Dadar (Mumbai)",
    "phone": null,
    "lat": 19.041615,
    "lng": 72.865095,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/rajneesh-nx--e246883",
    "addedOn": "2026-12-19"
  },
  {
    "id": "orra-turner-road",
    "slug": "orra-turner-road",
    "name": "Orra, Turner Road",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "187, Turner Road, Bandra (Mumbai), 400050",
    "phone": null,
    "lat": 19.060565,
    "lng": 72.836168,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/orra-turner-road--e40794",
    "addedOn": "2026-12-19"
  },
  {
    "id": "shankaram",
    "slug": "shankaram",
    "name": "Shankaram",
    "area": "Goregaon",
    "region": "western-mumbai",
    "address": "23, Heena Gaurav Jewells, Kanyapada, Gokuldham Market, Goregaon (E), Mumbai 400063",
    "phone": null,
    "lat": 19.169571,
    "lng": 72.86212,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "diamond"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/shankaram--e71720",
    "addedOn": "2026-12-22"
  },
  {
    "id": "b-r-jewellers",
    "slug": "b-r-jewellers",
    "name": "B.R. Jewellers",
    "area": "Malad West",
    "region": "western-mumbai",
    "address": "5, R.D. Building, Opposite Natraj Market, Next To The Mall, Station Road, Malad (West), Mumbai 400064",
    "phone": null,
    "lat": 19.187908,
    "lng": 72.846929,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/b-r-jewellers--e48888",
    "addedOn": "2026-12-22"
  },
  {
    "id": "surbhi-jewellers",
    "slug": "surbhi-jewellers",
    "name": "Surbhi Jewellers",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Marve Road, Orlem Church, Malad, Mumbai 400064",
    "phone": null,
    "lat": 19.196668,
    "lng": 72.814684,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "kundan",
      "polki",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/surbhi-jewellers--e41204",
    "addedOn": "2026-12-22"
  },
  {
    "id": "silver-art-jewellery",
    "slug": "silver-art-jewellery",
    "name": "Silver Art Jewellery",
    "area": "Malad West",
    "region": "western-mumbai",
    "address": "43, Natraj Market, Station Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.187908,
    "lng": 72.846929,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "custom"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/silver-art-jewellery--e133804",
    "addedOn": "2026-12-22"
  },
  {
    "id": "shyam-jewellers",
    "slug": "shyam-jewellers",
    "name": "Shyam Jewellers",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "2-3-4, Guru Nanak Shopping Centre, Shankar Lane, Kandivali West, Mumbai 400067",
    "phone": null,
    "lat": 19.198163,
    "lng": 72.844171,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/shyam-jewellers-mumbai--e131252",
    "addedOn": "2026-12-22"
  },
  {
    "id": "desire-art-jewellery",
    "slug": "desire-art-jewellery",
    "name": "Desire Art Jewellery",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "Shop 29, Building 5, Evershine Millenium Paradise, Phase 1, Thakur Village, Kandivali East, Mumbai 400101",
    "phone": null,
    "lat": 19.205924,
    "lng": 72.869929,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/desire-art-jewellery--e134036",
    "addedOn": "2026-12-22"
  },
  {
    "id": "kalyan-jewellers-borivali-west",
    "slug": "kalyan-jewellers-borivali-west",
    "name": "Kalyan Jewellers, Borivali West",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "S-4/S-8, Aura Complex, SV Road, Borivali West, Mumbai 400092",
    "phone": null,
    "lat": 19.243952,
    "lng": 72.848977,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/kalyan-jewellers-borivali-west--e202261",
    "addedOn": "2026-12-22"
  },
  {
    "id": "tribhovandas-bhimji-zaveri-borivali",
    "slug": "tribhovandas-bhimji-zaveri-borivali",
    "name": "Tribhovandas Bhimji Zaveri, Borivali",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "Hirji Heritage, Opposite Vodafone Store, Off LT Road, Borivali West, Mumbai 400092",
    "phone": null,
    "lat": 19.244252,
    "lng": 72.849177,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/tribhovandas-bhimji-zaveri-borivali--e133532",
    "addedOn": "2026-12-22"
  },
  {
    "id": "akashi-designer-studio",
    "slug": "akashi-designer-studio",
    "name": "Akashi Designer Studio",
    "area": "Santacruz",
    "region": "western-mumbai",
    "address": "Shop 2, Dinar Building, Opposite Santacruz West, City Plaza, Station Road, Mumbai 400054",
    "phone": null,
    "lat": 19.072887,
    "lng": 72.837653,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/akashi-designer-studio--e234619",
    "addedOn": "2026-12-22"
  },
  {
    "id": "madhuri-sarees",
    "slug": "madhuri-sarees",
    "name": "Madhuri Sarees",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "Shop no.6, Sundervan S - 4 Hsg Scty, S.V.Road, Malad West, Mumbai 400064",
    "phone": null,
    "lat": 19.166436,
    "lng": 72.845711,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/madhuri-sarees--e46774",
    "addedOn": "2026-12-22"
  },
  {
    "id": "house-of-neeta-lulla",
    "slug": "house-of-neeta-lulla",
    "name": "House of Neeta Lulla",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop No. 1, Turner Heights, Junction of Turner Road, Prof. Almeda Pk Rd, Bandra West, Mumbai, Maharashtra 400050",
    "phone": "+91 97694 25750",
    "lat": 19.058115,
    "lng": 72.830214,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.neetalulla.com/pages/designer-lehengas-mumbai",
    "addedOn": "2026-12-25"
  },
  {
    "id": "nivedita-saboo-couture",
    "slug": "nivedita-saboo-couture",
    "name": "Nivedita Saboo Couture",
    "area": "Juhu",
    "region": "western-mumbai",
    "address": "30-B, First Floor, High Tide Building, Juhu Tara Road, Juhu, Mumbai 400049",
    "phone": null,
    "lat": 19.104602,
    "lng": 72.826833,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/nivedita-saboo-couture-mumbai--e240867",
    "addedOn": "2026-12-25"
  },
  {
    "id": "pallavi-goyal",
    "slug": "pallavi-goyal",
    "name": "Pallavi Goyal",
    "area": "Juhu",
    "region": "western-mumbai",
    "address": "4 A, New Sujata CHS, Juhu Tara Road, Opposite Granth Book Store, Juhu, Mumbai 400049",
    "phone": null,
    "lat": 19.104902,
    "lng": 72.827033,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/pallavi-goyal--e131264",
    "addedOn": "2026-12-25"
  },
  {
    "id": "inaara-priya-dewnani",
    "slug": "inaara-priya-dewnani",
    "name": "Inaara-Priya Dewnani",
    "area": "Juhu",
    "region": "western-mumbai",
    "address": "5, Sea View, Juhu Tara Road, Juhu Koliwada Junction, Juhu, Mumbai 400049",
    "phone": null,
    "lat": 19.105202,
    "lng": 72.827233,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/inaara-priya-dewnani-juhu-tara-road--e102932",
    "addedOn": "2026-12-25"
  },
  {
    "id": "shyamal-bhumika",
    "slug": "shyamal-bhumika",
    "name": "Shyamal & Bhumika",
    "area": "Breach Candy",
    "region": "south-mumbai",
    "address": "Ground Floor, Mohammedbhai Mansion, N.S. Patkar Marg, Cumbala Hill, Mumbai 400026",
    "phone": null,
    "lat": 18.971467,
    "lng": 72.808529,
    "categories": [
      "fashion",
      "indian-wear"
    ],
    "tags": [
      "fashion",
      "designer",
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Designer Clothing Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/shyamal-&-bhumika-mumbai--e86846",
    "addedOn": "2026-12-25"
  },
  {
    "id": "vidya-silk-collections",
    "slug": "vidya-silk-collections",
    "name": "Vidya Silk Collections",
    "area": "Mahim",
    "region": "central-mumbai",
    "address": "Ratanmai Mahal, 4th Floor, R.No.39, Mahim, L.J. Road, Mumbai 400025",
    "phone": null,
    "lat": 19.040502,
    "lng": 72.842226,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/vidya-silk-collections--e49059",
    "addedOn": "2026-12-25"
  },
  {
    "id": "shrimati-saree-centre",
    "slug": "shrimati-saree-centre",
    "name": "Shrimati Saree Centre",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "40.B, Veerdarshan Bldg, G.D. Ambedkar Marg, Parel Bhoiwada, Near Jain Temple, Mumbai 400012",
    "phone": null,
    "lat": 19.010185,
    "lng": 72.848222,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "saree"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/shrimati-saree-centre--e54732",
    "addedOn": "2026-12-25"
  },
  {
    "id": "d-costa-creation",
    "slug": "d-costa-creation",
    "name": "D'Costa Creation",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "5, Khatri Compound, Dr Ambedkar Road, Parel East, Mumbai 400012",
    "phone": null,
    "lat": 19.171331,
    "lng": 72.951577,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/dcosta-creation-mumbai--e216797",
    "addedOn": "2026-12-25"
  },
  {
    "id": "sia-jewellery-matunga",
    "slug": "sia-jewellery-matunga",
    "name": "SIA Jewellery, Matunga",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "2, Sukh Castle, Bhandarkar Road, Matunga CR, Mumbai 400022",
    "phone": null,
    "lat": 19.041825,
    "lng": 72.86538,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/sia-jewellery-matunga-cr--e194465",
    "addedOn": "2026-12-25"
  },
  {
    "id": "sheetal-tipnis",
    "slug": "sheetal-tipnis",
    "name": "Sheetal Tipnis",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Shop 7, 2nd Floor, Plot 131, Shree Mahalaxmi Society, Khareghatt Road, Dadar East, Mumbai 400014",
    "phone": null,
    "lat": 19.018115,
    "lng": 72.849756,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal",
      "gold",
      "diamond",
      "kundan",
      "polki"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/sheetal-tipnis--e133872",
    "addedOn": "2026-12-25"
  },
  {
    "id": "shri-chintamani-jewellers",
    "slug": "shri-chintamani-jewellers",
    "name": "Shri Chintamani Jewellers",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Zaveri Bazaar, Sheikh Memon street, 198, Mumbai 400002",
    "phone": null,
    "lat": 18.951036,
    "lng": 72.830737,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/shri-chintamani-jewellers--e47167",
    "addedOn": "2026-12-28"
  },
  {
    "id": "dwarkadas-chandumal-jewellers",
    "slug": "dwarkadas-chandumal-jewellers",
    "name": "Dwarkadas Chandumal Jewellers",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Zaveri Bazaar, 196, Mumbai 400002",
    "phone": null,
    "lat": 18.951336,
    "lng": 72.830937,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/dwarkadas-chandumal-jewellers--e4616",
    "addedOn": "2026-12-28"
  },
  {
    "id": "bhavesh-jewellers",
    "slug": "bhavesh-jewellers",
    "name": "Bhavesh Jewellers",
    "area": "Kalbadevi",
    "region": "south-mumbai",
    "address": "Shop No: 18, Gada House, Opp. Bank of India, Above Picasa Jewellery, Zaveri Bazaar, Mumbai 400002",
    "phone": null,
    "lat": 18.951636,
    "lng": 72.831137,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/bhavesh-jewellers--e54817",
    "addedOn": "2026-12-28"
  },
  {
    "id": "dassani-brothers",
    "slug": "dassani-brothers",
    "name": "Dassani Brothers",
    "area": "Girgaon",
    "region": "south-mumbai",
    "address": "901, Majestic Shopping Centre, Girgaon, Mumbai 400004",
    "phone": null,
    "lat": 18.961349,
    "lng": 72.82501,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/dassani-brothers--e131614",
    "addedOn": "2026-12-28"
  },
  {
    "id": "mridu-jewels",
    "slug": "mridu-jewels",
    "name": "Mridu Jewels",
    "area": "Prabhadevi",
    "region": "central-mumbai",
    "address": "Old Prabhadevi Road, Mumbai 400025",
    "phone": null,
    "lat": 19.015785,
    "lng": 72.82904,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/mridu-jewels--e69390",
    "addedOn": "2026-12-28"
  },
  {
    "id": "mm-jewellers",
    "slug": "mm-jewellers",
    "name": "MM Jewellers",
    "area": "Mahim",
    "region": "central-mumbai",
    "address": "9/10, Ratan Mahal Building, L.J. Road, Mumbai 400016",
    "phone": null,
    "lat": 19.040802,
    "lng": 72.842426,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/mm-jewellers--e41379",
    "addedOn": "2026-12-28"
  },
  {
    "id": "poonam-soni",
    "slug": "poonam-soni",
    "name": "Poonam Soni",
    "area": "Malabar Hill",
    "region": "south-mumbai",
    "address": "Altamount Rd, Rajmahal Building, Mumbai 400026",
    "phone": null,
    "lat": 18.964381,
    "lng": 72.807864,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/poonam-soni--e68228",
    "addedOn": "2026-12-28"
  },
  {
    "id": "anmol-jewellers",
    "slug": "anmol-jewellers",
    "name": "Anmol Jewellers",
    "area": "Bandra",
    "region": "western-mumbai",
    "address": "Shop No. 2, Kakad Palace, Turner Rd, Bandra West, Mumbai 400050",
    "phone": null,
    "lat": 19.056342,
    "lng": 72.839158,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://anmoljewellers.in/blogs/anmol-blogs/best-diamond-jewellers-in-bandra-mumbai-to-explore",
    "addedOn": "2026-12-28"
  },
  {
    "id": "parampara",
    "slug": "parampara",
    "name": "Parampara",
    "area": "Thane",
    "region": "mumbai-region",
    "address": "Opposite Nauka Vihar, Talav Pali, Ganeshwadi, Thane West 400601",
    "phone": null,
    "lat": 19.210641,
    "lng": 72.982565,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal",
      "lehenga"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/parampara-thane-west--e307553",
    "addedOn": "2026-12-28"
  },
  {
    "id": "man-mandir-silks",
    "slug": "man-mandir-silks",
    "name": "Man Mandir Silks",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "SV Road, Borivali West, Mumbai 400092",
    "phone": null,
    "lat": 19.244552,
    "lng": 72.849377,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/man-mandir-silks--e129926",
    "addedOn": "2026-12-28"
  },
  {
    "id": "pleats-by-kaksha-dimple",
    "slug": "pleats-by-kaksha-dimple",
    "name": "Pleats by Kaksha & Dimple",
    "area": "Borivali West",
    "region": "western-mumbai",
    "address": "301, A-Wing, Aquaria Grande, Devidas Lane, Cross Road, Borivali West 400103",
    "phone": null,
    "lat": 19.241703,
    "lng": 72.850043,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/pleats-by-kaksha-&-dimple--e105102",
    "addedOn": "2026-12-31"
  },
  {
    "id": "doree-by-kavita-nagia",
    "slug": "doree-by-kavita-nagia",
    "name": "Doree by Kavita Nagia",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "19, EMP 62, Evershine Phase IV, Sun CHS, Thakur Village 400101",
    "phone": null,
    "lat": 19.206224,
    "lng": 72.870129,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/doree-by-kavita-nagia--e241915",
    "addedOn": "2026-12-31"
  },
  {
    "id": "pristine-by-unatti-gandhi",
    "slug": "pristine-by-unatti-gandhi",
    "name": "Pristine by Unatti Gandhi",
    "area": "Kandivali",
    "region": "western-mumbai",
    "address": "A 402, Sangeeta Cooperative Housing Society, SV Road, Opposite Bal Bharti School, Kandivali West 400067",
    "phone": null,
    "lat": 19.208025,
    "lng": 72.838859,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/pristine-by-unatti-gandhi--e105656",
    "addedOn": "2026-12-31"
  },
  {
    "id": "renus-sarees",
    "slug": "renus-sarees",
    "name": "Renus Sarees",
    "area": "Thane",
    "region": "mumbai-region",
    "address": "17/501, Siddhachal, Phase 3, Thane 400601",
    "phone": null,
    "lat": 19.211091,
    "lng": 72.982865,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/renus-sarees--e54707",
    "addedOn": "2026-12-31"
  },
  {
    "id": "patel-sarees-pvt-ltd",
    "slug": "patel-sarees-pvt-ltd",
    "name": "Patel Sarees Pvt. Ltd.",
    "area": "Thane",
    "region": "mumbai-region",
    "address": "Station Road, Thane West 400601",
    "phone": null,
    "lat": 19.211541,
    "lng": 72.983165,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/patel-sarees-pvt-ltd--e219169",
    "addedOn": "2026-12-31"
  },
  {
    "id": "kalyan-jewellers-thane-west",
    "slug": "kalyan-jewellers-thane-west",
    "name": "Kalyan Jewellers, Thane West",
    "area": "Thane",
    "region": "mumbai-region",
    "address": "Prabhat Plaza, Shivaji Road 400602, Thane West",
    "phone": null,
    "lat": 19.186494,
    "lng": 72.997055,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "road-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/kalyan-jewellers-thane-west--e194081",
    "addedOn": "2026-12-31"
  },
  {
    "id": "9-blings",
    "slug": "9-blings",
    "name": "9 Blings",
    "area": "Ghatkopar",
    "region": "eastern-mumbai",
    "address": "Shop 34, Saikrupa Shopping Centre, 104, Garodia Nagar, Ghatkopar East 400077",
    "phone": null,
    "lat": 19.079224,
    "lng": 72.90566,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/9-blings--e104836",
    "addedOn": "2026-12-31"
  },
  {
    "id": "orra-powai",
    "slug": "orra-powai",
    "name": "Orra, Powai",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "19, Galleria Shopping Aracade, Hiranandani Gardens, Powai 400076",
    "phone": null,
    "lat": 19.122848,
    "lng": 72.912281,
    "categories": [
      "jewellery",
      "wedding"
    ],
    "tags": [
      "jewellery",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Jewellery Store",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-jewellery/orra-powai--e131498",
    "addedOn": "2026-12-31"
  },
  {
    "id": "parshwa-designer-sarees",
    "slug": "parshwa-designer-sarees",
    "name": "Parshwa Designer Sarees",
    "area": "Dadar-Matunga",
    "region": "central-mumbai",
    "address": "Shop No. 1, Bhiwandiwala Bldg, Dr. B. A. Road, Near Hindmata Cinema, Dadar (E) 400014",
    "phone": null,
    "lat": 19.018415,
    "lng": 72.849956,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://weddingwire.in/bridal-lehenga/parshwa-designer-sarees--e54714",
    "addedOn": "2026-12-31"
  },
  {
    "id": "devam-house-of-luxury",
    "slug": "devam-house-of-luxury",
    "name": "Devam House Of Luxury",
    "area": "Mumbai",
    "region": "south-mumbai",
    "address": "1121, Hubtown Solaris, N.S.Phadke Road 400053, Andheri East",
    "phone": null,
    "lat": 19.139895,
    "lng": 72.829984,
    "categories": [
      "indian-wear",
      "wedding"
    ],
    "tags": [
      "indian-wear",
      "wedding",
      "bridal"
    ],
    "publicRating": null,
    "publicReviewCount": null,
    "sourceCategory": "Bridal shop",
    "openingHoursNote": null,
    "reviewQuote": null,
    "approxLocation": true,
    "geocodeConfidence": "area-level",
    "sourceUrl": "https://www.weddingwire.in/bridal-lehenga/devam-house-of-luxury--e441992",
    "addedOn": "2026-12-31"
  }
];
