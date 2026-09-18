import json, re, os

records = json.load(open('parsed-stores.json', encoding='utf-8'))
for extra in ['parsed-stores-2.json', 'parsed-stores-3.json']:
    if os.path.exists(extra):
        records += json.load(open(extra, encoding='utf-8'))

def norm_name(n):
    return re.sub(r'[^a-z0-9]+', '', n.lower())

deduped = []
seen = set()
for r in records:
    k = norm_name(r['name'])
    if k in seen:
        continue
    seen.add(k)
    deduped.append(r)
print(f'{len(records)} parsed records -> {len(deduped)} after de-duplicating repeats across batches')
records = deduped

def slugify(s):
    s = re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
    return s[:60].rstrip('-')

CATEGORY_MAP = {
    'bridal shop': (['indian-wear', 'wedding'], ['indian-wear', 'wedding', 'bridal']),
    'jewellery store': (['jewellery', 'wedding'], ['jewellery', 'wedding', 'bridal']),
    'wedding store': (['indian-wear', 'wedding'], ['indian-wear', 'wedding', 'bridal']),
    'wedding dress rental service': (['indian-wear', 'wedding'], ['indian-wear', 'wedding', 'bridal', 'custom']),
    'clothing shop': (['fashion'], ['fashion']),
    'clothing store': (['fashion'], ['fashion']),
    "women's clothing store": (['fashion'], ['fashion']),
    'designer clothing store': (['fashion', 'indian-wear'], ['fashion', 'designer', 'indian-wear', 'wedding']),
    'outlet mall': (['fashion', 'markets'], ['markets', 'fashion']),
    'shopping mall': (['fashion', 'markets'], ['markets', 'fashion']),
    'market': (['markets'], ['markets']),
    'fashion designer': (['fashion', 'indian-wear'], ['fashion', 'designer', 'indian-wear', 'wedding', 'custom']),
    'tailor': (['indian-wear', 'wedding'], ['indian-wear', 'wedding', 'custom', 'tailoring']),
    'boutique': (['fashion'], ['fashion', 'designer']),
    "men's clothing store": (['fashion'], ['fashion']),
    'clothing accessories store': (['fashion'], ['fashion', 'accessories']),
}

KEYWORD_TAGS = [
    ('lehenga', 'lehenga'), ('saree', 'saree'), ('sherwani', 'sherwani'), ('gown', 'gown'),
    ('anarkali', 'anarkali'), ('kurta', 'kurta'), ('salwar', 'salwar'), ('indo western', 'indo-western'),
    ('indo-western', 'indo-western'), ('chaniya choli', 'sharara'), ('rent', 'custom'), ('hire', 'custom'),
    ('bridal', 'bridal'), ('designer', 'designer'), ('couture', 'designer'), ('groom', 'groom'),
    ('jewellers', 'gold'), ('jewellery', 'gold'), ('gold', 'gold'), ('diamond', 'diamond'),
    ('kundan', 'kundan'), ('polki', 'polki'), ('jadau', 'jadau'), ('meenakari', 'meenakari'),
]

from collections import defaultdict
coord_groups = defaultdict(list)
for r in records:
    coord_groups[(round(r['lat'], 5), round(r['lng'], 5))].append(r)
for key, group in coord_groups.items():
    if len(group) < 2:
        continue
    # spread stacked markers in a small ring so every store gets its own visible pin
    import math
    for i, r in enumerate(group):
        angle = 2 * math.pi * i / len(group)
        radius = 0.00035 + 0.00012 * (i // 8)
        r['lat'] = key[0] + radius * math.cos(angle)
        r['lng'] = key[1] + radius * math.sin(angle)

used_slugs = {}
seen_names = set()
out = []
for r in records:
    cat_key = (r['category'] or '').lower().strip()
    categories, tags = CATEGORY_MAP.get(cat_key, (['fashion'], ['fashion']))
    hay = f"{r['name']} {r['category']} {r.get('reviewQuote') or ''}".lower()
    for kw, tag in KEYWORD_TAGS:
        if kw in hay and tag not in tags:
            tags = tags + [tag]
    base_slug = slugify(r['name'])
    slug = base_slug
    n = 2
    while slug in used_slugs:
        slug = f'{base_slug}-{n}'; n += 1
    used_slugs[slug] = True

    out.append({
        'id': slug,
        'slug': slug,
        'name': r['name'].strip(),
        'area': r['area'],
        'region': r['region'],
        'address': r['address'],
        'phone': r['phone'],
        'lat': round(r['lat'], 6),
        'lng': round(r['lng'], 6),
        'categories': categories,
        'tags': tags,
        'publicRating': r['rating'],
        'publicReviewCount': r['reviewCount'],
        'sourceCategory': r['category'],
        'openingHoursNote': r['hoursNote'],
        'reviewQuote': r['reviewQuote'],
        'approxLocation': not r.get('geocoded', False) or True,  # always shown as approximate — see note below
        'geocodeConfidence': 'road-level' if r.get('geocoded') else 'area-level',
    })

lines = []
lines.append('/* REAL store listings, supplied by the user from Google Maps search results and parsed/')
lines.append('   geocoded for this prototype (tools/parse_and_geocode.py, OpenStreetMap Nominatim).')
lines.append('   name, address, phone, publicRating, publicReviewCount, sourceCategory and reviewQuote')
lines.append('   are the real values as pasted. Coordinates are geocoded from the address text, not')
lines.append('   confirmed against the storefront -- treat as approximate. Neither we nor the user has')
lines.append('   independently re-verified these are current (hours/phone/stock can change); no curated')
lines.append("   editorial score is attached to these -- see the site's own six-quarter Buyer Score for")
lines.append('   that. */')
lines.append('const STORES = ' + json.dumps(out, ensure_ascii=False, indent=2) + ';')

open('../data/stores.js', 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
print(f'wrote {len(out)} stores to data/stores.js')
