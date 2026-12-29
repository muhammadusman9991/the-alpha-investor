/* The Alpha Investor — Market News data.
   Newest first. Each item: date (YYYY-MM-DD), tag (dubai|abudhabi|rak|uae),
   title, summary, takeaway (one honest line for investors), source name + URL.
   Only add items with a named published source and a real date. No hype. */
const NEWS_ITEMS = [
  {
    date: "2026-12-28",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Abu Dhabi direct sales rise to 637 homes worth about AED 3bn in week to 27 December",
    summary: "Abu Dhabi recorded 637 direct sales worth about AED 3 billion in the week ending 27 December 2026, according to ADXinteract figures reported by Expert Bridge on 28 December 2026. The count rose 14.2% and value rose 66.7% against the previous week, with the median reaching AED 1,930 per sq ft, up 3.9%. Bashayer Residences phases 5 and 6 accounted for 145 of the sales, or 22.8% of the total.",
    takeaway: "Rising value with a higher median shows buyers paid more that week, not that every Abu Dhabi home gained value — compare any off-plan price per sq ft with registered sales in the same district and check what the developer still offers directly before paying an assignment premium.",
    source: "Expert Bridge (ADXinteract)",
    url: "https://expertbridge.ae/weekly-investment-brief-2026-12-28/"
  },
  {
    date: "2026-12-28",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Zoya breaks ground on AED 150m Izel in Dubai Land Residence Complex — handover targeted Q3 2028",
    summary: "Zoya Developments has started construction on Izel, an AED 150 million residential project in Dubai Land Residence Complex, announced on 28 December 2026 and reported by Dubai Business Review on 29 December 2026. The fully furnished scheme holds studios and one- and two-bedroom apartments near Dubai International Academic City, with handover targeted for Q3 2028. Prices, unit count and the payment plan were not given in the report.",
    takeaway: "Moving from launch to construction is the delivery signal to weight most with a boutique developer — still confirm escrow, price per sq ft against registered DLRC sales, service charges and the handover clause in writing before booking.",
    source: "Dubai Business Review (Zoya Developments)",
    url: "https://dubaibusinessreview.ae/news/zoya-developments-breaks-ground-aed-150m-izel-dubai-land-residence-complex/"
  },
  {
    date: "2026-12-27",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai off-plan sales pass AED 250bn by mid-December 2026 as launches fall to about 100",
    summary: "Dubai off-plan transactions passed AED 250 billion by mid-December 2026, according to fäm Properties figures reported by Khaleej Times and summarised by Estate Magazine on 27 December 2026. About 100 new projects launched in 2026 against more than 600 in 2025, and new off-plan homes entering the market fell from 164,123 in 2025 to 84,383 in 2026, which fäm links mainly to shrinking land availability. The same figures put 546,399 homes under construction, 457,203 of them less than 60% complete, with 47,964 handed over in 2026.",
    takeaway: "Money is still flowing into off-plan, but into far fewer launches — judge any 2027 booking on construction progress, escrow and price per sq ft against registered resale prices, not on the AED 250 billion headline.",
    source: "Estate Magazine (fäm Properties via Khaleej Times)",
    url: "https://estatemagazine.ae/dubai-off-plan-sales-dh250-billion-2026/"
  },
  {
    date: "2026-12-26",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "Marjan CEO on CNBC: US$5.7bn Wynn Al Marjan Island targeting September 2027 opening",
    summary: "Marjan Group chief executive Abdulla Al Abdouli discussed Ras Al Khaimah's growth plans with CNBC in an interview published on 26 December 2026, centred on the US$5.7 billion Wynn Al Marjan Island integrated resort. He described 1,532 hotel keys, around 98 marina berths, roughly 500 metres of beachfront and 22 food and beverage venues, with the resort targeting a September 2027 opening. CNBC noted Marjan's wider pipeline across Al Marjan Island, Marjan Beach and RAK Central, with thousands of homes and hotel rooms planned.",
    takeaway: "A dated September 2027 opening gives RAK buyers a real catalyst to underwrite against, not a promise — compare any Al Marjan price per sq ft with registered RAK resale prices and check handover timing against the opening before paying a Wynn premium.",
    source: "CNBC (Marjan Group)",
    url: "https://www.youtube.com/watch?v=6bTarLo_M2Q"
  },
  {
    date: "2026-12-26",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai logs 3,672 property sales worth AED 7.9bn in a week — off-plan takes 78% of deals",
    summary: "Dubai recorded 3,672 property sales worth AED 7.9 billion in the week reported by Al Bayan on 25 December 2026 from Dubai Land Department figures. Off-plan homes accounted for 2,864 of the sales at AED 4.3 billion, against 808 ready properties at AED 3.5 billion, while total dealings including mortgages and gifts reached 4,679 worth AED 12.4 billion. Al Ruwayyah First led areas by sales value at AED 1.3 billion, ahead of Business Bay at AED 410 million.",
    takeaway: "Off-plan still drives Dubai deal count even in a holiday week — volume is not the same as value growth, so compare any launch price per sq ft with registered resale prices in the same district before booking.",
    source: "Al Bayan (Dubai Land Department data)",
    url: "https://khabirproperties.com/en/news/2026-12-26"
  },
  {
    date: "2026-12-25",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai issues new rental laws — mandatory lease registration, three-month eviction notice, judges to rule on disputes",
    summary: "Dubai issued two new rental laws on 25 December 2026, reported by Khaleej Times the same day. Law No. 31 of 2026 requires written tenancy contracts registered with the Dubai Land Department, gives parties three months to register existing unregistered leases, and requires landlords to notify tenants of eviction reasons at least three months before the eviction date unless otherwise agreed. Law No. 25 of 2026, effective 1 January 2027, moves the Rental Disputes Center under the Dubai Judicial Council, with all rental disputes adjudicated exclusively by judges.",
    takeaway: "Clearer registration and judge-led disputes strengthen the legal footing for Dubai landlords — if you rent out a home, make sure the lease is written and DLD-registered, because claims from unregistered contracts will no longer be permitted.",
    source: "Khaleej Times",
    url: "https://www.khaleejtimes.com/uae/dubai-rental-laws-registered-leases-3-month-eviction-notices"
  },
  {
    date: "2026-12-25",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Rabdan Avenue launches in Nad Al Sheba, Meydan — 147 homes from AED 1.3m, handover Q2 2029",
    summary: "Rabdan Developments launched Rabdan Avenue in Nad Al Sheba, Meydan, on 25 December 2026, reported by OffPlan Insider the same day. The project holds 147 one- to three-bedroom apartments and duplexes, with prices from AED 1.3 million on a 10/30/60 payment plan and handover scheduled for Q2 2029. The expression of interest is AED 25,000 and fully refundable, with EOI holders choosing first; duplexes have private pools and the building has a rooftop infinity pool.",
    takeaway: "A small 147-home building in Meydan is a different supply story from a mega-community — still compare the price per sq ft with registered Nad Al Sheba and Meydan resale prices, and confirm escrow, service charges and the handover clause in writing before booking.",
    source: "OffPlan Insider (Rabdan Developments)",
    url: "https://offplaninsider.com/guides/new-dubai-launches-this-week/"
  },
  {
    date: "2026-12-24",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "DAMAC awards over AED 15.8bn of construction contracts in 2026, hands over 8,800-plus homes",
    summary: "DAMAC Properties awarded more than AED 15.8 billion in construction contracts during 2026 and handed over more than 8,800 homes, taking cumulative deliveries past 50,000, reported by Gulf News on 24 December 2026. December awards included over AED 1.6 billion to China Energy Engineering Group for DAMAC Riverside, over AED 600 million for the ELO towers in DAMAC Hills 2 and over AED 300 million for Tahiti 1 in DAMAC Islands 2. The company said it will advance a pipeline of more than 55,000 homes in 2027 and beyond, and cited Dubai Land Department data placing it top of Dubai's primary off-plan residential market by transaction value in 2026.",
    takeaway: "Named contractors and 8,800 handovers in one year are real delivery evidence — still judge any DAMAC unit on its own project's construction progress, escrow and price per sq ft against registered sales nearby, because a 55,000-home pipeline also means heavy future supply in its communities.",
    source: "Gulf News (DAMAC Properties)",
    url: "https://gulfnews.com/amp/story/business%2Fproperty%2Fdamac-awards-dh158-billion-in-construction-contracts-in-2026-1.500795176"
  },
  {
    date: "2026-12-23",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Naïa Island off Jumeirah passes AED 11bn in sales as reclamation completes — plot handovers July 2027",
    summary: "Shamal Holding announced on 23 December 2026 that Naïa Island Dubai has surpassed AED 11 billion in sales since its August 2025 unveiling, with nearly AED 4 billion of that in 2026, reported by WAM. Land reclamation off the Jumeirah coastline is now 100% complete, infrastructure works are expected to start in Q1 2027, and private estate plot handovers remain on track for July 2027. The island will be centred on the region's first Cheval Blanc Maison, due in 2030.",
    takeaway: "Completed reclamation and a dated plot handover de-risk the land story, but buyers are purchasing plots to build on, not finished homes — total cost includes construction, so compare all-in cost per sq ft with finished Jumeirah and Palm Jumeirah homes before committing.",
    source: "WAM (Shamal Holding)",
    url: "https://www.wam.ae/en/article/c3wafw0-na%C3%AFa-island-shamal-surpasses-aed11-billion-sales"
  },
  {
    date: "2026-12-23",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Mallside Residence handovers begin in Dubai Hills — AED 600m Hilton-branded tower sold out at 2023 launch",
    summary: "Royal Development Holding announced on 23 December 2026 that handover has started on schedule at Mallside Residence, Curio Collection by Hilton, in Dubai Hills Estate, reported by TradeArabia and Zawya. The AED 600 million tower holds 249 hotel keys and branded residences combined across more than 500,000 sq ft of built-up area, with studios and one- to three-bedroom homes and a pedestrian skybridge to Dubai Hills Mall. The residential offering sold out at its December 2023 launch, and the Mallside Hotel in the same tower is due to open in Q1 2027.",
    takeaway: "On-schedule handover is the delivery signal off-plan buyers should weight most — for any resale here, compare the price per sq ft and service charges with other Dubai Hills homes, because the Hilton brand premium is already in the price.",
    source: "UAE Property News (Royal Development Holding)",
    url: "https://www.uaepropertynews.com/dubai/royal-development-holding-starts-handover-of-aed600-million-mallside-residences-in-dubai-659"
  },
  {
    date: "2026-12-23",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Major Developments signs AED 900m Jumeirah Garden City office project near DIFC",
    summary: "Major Developments signed an agreement on 23 December 2026 to acquire a commercial plot in Jumeirah Garden City, just off Sheikh Zayed Road, for a proposed office development with an estimated project cost of AED 900 million, reported by Property Time. The company said the site is about 10 minutes from DIFC, Dubai World Trade Centre and Downtown Dubai, with Emirates Towers Metro Station within a 10-minute walk. No office sizes, prices, payment plan or handover date were announced.",
    takeaway: "A RAK residential developer committing AED 900 million to central Dubai offices is a confidence signal for the DIFC corridor — but with no prices or handover yet, judge any future release on price per sq ft against registered Jumeirah Garden City and DIFC-area office sales.",
    source: "Property Time (Major Developments)",
    url: "https://propertytime.ae/major-developments-jumeirah-garden-city-commercial/"
  },
  {
    date: "2026-12-22",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Aldar sells 1,575 homes for AED 5.5bn at The Grounds launch in Dubai",
    summary: "Aldar announced on 22 December 2026 that it sold 1,575 homes at the launch of The Grounds in Dubai, generating AED 5.5 billion in sales, reported by WAM. After initially launching 1,080 homes, Aldar released further properties to meet demand and recorded AED 3.25 billion in a single day, its highest-ever daily sales volume. The community, developed with Dubai Holding along the D54 opposite Nad Al Sheba, spans nearly four million sq m and is planned for almost 12,000 homes, with gross development value above AED 30 billion.",
    takeaway: "Record launch demand shows buyer appetite for this location, not that later phases are priced right — with almost 12,000 homes planned, compare any unit's price per sq ft with registered Nad Al Sheba and Dubai Silicon Oasis sold prices and confirm handover in writing.",
    source: "WAM (Aldar)",
    url: "https://www.wam.ae/en/article/17l63lu-aldar-generates-aed55-billion-sales-launch-the"
  },
  {
    date: "2026-12-22",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Emirates and Wasl to build six-tower crew community in Wadi Al Safa 4 — about 2,500 homes by end-2029",
    summary: "Emirates Group signed an agreement with Wasl Group on 22 December 2026 to develop a residential community for around 6,000 cabin crew in Wadi Al Safa 4, Dubai, reported by WAM and Emirates. Six towers will hold approximately 2,500 two- and three-bedroom apartments midway between Dubai International Airport and Al Maktoum International Airport, with residents expected by the end of 2029. It follows Emirates' earlier Dubai Investments Park crew village for more than 12,000 crew.",
    takeaway: "A 6,000-person crew community is a real population and services signal for Wadi Al Safa and Dubailand, but these homes are staff housing, not rental supply — do not pay a premium nearby until retail and transport actually follow.",
    source: "WAM / Emirates Group",
    url: "https://www.wam.ae/en/article/c3vp04a-wasl-group-emirates-develop-housing-for-6000-cabin"
  },
  {
    date: "2026-12-21",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai home values stabilise in November — fourth month without monthly declines, ValuStrat",
    summary: "Dubai residential capital values rose 0.1% month-on-month in November 2026 to 219.2 points on the ValuStrat Price Index, reported by Khaleej Times on 21 December 2026. It was the fourth consecutive month with no community recording a monthly decline, following a cumulative correction of 10.1% since February 2026; values remained 6.8% lower year-on-year. Off-plan homes still accounted for about 65% of residential transactions in November, even as off-plan registrations fell 12.2% month-on-month.",
    takeaway: "Stabilising is not the same as rising — with values still 6.8% below a year earlier, compare any off-plan price per sq ft with registered resale prices in the same district and negotiate from evidence, not launch headlines.",
    source: "Khaleej Times (ValuStrat Price Index)",
    url: "https://www.khaleejtimes.com/business/dubai-property-prices-stabilise-as-four-month-decline-free-streak-continues"
  },
  {
    date: "2026-12-21",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Burtville breaks ground on Bab Al Qasr Residence 77, Al Reem Island — handover Q4 2031",
    summary: "Burtville Developments has broken ground on Bab Al Qasr Beach Resort – Residence 77 on Al Reem Island, Abu Dhabi, reported by Gulf News on 21 December 2026. The 24,830.8 sq m plot will hold three residential towers, an amenities area and a beach club, with fully furnished one- to five-bedroom residences overlooking the ADGM financial district. Completion and handover are scheduled for Q4 2031; prices and the total unit count were not given in the report.",
    takeaway: "Construction starting is a real delivery signal, but a Q4 2031 handover is a five-year wait — confirm price per sq ft, payment plan, escrow and service charges in writing, and compare against Al Reem registered resale prices before booking.",
    source: "Gulf News (Burtville Developments)",
    url: "https://gulfnews.com/uae/abu-dhabi/abu-dhabi-to-get-new-beachfront-residential-resort-on-al-reem-island-1.500791792"
  },
  {
    date: "2026-12-20",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Awqaf Dubai and Union Coop to build AED 108.5m Al Awir Community Centre",
    summary: "Awqaf Dubai and Union Coop will develop a community centre in Al Awir with an investment of AED 108.5 million, reported by WAM on 20 December 2026. The single-storey building will have about 174,000 sq ft of floor area, including a 44,800 sq ft Union Coop hypermarket, a clinic, a gym, restaurants and shops, with 270 parking spaces and solar power systems. Union Coop will manage and operate the commercial space and said pre-leasing has started; no contractor or completion date was announced.",
    takeaway: "Everyday retail and services are what turn a new district into a place tenants stay — a useful amenity signal for Al Awir and nearby Warsan, but with no completion date announced, do not pay a premium for it today.",
    source: "WAM (Awqaf Dubai / Union Coop) via Gulf Constructs",
    url: "https://gulfconstructs.com/en/articles/dubai-awqaf-union-coop-al-awir-community-centre-aed-108-5-million/"
  },
  {
    date: "2026-12-18",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "HRE and Cheval launch 302 furnished branded homes at Sakura Gardens, Falcon City — opening 2028",
    summary: "HRE Development and UK hospitality group Cheval Collection launched Cheval Residences Sakura Gardens in Falcon City of Wonders, Dubailand, reported by OffPlan Insider on 18 December 2026 citing the companies' 14 December 2026 announcement. The phase holds 302 fully furnished studios, one- to three-bedroom apartments and townhomes, due to open in 2028. Prices and the payment plan are on request.",
    takeaway: "Furnished branded homes remove the fit-out step for landlords, but the brand premium and service charge decide the return — get both in writing and compare against standard Sakura Gardens homes before booking.",
    source: "OffPlan Insider (HRE Development / Cheval Collection)",
    url: "https://offplaninsider.com/news/hre-cheval-residences-sakura-gardens-302-branded-homes-falcon-city/"
  },
  {
    date: "2026-12-18",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Abu Dhabi starts unified land-subdivision framework — 540 sq m minimum new plots in the city",
    summary: "Abu Dhabi's Urban Planning and Permits Centre began implementing a Unified Regulatory Framework for Land Subdivision on 17 December 2026, reported by Khaleej Times on 18 December 2026. In Abu Dhabi City and urban Al Ain, land must measure at least 1,080 sq m before subdivision, each new plot at least 540 sq m with 15 metres of frontage; applications go through TAMM, with final registration after Abu Dhabi Real Estate Centre approval. The framework covers land only, not units within buildings, and excludes designated development and investment areas.",
    takeaway: "Clearer plot-splitting rules help jointly owned family land become separately registrable plots — for off-plan buyers it changes nothing directly, but it adds future villa-plot supply outside the masterplan districts.",
    source: "Khaleej Times (Abu Dhabi Media Office / DMT)",
    url: "https://www.khaleejtimes.com/uae/abu-dhabi-minimum-plot-sizes-for-families-splitting-jointly-owned-land?amp=1"
  },
  {
    date: "2026-12-17",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Aldar and Arada to build 100-bed Reem Hospital on Yas Island — opening targeted for 2030",
    summary: "Aldar and Arada announced on 17 December 2026 an agreement to develop a 100-bed multi-specialty hospital on Yas Island, Abu Dhabi, reported by WAM the same day. The facility, operated by Arada subsidiary Reem Hospital under a long-term lease, is targeted to open in 2030 with five operating rooms and more than 75 clinics and therapy rooms. Aldar provides the land and forward-funds development, retaining ownership; Arada oversees delivery.",
    takeaway: "A hospital is long-term infrastructure that supports Yas Island's family-resident case — it opens in 2030, so do not pay a premium for it today; judge Yas units on registered sold prices and handover dates.",
    source: "WAM (Aldar / Arada)",
    url: "https://www.wam.ae/en/article/c3spu0n-aldar-arada-partner-develop-100-bed"
  },
  {
    date: "2026-12-17",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai resale discounts narrow to 4.5–9% in November — Property Finder",
    summary: "Dubai resale buyers typically paid 4.5% to 9% below the last asking price in November 2026, according to Property Finder's latest market report, reported by Khaleej Times on 17 December 2026. That is narrower than the 6% to 12% discounts seen in May and June 2026 and close to February's 4% to 8% range. Resale transactions were 4,921 in November, down 7% month on month but 27% above the May low, while Dubai registered 58,995 residential rental contracts in November, 6% more than in February.",
    takeaway: "Narrower discounts suggest sellers face less pressure than in the summer, not that prices are rising everywhere — compare any off-plan price per sq ft with registered resale prices in the same district before booking.",
    source: "Khaleej Times (Property Finder)",
    url: "https://www.khaleejtimes.com/business/dubai-property-discounts-settle-at-45-9-per-cent-as-buyers-return"
  },
];
