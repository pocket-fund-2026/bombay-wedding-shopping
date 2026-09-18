import re, json, time, urllib.request, urllib.parse, sys

IN_FILE = sys.argv[1] if len(sys.argv) > 1 else 'raw-listings.txt'
OUT_FILE = sys.argv[2] if len(sys.argv) > 2 else 'parsed-stores.json'

RAW = open(IN_FILE, encoding='utf-8').read()
blocks = [b.strip() for b in RAW.split('\n\n') if b.strip()]

AREA_KEYWORDS = [
    # specific landmarks first -- these must win over the broader road-name matches below
    # (Borivali has its own "Mini Zaveri Bazaar" market nickname -- must be checked before the
    # real Zaveri Bazaar/Kalbadevi keywords below or it wrongly matches on that substring)
    ('Borivali', 'Borivali West', 'western-mumbai'),
    ('Zaveri Bazaar', 'Kalbadevi', 'south-mumbai'),
    ('Zaveri Bazar', 'Kalbadevi', 'south-mumbai'),
    ('Kalbadevi', 'Kalbadevi', 'south-mumbai'),
    ('Girgaon', 'Girgaon', 'south-mumbai'),
    ('J.S.S. Road', 'Girgaon', 'south-mumbai'),
    ('Prabhadevi', 'Prabhadevi', 'central-mumbai'),
    ('Shankar Ghanekar', 'Prabhadevi', 'central-mumbai'),
    ('Juhu', 'Juhu', 'western-mumbai'),
    ('Mahim', 'Mahim', 'central-mumbai'),
    ('Breach Candy', 'Breach Candy', 'south-mumbai'),
    ('Cumballa Hill', 'Breach Candy', 'south-mumbai'),
    ('Bhulabhai Desai', 'Breach Candy', 'south-mumbai'),
    ('Phoenix', 'Lower Parel', 'central-mumbai'),
    ('Palladium', 'Lower Parel', 'central-mumbai'),
    ('Raghuvanshi Mills', 'Lower Parel', 'central-mumbai'),
    ('Sun Mill Compound', 'Lower Parel', 'central-mumbai'),
    ('Sayani Rd', 'Lower Parel', 'central-mumbai'),
    ('K Dubash Marg', 'Fort', 'south-mumbai'),
    ('Dubash Marg', 'Fort', 'south-mumbai'),
    ('Military Square Lane', 'Fort', 'south-mumbai'),
    ('Chhatrapati Shivaji Maharaj Marg', 'Fort', 'south-mumbai'),
    ('Forbes St', 'Fort', 'south-mumbai'),
    ('Dr Gopalrao Deshmukh Marg', 'Malabar Hill', 'south-mumbai'),
    ('Chowpatty', 'Malabar Hill', 'south-mumbai'),
    ('Sandhurst Bridge', 'Malabar Hill', 'south-mumbai'),
    ('Dr RG Thadani Marg', 'Worli', 'central-mumbai'),
    ('Thadani Marg', 'Worli', 'central-mumbai'),
    ('Kings Cir', 'Dadar-Matunga', 'central-mumbai'),
    ('Kings Circle', 'Dadar-Matunga', 'central-mumbai'),
    ('New Kazi St', 'Kalbadevi', 'south-mumbai'),
    ('Kumbharwada', 'Kalbadevi', 'south-mumbai'),
    ('ME Sarang Marg', 'Kalbadevi', 'south-mumbai'),
    ('14th Rd', 'Bandra', 'western-mumbai'),
    ('Hasnabad', 'Bandra', 'western-mumbai'),
    ('Ranade Rd', 'Dadar-Matunga', 'central-mumbai'),
    ('Joshi Marg', 'Dadar-Matunga', 'central-mumbai'),
    ('Joshi Rd', 'Dadar-Matunga', 'central-mumbai'),
    ('Dada Saheb Phalke', 'Dadar-Matunga', 'central-mumbai'),
    ('Bandra', 'Bandra', 'western-mumbai'),
    ('Khar', 'Khar', 'western-mumbai'),
    ('Santacruz', 'Santacruz', 'western-mumbai'),
    ('Waterfield', 'Bandra', 'western-mumbai'),
    ('Linking Rd', 'Bandra', 'western-mumbai'),
    ('Linking Road', 'Bandra', 'western-mumbai'),
    ('Hill Rd', 'Bandra', 'western-mumbai'),
    ('Hill Road', 'Bandra', 'western-mumbai'),
    ('Turner Road', 'Bandra', 'western-mumbai'),
    ('New Link Rd', 'Andheri West', 'western-mumbai'),
    ('JP Rd', 'Andheri West', 'western-mumbai'),
    ('Adani Western', 'Andheri West', 'western-mumbai'),
    ('Kandivali', 'Kandivali', 'western-mumbai'),
    ('Senapati Bapat Marg', 'Dadar-Matunga', 'central-mumbai'),
    ('Matunga', 'Dadar-Matunga', 'central-mumbai'),
    ('Dadar', 'Dadar-Matunga', 'central-mumbai'),
    ('Hindamata', 'Dadar-Matunga', 'central-mumbai'),
    ('King Circle', 'Dadar-Matunga', 'central-mumbai'),
    ('Kala Ghoda', 'Fort', 'south-mumbai'),
    ('Flora Fountain', 'Fort', 'south-mumbai'),
    ('Fort', 'Fort', 'south-mumbai'),
    ('Crawford Market', 'Crawford Market', 'south-mumbai'),
    ('kabutar Khana', 'Kalbadevi', 'south-mumbai'),
    ('Kabutar Khana', 'Kalbadevi', 'south-mumbai'),
    ('Marine St', 'Kalbadevi', 'south-mumbai'),
    ('Mohammed Ali Road', 'Kalbadevi', 'south-mumbai'),
    ('Zakeria Masjid', 'Kalbadevi', 'south-mumbai'),
    ('CP Tank', 'Kalbadevi', 'south-mumbai'),
    ('Nepean Sea', 'Malabar Hill', 'south-mumbai'),
    ('Altamount', 'Malabar Hill', 'south-mumbai'),
    ('Lokmanya Tilak Rd', 'Crawford Market', 'south-mumbai'),
    ('Agripada', 'Kalbadevi', 'south-mumbai'),
    ('Govandi', 'Govandi', 'eastern-mumbai'),
    ('Pokharan', 'Thane', 'central-mumbai'),
    ('Sahar', 'Andheri West', 'western-mumbai'),
    ('Ramachandra', 'Bandra', 'western-mumbai'),
    ('Swami Vivekanand Rd', 'Santacruz', 'western-mumbai'),
    ('S.V. Road', 'Santacruz', 'western-mumbai'),
    ('Natraj Market', 'Santacruz', 'western-mumbai'),
    ('Vishnudham', 'Bandra', 'western-mumbai'),
    ('14th Road', 'Bandra', 'western-mumbai'),
    ('Nehru Rd', 'Vile Parle', 'western-mumbai'),
    ('Jawaharlal Nehru', 'Vile Parle', 'western-mumbai'),
]

def guess_area(addr, name):
    hay = f'{addr} {name}'
    for kw, area, region in AREA_KEYWORDS:
        if kw.lower() in hay.lower():
            return area, region
    return 'Mumbai', 'south-mumbai'

rating_re = re.compile(r'^(\d\.\d)\((\d+(?:\.\d)?K?)\)\s*·\s*(.+)$')
phone_re = re.compile(r'(\d{5,6}\s?\d{4,6}|\d{3}\s?\d{4}\s?\d{4})$')

records = []
for b in blocks:
    lines = [l.strip() for l in b.split('\n') if l.strip()]
    if lines and lines[0].lower() == 'sponsored':
        lines = lines[1:]
    if not lines:
        continue
    name = lines[0]
    rating = review_count = category = None
    address = phone = None
    hours = None
    quote = None
    rest = []
    for l in lines[1:]:
        m = rating_re.match(l)
        if m and rating is None:
            rating = float(m.group(1))
            rc = m.group(2)
            review_count = int(float(rc.replace('K', '')) * 1000) if 'K' in rc else int(rc)
            category = m.group(3).strip()
            continue
        if l.lower().startswith('open') and hours is None:
            hours = l
            continue
        if l.startswith('"') and quote is None:
            quote = l.strip('"')
            continue
        # No public rating found for this store (we don't fabricate one) -- 'Category: X' is
        # a category-only line for exactly that case, since the normal 'rating(count) · category'
        # line is the only place category is otherwise parsed from.
        if l.startswith('Category:') and category is None:
            category = l[len('Category:'):].strip()
            continue
        rest.append(l)
    # address/phone line: first of `rest` that isn't an amenities-only line
    for l in rest:
        pm = phone_re.search(l)
        if pm:
            phone = pm.group(1)
            address = l[:pm.start()].rstrip(' ·').strip()
            if not address:
                address = 'Mumbai'
        elif address is None and ('·' in l or len(l.split()) > 2) and 'delivery' not in l.lower() and 'pick-up' not in l.lower() and 'service' not in l.lower() and 'appointment' not in l.lower():
            address = l.strip()
    if address is None:
        address = 'Mumbai (address as listed not resolvable to a street address)'
    area, region = guess_area(address, name)
    records.append({
        'name': name, 'rating': rating, 'reviewCount': review_count, 'category': category,
        'address': address, 'phone': phone, 'hoursNote': hours, 'reviewQuote': quote, 'area': area, 'region': region,
    })

print(f'Parsed {len(records)} records', file=sys.stderr)

def try_query(q):
    url = 'https://nominatim.openstreetmap.org/search?' + urllib.parse.urlencode({'q': q, 'format': 'json', 'limit': 1, 'countrycodes': 'in'})
    req = urllib.request.Request(url, headers={'User-Agent': 'bombay-wedding-shopping-prototype/1.0 (dev@pocket-fund.com)'})
    with urllib.request.urlopen(req, timeout=10) as r:
        data = json.loads(r.read().decode())
        if data:
            lat, lon = float(data[0]['lat']), float(data[0]['lon'])
            # sanity: must land within greater Mumbai bounding box
            if 18.85 <= lat <= 19.35 and 72.75 <= lon <= 73.10:
                return lat, lon
    return None

def geocode(addr, area, name):
    road_seg = None
    for part in reversed(addr.split(',')):
        part = part.strip()
        if re.search(r'\b(road|rd|marg|street|st|lane|ln|circle|cross)\b', part, re.I):
            road_seg = part
            break
    # NOTE: deliberately does NOT fall back to a bare f'{area}, Mumbai, India' query. That
    # query used to be tried last, and for the common case of area == 'Mumbai' (guess_area()'s
    # own default when no keyword matches) it resolves to "Mumbai, Mumbai, India" -- which
    # Nominatim happily "matches" to some unrelated specific building whose address text
    # contains the word "mumbai" (verified: it returned a Bandra Kurla Complex office building
    # at 19.0592671, 72.8613260). Every store whose real address failed to geocode collapsed
    # onto that single coincidental point instead of correctly falling through to this
    # function's caller, which has its own honest, jittered AREA_FALLBACK for exactly this case.
    for q in filter(None, [
        f'{addr}, {area}, Mumbai, India',
        f'{road_seg}, {area}, Mumbai, India' if road_seg else None,
    ]):
        try:
            res = try_query(q)
            if res:
                return res[0], res[1], True
        except Exception as e:
            print(f'geocode fail for {name} ({q}): {e}', file=sys.stderr)
        time.sleep(1.05)
    return None, None, False

AREA_FALLBACK = {
    'Bandra': (19.0596, 72.8295), 'Khar': (19.0728, 72.8375), 'Santacruz': (19.0822, 72.8412),
    'Andheri West': (19.1358, 72.8354), 'Kandivali': (19.2039, 72.8527), 'Dadar-Matunga': (19.0210, 72.8480),
    'Fort': (18.9339, 72.8347), 'Crawford Market': (18.9470, 72.8342), 'Kalbadevi': (18.9518, 72.8270),
    'Malabar Hill': (18.9548, 72.7969), 'Govandi': (19.0546, 72.9169), 'Thane': (19.2183, 72.9781),
    'Vile Parle': (19.0996, 72.8461),
    'Girgaon': (18.9515, 72.8226), 'Prabhadevi': (19.0176, 72.8296), 'Borivali West': (19.2307, 72.8567),
    'Juhu': (19.1075, 72.8263), 'Mahim': (19.0410, 72.8397), 'Breach Candy': (18.9677, 72.8081),
    'Mumbai': (19.0760, 72.8777),
}

for rec in records:
    lat, lng, geocoded = geocode(rec['address'], rec['area'], rec['name'])
    if lat is None:
        base_lat, base_lng = AREA_FALLBACK.get(rec['area'], AREA_FALLBACK['Mumbai'])
        # small deterministic jitter so fallback pins don't stack exactly on the area center
        h = sum(ord(c) for c in rec['name'])
        lat = base_lat + ((h % 17) - 8) * 0.0012
        lng = base_lng + ((h % 13) - 6) * 0.0012
    rec['lat'] = lat
    rec['lng'] = lng
    rec['geocoded'] = geocoded
    time.sleep(1.05)

with open(OUT_FILE, 'w', encoding='utf-8') as f:
    json.dump(records, f, ensure_ascii=False, indent=2)

geocoded_n = sum(1 for r in records if r['geocoded'])
print(f'Done. {geocoded_n}/{len(records)} geocoded via Nominatim, rest used area-center fallback.', file=sys.stderr)
