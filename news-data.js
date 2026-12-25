/* The Alpha Investor — Market News data.
   Newest first. Each item: date (YYYY-MM-DD), tag (dubai|abudhabi|rak|uae),
   title, summary, takeaway (one honest line for investors), source name + URL.
   Only add items with a named published source and a real date. No hype. */
const NEWS_ITEMS = [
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
  {
    date: "2026-12-17",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "IRTH and Rove launch Rove Home The Greens — 201 furnished homes, handover December 2029",
    summary: "IRTH Group and Rove Hotels launched Rove Home The Greens on 17 December 2026, reported by OffPlan Insider on 18 December 2026 citing TradeArabia. The building holds 201 fully furnished one- and two-bedroom apartments in The Greens, Emirates Living, with handover expected in December 2029. Under the companies' Managed Living model, Rove runs the building and owners choose one of three pathways for how the home is managed and let; prices, sizes and the payment plan are on request.",
    takeaway: "A managed, furnished product in an established community suits hands-off landlords, but the three pathways change what an owner pays and receives — get the full terms and compare the price with similar Greens resale homes before booking.",
    source: "OffPlan Insider (TradeArabia / IRTH and Rove)",
    url: "https://offplaninsider.com/news/irth-rove-home-the-greens-launch-201-furnished-homes-managed-living/"
  },
  {
    date: "2026-12-16",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Modon sells out Equinox Residences Abu Dhabi in hours — 225 homes, AED 1bn in sales",
    summary: "Modon announced on 16 December 2026 that Equinox Residences Abu Dhabi, the first residential offering at its AlMarkaz ADGM masterplan, sold out within a few hours of going on sale, generating AED 1 billion in sales, reported by Gulf News. The 31-storey tower holds 225 residences beside the UAE's first Equinox Hotel and steps from Etihad Rail's planned AlMarkaz Station. AlMarkaz ADGM is planned for more than 14,000 homes and workplaces for more than 40,000 people, with a planned 30-minute rail link to Dubai International Financial Centre.",
    takeaway: "A first-release sellout shows demand for this district, not that resale prices will rise — with more than 14,000 homes planned at AlMarkaz, judge later releases on price per sq ft against registered Abu Dhabi sales and confirmed handover dates.",
    source: "Gulf News (Modon)",
    url: "https://gulfnews.com/amp/story/business%2Fproperty%2Fequinox-residences-abu-dhabi-sells-out-with-dh1-billion-sales-1.500785265"
  },
  {
    date: "2026-12-16",
    tag: "uae",
    tagLabel: "UAE",
    title: "Abu Dhabi branded-home sales up 316% to over AED 12.1bn in Jan–Sep 2026 — CBRE; Dubai down 55%",
    summary: "CBRE Middle East released its UAE Branded Residence Report 2026 on 16 December 2026, reported by OffPlan Insider on 17 December 2026. Abu Dhabi branded sales rose 195% by volume to 1,750 homes and 316% by value to more than AED 12.1 billion in January to September 2026, with about 97% sold off-plan, while Dubai recorded 4,109 sales worth AED 21.7 billion, down 42% by volume and 55% by value. About 53,000 more branded homes are due across Dubai, Abu Dhabi and Ras Al Khaimah by 2031, including about 10,900 in Ras Al Khaimah from 2027 to 2030.",
    takeaway: "Branded homes carry a large premium — about 65% in Dubai and about 83% over standard off-plan in Abu Dhabi per CBRE — so compare any branded unit with similar non-branded homes nearby and check service charges before paying for the name.",
    source: "OffPlan Insider (CBRE Middle East)",
    url: "https://offplaninsider.com/news/cbre-uae-branded-residences-2026-abu-dhabi-sales-up-316-percent/"
  },
  {
    date: "2026-12-16",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "Ras Al Khaimah's new off-plan law strengthens buyer protections — escrow controls and area-shortfall compensation",
    summary: "Pinsent Masons analysed Ras Al Khaimah Law No. 10 of 2026 on the Regulation of Real Estate Development on 16 December 2026; the law replaces the 2023 regime and applies across the emirate, including its economic free zones. It tightens controls on project escrow accounts, requires developers to compensate buyers where the actual area is more than 5% smaller than in the sale documents, sets up a judicial committee for stalled or cancelled projects, and retains the requirement for developers to fund at least 20% of construction costs from their own resources. It also revises purchaser-default remedies, with prescribed limits on what developers may retain and deadlines for refunds.",
    takeaway: "Stronger escrow and refund rules are good news for RAK off-plan buyers, but default still carries prescribed deductions — read the default and refund clauses in any SPA before signing, and confirm the project's escrow arrangements in writing.",
    source: "Pinsent Masons",
    url: "https://www.pinsentmasons.com/out-law/analysis/rak-real-estate-law-review-project-financing"
  },
  {
    date: "2026-12-15",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Nakheel launches Palm Springs Phase 2 — after Phase 1 sellout of 977 homes for AED 5.5bn",
    summary: "Nakheel, part of Dubai Holding Real Estate, launched the second phase of Palm Springs in southern Dubai on 15 December 2026, reported by Businessmen ME. The new release adds Aliso three- and four-bedroom townhouses beside Palm Jebel Ali, following the November first phase, which sold all 977 Aliso homes and Rancho villas for AED 5.5 billion. Palm Springs spans 3.8 million square metres across 15 neighbourhoods planned for about 50,000 residents, with a planned Dubai Metro station connection.",
    takeaway: "A Phase 1 sellout shows demand for this location, not that Phase 2 is priced right — confirm prices, payment plan and handover in writing, and compare the price per sq ft against registered sold prices nearby before booking.",
    source: "Businessmen ME (Nakheel)",
    url: "https://www.businessmen-me.com/en/2518/nakheel-launches-second-phase-of-dubais-palm-springs-development"
  },
  {
    date: "2026-12-15",
    tag: "uae",
    tagLabel: "UAE",
    title: "Abu Dhabi apartment prices up 11% year-on-year in Q3 2026, RAK villas up 4.3% — Cavendish Maxwell",
    summary: "Abu Dhabi City apartment prices rose 11% year-on-year in Q3 2026 and villa prices rose 8.9%, while Ras Al Khaimah villa prices rose 4.3% and apartment prices 2.7%, according to Cavendish Maxwell's review for Property Time's December 2026 issue, published 15 December 2026. Dubai prices stood at US$447 per sq ft in September 2026, 2.2% lower year-on-year, edging up 0.3% in Q3 after a 2.6% fall in Q2. Abu Dhabi City sales value rose 39.2% year-on-year in Q3 to AED 26.4 billion across about 5,900 transactions.",
    takeaway: "Growth is now emirate- and district-specific, not UAE-wide — in Abu Dhabi and RAK check the exact district's registered prices, and in Dubai use the repricing to negotiate rather than assuming further falls.",
    source: "Property Time (Cavendish Maxwell / Property Monitor)",
    url: "https://propertytime.ae/uae-residential-market-repricing-2027-outlook/"
  },
  {
    date: "2026-12-15",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai records 4,545 sales worth AED 12.1bn in 1–15 December — 62% off-plan, median AED 1.22m",
    summary: "Dubai Land Department registered 4,545 property sales worth AED 12.1 billion from 1 to 15 December 2026, per DataDXB's reading of DLD records. Off-plan deals were 62% of sales (2,839 of 4,545), homes accounted for 4,182 sales worth AED 8.9 billion, and the median home price was AED 1,221,655 at AED 1,698 per sq ft. Sama Al Jadaf led by volume with 408 sales, followed by Jaddaf Waterfront with 336.",
    takeaway: "Off-plan still carries most of Dubai's December volume — judge any project on its district's registered median price per sq ft over a full month, not a half-month sample.",
    source: "DataDXB (DLD data)",
    url: "https://datadxb.com/data/sales/2026-12"
  }
];
