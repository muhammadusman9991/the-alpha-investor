/* The Alpha Investor — Market News data.
   Newest first. Each item: date (YYYY-MM-DD), tag (dubai|abudhabi|rak|uae),
   title, summary, takeaway (one honest line for investors), source name + URL.
   Only add items with a named published source and a real date. No hype. */
const NEWS_ITEMS = [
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
  },
  {
    date: "2026-12-14",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Aldar launches The Grounds in Dubai — AED 30bn-plus masterplan, almost 12,000 homes opposite Nad Al Sheba",
    summary: "Aldar, with Dubai Holding, launched The Grounds on 14 December 2026, described as its largest development in Dubai so far and worth more than AED 30 billion, reported by OffPlan Insider citing WAM and The National. The masterplan spans nearly four million square metres along Sheikh Zayed bin Hamdan Al Nahyan Street (D54), opposite Nad Al Sheba and beside Dubai Silicon Oasis, with almost 12,000 homes and apartments planned and a Dubai Metro Blue Line connection planned. Phase 1 releases more than 1,080 villas, semi-detached villas and townhouses, with townhouse prices from AED 2.65 million.",
    takeaway: "A 12,000-home masterplan is a long-term supply story, not a quick flip — compare the AED 2.65 million entry price per sq ft against Nad Al Sheba and Dubai Silicon Oasis registered sold prices, and confirm handover and payment terms in writing before booking.",
    source: "OffPlan Insider (WAM / The National)",
    url: "https://offplaninsider.com/news/aldar-launches-the-grounds-dubai-aed-30bn-12000-homes/"
  },
  {
    date: "2026-12-14",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Meraas awards AED 1.5bn-plus contracts for 402 Nad Al Sheba Gardens homes — completion scheduled 2028",
    summary: "Meraas, part of Dubai Holding Real Estate, awarded contracts worth over AED 1.5 billion to GCC Contracting to build 402 villas and townhouses across Phases 8, 9 and 10 of Nad Al Sheba Gardens, reported by WAM on 14 December 2026. Construction is under way, with completion scheduled for 2028. The awards follow a separate contract of nearly AED 1 billion in September 2026 for 272 homes in Phase 7, taking the two awards to 674 homes across four phases.",
    takeaway: "Named contractor, construction under way and a 2028 completion date are the delivery signals off-plan buyers should look for — still check any unit's price per sq ft against Nad Al Sheba Gardens registered resale prices before buying.",
    source: "WAM via Dubai News",
    url: "https://www.dubainews.net/news/279502661/meraas-awards-contracts-worth-over-aed15-billion-to-build-402-homes-at-nad-al-sheba-gardens"
  },
  {
    date: "2026-12-14",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Emirates Group and Dubai South sign MoU to study staff homes near Al Maktoum airport",
    summary: "Emirates Group and Dubai South signed a memorandum of understanding on 14 December 2026 to carry out technical studies for a future residential community for Emirates employees in Dubai South, reported by OffPlan Insider citing WAM. Work starts with a concept design study and technical and commercial assessments, with no size, cost or timeline given. Emirates is preparing to move operations to Al Maktoum International Airport, which Dubai plans to open as its main airport from 2032.",
    takeaway: "Planned staff housing supports the long-term demand case around Dubai South, but an MoU is not construction — do not pay a premium for it today; judge Dubai South units on registered sold prices and handover dates.",
    source: "OffPlan Insider (WAM)",
    url: "https://offplaninsider.com/news/emirates-group-dubai-south-mou-employee-residential-community/"
  },
  {
    date: "2026-12-13",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Majid Al Futtaim completes Lagoon Al Ghaf at Tilal Al Ghaf — 96,500 sq m swimmable lagoon filled",
    summary: "Majid Al Futtaim has completed and filled Lagoon Al Ghaf, the swimmable lagoon at the heart of Tilal Al Ghaf in Dubailand, announced on 10 December 2026 and reported by OffPlan Insider on 13 December 2026. The lagoon covers 96,500 square metres and holds 206 million litres of water, with sandy beaches, a waterfront promenade and designated swimming areas for residents, their registered family members and accompanied guests. It uses Crystal Lagoons technology with ten linked treatment, filtration and circulation systems.",
    takeaway: "A masterplan centrepiece actually delivered is a useful delivery signal for Tilal Al Ghaf buyers — but it does not set prices, so compare any unit's price per sq ft against registered sold prices in the community before booking.",
    source: "OffPlan Insider (Majid Al Futtaim)",
    url: "https://offplaninsider.com/news/majid-al-futtaim-completes-lagoon-al-ghaf-tilal-al-ghaf/"
  },
  {
    date: "2026-12-13",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Meraas awards AED 510m-plus main contract for Nourelle — 236 homes, completion Q4 2028",
    summary: "Meraas, part of Dubai Holding Real Estate, awarded Al Ashram Contracting a main construction contract worth more than AED 510 million for Nourelle in Madinat Jumeirah Living, announced on 10 December 2026, reported by WAM on 11 December and by OffPlan Insider on 13 December 2026. The project comprises 236 one- to four-bedroom apartments across three residential buildings near Souk Madinat Jumeirah and Jumeirah Beach. Completion is scheduled for Q4 2028, following groundworks awarded in August 2026.",
    takeaway: "A named main contractor and a Q4 2028 completion date firm up the build timeline — still confirm the current price list, payment plan and handover terms in writing, as completion and buyer handover can differ.",
    source: "OffPlan Insider (Meraas / WAM)",
    url: "https://offplaninsider.com/news/meraas-nourelle-main-construction-contract-al-ashram-aed-510m/"
  },
  {
    date: "2026-12-12",
    tag: "rak",
    tagLabel: "Ras Al Khaimah",
    title: "RAK Properties targets about 1,400 home handovers by year-end 2026 at Mina",
    summary: "RAK Properties is targeting approximately 1,400 homes for handover by the end of 2026, its designated Year of Delivery, reported by Gulf Today on 12 December 2026 citing WAM. The developer has more than 5,000 homes at various stages within its four-million-square-metre Mina masterplan, handed over 264 homes in the first half of 2026, and had made 748 homes available for handover by the end of September. It points to an estimated need for 45,000 new homes in Ras Al Khaimah as population is projected to reach about 650,000 by 2030.",
    takeaway: "Delivery volume, not launch headlines, is the test in RAK — watch the full-year handover count against the 1,400 target, and check any Mina unit against registered resale prices before buying off-plan nearby.",
    source: "Gulf Today (WAM / RAK Properties)",
    url: "https://www.gulftoday.ae/business/2026/12/12/rak-properties-targets-handover-of-1400-new-homes-by-year-end"
  },
  {
    date: "2026-12-12",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Crystal Bay launches Globna in Dubai South — 72 homes from AED 680K, handover Q3 2028",
    summary: "Crystal Bay Development launched Globna in Dubai South on 12 December 2026, a boutique project with an anticipated sales value of AED 100 million, reported by Golden Hills. The 72 residences range from studios to three-bedroom apartments, with studios from AED 680,000, one-bedrooms from AED 950,000 and two-bedrooms from AED 1.3 million. The payment structure is 20/20/60 with post-handover options extending up to 50 months, and handover is scheduled for Q3 2028.",
    takeaway: "A small 72-home launch keeps Dubai South entry prices below AED 1 million — but confirm the DLD project number, escrow account and price per sq ft against Dubai South registered sold prices before booking.",
    source: "Golden Hills (Crystal Bay Development)",
    url: "https://goldenhills.ae/golden-news/crystal-bay-launches-globna-dubai-south-1212"
  },
  {
    date: "2026-12-12",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai Land Department unveils eight AI and digital services — online sales and off-plan project checks",
    summary: "The Dubai Land Department showed eight new AI and digital services at GITEX Global 2026, reported by Property Time on 12 December 2026, citing WAM and Gulf Daily News for its PropTech agreements. Digital Real Estate Transactions lets buyers and sellers complete a sale through the Dubai REST app with UAE PASS signing and digital fee payment, while RERA's Real Estate Projects Map lets buyers check registered projects, completion progress, escrow status and developer licences. The Initial Registration platform also brings project registration, unit transactions and escrow management into one system for developers and banks.",
    takeaway: "Easier official checks are good news for off-plan buyers — use the Projects Map to verify registration, escrow and completion progress on any project before paying an expression of interest.",
    source: "Property Time (Dubai Land Department / WAM)",
    url: "https://propertytime.ae/dubai-land-department-gitex-digital-services/"
  },
  {
    date: "2026-12-12",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai transactions reach about AED 10bn in 7–11 December — off-plan 58.6% of sales deals",
    summary: "Dubai recorded about AED 10 billion in real estate transactions in the week ending 11 December 2026, according to Al Bayan citing Dubai Land Department data, reported on 12 December 2026. From 7 to 11 December there were 3,663 transactions, comprising 2,444 sales worth AED 6.6 billion, 1,023 mortgages worth AED 2.4 billion and 196 gift transactions worth AED 813 million. Off-plan sales were 1,432 deals worth AED 2.6 billion — 58.6% of sales by volume — while ready properties took about 60.6% of sales value.",
    takeaway: "Volume rebounded after the shorter National Day week, so the rise alone does not prove stronger demand or prices — judge any off-plan project on its district's registered sold prices over a full month.",
    source: "Al Bayan via Iranian UAE (Dubai Land Department data)",
    url: "https://iranianuae.ae/en/business/real-estate/What-happened-in-Dubais-real-estate-market-this-week-4811/"
  },
  {
    date: "2026-12-11",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "Guggenheim Abu Dhabi opens on Saadiyat Island — final major museum in the Cultural District",
    summary: "Guggenheim Abu Dhabi opened to the public on 11 December 2026 on Saadiyat Island, reported by NPR via WCMU. Designed by Frank Gehry, the museum joins Louvre Abu Dhabi, Zayed National Museum, Natural History Museum Abu Dhabi and teamLab Phenomena Abu Dhabi in Saadiyat Cultural District. The Department of Culture and Tourism – Abu Dhabi says the 84,000 sq m building holds 28 galleries, with 11,600 sq m of interior gallery space.",
    takeaway: "The Cultural District is now complete as a visitor draw, which supports Saadiyat's long-term appeal — but a museum opening is not a price guarantee, so compare any Saadiyat off-plan price per sq ft against registered sold prices before booking.",
    source: "NPR via WCMU (Department of Culture and Tourism – Abu Dhabi)",
    url: "https://www.wcmu.org/national-world-news/2026-12-11/guggenheim-abu-dhabi-opens-casting-a-light-on-global-pop-art"
  },
  {
    date: "2026-12-11",
    tag: "uae",
    tagLabel: "UAE",
    title: "Aldar Capital launches US$1bn UAE real estate fund — US$400m anchor commitments secured",
    summary: "Aldar Capital, the Aldar and Mubadala Capital joint venture, announced its inaugural real estate fund on 11 December 2026, targeting US$1 billion (AED 3.67 billion), reported by Real Estate Market Times. The fund has secured US$400 million (AED 1.47 billion) in agreed anchor commitments, 40% of target, ahead of first close. Its proposed first acquisitions are 6 Falak in Dubai Internet City and Yas Residential Village on Yas Island, Abu Dhabi, for a combined US$219 million, subject to completion.",
    takeaway: "Institutional money targeting income-producing UAE assets is a confidence signal for the wider market — for off-plan buyers it changes nothing about a single project, so still check escrow, handover date and price per sq ft against registered sales.",
    source: "Real Estate Market Times (Aldar Capital)",
    url: "https://www.remtimes.com/blogs/news/aldar-capital-announces-1-billion-uae-real-estate-fund.php"
  },
  {
    date: "2026-12-11",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "Dubai records 3,489 sales worth AED 9.4bn in 1–11 December — 60% off-plan, median AED 1.2m",
    summary: "Dubai Land Department registered 3,489 property sales worth AED 9.4 billion from 1 to 11 December 2026, per DataDXB's reading of DLD records updated 12 December 2026. Off-plan deals were 60% of sales (2,110 of 3,489), homes accounted for 3,190 sales worth AED 6.7 billion, and the median home price was AED 1,200,000 at AED 1,698 per sq ft. Sama Al Jadaf led by volume with 326 sales, followed by Jaddaf Waterfront with 211.",
    takeaway: "Off-plan still carries most of Dubai's volume in December, though its share is below the 70% seen in the first week — judge any project on its district's registered median price per sq ft over a full month, not an eleven-day sample.",
    source: "DataDXB (DLD data)",
    url: "https://datadxb.com/data/sales/2026-12"
  }
];
