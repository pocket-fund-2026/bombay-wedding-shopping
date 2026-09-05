/* Blog post content -- single source of truth, loaded both by tools/build-static.js (Node,
   for pre-rendering) and by the browser (js/app.js, for client-side re-render on navigation).
   No fabricated facts about specific businesses: everything here expands on what index.html
   and data/stores.js already establish about the six areas and the Buyer Score. */
const BLOG_POSTS = [
  {
    slug: 'when-to-shop-mumbai-wedding-season-guide',
    title: 'When to Shop for a Mumbai Wedding: A Season-by-Season Guide',
    date: '2026-08-18',
    excerpt: "The same lane in Zaveri Bazaar is a completely different trip in March than it is in November. Here's how to time a Bombay wedding-shopping run.",
    tags: ['Timing', 'Planning'],
    body: `
      <p>Ask anyone who has actually shopped for a Bombay wedding and they'll tell you: the market doesn't change, but the trip does. The same jeweller who spends twenty unhurried minutes with you in April will barely look up from three other customers in December. Timing a shopping run right is as much a part of the plan as the budget.</p>
      <h2>Aug&ndash;Oct: pre-Diwali firming</h2>
      <p>Gold prices tend to firm up through this stretch as lanes fill early for Navratri buying, and jewellers get busier by the week. If you want a shopkeeper's full, unhurried attention while you compare hallmark stamps and karat weights, a weekday morning in this window is close to ideal &mdash; before the pre-Diwali rush properly sets in.</p>
      <h2>Nov&ndash;Feb: peak wedding season</h2>
      <p>This is when Mumbai's wedding quarters run at full capacity. Crowds build everywhere &mdash; bazaar lanes in <a href="/markets/zaveri-bazaar" data-link>Zaveri Bazaar</a> and <a href="/markets/mulji-jetha-kalbadevi" data-link>Kalbadevi</a> can be standing-room only after 5pm, and appointment-only ateliers in Bandra book out weeks in advance. If a <a href="/categories/wedding" data-link>bridal lehenga</a> or a made-to-measure sherwani is on the list, lock in a fitting appointment at least three weeks ahead of when you actually need it, and budget extra time for every stop.</p>
      <h2>Mar&ndash;May: the best negotiation window</h2>
      <p>This is the quiet season, and it shows in how a trip actually goes: shopkeepers are hungrier for footfall, unsold stock from the last wedding season is still moving, and there's real room to negotiate in the open-lane bazaars. If your list is flexible on dates, this is when a rupee goes furthest &mdash; especially for <a href="/categories/indian-wear" data-link>sarees and fabric</a> bought by the metre in Kalbadevi.</p>
      <h2>Jun&ndash;Jul: monsoon</h2>
      <p>Footfall thins out and some lanes near Kalbadevi flood in a heavy downpour, which makes this a rough window for a first sari-hunting trip but a perfectly fine one for tailoring pickups or a quick errand to a store you've already vetted.</p>
      <h2>The short version</h2>
      <ul>
        <li>Best negotiation room: March&ndash;May</li>
        <li>Busiest, book-ahead season: November&ndash;February</li>
        <li>Best for a jeweller's full attention: weekday mornings, Aug&ndash;Oct</li>
        <li>Avoid a first big shopping trip during: peak monsoon, Jun&ndash;Jul</li>
      </ul>
      <p>For how each of the six shopping quarters actually handles a crowd, see the <a href="/#method" data-link>Buyer Score</a> methodology &mdash; "crowd &amp; timing tolerance" is one of its six weighted factors.</p>
    `,
    related: ['zaveri-bazaar-gold-buying-guide', 'six-market-mumbai-wedding-shopping-checklist', 'mumbai-wedding-shopping-budget-splits'],
  },
  {
    slug: 'zaveri-bazaar-gold-buying-guide',
    title: "Zaveri Bazaar Gold Buying Guide: How to Shop Mumbai's Oldest Jewellery Bazaar",
    date: '2026-08-24',
    excerpt: 'Deepest stock of bridal gold in the city, lane after lane of it since the 18th century — here is how to actually shop it without getting lost or overpaying.',
    tags: ['Jewellery', 'Zaveri Bazaar'],
    body: `
      <p>Zaveri Bazaar has been Mumbai's jewellery spine since the 18th century, and it still carries the deepest stock of bridal gold, kundan and diamond pieces in the city &mdash; lane after lane of showrooms packed around Mumbadevi Temple. It rates 4.3 out of 5 on Bombay Bride's <a href="/#method" data-link>Buyer Score</a>, the highest of the six quarters, largely on the strength of negotiation room and how deep the stock actually goes once you start asking.</p>
      <h2>Where to start</h2>
      <p>A handful of long-standing houses anchor the bazaar and are a reasonable first stop before you branch into the smaller family-run counters lining the side lanes:</p>
      <ul>
        <li><strong>Tribhovandas Bhimji Zaveri (TBZ)</strong> &mdash; the flagship most brides start with, trading since 1864</li>
        <li><strong>P N Gadgil &amp; Sons</strong> &mdash; a Maharashtrian gold house particularly strong on mangalsutra design</li>
        <li><strong>Waman Hari Pethe Jewellers</strong> &mdash; old-guard gold, trading since 1909</li>
        <li><strong>Popley &amp; Sons</strong> &mdash; diamond and kundan sets</li>
      </ul>
      <p>Beyond these, dozens of family-run counters line every side lane off Zaveri Bazaar Road &mdash; this is where most of the bazaar's real negotiation room lives, but it's also where doing your homework first matters most.</p>
      <h2>Buying safely: what actually matters</h2>
      <p>Zaveri Bazaar's own strength &mdash; deep, dense, competitive stock &mdash; is also why "hallmark &amp; authenticity trust" carries real weight (24%) in how Bombay Bride rates it. A few things worth doing before you commit to a set:</p>
      <ul>
        <li><strong>Check the BIS hallmark</strong> on every gold piece &mdash; it's the government-mandated purity certification, and a legitimate jeweller will show it without hesitation.</li>
        <li><strong>Ask for a written bill</strong> that itemises weight, purity (karat) and making charges separately &mdash; making charges are where negotiation room usually lives, not the gold rate itself, which is fixed daily.</li>
        <li><strong>Compare across at least two or three counters</strong> before committing &mdash; the bazaar's density is exactly what makes this practical here in a way it isn't in a single boutique.</li>
        <li><strong>Bring someone who can read a hallmark</strong> if you're not confident doing it yourself &mdash; a second, experienced pair of eyes is standard practice here, not a sign of distrust.</li>
      </ul>
      <h2>When to go</h2>
      <p>See the full <a href="/blog/when-to-shop-mumbai-wedding-season-guide" data-link>season-by-season guide</a>, but the short version for Zaveri Bazaar specifically: weekday mornings outside of Nov&ndash;Feb wedding season get you the most unhurried attention from a shopkeeper who has time to actually walk you through hallmark and purity.</p>
      <p>Browse the full <a href="/markets/zaveri-bazaar" data-link>Zaveri Bazaar</a> writeup, or head straight to the <a href="/map" data-link>map</a> to see every listed store in the bazaar plotted with directions.</p>
    `,
    related: ['when-to-shop-mumbai-wedding-season-guide', 'six-market-mumbai-wedding-shopping-checklist', 'mumbai-wedding-shopping-budget-splits'],
  },
  {
    slug: 'saree-or-lehenga-where-to-shop-mumbai',
    title: 'Saree or Lehenga? Where to Shop for Each in Mumbai',
    date: '2026-08-29',
    excerpt: "Wholesale saree halls and designer lehenga ateliers pull from two different parts of the city entirely. Here's the case for each, and where they actually are.",
    tags: ['Sarees', 'Lehengas', 'Indian Wear'],
    body: `
      <p>The bridal saree and the bridal lehenga pull from two genuinely different parts of Mumbai's wedding-shopping map &mdash; different quarters, different buying logic, and different kinds of trip. Neither is the "right" answer; it depends on what the rest of the wedding looks like.</p>
      <h2>The case for a saree: Mulji Jetha &amp; Kalbadevi</h2>
      <p>Mumbai's wholesale saree and fabric core sits one lane over from Zaveri Bazaar's gold, in <a href="/markets/mulji-jetha-kalbadevi" data-link><strong>Mulji Jetha &amp; Kalbadevi</strong></a> &mdash; textile halls stacked floor to ceiling with Banarasi, Paithani and Kanjeevaram silk, sold by people who've been measuring out zari for decades. <strong>Mulji Jetha Cloth Market</strong> is the wholesale hall itself, hundreds of stalls under one roof; <strong>Kimatrai Fabrics</strong> specialises in bridal fabric and dupattas. This is a fabric-by-the-metre, blouse-piece-haggling kind of trip &mdash; it rewards knowing roughly what you want and having room in the schedule to compare.</p>
      <p>For a more curated, temple-jewellery-adjacent saree trip, <a href="/markets/dadar-matunga" data-link><strong>Dadar&ndash;Matunga</strong></a> is the other real option &mdash; Nalli Silk Sarees' Matunga branch (the Mumbai outpost of the Chennai Kanjeevaram flagship) anchors a cluster of Kanjeevaram and nauvari-drape specialists.</p>
      <h2>The case for a lehenga: Bandra's Hill &amp; Linking Road</h2>
      <p>Designer ateliers and boutique lehenga studios cluster in <a href="/markets/bandra-hill-linking-road" data-link><strong>Bandra</strong></a> rather than open bazaar lanes &mdash; fixed prices, an appointment culture, and the shortest tailoring turnaround in the city if you're paying for it. It's the strongest quarter for a styled, made-to-measure lehenga fitting, though it means booking ahead rather than walking in, especially in wedding season.</p>
      <p>Individual bridal-wear stores worth knowing across the city's lehenga-focused listings include <a href="/stores/manpasand-bridal" data-link>Manpasand Bridal</a> and <a href="/stores/chamee-and-palak" data-link>Chamee and Palak</a> in Dadar&ndash;Matunga, and <a href="/stores/zarkash-bridals" data-link>Zarkash Bridals</a> and <a href="/stores/sony-bridals" data-link>Sony Bridals</a> in Kalbadevi for a more bazaar-adjacent option at a different price point than Bandra's ateliers.</p>
      <h2>Why not both?</h2>
      <p>Most real wedding shopping lists don't pick one lane and stay there &mdash; a bride buying her reception lehenga in Bandra might still make the trip to Kalbadevi for a mother's or sister's saree, where the wholesale pricing makes more sense for a guest outfit. The two quarters are a 20&ndash;30 minute drive apart depending on traffic, which makes a combined trip realistic if you plan the order (bazaar first, while you're fresh and have patience for negotiation; boutique appointment second, once you know your budget).</p>
      <p>See the full <a href="/categories/indian-wear" data-link>Indian Wear directory</a> (70 stores) or the <a href="/categories/wedding" data-link>Wedding category</a> for the complete list, each with address, hours and public ratings.</p>
    `,
    related: ['six-market-mumbai-wedding-shopping-checklist', 'zaveri-bazaar-gold-buying-guide', 'groom-sherwani-shopping-guide-mumbai'],
  },
  {
    slug: 'six-market-mumbai-wedding-shopping-checklist',
    title: 'The Six-Market Mumbai Wedding Shopping Checklist',
    date: '2026-09-01',
    excerpt: 'A practical order-of-operations for covering all six of Bombay’s wedding-shopping quarters without wasting a single day of the trip.',
    tags: ['Planning', 'Checklist'],
    body: `
      <p>A full Bombay wedding list eventually touches all six of the city's shopping quarters &mdash; but visiting them in the wrong order, or on the wrong day, is how a trip burns a full day in traffic for very little. Here's a practical way to sequence it, quarter by quarter.</p>
      <h2>1. Zaveri Bazaar &mdash; bridal gold, first</h2>
      <p>Gold buying rewards patience and a clear head, so do it early in the trip rather than as a rushed last stop. See the full <a href="/blog/zaveri-bazaar-gold-buying-guide" data-link>gold buying guide</a> for what to check before committing to a set.</p>
      <h2>2. Mulji Jetha &amp; Kalbadevi &mdash; sarees and fabric, same day</h2>
      <p>One lane over from the gold, so it's realistic to cover both in a single trip &mdash; wholesale saree halls and dupatta specialists for bridal red, Banarasi or Kanjeevaram silk bought by the metre.</p>
      <h2>3. Dadar&ndash;Matunga &mdash; nauvari, temple jewellery, flowers</h2>
      <p>Best saved for a morning visit: Kabutar Khana's flower stalls for gajra, garlands and mandap phool are best bought the morning of, and the nauvari-drape and temple-jewellery specialists along Ranade Road keep more traditional hours.</p>
      <h2>4. Crawford Market &amp; Lalbaug &mdash; the hundred small things</h2>
      <p>Not glamorous, but this is where a wedding list actually gets finished &mdash; décor, invitation cards, dry fruit trays for gifting. Card printers cluster toward Bhuleshwar and most offer same-week proofing, which makes this a good stop once the guest count is locked.</p>
      <h2>5. Bandra &mdash; Hill &amp; Linking Road &mdash; designer pieces, by appointment</h2>
      <p>Book this before you land in the city, not after. Designer lehengas and made-to-measure sherwanis need a fitting appointment, and the shortest tailoring turnaround in the city still needs lead time &mdash; three weeks or more in Nov&ndash;Feb wedding season.</p>
      <h2>6. Colaba Causeway &mdash; guest jewellery and accessories, last</h2>
      <p>Treat this as the accessory run, not the main list &mdash; export-surplus stalls and street jewellery for guest outfits, mehendi artists working seasonally near the Cusrow Baug corner. It's a good last stop precisely because it's low-stakes: nothing here needs the unhurried attention gold or a bridal fitting does.</p>
      <h2>Putting it together</h2>
      <p>A realistic version of this trip runs 3&ndash;4 days if the list is genuinely full: gold and sarees on day one (they're a short drive apart), Dadar&ndash;Matunga and Crawford Market on day two, the Bandra appointment on whichever day it's booked, and Colaba worked in whenever there's a spare afternoon near South Mumbai. See <a href="/#season" data-link>when to go</a> for how the calendar changes all of this, or jump straight to the <a href="/map" data-link>interactive map</a> to plot your own route across all 99 listed stores.</p>
    `,
    related: ['when-to-shop-mumbai-wedding-season-guide', 'saree-or-lehenga-where-to-shop-mumbai', 'groom-sherwani-shopping-guide-mumbai'],
  },
  {
    slug: 'groom-sherwani-shopping-guide-mumbai',
    title: "A Groom's Guide to Sherwani Shopping in Mumbai",
    date: '2026-09-03',
    excerpt: "Most Mumbai wedding-shopping coverage skews bridal. Here's the groom's side of the list — sherwani, suiting, and where made-to-measure actually beats off-the-rack.",
    tags: ['Groom', 'Sherwani'],
    body: `
      <p>Most of what gets written about Mumbai wedding shopping — including a fair bit of this site — skews toward the bride's list. The groom's list is shorter, but it isn't simpler: a sherwani that fits badly is exactly as visible in photos as a lehenga that does, and the made-to-measure-versus-off-the-rack decision matters more here than almost anywhere else on the list.</p>
      <h2>Off-the-rack vs. made-to-measure</h2>
      <p>An off-the-rack sherwani can be altered — taken in at the waist, hemmed, sleeves adjusted — but the shoulder line and the drape of the coat itself are much harder to fix after the fact. If the budget and timeline allow it, made-to-measure is the safer bet for the actual wedding-day outfit; off-the-rack works better for sangeet or reception looks where a slightly less exact fit matters less and the turnaround is same-week rather than same-month.</p>
      <h2>Where to go: <a href="/markets/bandra-hill-linking-road" data-link>Bandra's Hill &amp; Linking Road</a></h2>
      <p>This is the same quarter that anchors the site's designer-lehenga coverage, and for the same reason: fixed prices, an appointment culture, and the shortest tailoring turnaround in the city if you're paying for it. It's the strongest pick specifically for a made-to-measure sherwani or suiting with a styled fitting. Book the appointment before you land in the city, not after — three weeks' lead time or more in Nov&ndash;Feb wedding season, per the <a href="/blog/when-to-shop-mumbai-wedding-season-guide" data-link>season guide</a>.</p>
      <h2>Tailoring and made-to-measure, beyond Bandra</h2>
      <p>Bandra isn't the only option for tailoring work specifically. <a href="/stores/nikhaar-creations" data-link>Nikhaar Creations</a>, also in Bandra, is listed in our directory as a tailor with a 4.7/5 public rating from 218 reviews and is tagged for custom and made-to-measure work. Further south, <a href="/stores/stylein-studio" data-link>Stylein Studio</a> in Kalbadevi and <a href="/stores/indian-art-ethnic-wear" data-link>Indian Art Ethnic Wear</a> are both listed men's clothing stores, worth checking if the trip already has a Kalbadevi leg for saree or fabric shopping and a menswear stop makes sense on the same day.</p>
      <h2>Renting instead of buying</h2>
      <p>Not every groom's sherwani needs to be bought outright, especially for a single wear. <a href="/stores/jain-collection" data-link>Jain Collection</a> is listed in our directory specifically as a wedding dress rental service, tagged for both bride and groom, with a 4.5/5 rating from 2,900 public reviews — one public reviewer specifically noted it "provide[s] wedding clothes on rent for bride and groom." Worth a look before committing to a made-to-measure purchase, particularly for a sangeet or reception outfit rather than the main ceremony.</p>
      <h2>The short version</h2>
      <ul>
        <li>Wedding-day sherwani: made-to-measure if the budget and timeline allow it — book Bandra 3+ weeks out in season</li>
        <li>Sangeet/reception looks: off-the-rack or rental is a reasonable trade-off for a faster turnaround</li>
        <li>Already doing a Kalbadevi saree run? Stylein Studio and Indian Art Ethnic Wear are both menswear stops on the same map</li>
      </ul>
      <p>See the full <a href="/categories/wedding" data-link>Wedding category</a> directory or the <a href="/map" data-link>interactive map</a> for every listed store with address, hours and directions.</p>
    `,
    related: ['saree-or-lehenga-where-to-shop-mumbai', 'when-to-shop-mumbai-wedding-season-guide'],
  },
  {
    slug: 'mumbai-wedding-shopping-budget-splits',
    title: 'How to Split a Mumbai Wedding Shopping Budget Across the Six Quarters',
    date: '2026-09-05',
    excerpt: "The bazaars and the boutiques reward completely different budgeting logic. Here's how to decide what goes where before you've spent a rupee.",
    tags: ['Planning', 'Budget'],
    body: `
      <p>We don't publish rupee figures on this site — real prices move with the gold rate, the season and the specific piece, and a number printed today is stale by next wedding season. What's more durable is the logic of <em>where</em> a given budget stretches furthest, because that comes down to how each quarter is actually structured, not what things cost this month.</p>
      <h2>Wholesale bazaars: budget stretches furthest with patience</h2>
      <p><a href="/markets/zaveri-bazaar" data-link>Zaveri Bazaar</a> and <a href="/markets/mulji-jetha-kalbadevi" data-link>Mulji Jetha &amp; Kalbadevi</a> are both rated highest on the Buyer Score's "negotiation room" factor (28% weight, the single biggest of the six) — and that's because the density of competing counters is what creates the room to negotiate in the first place. A budget that has to cover bridal gold and a saree or lehenga fabric will generally go further here than anywhere else on the list, but only if there's time in the schedule to compare two or three counters rather than committing at the first one. Rushed bazaar shopping gives up the exact advantage that makes the bazaar worth visiting.</p>
      <h2>Designer boutiques: budget buys certainty, not room</h2>
      <p><a href="/markets/bandra-hill-linking-road" data-link>Bandra's Hill &amp; Linking Road</a> quarter runs on fixed prices and an appointment culture — what a budget buys here is certainty (a known price, a known turnaround, a styled fitting) rather than negotiation room. That's the right trade-off for a piece where fit and turnaround matter more than getting the best possible price — a wedding-day lehenga or sherwani, for instance — and the wrong one for a guest outfit or something more replaceable.</p>
      <h2>The small stuff adds up faster than it looks</h2>
      <p><a href="/markets/crawford-market-lalbaug" data-link>Crawford Market &amp; Lalbaug</a> covers décor, invitation cards and gifting — individually cheap line items that multiply fast once the guest count is locked. It's worth budgeting for this quarter as its own line item rather than an afterthought, precisely because "small and cheap per unit" becomes a real number at wedding-list scale.</p>
      <h2>A practical split</h2>
      <ul>
        <li><strong>Biggest single-item spend (bridal gold, main lehenga/sherwani):</strong> decide fixed-price-boutique vs. negotiate-at-the-bazaar first — this decision shapes the rest of the budget more than any other.</li>
        <li><strong>Fabric and sarees:</strong> bazaar pricing (Kalbadevi) almost always beats a fixed-price equivalent, if there's time to shop it properly.</li>
        <li><strong>Guest and accessory jewellery:</strong> <a href="/markets/colaba-causeway" data-link>Colaba Causeway</a> is the lowest-cost-per-rupee quarter on the Buyer Score for exactly this — not the place for the main list, but the right place for volume.</li>
        <li><strong>Décor, cards, gifting:</strong> budget it as its own category, not a rounding error on top of the rest.</li>
      </ul>
      <p>See the <a href="/#method" data-link>full Buyer Score methodology</a> for how negotiation room, stock depth and the other four factors are weighted, or browse the <a href="/markets" data-link>six shopping quarters</a> individually to see which one actually matches a given line item on the list.</p>
    `,
    related: ['zaveri-bazaar-gold-buying-guide', 'six-market-mumbai-wedding-shopping-checklist'],
  },
];

