/* The Alpha Investor — Market News data.
   Newest first. Each item: date (YYYY-MM-DD), tag (dubai|abudhabi|rak|uae),
   title, summary, takeaway (one honest line for investors), source name + URL.
   Only add items with a named published source and a real date. No hype. */
const NEWS_ITEMS = [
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
  },
  {
    date: "2026-12-10",
    tag: "abudhabi",
    tagLabel: "Abu Dhabi",
    title: "IMKAN launches Marsa View Residences on Al Reem Island — 232 waterfront homes, completion Q1 2030",
    summary: "IMKAN announced Marsa View Residences on 10 December 2026, a 27-storey waterfront tower in its Makers District on Al Reem Island, Abu Dhabi, reported by WAM. The tower holds 232 one- to four-bedroom apartments overlooking Saadiyat Cultural District, with direct beach access, ground-floor retail and dining, and is the first of three planned towers in the development. Construction is scheduled to begin in Q1 2027, with completion anticipated in Q1 2030; broker listings quote one-bedrooms from AED 1.75 million on a 40/60 payment plan, which IMKAN has not published on its own project page.",
    takeaway: "A small 232-home tower in an established district is a cleaner Abu Dhabi entry than a mega-masterplan — but confirm the price list, payment plan and handover date in the sales offer, and compare the price per sq ft against Al Reem's registered sold prices before booking.",
    source: "WAM (IMKAN)",
    url: "https://www.uaenews.net/news/279495360/imkan-expands-abu-dhabi-makers-district-masterplan-with-launch-of-marsa-view-residences"
  },
  {
    date: "2026-12-09",
    tag: "dubai",
    tagLabel: "Dubai",
    title: "H&H introduces Sunrise Valley in Nad Al Sheba — 690 villas and residential plots near Meydan",
    summary: "H&H introduced Sunrise Valley on 9 December 2026, a master-planned residential community in Nad Al Sheba along Al Ain Dubai Road, reported by MENAFN. The community comprises 690 villas and residential plots across four residential districts around a central park, with three- and five-bedroom villas designed by Studio MK27, close to Nad Al Sheba Gardens and Meydan. H&H's announcement did not publish prices, a payment plan or a handover date; launch quotes reported elsewhere put three-bedroom villas from about AED 5 million.",
    takeaway: "New villa supply near Meydan is worth watching, but with no official price list or handover date yet, wait for H&H's published terms and compare the price per sq ft against Nad Al Sheba Gardens' registered sold prices before paying any expression of interest.",
    source: "MENAFN (H&H)",
    url: "https://menafn.com/1112092492/HH-Introduces-Sunrise-Valley-A-Community-Designed-Around-The-Rhythms-Of-Everyday-Life"
  },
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
  }
];
