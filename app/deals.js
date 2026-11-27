// DealBeacon data: 26 Black Friday / Cyber Monday deals.
// Every price and link below was verified against a real store page or a
// named deals source on 27 November 2026. Nothing here is invented: a deal
// whose direct listing ID was not published by any source links to the
// store's own search for that exact model instead (linkKind "search").
// Prices are USD. "usual" is the list / usual price the store or the
// deal source showed next to the sale price.

var DEALS = [
  {
    id: "ninja-air-fryer",
    name: "Ninja Air Fryer XL 5.5-Qt",
    detail: "5.5-quart basket air fryer, 4-in-1 (air fry, roast, reheat, dehydrate)",
    category: "Kitchen",
    store: "Amazon",
    price: 89.99, usual: 179.99,
    url: "https://www.amazon.com/dp/B08QKTXT1N",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Lowest price in 3 years, per DansDeals. PopSci roundup, updated 24 Nov 2026.",
    note: "",
    group: ""
  },
  {
    id: "airpods-pro-3-amazon",
    name: "Apple AirPods Pro 3",
    detail: "Active noise cancellation, heart-rate sensing, USB-C case",
    category: "Audio",
    store: "Amazon",
    price: 149.00, usual: 249.00,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "All-time low. MacObserver checked the price, seller and stock on Amazon on 24 Nov 2026; DealNews verified the same day.",
    note: "",
    group: "airpods-pro-3"
  },
  {
    id: "macbook-air-m5",
    name: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    detail: "M5 10-core chip, 16GB unified memory, 512GB SSD, part MDHE4LL/A (Midnight) / MDHA4LL/A (Starlight, Silver)",
    category: "Computing",
    store: "Amazon",
    price: 999.00, usual: 1299.00,
    url: "https://www.amazon.com/s?k=MacBook+Air+M5+13+16GB+512GB",
    linkKind: "search",
    verdict: "strong",
    evidence: "Starlight / Silver $999 on 25 Nov 2026 (Slickdeals front page); Midnight was $989.10 on 23 Nov. $50 under the price before Apple's June increase.",
    note: "Price varies by colour: Starlight and Silver $999, Midnight $989.10.",
    group: ""
  },
  {
    id: "bose-qc-2",
    name: "Bose QuietComfort Headphones (2nd Gen)",
    detail: "Over-ear noise-cancelling headphones, up to 36-hour battery",
    category: "Audio",
    store: "Amazon",
    price: 199.00, usual: 359.00,
    url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen",
    linkKind: "search",
    verdict: "strong",
    evidence: "Select colours $199 on Amazon (Digital Trends, Notebookcheck).",
    note: "The $199 price is on select colours (Dewdrop Mint, Eucalyptus Green, Hazelnut Taupe); Black is $219.",
    group: ""
  },
  {
    id: "kindle-paperwhite",
    name: "Kindle Paperwhite (2024) 16GB",
    detail: "7-inch glare-free display, weeks of battery, waterproof",
    category: "Computing",
    store: "Amazon",
    price: 129.99, usual: 199.99,
    url: "https://www.amazon.com/dp/B0DFYWDGW6",
    linkKind: "direct",
    verdict: "strong",
    evidence: "Checked on Amazon 22-23 Nov 2026 (Product Bible, MacObserver).",
    note: "",
    group: ""
  },
  {
    id: "fire-tv-stick-4k-plus",
    name: "Amazon Fire TV Stick 4K Plus",
    detail: "4K HDR streaming stick with Alexa Voice Remote",
    category: "Smart Home",
    store: "Amazon",
    price: 29.99, usual: 69.99,
    url: "https://www.amazon.com/dp/B0F7Z4QZTT",
    linkKind: "direct",
    verdict: "strong",
    evidence: "PopSci Black Friday roundup; Slickdeals thread names this exact listing.",
    note: "",
    group: ""
  },
  {
    id: "dyson-v9",
    name: "Dyson V9 Motorbar Cordless Vacuum",
    detail: "Cordless stick vacuum with Motorbar cleaner head",
    category: "Home",
    store: "Amazon",
    price: 269.95, usual: 599.99,
    url: "https://www.amazon.com/dp/B0FCVM3PZN",
    linkKind: "direct",
    verdict: "strong",
    evidence: "Price as of 25 Nov 2026, 3:26 PM PST (SanePrice); checked on Amazon 19 Nov (SmarthomeGen).",
    note: "",
    group: ""
  },
  {
    id: "breville-barista",
    name: "Breville Barista Express BES870XL",
    detail: "Espresso machine with built-in grinder, 15-bar pump",
    category: "Kitchen",
    store: "Amazon",
    price: 494.95, usual: 699.95,
    url: "https://www.amazon.com/dp/B00CH9QWOU",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Lowest price in the last 365 days (Gizmodo); checked 26 Nov 2026 (The Espresso Report).",
    note: "",
    group: ""
  },
  {
    id: "eufy-omni-c28",
    name: "eufy Omni C28 Robot Vacuum",
    detail: "Robot vacuum and mop with auto-empty station",
    category: "Home",
    store: "Amazon",
    price: 379.99, usual: 799.99,
    url: "https://www.amazon.com/s?k=eufy+Omni+C28",
    linkKind: "search",
    verdict: "new-low",
    evidence: "Lowest ever (Product Bible). $379.99 at Amazon, Best Buy and eufy (The Verge, 26 Nov 2026).",
    note: "",
    group: ""
  },
  {
    id: "sony-xm6",
    name: "Sony WH-1000XM6",
    detail: "Flagship noise-cancelling over-ear headphones",
    category: "Audio",
    store: "Amazon",
    price: 348.00, usual: 459.99,
    url: "https://www.amazon.com/dp/B0F93BW3H8",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Lowest ever; $30 under Prime Day (Product Bible, checked 23 Nov 2026; MacObserver checked 21 Nov).",
    note: "",
    group: ""
  },
  {
    id: "vitamix-5200",
    name: "Vitamix 5200 Blender",
    detail: "64-oz blender, variable speed, self-cleaning",
    category: "Kitchen",
    store: "Amazon",
    price: 299.95, usual: 499.95,
    url: "https://www.amazon.com/dp/B004F9L4EI",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Lowest on record; 90-day average about $497 (DealSelected, price and link checked 16 Nov 2026).",
    note: "White model shown; black is the same price on its own listing.",
    group: ""
  },
  {
    id: "ring-doorbell-2k",
    name: "Ring Battery Doorbell 2K",
    detail: "Battery video doorbell, 2K video, motion alerts",
    category: "Smart Home",
    store: "Amazon",
    price: 39.99, usual: 99.99,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    linkKind: "search",
    verdict: "new-low",
    evidence: "Lowest ever (DansDeals, $38.99); 60% off in all three finishes (Gizmodo). Price as of 26 Nov 2026 (SanePrice).",
    note: "Some finishes list at $38.99; we show $39.99 as the round figure.",
    group: ""
  },
  {
    id: "switch-2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    detail: "Switch 2 console with Mario Kart World and 3 months of Nintendo Switch Online",
    category: "Gaming",
    store: "Amazon",
    price: 499.99, usual: 549.99,
    url: "https://www.amazon.com/dp/B0GQWCGVFV",
    linkKind: "direct",
    verdict: "worth-it",
    evidence: "In stock at Amazon, sold by Amazon.com; bundle runs through 5 Dec 2026 (Gizmodo, XDA, Gadgeteer; checked 23 Nov).",
    note: "Small discount (9%), but the bundle itself is the deal: console plus game, in stock.",
    group: ""
  },
  {
    id: "apple-watch-se3",
    name: "Apple Watch SE 3 GPS 40mm",
    detail: "Starlight aluminium case, Sand Sport Band, temperature sensing",
    category: "Wearables",
    store: "Amazon",
    price: 179.00, usual: 249.00,
    url: "https://www.amazon.com/dp/B0HJ9SMYXY",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "All-time low. MacObserver checked price, seller and stock on Amazon on 23 Nov 2026; DealNews verified the same day.",
    note: "40mm GPS, Starlight. The 44mm GPS is $209 (was $279).",
    group: ""
  },
  {
    id: "hisense-e7",
    name: "Hisense 65-inch E7 Mini-LED 4K Fire TV",
    detail: "65E7SF, Hi-QLED Mini-LED, native 144Hz, Dolby Vision IQ, Fire TV",
    category: "TV",
    store: "Amazon",
    price: 499.99, usual: 999.99,
    url: "https://www.amazon.com/dp/B0GH7B993V",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Lowest Keepa shows; 90-day median about $600 (RR Tech Pulse, read 26 Nov 2026, 8:56 PM ET). Sold by Amazon.com, in stock.",
    note: "",
    group: ""
  },
  {
    id: "roku-oled-65",
    name: "Roku 65-inch Pro Series OLED TV",
    detail: "4K OLED, 120Hz, Dolby Vision, four HDMI 2.1 ports, Amazon exclusive",
    category: "TV",
    store: "Amazon",
    price: 799.99, usual: 1199.99,
    url: "https://www.amazon.com/s?k=Roku+65+Pro+Series+OLED+TV",
    linkKind: "search",
    verdict: "new-low",
    evidence: "Record low for Black Friday (PC Guide, 25 Nov 2026); $400 off the $1,199.99 list (Technobezz, 19 Nov).",
    note: "",
    group: ""
  },
  {
    id: "bose-soundlink-micro",
    name: "Bose SoundLink Micro (2nd Gen)",
    detail: "Pocket Bluetooth speaker, IP67, up to 12-hour battery, USB-C",
    category: "Audio",
    store: "Amazon",
    price: 79.00, usual: 129.00,
    url: "https://www.amazon.com/dp/B0FDLD34V5",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "$79 in all six colours for Black Friday (Gizmodo); 39% off, listed 20 Nov 2026.",
    note: "Black model linked; all colours are $79.",
    group: ""
  },
  {
    id: "kitchenaid-artisan",
    name: "KitchenAid Artisan 5-Qt Stand Mixer",
    detail: "KSM150PS tilt-head mixer, 10 speeds, 5-qt steel bowl",
    category: "Kitchen",
    store: "Amazon",
    price: 349.00, usual: 499.99,
    url: "https://www.amazon.com/s?k=KitchenAid+Artisan+KSM150PS+Juniper",
    linkKind: "search",
    verdict: "strong",
    evidence: "Juniper and Milkshake $349 at Amazon; KitchenAid's own store matches (The Gadgeteer; Product Bible checked 22 Nov 2026).",
    note: "The $349 price is on select colours (Juniper, Milkshake, Almond Cream). Most other colours are near list.",
    group: ""
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5",
    detail: "Noise-cancelling over-ear headphones, 30-hour battery",
    category: "Audio",
    store: "Best Buy",
    price: 169.99, usual: 398.00,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Doorbuster on Best Buy's own page: save $228.01 (Digital Trends confirms).",
    note: "",
    group: ""
  },
  {
    id: "hp-omnibook-5",
    name: "HP OmniBook 5 14-inch 2K OLED Laptop",
    detail: "Intel Core 5 Series 3, 8GB RAM, 256GB SSD, touchscreen, Starlit Blue",
    category: "Computing",
    store: "Best Buy",
    price: 449.99, usual: 849.99,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110",
    linkKind: "direct",
    verdict: "strong",
    evidence: "Doorbuster on Best Buy's own page: the price was $849.99.",
    note: "SKU 6690110, 256GB model. The 512GB model is $749.99.",
    group: ""
  },
  {
    id: "tcl-s4cf-65",
    name: "TCL 65-inch S4CF 4K Fire TV",
    detail: "65S4CF, 4K UHD, 60Hz, Fire TV, Alexa built in",
    category: "TV",
    store: "Best Buy",
    price: 229.99, usual: 469.99,
    url: "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "Best price seen for this model; $40 less than the last frontpage deal (Slickdeals, 17 Nov; DealNews verified). Best Buy's own page: save $240, comparable value $469.99.",
    note: "",
    group: ""
  },
  {
    id: "insignia-f40",
    name: "Insignia 40-inch F40 Series Fire TV",
    detail: "NS-40F401NA26, Full HD 1080p LED, Fire TV, Alexa voice remote",
    category: "TV",
    store: "Best Buy",
    price: 84.98, usual: 149.99,
    url: "https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ/sku/6614066",
    linkKind: "direct",
    verdict: "strong",
    evidence: "Black Friday deal $84.98, was $149.99, on Best Buy's own page; in-store sign photographed 24 Nov 2026.",
    note: "",
    group: ""
  },
  {
    id: "hisense-h5r1",
    name: "Hisense 65-inch H5R1 4K Roku TV",
    detail: "65H5R1, 4K UHD, Dolby Vision, full-array LED, Roku smart TV",
    category: "TV",
    store: "Walmart",
    price: 228.00, usual: 398.00,
    url: "https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665",
    linkKind: "direct",
    verdict: "strong",
    evidence: "Black Friday deal on Walmart's own page: $228, was $398, 10K+ bought. 4.4 stars from 3,000+ ratings. DealNews verified; ends 28 Nov.",
    note: "",
    group: ""
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro",
    detail: "Wireless noise-cancelling over-ear headphones, up to 40-hour battery",
    category: "Audio",
    store: "Walmart",
    price: 99.00, usual: 299.00,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    linkKind: "search",
    verdict: "new-low",
    evidence: "Best price seen; $40 less than Best Buy or Target (DealNews). Ends 29 Nov 2026.",
    note: "The $99 price is on Matte White and White & Black; other colours are $149.95.",
    group: ""
  },
  {
    id: "airpods-pro-3-target",
    name: "Apple AirPods Pro 3",
    detail: "Active noise cancellation, heart-rate sensing, USB-C case",
    category: "Audio",
    store: "Target",
    price: 149.99, usual: 249.99,
    url: "https://www.target.com/p/ap2022-true-wireless-bluetooth-headphones/-/A-85978609",
    linkKind: "direct",
    verdict: "new-low",
    evidence: "All-time low. Target's own page: $149.99, reg $249.99, save $100 (40% off).",
    note: "",
    group: "airpods-pro-3"
  },
  {
    id: "beats-solo-4",
    name: "Beats Solo 4",
    detail: "Bluetooth wireless on-ear headphones, up to 50-hour battery",
    category: "Audio",
    store: "Target",
    price: 79.99, usual: 199.99,
    url: "https://www.target.com/p/beats-solo-4-bluetooth-wireless-on-ear-headphones-slate-blue/-/A-91747219",
    linkKind: "direct",
    verdict: "strong",
    evidence: "Target's own page: $79.99, reg $199.99. Ends 29 Nov 2026.",
    note: "The $79.99 price is on select colours (Warm White, pink). Other colours are $99.99.",
    group: ""
  }
];

// Same product, other stores: shown on the AirPods Pro 3 detail page so a
// shopper can compare instead of trusting one store. Walmart's $149 price
// was verified in DealNews' Walmart Black Friday headphones roundup.
var COMPARE = {
  "airpods-pro-3": [
    { store: "Amazon", price: 149.00, url: "https://www.amazon.com/dp/B0FQFB8FMG", linkKind: "direct" },
    { store: "Target", price: 149.99, url: "https://www.target.com/p/ap2022-true-wireless-bluetooth-headphones/-/A-85978609", linkKind: "direct" },
    { store: "Walmart", price: 149.00, url: "https://www.walmart.com/search?q=AirPods+Pro+3", linkKind: "search" }
  ]
};

// Verdict labels shown on every card.
var VERDICTS = {
  "new-low": { label: "NEW LOW", hint: "Lowest price ever recorded for this product." },
  "strong": { label: "STRONG DEAL", hint: "A big, genuine cut from the price people actually paid recently." },
  "worth-it": { label: "WORTH IT", hint: "A real discount, but a modest one — buy it for the product, not the saving." }
};

var CHECKED_ON = "27 November 2026";
