/* The Alpha Investor — Market News data.
   Newest first. Each item: date (YYYY-MM-DD), tag (dubai|abudhabi|rak|uae),
   title, summary, takeaway (one honest line for investors), source name + URL.
   Only add items with a named published source and a real date. No hype. */
const NEWS_ITEMS = [
  {
    date: "2026-12-09",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Modon launches Equinox Residences at AlMarkaz ADGM — first homes from AED 3.1m, private sales 14 December",
    summary: "Modon launched Equinox Residences on 9 December 2026, the first residential release at its AlMarkaz ADGM masterplan in central Abu Dhabi, per Impala Real Estate's launch report checked on 10 December 2026. One-bedroom residences start at AED 3.1 million and two-bedrooms at AED 4.9 million, on a 40/60 payment plan with 5% on booking and 60% on handover in September 2030. Private sales in Abu Dhabi open on 14 December 2026, with 30 to 35% of the inventory being released in this launch.",
    takeaway: "The first homes in a new financial district carry first-mover pricing at about AED 3,076–3,238 per sq ft — compare that against Al Maryah and Al Reem registered sold prices, and confirm ownership terms and service charges before paying an EOI.",
    source: "Impala Real Estate (Modon)",
    url: "https://impalarealestate.com/projects/equinox-residences-abu-dhabi/"
  },
  {
    date: "2026-12-09",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai records 2,444 sales worth AED 6.3bn in 1–9 December — 62% off-plan, median AED 1.15m",
    summary: "Dubai Land Department registered 2,444 property sales worth AED 6.3 billion from 1 to 9 December 2026, per DataDXB's reading of DLD records. Off-plan deals were 62% of sales (1,509 of 2,444), homes accounted for 2,243 sales worth AED 4.5 billion, and the median home price was AED 1,150,000 at AED 1,714 per sq ft. Sama Al Jadaf led by volume with 283 sales, followed by Jaddaf Waterfront with 162.",
    takeaway: "Off-plan still carries most of Dubai's volume into mid-December, but its share has eased from 70% in the first week — judge any project on its district's registered median price per sq ft over a full month, not a nine-day sample.",
    source: "DataDXB (DLD data)",
    url: "https://datadxb.com/data/sales/2026-12"
  },
  {
    date: "2026-12-08",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Modon unveils AlMarkaz ADGM — 14,000+ homes in central Abu Dhabi with a planned 30-minute rail link to DIFC",
    summary: "Modon Holding announced AlMarkaz ADGM on 7 December 2026, a 1.3 million sq m masterplan in the centre of Abu Dhabi city, reported by Gulf News on 8 December 2026. The three-district plan includes more than 14,000 homes for over 50,000 residents, seven hotels and resorts led by the UAE's first Equinox hotel and branded residences, and workplaces for more than 40,000 people across over 2,000 company headquarters. AlMarkaz Station on Etihad Rail's planned high-speed line would connect the site to Dubai International Financial Centre in 30 minutes, following the groundbreaking of the 120,000 sq m L'IMAD Towers anchor.",
    takeaway: "A financial-district masterplan with a rail station is a long-term demand catalyst for central Abu Dhabi — but no homes are on sale yet, so wait for the first release's prices, ownership terms and handover dates before judging it as an investment.",
    source: "Gulf News (Modon Holding)",
    url: "https://gulfnews.com/uae/abu-dhabi/etihad-rail-link-to-chop-abu-dhabi-to-dubai-transit-down-to-30-minutes-thanks-to-almarkaz-adgm-megaproject-1.500775053"
  },
  {
    date: "2026-12-08",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "DAMAC's Lilac at DAMAC Hills opens bookings 9 December — studios from AED 720K, 50/50 plan, DLD fee waived",
    summary: "Expressions of interest for Lilac at DAMAC Hills closed on 8 December 2026 and bookings open on 9 December, per Direct Deal UAE. The DAMAC Properties launch combines studio and one-bedroom apartments with two- and three-bedroom townhouses around golf views and park access in the established DAMAC Hills community, with studios from AED 720,000 and handover expected in June 2030. The payment plan is 50/50 — 15% on booking, 35% during construction including monthly payments from AED 1,850, and 50% on handover — with the 4% DLD registration fee currently waived, subject to developer confirmation at booking.",
    takeaway: "Entry into a running golf community with half the price deferred to 2030 is a clear offer — but compare the studio price per sq ft against DAMAC Hills' registered resale prices, and get the DLD waiver confirmed in writing on the booking form.",
    source: "Direct Deal UAE (DAMAC Properties)",
    url: "https://directdealuae.com/projects/lilac-at-damac-hills"
  },
  {
    date: "2026-12-07",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Nakheel opens EOIs for The Beach Collection on Palm Jebel Ali's Frond J — 5 and 6-bed beachfront villas from AED 26.03m",
    summary: "Nakheel has opened expressions of interest on The Beach Collection, beachfront villas on Frond J of Palm Jebel Ali, per Houman Jalouti on 7 December 2026. Five villa designs by four architecture practices are offered, with five- and six-bedroom villas from AED 26.03 million on a 20/50/30 payment plan and completion in March 2030. The villas are about 7,700 to 8,300 sq ft on plots of 7,377 to 8,366 sq ft, at roughly AED 3,130 to AED 3,370 per sq ft.",
    takeaway: "Palm Jebel Ali is moving from infrastructure to luxury product — but the floor plans say pools and landscaping are not included, so price the villa plus the pool, and compare the per-sq-ft figure with Palm Jumeirah's registered sold prices before reserving.",
    source: "Houman Jalouti (Nakheel / Reelly)",
    url: "https://hoomanjt.com/articles/palm-jebel-ali-frond-j-beach-collection/"
  },
  {
    date: "2026-12-07",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai records 1,796 sales worth AED 4.4bn in the first week of December — 70% off-plan",
    summary: "Dubai Land Department registered 1,796 property sales worth AED 4.4 billion from 1 to 7 December 2026, per DataDXB's reading of DLD records, published 7 December 2026. Off-plan deals were 70% of sales (1,266 of 1,796), the median home price was AED 1,176,896, and the median price was AED 1,753 per sq ft. Homes accounted for 1,641 sales worth AED 3.4 billion, with commercial deals and land making up the rest.",
    takeaway: "December's first week is running at the same off-plan-led pace as the start of the month — but a week's registrations are a small sample, so judge any project on its district's registered median price per sq ft over a full month, not a single week.",
    source: "DataDXB (DLD data)",
    url: "https://datadxb.com/data/sales/2026-12"
  },
  {
    date: "2026-12-06",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai opens December with 1,021 sales worth AED 2.6bn in four days — 71% off-plan",
    summary: "Dubai Land Department registered 1,021 property sales worth AED 2.6 billion in the first four days of December 2026 (1–4 Dec), per DataDXB's reading of DLD records, published 6 December 2026. Off-plan deals were 71% of sales (720 of 1,021), the median home price was AED 1,169,300, and the median price was AED 1,784 per sq ft. Homes accounted for 918 sales worth AED 2.0 billion, with commercial deals and land making up the rest.",
    takeaway: "December is opening with off-plan still carrying the market — but four days is a small sample, so judge any project on its district's registered median price per sq ft over a full month, not a single week's registrations.",
    source: "DataDXB (DLD data)",
    url: "https://datadxb.com/data/sales/2026-12"
  },
  {
    date: "2026-12-05",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Three new Dubai South launches in a week — ZāZEN Acacia from AED 1.07m, Celeste from AED 683K",
    summary: "Dubai South recorded three new off-plan launches in the first week of December 2026, per Homes.me on 7 December 2026. ZāZEN Acacia Residences, a 48-home low-rise by ZāZEN Properties, listed on 5 December from AED 1,070,000 on a 10/20/70 plan, with DLD project 4376 showing construction from 1 May 2026 and completion declared for 30 November 2027. Celeste by Meraki listed on 2 December from AED 683,000 on a 40/60 plan with handover in Q4 2029, and Loriza by Zoya listed the same day from AED 1,120,000 with 55% post-handover.",
    takeaway: "Dubai South's entry tickets stay among the lowest in the city, with long post-handover plans — but compare each launch price per sq ft against the area's registered median of about AED 1,650, and confirm the escrow account before paying.",
    source: "Homes.me (DLD data)",
    url: "https://homes.me/dubai/dubai-south"
  },
  {
    date: "2026-12-05",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "Ardee Views launches in Ras Al Khaimah — from AED 888K with 50% paid after handover",
    summary: "Ardee Views, a new Ardee development in Ras Al Khaimah, listed on 5 December 2026 from AED 888,000 on a 40/10/50 payment plan with handover in December 2029, per Homes.me on 7 December 2026. Ras Al Khaimah now has 59 off-plan projects with a handover still ahead, from 31 developers, with starting prices from AED 550,000 to AED 17 million. RAK Properties' Bayside Villas in Mina Al Arab also listed on 1 December from AED 13.4 million.",
    takeaway: "RAK keeps adding stock at entry prices well below Dubai's coastal launches — but the emirate's resale depth is thinner, so check the project's own registered sales and the post-handover plan terms before booking.",
    source: "Homes.me",
    url: "https://homes.me/ras-al-khaimah"
  },
  {
    date: "2026-12-05",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai Metro Blue Line reaches 29% completion — opening targeted for September 2029",
    summary: "Dubai's Roads and Transport Authority says the Metro Blue Line reached 29% completion in November 2026, per Vartur on 5 December 2026. The 30 km line will have 14 stations and cost AED 20.5 billion, with opening targeted for September 2029. The line will serve Dubai Silicon Oasis, where the RTA has scheduled the Silicon Oasis Metro Station to open on 9 September 2029, beside Aldar's new The Grounds community.",
    takeaway: "A 2029 rail opening is a real catalyst for east Dubai off-plan buyers — but judge any project on its own registered sold prices per sq ft and its handover date, not the station map alone.",
    source: "Vartur (RTA)",
    url: "https://vartur.ae/en/news/"
  },
  {
    date: "2026-12-04",
    tag: "uae",
    tagLabel: "UAE",
    title: "UAE property transactions pass AED 808bn in the first nine months of 2026 — Abu Dhabi value up 76% year on year",
    summary: "The UAE recorded about AED 808.06 billion in combined land, property and mortgage transactions across Dubai, Abu Dhabi, Sharjah and Ajman in the first nine months of 2026, according to research by Peak Trust Global Real Estate reported on 4 December 2026. Dubai led with AED 574.12 billion across 165,018 transactions, while Abu Dhabi followed with AED 171.26 billion across 38,483 transactions — a 76.1% rise in value year on year. Sharjah recorded AED 46.8 billion and Ajman AED 15.88 billion.",
    takeaway: "Transaction value is still growing strongly in Abu Dhabi even as Dubai's monthly volume cools — for off-plan buyers, the emirate and the district matter more than the national headline, so compare any project against its own area's registered sales.",
    source: "DXB Rest (Peak Trust Global Real Estate)",
    url: "https://www.dxbrest.ae/en/category.php?mcat_id=28"
  },
  {
    date: "2026-12-02",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Aldar's The Grounds goes on sale — 1,081 townhouses and villas from AED 2.65m, 5% down",
    summary: "Aldar and Dubai Holding have put Phase 1 of The Grounds, their new vitality community beside Dubai Silicon Oasis, on sale, per Rigel Properties on 2 December 2026. The first release holds 1,081 townhouses and villas, with three-bedroom townhouses from AED 2,650,000, four-bedroom townhouses from AED 3,400,000 and four-bedroom twin villas from AED 4,500,000, on a 60/40 payment plan with 5% on booking. The wider masterplan covers about 4 million sq m, with around 7,000 townhouses and up to 5,000 apartments planned over five to six years at a gross development value of AED 30 billion.",
    takeaway: "A 5% booking payment is the lowest entry Aldar has offered in Dubai, but no handover date has been announced — confirm it, the escrow account and the price per sq ft against nearby registered townhouse sales before reserving.",
    source: "Rigel Properties (Aldar / Dubai Holding)",
    url: "https://rigelpropertiesdubai.com/en/dubai-gundem"
  },
  {
    date: "2026-12-02",
    tag: "uae",
    tagLabel: "UAE",
    title: "Five new off-plan launches open in December — four in Dubai, one in Ras Al Khaimah, from AED 683,000",
    summary: "The UAE's off-plan market recorded five new project launches as of 2 December 2026, including four developments in Dubai and one in Ras Al Khaimah, per DXB Rest. Two projects are accepting expressions of interest and three are open for sale, with starting prices from AED 683,000 for Celeste by Meraki in Dubai to AED 13.4 million for Bayside Villas in Mina Al Arab, Ras Al Khaimah. Leos Development also opened sales for Leos Royal in Dubai from AED 3.62 million.",
    takeaway: "December opens with fresh stock across three price bands — compare each launch price per sq ft against the area's registered sold prices, and confirm the escrow account and refund terms before paying any expression of interest.",
    source: "DXB Rest",
    url: "https://www.dxbrest.ae/en/category.php?mcat_id=28"
  },
  {
    date: "2026-12-02",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Binghatti's The Arts District Phase 1 sells out in 48 hours — Phase 2 EOIs open 2 December from AED 540K",
    summary: "Phase 1 of Binghatti's The Arts District, an AED 17 billion master community in Al Rowaiyah First next to Dubai Academic City, sold out within 48 hours of expressions of interest opening on 27 November 2026, per Direct Deal UAE on 2 December 2026. Phase 2 expressions of interest opened on 2 December at 12:00 PM on a first-come, first-served basis, with studios from AED 540,000, one-bedrooms from AED 875,000 and two-bedrooms from AED 1,425,000, and a 7% early-bird EOI discount on the first 25% of inventory. The payment plan is 60/40 (40% on completion), with unit allocation on 9 December and the official unveiling planned for 20 January 2027.",
    takeaway: "A 48-hour sell-out is a real demand signal, but Phase 2 prices are higher than Phase 1 — compare the price per sq ft against Al Rowaiyah and Dubailand registered sold prices, and confirm the escrow account and refund terms on the AED 75,000–200,000 EOI before paying.",
    source: "Direct Deal UAE (Binghatti)",
    url: "https://directdealuae.com/projects/the-arts-district-by-binghatti"
  },
  {
    date: "2026-12-02",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai logs 586 sales worth AED 1.47bn on 1 December — 46% above the 30-day average, off-plan 71.8% of deals",
    summary: "Dubai Land Department registered 586 sales worth AED 1.47 billion on Tuesday 1 December 2026, 46% above the 30-day average session, per Broker Terminal's market close on 2 December 2026. Off-plan (developer and resale) made up 71.8% of deals, with a median sale of AED 1,144,280 at AED 1,756 per sq ft, and 2,914 leases were registered the same day. In the seven days to 1 December, 2,435 sales worth AED 6.09 billion were registered, 6.7% more by value than the week before.",
    takeaway: "A strong National Day week for registrations — but the wider year is still cooling, with Jan–Nov sales 26% below 2025, so judge any off-plan project on its district's registered median price per sq ft rather than a single strong day.",
    source: "Broker Terminal (DLD data)",
    url: "https://brokerterminal.com/market-news/bulletins"
  },
  {
    date: "2026-12-01",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Abu Dhabi logs 2,246 home sales in November — up 11.7% year on year, off-plan 84% of deals",
    summary: "Abu Dhabi registered 2,246 home sales in November 2026, up 11.7% on November 2025, worth AED 8.37 billion, per Prop971 Research from ADREC registered sales, published 1 December 2026. The median price was AED 1,745 per sq ft, up 13.9% on the year, and off-plan homes were 84.0% of sales — up 13.4 points on a year earlier. By contrast Dubai registered 8,543 sales in the same month, down 48.3% year on year.",
    takeaway: "Abu Dhabi is growing while Dubai's monthly volume cools — for off-plan buyers, the emirate and the district matter more than the national headline, so compare any project against its own area's registered sales.",
    source: "Prop971 Research (ADREC data)",
    url: "https://www.prop971.com/research/monthly/nov-2026"
  },
  {
    date: "2026-12-01",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Azizi opens December offers — up to 20% off selected projects, DLD waivers and a new 25/75 plan at Azizi Venice",
    summary: "Azizi Developments announced its December 2026 offers on 1 December 2026, per the developer feed logged by Mitchells Commercial Realty. Selected projects carry discounts of up to 20%, with DLD waivers available, and Azizi Venice Phase 1 moves to a new 25/75 payment plan. The offer follows an extra 4% discount across projects that has run since 2 November, and Riviera Phase 4 runs separately at 25% off with a 20/80 plan.",
    takeaway: "A 20% discount or a DLD waiver is only worth something if the price itself is right — compare the discounted price per sq ft against the project's registered sold prices, and confirm the offer in writing on the booking form before the month ends.",
    source: "Mitchells Commercial Realty (Azizi Developments)",
    url: "https://www.mitchellscommercialrealty.com/developer-news"
  },
  {
    date: "2026-11-30",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Missoni-branded residences launch on Dubai Islands — 132 homes from AED 2.75m, completion Q3 2029",
    summary: "Tomorrow World Properties has launched The Bay Interiors by Missoni on Dubai Islands, reported on 30 November 2026. The development holds 132 two- and three-bedroom apartments and three- and four-bedroom penthouses with private pools, on the final plot beside the main yacht club on Island A, overlooking the marina. Prices start at AED 2.75 million on a 50/50 payment plan (10% on booking, 10% after 30 days, then 3% instalments), with completion scheduled for the third quarter of 2029. OCTA Properties is the exclusive commercialisation partner.",
    takeaway: "A fashion-brand premium needs checking against Dubai Islands' registered sold prices per sq ft — compare the price list, the 50/50 plan and the escrow account before booking, and treat the Q3 2029 date as the developer's schedule, not a guarantee.",
    source: "Real Estate Market Times (Tomorrow World Properties / Missoni)",
    url: "https://www.remtimes.com/blogs/news/tomorrow-world-properties-launches-missoni-residences-on-dubai-islands.php"
  },
  {
    date: "2026-11-30",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "Wynn Al Marjan Island unveils 20 private Marina and Ocean Estates ahead of its 2027 opening",
    summary: "Wynn Al Marjan Island has unveiled 20 private Marina and Ocean Estates, announced on 30 November 2026. The three- and five-bedroom waterfront properties form part of Enclave, a boutique hotel concept within the wider integrated resort, on a private peninsula overlooking the deepwater marina or the Arabian Gulf. The wider resort will have about 1,540 rooms and suites, more than 20 restaurants and lounges, a private marina and beachfront facilities, and is scheduled to open in 2027.",
    takeaway: "Another piece of Wynn's offer is taking shape ahead of the 2027 opening — for RAK off-plan buyers it supports the tourism case for Al Marjan Island, but judge any project on its handover date and sold prices per sq ft, not the resort alone.",
    source: "RUS Tourism News (Wynn Al Marjan Island)",
    url: "https://www.rustourismnews.com/2026/11/30/wynn-al-marjan-island-unveils-20-exclusive-waterfront-estates/"
  },
  {
    date: "2026-11-28",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai logs AED 7.75bn in sales in the week to 27 November — value up 5.9% on the week before",
    summary: "Dubai recorded 2,502 property sales worth AED 7.75 billion in the week from 23 to 27 November 2026, per the Dubai Land Department dashboard checked on 28 November by Dubai Property Post. Weekly sales value rose about 5.9% after falling 8.8% the week before, and 938 mortgages worth AED 4.20 billion were registered in the same week. The combined registered value of sales, mortgages and gifts for the week was about AED 13.35 billion.",
    takeaway: "Weekly value is climbing again after a dip — but a week's total is a mix of deal sizes, not a price signal, so judge any off-plan project on its district's registered median price per sq ft and the escrow account before booking.",
    source: "Dubai Property Post (DLD dashboard)",
    url: "https://www.dubaipropertypost.com/dubai-property-transactions-tracker/"
  }
];
