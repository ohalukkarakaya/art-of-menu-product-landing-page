# ArtOfMenu SEO pages: content brief

Every language gets the same 16 pages, one per search intent. Turkish also has `labelling` (calorie and
allergen rules), `commission` and the shop-opening guides, because the rules they explain are Turkish; `ONLY` in `tools/build.mjs` keeps it to that language. Pages are linked to each other across
languages with hreflang, so the **intent key** is fixed and the **slug** is localized.
The generator (`tools/build.mjs`) turns `seo/content/<lang>.json` into `/<lang>/<slug>/index.html`
using the Apple-style design of `classic.html`.

Google penalises "scaled content" (many near-identical pages made to rank). So each page must answer
its own query with its own angle, sections and FAQ. Never reuse a paragraph between pages, and never
make a page that only swaps one keyword.

## Who we write for: owners about to buy

The reader owns or runs the business. Diners also search "qr menü" and "digital menu", and they never buy.
Owners give themselves away with words like system, software, ordering, price, create:

| Page | Main phrases |
|------|--------------|
| ordering | masadan sipariş sistemi, restoran / cafe sipariş sistemi · table ordering system, qr code ordering system · bestellsystem gastronomie · logiciel de prise de commande restaurant · sistema de pedidos para restaurantes · sistema comande ristorante |
| pricing | qr menü fiyatları · qr menu pricing · digitale speisekarte kosten |
| how-to | qr menü oluşturma · qr menu maker · digitale speisekarte erstellen · crear menú digital |
| qr-menu | qr menü sistemi, restoran qr menü · qr code menu for restaurants · digitale speisekarte · carta digital restaurante · menu digitale ristorante |
| multilingual | çok dilli qr menü |
| labelling (tr) | menülerde kalori zorunluluğu, menü kalori hesaplama, alerjen tablosu |

Skip diner phrases (qr menü okutma, menü karekod okutma), hardware (digital menu boards) and adisyon / POS
phrases as page targets: we are not a POS, and the ordering page says so in its first section.

When you edit a page's copy, set `"updated": "YYYY-MM-DD"` on it: the sitemap and the guides' dates read it.
Prices do not depend on the number of tables; do not write "unlimited tables".

## Product facts (the only claims allowed)

ArtOfMenu is a B2B SaaS for cafés, restaurants, bars and bakeries. **It is live**: the
call to action is sign-up in the panel (https://app.artofmenu.com/#/signup). The first payment is refunded on
request within 30 days. Never claim customers, reviews, ratings or results we cannot show.
No invented numbers ("increases sales by 23%"), no testimonials, no "trusted by", no "#1", no
"free" (there is no free plan or trial), no design service, no ready-made themes, no HTML/CSS theme upload.

Features (use exactly these; do not invent others):

- **QR menu**: guests scan the QR on the table; the menu opens automatically in the guest's language,
  with product photos and allergen information. The QR on the table never changes; the owner updates the menu.
- **Multiple languages**: the menu opens in the guest's phone language.
- **Labelling**: ingredients, allergens and kcal per serving on each item, typed in by the owner; allergens are
  bold in the ingredient list. ArtOfMenu does not calculate calories.
- **PDF upload** (all plans): upload the PDF menu you already have and go live the same day.
- **Own domain**: the menu opens on the business's own domain.
- **216 countries, own currency**: currency, tax display and price rounding set up per country.
- **Anonymous menu statistics**; **menu reports**: flags items that are seen but rarely opened, and
  items opened but never ordered.
- **Table ordering** (Order plan): guests send orders from the menu; the waiter sees them instantly on
  their phone (live waiter screen and notifications). Calling a waiter, asking for water or the bill from the
  table is in the **Order** plan too.
- **Weather-aware menu order**: when it gets cold, hot drinks move up; cold drinks and items about to run
  out move down. During the day only the order changes, never the price.
- **"Goes well with" suggestions** (Smart): when a guest adds an item, the menu shows the item most often
  ordered with it at that branch.
- **Daily smart pricing** (Smart): every evening it reads the branch location, weather forecast, holidays /
  special days and each item's expected demand (also learning from anonymised behaviour coefficients of
  similar businesses, never their prices) and sets tomorrow's prices **inside the minimum and maximum the
  owner sets**. Prices change at most once a day, before the day starts. Modes: approve each price,
  automatic, or off (base prices). Unapproved prices fall back to the base price.
- **Stock**: simple stock and order reports (Order); recipe-based stock (Smart): when an ingredient runs
  out, every item made with it shows as sold out on its own.
- **Counter screens** (Smart): the menu on monitors behind the counter; several screens turn pages together.
- **Privacy**: no cookies, persistent IDs or stored IPs for guests; prices are never shared between
  businesses; cancel in one step and keep using it until the paid period ends; data stays if you move to
  a smaller plan.

Plans (prices per business; yearly = 12 months for the price of 10). A business buys one main
subscription on one plan; it covers the first branch. Each additional branch is its own subscription at
the Menu price (399 ₺ / €9 / $12 a month, or 10× that a year), billed monthly under a monthly main
subscription and monthly or yearly under a yearly one, and cancellable on its own. When the main
subscription ends, every branch stops; time left on additional branches is not refunded. Every branch gets the main plan's features; upgrading
the plan upgrades all branches and changes only the main subscription's price. Never write "per branch"
prices:

| Plan  | Turkey (TRY) | Europe (EUR) | Elsewhere (USD) | Contains |
|-------|--------------|--------------|-----------------|----------|
| Menu  | 399 ₺ / mo   | €9 / mo      | $12 / mo        | QR menu, photos, allergens, languages, own domain, PDF upload, anonymous stats |
| Order | 999 ₺ / mo   | €29 / mo     | $35 / mo        | Menu + table ordering, waiter screen & notifications, simple stock & order reports |
| Smart | 1.999 ₺ / mo | €59 / mo     | $69 / mo        | Order + daily smart pricing & special-days calendar, live ordering & "goes well with", call from table, recipe stock, counter screens |

Turkish pages quote TRY, German / Spanish / Italian / French pages EUR, English pages USD (and may say
"€9 in Europe, 399 ₺ in Turkey").

## Voice

Short, plain, confident sentences, like Apple product pages. Speak to the owner ("you", "siz", "Sie",
"usted"/"tú" as is natural for small hospitality businesses in that market, "voi"/"tu" natural, "vous").
Concrete hospitality detail (a latte, a rainy Tuesday, table 4) beats abstraction.
Avoid AI tells: no "it's not X, it's Y" reveals, no "no X, no Y, no Z" lists, no sentences that trail into
extra comma clauses, no "in today's fast-paced world", no "unlock", "elevate", "seamless", "game-changer".

## Each page

- The first sentence of `lead` answers the query directly (this is what AI assistants and featured
  snippets quote).
- `answer`: a 40-70 word self-contained paragraph that defines/answers the topic and names ArtOfMenu
  once, factually. It must make sense when quoted alone.
- Commercial pages: 500-800 words in total. Guide pages (sales, menu engineering, inventory): 900-1400
  words of genuinely useful, practical advice that works even without ArtOfMenu, with ArtOfMenu mentioned
  where it honestly helps. General industry knowledge is fine (e.g. the menu engineering matrix of
  Kasavana & Smith: stars, plowhorses, puzzles, dogs). Do not cite statistics you cannot source.
- Use the market's real search phrases (see `research/google-suggest-2026-11.json`) naturally in the
  title, h1, a heading or two and the FAQ. Do not stuff them.
- FAQ questions are the questions people actually ask in that market; answers 30-80 words, factual.

## The 15 intents

| key | page angle | main queries (adapt per market) |
|-----|-----------|----------------------------------|
| `qr-menu` | Hub: what a QR menu is, what ArtOfMenu's QR menu does, who it is for, links to every other page. | qr menü / qr code menu / QR-Code-Speisekarte / menú QR, carta QR / menu QR code / menu QR code |
| `pricing` | "How much does a QR menu cost": what drives price, what each plan includes, first branch included + Menu price per extra branch, yearly saving, honest comparison of paying for software vs printing menus. Value for money (uygun fiyatlı / affordable). | qr menü fiyatları, qr menu pricing, Preise, precio, prezzi, prix |
| `restaurant` | QR menu for restaurants: courses, many items, allergens, tourists, table ordering at busy lunch. | restoran qr menü, qr menu for restaurants, … |
| `cafe` | QR menu for cafés and coffee shops (Italy: bar/caffetteria): breakfast rush, seasonal drinks, desserts pairing, weather. | kafe qr menü, qr menu for cafe |
| `bar` | QR menu for bars and pubs (Italy: cocktail bar/pub; Spain: bar de copas/tapas): night service, rounds, calling the waiter, drinks running out. | bar qr menü, qr menu bar |
| `design` | A stylish, beautiful QR menu (şık / havalı): photos, typography, brand, own domain, why design affects orders; honest that there are no ready-made themes, the design is the product's clean layout plus your photos and brand. | qr menü tasarımı / örnekleri, qr menu design, Speisekarte Design, diseño carta |
| `smart` | Smart QR menu: weather-aware order, goes-well-with, daily pricing; what "smart" means concretely. | akıllı qr menü, smart qr menu |
| `ordering` | Table ordering system: how ordering from the table works, waiter screen, calls, who it suits, what it doesn't replace (it is not a POS/payment terminal). | masadan sipariş sistemi, table ordering system, Bestellen am Tisch, pedidos desde la mesa, ordinazioni al tavolo, commande à table |
| `multilingual` | Multilingual menu for tourists: automatic language from the guest's phone, allergens, currency. Strong for TR, ES, IT, FR, DE tourism. | çok dilli menü, multilingual restaurant menu, mehrsprachige Speisekarte, carta multilingüe, menu multilingua, menu multilingue |
| `restaurant-sales` | Guide: how a restaurant earns more (restoranım nasıl daha çok kazanır): menu layout, pricing, average ticket, table turnover, waste, staff; where ArtOfMenu helps. | restoran ciro artırma, how to increase restaurant sales, Restaurant Umsatz steigern, aumentar ventas restaurante, aumentare fatturato ristorante, augmenter chiffre d'affaires restaurant |
| `bar-sales` | Guide: how a bar increases sales: drink menu, happy hour, rounds, speed of service, premium spirits, food pairing, stock. | bar ciro nasıl artırılır, how to increase bar sales, … |
| `cafe-sales` | Guide: how a café increases revenue: morning rush speed, add-ons, pairing, weather, loyalty, waste. | kafe ciro artırma, how to increase cafe sales, … |
| `menu-engineering` | Guide: menu engineering explained (matrix, contribution margin, popularity, layout), step by step, with how menu reports and smart pricing relate. | menü mühendisliği, menu engineering, … |
| `inventory` | Guide: restaurant stock / inventory control: counting, recipe costing, par levels, FIFO, waste; recipe-based stock that marks items sold out. | restoran stok takibi, restaurant inventory management, Warenwirtschaft Gastronomie, control de inventario restaurante, gestione magazzino ristorante, gestion des stocks restaurant |
| `how-to` | How to make a QR menu fast (hızlı qr menü / qr menü nasıl yapılır): step by step, from PDF in minutes, printing the QR, table stands, updating prices. | qr menü nasıl yapılır / oluşturma, how to make a qr menu, digitale Speisekarte erstellen, crear menú QR, creare menu QR, créer menu QR code |

## Output format (`seo/content/<lang>.json`)

```json
{
  "lang": "tr",
  "ui": { ...strings, see below... },
  "pages": {
    "qr-menu": {
      "slug": "qr-menu",
      "title": "≤ 60 characters, includes the main query and 'ArtOfMenu'",
      "description": "≤ 155 characters, a reason to click, no clickbait",
      "eyebrow": "2-4 word label above the h1",
      "h1": "main heading, includes the main query naturally",
      "lead": "1-2 sentences; first sentence answers the query",
      "answer": "40-70 words, self-contained definition / answer",
      "sections": [
        { "h2": "…", "body": ["paragraph", "paragraph"], "bullets": ["optional", "list"] }
      ],
      "steps": { "h2": "optional numbered how-to heading", "items": [{ "t": "step title", "d": "step text" }] },
      "features": ["multilingual", "ordering", "weather", "pairing", "pricing", "pdf", "stock", "reports", "screens", "domain", "global"],
      "faq": [{ "q": "…", "a": "…" }],
      "cta": { "h2": "closing heading", "lead": "one sentence" },
      "related": ["pricing", "how-to", "multilingual"]
    }
  }
}
```

- `sections`: 3-6 for commercial pages, 5-9 for guides. `bullets` optional per section.
- `steps`: required for `how-to`, `menu-engineering`, `inventory`; optional elsewhere; omit otherwise.
- `features`: 3-6 keys from the list above, the ones that matter for this page, most relevant first.
- `faq`: 4-6 items. `related`: 3-5 other intent keys.
- Slugs: lowercase ASCII, hyphens, no accents (ş→s, ü→u, é→e, ñ→n, ß→ss), short, built from the market's
  main query (e.g. `qr-menu-fiyatlari`, `qr-code-speisekarte`, `menu-qr-restaurante`).

`ui` strings (all required):

```json
{
  "langName": "Türkçe", "home": "Ana sayfa", "notify": "Çıkınca haber verelim", "pricing": "Fiyatlar",
  "soon": "Yakında", "answerLabel": "Kısaca", "featuresTitle": "ArtOfMenu'de bu sayfayla ilgili",
  "faqTitle": "Sık sorulan sorular", "relatedTitle": "İlgili sayfalar", "allPages": "Tüm sayfalar",
  "plansTitle": "Paketler", "plansLead": "…", "perBranch": "işletme başına", "from": "başlayan fiyatlarla",
  "footerTagline": "Kafe, restoran, bar ve pastaneler için QR menü, masadan sipariş ve akıllı fiyatlandırma.",
  "languages": "Diller", "skip": "İçeriğe geç",
  "features": {
    "multilingual": { "t": "…", "d": "…" }, "ordering": { "t": "…", "d": "…" }, "weather": { "t": "…", "d": "…" },
    "pairing": { "t": "…", "d": "…" }, "pricing": { "t": "…", "d": "…" }, "pdf": { "t": "…", "d": "…" },
    "stock": { "t": "…", "d": "…" }, "reports": { "t": "…", "d": "…" }, "screens": { "t": "…", "d": "…" },
    "domain": { "t": "…", "d": "…" }, "global": { "t": "…", "d": "…" }
  },
  "plans": {
    "menu": { "tag": "…", "items": ["…"] }, "order": { "tag": "…", "items": ["…"] }, "smart": { "tag": "…", "items": ["…"] }
  }
}
```

Feature card text: title ≤ 6 words, description one sentence ≤ 22 words.

## Shop-opening guides (Turkish only, added 2026-12-23)

Six pages: `opening-docs`, `open-cafe` (also covers butik cafe), `open-doner`, `open-waffle`, `open-pizza`, `open-burger`. They reach owners before they open and need a menu.

- Every price names its source and date. If a figure cannot be opened at its source, leave it out and say so.
- Permits are explained once, on `opening-docs`. The shop pages only link to it.
- Each shop page has its own angle: cafe = cups per day to cover fixed costs, doner = cooking loss and grams, waffle = cream, pizza = mozzarella and equipment, burger = patty grams.
- `pg.cost` drives the calculator (`assets/seo/cost.js`). Figures in the copy come from the same rows, so change both together.
- Ingredient prices are retail shelf prices from marketfiyati.org.tr. Refresh them, the equipment prices and `updated` about every three months.
- Do not cite other QR menu or POS vendors as a source.

## Calculators (added 2026-12-23)

- `food-cost` (all languages): `pg.cost` with `currency`, `now` (checks a price already on the menu) and, in English, `units` (oz/lb or g/kg). A row with an empty amount is a flat cost. Each language has its own dish and VAT rate; it is written for that market, not translated.
- `commission` (Turkish): `pg.commission` and `assets/seo/commission.js`. No platform publishes one rate for everyone and published lists conflict, so the owner types their own. Never print a platform's rate. The commission base follows the Ministry of Trade notice of 13 April 2026.
- Figures in the copy come from the calculator's default rows. Change both together.
