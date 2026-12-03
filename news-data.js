/* The Alpha Investor — Market News data.
   Newest first. Each item: date (YYYY-MM-DD), tag (dubai|abudhabi|rak|uae),
   title, summary, takeaway (one honest line for investors), source name + URL.
   Only add items with a named published source and a real date. No hype. */
const NEWS_ITEMS = [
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
  },
  {
    date: "2026-11-28",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Eagle Hills launches The Harbour at Ramhan Marina — 88 waterfront apartments, 1BR from AED 2.7m",
    summary: "Eagle Hills has opened expressions of interest for The Harbour, the first apartment building at Ramhan Marina on Ramhan Island, Abu Dhabi, with the sales launch on 28–29 November 2026, per launch notices to agents reported by Luxwell Real Estate. The building holds 88 one-, two- and three-bedroom apartments around an infinity pool at the water's edge, with one-bedroom homes from AED 2,698,888 on Eagle Hills' indicative November price list. Expected handover is December 2028 (indicative), and Ramhan Island's masterplan includes around 1,060 villas, about 900 marina apartments, a 120-key hotel and 120 serviced residences.",
    takeaway: "A first release on a new island means early pricing — but the price list and payment plan are still marked indicative, so confirm the final figures and the December 2028 handover in the Sale and Purchase Agreement before reserving.",
    source: "Luxwell Real Estate (Eagle Hills)",
    url: "https://www.luxwellrealestate.com/post/the-harbour-ramhan-marina-eagle-hills-abu-dhabi-launch"
  },
  {
    date: "2026-11-27",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Aldar sells Dh900m+ at Canopies Sanctuary on Yas Island — 67% of buyers expats and overseas",
    summary: "Aldar Properties generated more than Dh900 million (US$245 million) in sales at the launch of The Canopies Sanctuary at Yas Point, announced on 27 November 2026. First-time Aldar buyers made up 77% of customers, while expatriate residents and overseas buyers accounted for 67% of sales, with the UAE, UK, India, Brazil and the Netherlands the biggest markets by volume. The project sits in Aldar's Dh6 billion Yas Point waterfront destination, and Abu Dhabi recorded 38,483 property transactions worth Dh171.26 billion in the first nine months of 2026, up 76.1% in value year on year, per the Abu Dhabi Real Estate Centre.",
    takeaway: "A launch selling Dh900m with two-thirds overseas buyers is real demand, not brochure talk — but compare any price per sq ft against Yas Island's recent registered sales, and check the payment plan and escrow account before reserving.",
    source: "The National (Aldar / ADREC)",
    url: "https://www.thenationalnews.com/business/property/2026/11/27/aldar-generates-more-than-dh900-million-in-home-sales-from-yas-island-project/?utm_source=twitter&utm_medium=socialsharebtn&related=TheNatWorld,NationalComment,LifeNationalUAE,NatSportUAE&via=TheNationalNews"
  },
  {
    date: "2026-11-27",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Nakheel awards AED 1.4bn+ contract for 176 Palm Jebel Ali villas — 24 months to build",
    summary: "Nakheel has awarded Ginco General Contracting a construction contract worth more than AED 1.4 billion for 176 villas on Palm Jebel Ali, reported on 27 November 2026. The contract covers 128 Beach Villas and 48 Coral Villas on Fronds A to D, with construction expected to take 24 months from the start of work, per a Dubai Media Office announcement on 26 November. It follows an April 2026 award for 544 villas across Fronds A to F, and comes as Nakheel released 216 more waterfront homes at Palm Central on the same island.",
    takeaway: "A signed construction contract is stronger than a launch brochure — Palm Jebel Ali is moving from renders to cranes, but for off-plan buyers the check stays the same: price per sq ft against the island's recent sold prices and the escrow account before booking.",
    source: "Dubai Property Post (Dubai Media Office)",
    url: "https://www.dubaipropertypost.com/nakheel-awards-aed1-4bn-plus-contract-for-176-palm-jebel-ali-villas/"
  },
  {
    date: "2026-11-26",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai registers 8,238 sales worth AED 18.3bn in November so far — off-plan 62% of deals",
    summary: "Dubai Land Department registrations to 26 November 2026 show 8,238 residential sales worth AED 18.3 billion, per McCone Properties' reading of the DLD register. Off-plan accounted for 5,099 deals (62%) against 3,139 completed homes, and a completed home changed hands at a median AED 1.53 million, AED 1,464 per sq ft — 3% more per sq ft than in November 2025. Jumeirah Village Circle was the busiest community with 654 sales, and the dearest home registered was an AED 85 million off-plan seven-bedroom at Como Residences, Palm Jumeirah.",
    takeaway: "Off-plan is still carrying nearly two-thirds of Dubai's deals even in a calmer month — for buyers, the signal is steady demand with room to negotiate, so judge each project on its district's registered median price per sq ft, not the launch brochure.",
    source: "McCone Properties (DLD data)",
    url: "https://www.mcconeproperties.com/reports/2026-11"
  },
  {
    date: "2026-11-26",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai logs 721 transactions worth AED 2.62bn in a day — off-plan 240 deals worth AED 619m",
    summary: "Dubai's land registry recorded 721 transactions worth AED 2.62 billion on 26 November 2026, per Dubai Land Department data reported by BeBlurt. Of those, 444 were sales worth AED 1.41 billion, and off-plan accounted for 240 deals worth AED 619 million, with 230 mortgages registered the same day. Over the ten days to 26 November, DLD open data shows 5,399 transactions worth AED 17.1 billion, with Jumeirah Village Circle the most active area at 523 deals.",
    takeaway: "Daily volume is holding up even as the market cools — for off-plan buyers, steady registry activity means negotiating room, so judge each project on its district's registered median price per sq ft, not the launch brochure.",
    source: "BeBlurt (DLD data)",
    url: "https://BeBlurt.com/photo/@theeone/dubai-real-estate-sales-report-26-nov-2026"
  },
  {
    date: "2026-11-26",
    tag: "uae",
    tagLabel: "UAE",
    title: "National Day off-plan offers: DLD waivers and rebates across Sobha, Danube, DAMAC, Azizi and Binghatti",
    summary: "Developers are running National Day season offers ahead of 2 December, per a verified-offers guide updated on 26 November 2026. Sobha Realty offers a 60/40 plan with the 4% DLD fee waived across all projects since 1 November; Danube offers a 10% rebate on its 30/70 plan or a 4% DLD waiver on its 1% monthly plan; DAMAC offers 15% down with the DLD fee waived on selected apartments, with Sorrento at DAMAC Lagoons from AED 730,000; Azizi gives an extra 4% discount across projects since 2 November; and Binghatti has opened expressions of interest for The Arts District with a 7% discount.",
    takeaway: "A waiver is only worth something if the price itself is right — compare the discounted price per sq ft against the project's registered sold prices before the offer deadline, and confirm the waiver in writing on the booking form.",
    source: "UAE Off-Plan (developer announcements)",
    url: "https://uae-offplan.com/blog/real-estate/national-day-2026-dubai-off-plan-offers"
  },
  {
    date: "2026-11-25",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Nakheel opens EOIs today for 15 beach villas on Palm Jebel Ali's Frond J",
    summary: "Nakheel's expressions of interest for Frond J - The Beach Collection on Palm Jebel Ali open today, Thursday 26 November 2026 at 12:00 PM, per the developer feed logged on 25 November 2026. The release comprises just 15 five- and six-bedroom beach villas, with a minimum EOI deposit of AED 100,000 per villa and allocation on a first-paid, first-served basis. Broker briefings put prices from about AED 26 million on a 20/50/30 payment plan, with handover estimated in March 2030 — those figures are broker-reported, not yet published by Nakheel.",
    takeaway: "Fifteen villas means allocation goes to whoever pays first — before the AED 100K EOI, check the refund terms, the price per sq ft and the escrow account, and treat broker-reported prices as unconfirmed until Nakheel publishes them.",
    source: "Mitchells Commercial Realty (developer feed)",
    url: "https://www.mitchellscommercialrealty.com/developer-news?day=2026-11-18"
  },
  {
    date: "2026-11-25",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Binghatti launches The Arts District in Al Rowaiyah — studios from AED 525,000, EOI opens 28 November",
    summary: "Binghatti has launched The Arts District, a new residential district in Al Rowaiyah First, Dubai, per the developer feed logged on 25 November 2026. Studios start from AED 525,000, one-bedrooms from AED 850,000 and two-bedrooms from AED 1,300,000, on a 60/40 payment plan with 10% on booking. Completion is set for Q4 2028, expressions of interest open on 28 November, and the official unveiling is scheduled for January 2027.",
    takeaway: "Entry prices look low, but the project is pre-unveiling — compare any price per sq ft against Al Rowaiyah and Dubailand sold prices, and confirm the escrow account before the 28 November EOI.",
    source: "Mitchells Commercial Realty (developer feed)",
    url: "https://www.mitchellscommercialrealty.com/developer-news?day=2026-11-18"
  },
  {
    date: "2026-11-25",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai logs 2,222 sales worth AED 4.83bn in a week — off-plan 62% of deals, median price up 2.3%",
    summary: "Dubai registered 2,222 apartment and villa sales worth AED 4.83 billion in the week from 18 to 24 November 2026, per Dubai Land Department data reported by Continental Club on 25 November 2026. Off-plan accounted for 62.2% of deals, and the median price per square metre was AED 19,145, up 2.3% on the previous week, even as deal count eased 2.9% and total value fell 8.3%. Jumeirah Village Circle was the most active area with 198 deals, followed by Business Bay with 134.",
    takeaway: "Fewer deals but a higher median price per sq ft — a steadier market where the specific project's sold prices matter more than the headline, so negotiate on the building's own registered sales.",
    source: "Continental Club (DLD data)",
    url: "https://continentalclub.ae/dubai-property-market-weekly-report/"
  },
  {
    date: "2026-11-25",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Aldar and Ennismore launch The Hoxton Homes on Saadiyat — the brand's first residences worldwide",
    summary: "Aldar and Ennismore have launched The Hoxton Homes Abu Dhabi Saadiyat, the hotel brand's first collection of private residences anywhere in the world, announced on 23 November 2026 and reported by Realty Today on 25 November 2026. The nearly 100 one- and two-bedroom apartments sit inside NOMA, Aldar's new 88,000 sq m creative neighbourhood in the Saadiyat Cultural District, alongside Abu Dhabi's first Hoxton hotel with more than 170 rooms. No prices or sales date have been disclosed; the Guggenheim Abu Dhabi opens on the same island on 11 December.",
    takeaway: "A lifestyle brand's first residences add a different kind of branded stock to Saadiyat — with no prices published, wait for the official price list and compare per sq ft against Saadiyat's recent registered sales before reserving.",
    source: "Realty Today (Aldar / Ennismore)",
    url: "https://www.realtytoday.com/articles/115522/20261125/hoxton-checks-branded-residential-first-time-nearly-100-homes-abu-dhabis-new-arts-quarter.htm"
  },
  {
    date: "2026-11-25",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "DLD study projects 365,000 new homes by 2030 — residential occupancy at 97%",
    summary: "A Dubai Land Department study projects the development of 365,000 new residential units by 2030, alongside about 1.1 million square metres of office and retail space, reported on 25 November 2026. The findings were approved by Dubai's Executive Council on 10 November under the Real Estate Sector Strategy 2033, and the study put residential occupancy at 97%, retail at 98% and office at 94%. The statement gave no breakdown by neighbourhood, housing type or year of delivery, and projected units are not completed homes — delivery depends on individual projects.",
    takeaway: "High occupancy today, big supply coming — the two facts pull in opposite directions, so for off-plan buyers the handover year and the district's own sold prices matter more than the emirate-wide headline.",
    source: "Dubai Property Post (DLD study)",
    url: "https://www.dubaipropertypost.com/dubai-study-projects-365000-new-homes-by-2030/"
  },
  {
    date: "2026-11-24",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "Wynn Al Marjan Island to launch 43-metre superyacht for weddings and events when the resort opens in 2027",
    summary: "Wynn Al Marjan Island will introduce a 43.2-metre superyacht, named Natural 9, to host weddings, private celebrations and corporate events when the resort opens in 2027, Khaleej Times reported on 24 November 2026. The yacht will be based at Wynn Marina, accommodating up to 150 guests while docked, and will sit near Coral Court, the resort's dedicated events centre with a column-free Grand Ballroom. Wynn Resorts says the 1,530-room resort, budgeted at about US$5.7 billion, is currently expected to open in September 2027.",
    takeaway: "Another piece of Wynn's events infrastructure is taking shape ahead of the September 2027 opening — for RAK off-plan buyers it supports the tourism case for Al Marjan Island, but judge any project on its handover date and sold prices per sq ft, not the resort alone.",
    source: "Khaleej Times (Wynn Al Marjan Island)",
    url: "https://www.khaleejtimes.com/uae/rak-wynn-al-marjan-island-43-metre-superyacht-events-2027?amp=1"
  },
  {
    date: "2026-11-24",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Nakheel launches 216 waterfront homes at Palm Central Private Residences on Palm Jebel Ali",
    summary: "Nakheel has launched 216 new waterfront homes at Palm Central Private Residences on Palm Jebel Ali, announced on 24 November 2026. The homes sit in three stepped buildings overlooking the Cove waterway between Fronds C and D, covering one- to five-bedroom apartments, four-bedroom duplex townhouses and five-bedroom penthouses. This is the third release at Palm Central, after 212 homes in October 2025 and 222 in June 2026, bringing the project to 650 homes; the first Palm Jebel Ali villas are due for phased handover from early 2027.",
    takeaway: "Palm Jebel Ali keeps building toward its first handovers in early 2027 — with no prices published for this release, compare any price list per sq ft against recent Palm Jebel Ali sold prices and confirm the escrow account before booking.",
    source: "Gulf News (Nakheel)",
    url: "https://gulfnews.com/amp/story/business%2Fproperty%2Fnakheel-launches-216-waterfront-homes-on-palm-jebel-ali-1.500759089"
  },
  {
    date: "2026-11-24",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "Dara Properties buys 50,000 sq ft plot at RAK Central for a 27-storey tower — ~350 homes, due Q4 2027",
    summary: "Marjan, the master developer of freehold property in Ras Al Khaimah, has agreed a deal with Dara Properties for a 50,000 sq ft plot at RAK Central, its newest mixed-use destination, reported on 24 November 2026. Dara will build a 27-floor residential tower of around 350 studios and one- to three-bedroom apartments, with commercial and retail space, scheduled for completion in Q4 2027. It is Dara's first project in Ras Al Khaimah. RAK Central's masterplan includes 3 million sq ft of office space, more than 4,000 homes and four hotels.",
    takeaway: "RAK Central keeps pulling new developers in — for off-plan buyers, the Q4 2027 handover is close enough to judge on the developer's delivery record, so compare any price per sq ft against Mina Al Arab's recent sold prices.",
    source: "Gulf Construction Online (Marjan)",
    url: "https://gulfconstructiononline.com/ArticleTA/294947/dara-properties-in-deal-with-marjan-to-buy-prime-rak-plot-"
  },
];


