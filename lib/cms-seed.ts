import type { CmsData } from './cms-types';

export const SEED_CMS_DATA: CmsData = {
  updatedAt: '2026-11-29T00:00:00.000Z',
  company: {
    name: 'Halstead Group',
    eyebrow: 'Zurich & Boston · Permanent Capital Holding Company',
    heroHeadline: 'Patient capital for essential industrial systems.',
    heroSubheadline:
      'Since 1998, Halstead Group has acquired, capitalized, and scaled autonomous operating companies across grid storage, coastal maritime electrification, low-carbon materials, and precision bioprocessing.',
    heroCtaLabel: 'Explore Subsidiaries',
    heroImage: '/images/hero_halstead_hq.jpg',
    headquarters: 'Zurich & Boston',
    foundedYear: 1998,
    assetsUnderManagementBillions: 4.8,
    countriesServed: 14,
    thesisQuote:
      'We do not buy companies to resell them in five years. We build industrial institutions engineered to compound quietly over three decades.',
    thesisAuthor: 'Henrik Lindholm',
    thesisRole: 'Managing Partner, Halstead Group',
  },
  storyChapters: [
    {
      id: 'chapter-origin',
      chapterNumber: '01',
      title: 'Origin & Industrial Discipline',
      subtitle: 'Founded in Zurich to back overlooked engineering excellence',
      narrative:
        'Halstead Group began with a single conviction: the physical backbone of the modern economy—power distribution, maritime logistics, structural materials, and clinical manufacturing—requires permanent capital rather than quarterly financial engineering. Our first acquisition in 1998 established a governance cadence anchored on engineering longevity, conservative balance sheets, and reinvested operating cash flow.',
      proofMetric: '94%',
      proofLabel: 'Operating cash flow reinvested across subsidiaries over 10 years',
      image: '/images/hero_halstead_hq.jpg',
      caption: 'Fig. 1 — Halstead Group lakefront headquarters in Zurich, commissioned in 2019.',
    },
    {
      id: 'chapter-autonomy',
      chapterNumber: '02',
      title: 'Decentralized Operating Autonomy',
      subtitle: 'Each subsidiary runs with its own engineering leadership and brand',
      narrative:
        'We deliberately avoid centralizing R&D, commercial sales, or product design into a slow parent bureaucracy. Every subsidiary CEO holds full P&L authority and long-term incentive alignment. Halstead Group provides shared treasury strength, cross-border regulatory counsel, and patient capex facilities when multi-year industrial investments are required.',
      proofMetric: '11.4 yrs',
      proofLabel: 'Average tenure of subsidiary managing directors across the group',
      image: '/images/sub_veridian_materials.jpg',
      caption: 'Fig. 2 — Veridian Structural precast architectural research pavilion in Munich.',
    },
    {
      id: 'chapter-synergy',
      chapterNumber: '03',
      title: 'Cross-Portfolio Technical Exchange',
      subtitle: 'Quiet compounding between adjacent physical industries',
      narrative:
        'While each operating company stands independently, our engineering councils meet quarterly to transfer breakthroughs across sectors. Solis Grid battery architectures now power Nordhavn port charging microgrids, while Veridian low-carbon precast foundations anchor coastal substations across northern Europe.',
      proofMetric: '38%',
      proofLabel: 'Reduction in embodied project emissions across joint group deployments',
      image: '/images/sub_solis_grid.jpg',
      caption: 'Fig. 3 — Solis Grid utility-scale storage facility operating in southern Switzerland.',
    },
    {
      id: 'chapter-horizon',
      chapterNumber: '04',
      title: 'The 2035 Capital Mandate',
      subtitle: 'Allocating $1.6B in fresh capital toward physical resilience',
      narrative:
        'Over the next decade, aging grid infrastructure, maritime decarbonization mandates, and reshoring of sterile biomanufacturing create historic demand for precision engineering. Halstead Group maintains zero short-term debt covenants, positioning our subsidiaries to expand manufacturing capacity counter-cyclically.',
      proofMetric: '$1.6B',
      proofLabel: 'Committed internal expansion capital earmarked through 2035',
      image: '/images/sub_helio_biosciences.jpg',
      caption: 'Fig. 4 — Continuous-flow bioprocessing line at Helio Biosciences in Boston.',
    },
  ],
  timeline: [
    {
      id: 'ms-1998',
      year: 1998,
      dateLabel: '1998',
      title: 'Founding of Halstead Group in Zurich',
      metricValue: '$45M',
      metricCaption: 'Initial permanent family and institutional capital base',
      summary:
        'Established by industrial engineers and private allocators with a mandate to hold critical European manufacturing assets indefinitely.',
      category: 'Foundation',
      image: '/images/hero_halstead_hq.jpg',
    },
    {
      id: 'ms-2004',
      year: 2004,
      dateLabel: '2004',
      title: 'Acquisition of Veridian Structural',
      metricValue: '620 kt',
      metricCaption: 'Annual low-clinker mineral structural output in Bavaria',
      summary:
        'Entered architectural materials through the buyout of a 40-year-old Bavarian precast foundry, redirecting R&D into geopolymer binders.',
      category: 'Materials',
      image: '/images/sub_veridian_materials.jpg',
    },
    {
      id: 'ms-2011',
      year: 2011,
      dateLabel: '2011',
      title: 'Launch of Solis Grid Systems',
      metricValue: '340 MWh',
      metricCaption: 'First alpine transmission stabilization storage array commissioned',
      summary:
        'Incubated Solis Grid Systems to pair Swiss power-electronics engineering with modular utility-scale energy storage.',
      category: 'Energy',
      image: '/images/sub_solis_grid.jpg',
    },
    {
      id: 'ms-2016',
      year: 2016,
      dateLabel: '2016',
      title: 'Nordhavn Maritime Joins the Group',
      metricValue: '18 Vessels',
      metricCaption: 'Zero-emission coastal workboats contracted in the Baltic corridor',
      summary:
        'Partnered with Copenhagen naval architects to electrify regional short-sea cargo vessels and automated harbor charging berths.',
      category: 'Maritime',
      image: '/images/sub_nordhavn_marine.jpg',
    },
    {
      id: 'ms-2020',
      year: 2020,
      dateLabel: '2020',
      title: 'North American Expansion & Helio Biosciences',
      metricValue: '42 Labs',
      metricCaption: 'Clinical bioprocessing facilities running continuous-flow reactors',
      summary:
        'Opened our Boston office and acquired a majority stake in Helio Biosciences to scale closed-loop pharmaceutical manufacturing hardware.',
      category: 'Biotech',
      image: '/images/sub_helio_biosciences.jpg',
    },
    {
      id: 'ms-2024',
      year: 2024,
      dateLabel: '2024',
      title: 'Cross-Portfolio Clean Corridor Initiative',
      metricValue: '2.4 GWh',
      metricCaption: 'Cumulative grid and port storage capacity installed across 14 countries',
      summary:
        'Delivered the first fully integrated Halstead project uniting Solis substations, Veridian low-carbon piers, and Nordhavn electric ferries.',
      category: 'Integration',
      image: '/images/sub_nordhavn_marine.jpg',
    },
    {
      id: 'ms-2026',
      year: 2026,
      dateLabel: '2026',
      title: '$4.8B Permanent Capital Milestone',
      metricValue: '$4.8B',
      metricCaption: 'Assets under management with 2,480 engineers and operators worldwide',
      summary:
        'Published our 2035 Capital Mandate, dedicating $1.6B to next-generation industrial automation and zero-carbon infrastructure.',
      category: 'Growth',
      image: '/images/hero_halstead_hq.jpg',
    },
  ],
  subsidiaries: [
    {
      id: 'sub-solis',
      slug: 'solis-grid',
      name: 'Solis Grid Systems',
      sector: 'Energy',
      tagline: 'Utility-scale battery storage and grid-forming inverters for high-renewable corridors.',
      headquarters: 'Zurich, Switzerland',
      foundedYear: 2011,
      acquiredYear: 2011,
      ceoName: 'Dr. Clara Lindner',
      ceoTitle: 'Chief Executive Officer',
      employees: 680,
      annualRevenueMillions: 490,
      headlineMetric: '2.4 GWh',
      headlineMetricLabel: 'Commissioned storage capacity',
      summary:
        'Solis Grid Systems designs and manufactures liquid-cooled battery enclosures and sub-millisecond grid-forming power electronics trusted by European transmission operators.',
      editorialOverview:
        'As European transmission networks absorb record wind and solar volatility, traditional synchronous inertia has declined. Solis Grid Systems solves this at the substation level: our proprietary modular enclosures combine lithium-iron-phosphate thermal isolation with real-time synthetic inertia software, keeping regional frequencies locked within 15 milliseconds during grid faults.',
      image: '/images/sub_solis_grid.jpg',
      imageCaption: 'Solis Grid 120 MWh substation installation in Canton Valais, Switzerland.',
      websiteDomain: 'solisgrid.halsteadgroup.ch',
      capabilities: [
        {
          title: 'Grid-Forming Power Electronics',
          detail: 'Sub-cycle voltage and frequency stabilization engineered for high-voltage substations.',
        },
        {
          title: 'Modular Alpine Enclosures',
          detail: 'Weather-sealed, acoustically damped battery blocks rated for -30°C to +45°C operation.',
        },
        {
          title: '20-Year Lifecycle Dispatch',
          detail: 'Cell-level diagnostics and predictive thermal balancing backed by 99.4% uptime SLAs.',
        },
      ],
      keyMetrics: [
        { label: 'Installed Capacity', value: '2.4 GWh', context: 'Across 31 European substations' },
        { label: 'Availability Rate', value: '99.4%', context: 'Verified 5-year fleet average' },
        { label: 'Annual Revenue', value: '$490M', context: 'FY 2025 audited operating revenue' },
        { label: 'Engineering Staff', value: '680', context: 'Zurich, Graz, and Lyon facilities' },
      ],
      milestones: [
        { year: '2011', event: 'Incubated within Halstead Group energy engineering lab.' },
        { year: '2017', event: 'Commissioned first 100 MWh cross-border frequency reserve in Switzerland.' },
        { year: '2025', event: 'Surpassed 2.4 GWh of cumulative deployed utility storage.' },
      ],
    },
    {
      id: 'sub-nordhavn',
      slug: 'nordhavn-marine',
      name: 'Nordhavn Maritime',
      sector: 'Maritime',
      tagline: 'Electric coastal vessels and megawatt harbor charging architecture for Nordic seas.',
      headquarters: 'Copenhagen, Denmark',
      foundedYear: 2009,
      acquiredYear: 2016,
      ceoName: 'Mikkel Sørensen',
      ceoTitle: 'Managing Director',
      employees: 540,
      annualRevenueMillions: 345,
      headlineMetric: '44 Vessels',
      headlineMetricLabel: 'Zero-emission ships in active service',
      summary:
        'Nordhavn Maritime builds high-efficiency aluminum coastal cargo ships, offshore service vessels, and automated shore-to-ship megawatt charging infrastructure.',
      editorialOverview:
        'Short-sea shipping carries over 40% of intra-European freight yet remained dependent on heavy marine gas oil. Nordhavn Maritime redesigned the coastal vessel from the hull geometry upward—pairing ultra-low-drag hydro-optimized hulls with autonomous docking arms that deliver 6 MW of clean shore power during standard 22-minute cargo turnarounds.',
      image: '/images/sub_nordhavn_marine.jpg',
      imageCaption: 'Nordhavn electric coastal service vessel docked at Aarhus harbor terminal.',
      websiteDomain: 'nordhavn.halsteadgroup.ch',
      capabilities: [
        {
          title: 'Electric Vessel Construction',
          detail: 'Lightweight marine-grade aluminum hulls engineered for 140-nautical-mile coastal routes.',
        },
        {
          title: 'Automated Megawatt Berths',
          detail: 'Robotic shore-charging connectors capable of transferring 6 MW in all weather states.',
        },
        {
          title: 'Fleet Telemetry & Routing',
          detail: 'Hydrodynamic weather routing that lowers per-voyage energy draw by 18%.',
        },
      ],
      keyMetrics: [
        { label: 'Active Electric Fleet', value: '44 Ships', context: 'Operating across 9 Nordic ports' },
        { label: 'CO2 Displaced', value: '82,000 t', context: 'Annual marine diesel offset' },
        { label: 'Annual Revenue', value: '$345M', context: 'FY 2025 audited operating revenue' },
        { label: 'Maritime Workforce', value: '540', context: 'Copenhagen & Bergen shipyards' },
      ],
      milestones: [
        { year: '2016', event: 'Joined Halstead Group with a 12-vessel municipal ferry orderbook.' },
        { year: '2021', event: 'Launched first automated 6 MW harbor charging arm in Oslo.' },
        { year: '2025', event: 'Delivered 44th zero-emission vessel for North Sea wind operations.' },
      ],
    },
    {
      id: 'sub-veridian',
      slug: 'veridian-materials',
      name: 'Veridian Structural',
      sector: 'Materials',
      tagline: 'Low-carbon geopolymer concrete and architectural precast systems for civic infrastructure.',
      headquarters: 'Munich, Germany',
      foundedYear: 1964,
      acquiredYear: 2004,
      ceoName: 'Katrin Weiss',
      ceoTitle: 'Chief Executive Officer',
      employees: 790,
      annualRevenueMillions: 520,
      headlineMetric: '-64% CO2',
      headlineMetricLabel: 'Embodied carbon vs. Portland cement',
      summary:
        'Veridian Structural engineers mineral geopolymer binders and precision-cast architectural elements that cut structural embodied carbon by nearly two-thirds without sacrificing load tolerance.',
      editorialOverview:
        'Portland cement accounts for roughly 8% of global industrial emissions. Acquired by Halstead Group in 2004, Veridian Structural spent a decade re-engineering alkali-activated aluminosilicate formulations to match or exceed Eurocode structural standards. Today, Veridian elements support rail viaducts, hospital campuses, and coastal substations across central Europe.',
      image: '/images/sub_veridian_materials.jpg',
      imageCaption: 'Sculptural cantilevered geopolymer pavilion at the Veridian Materials Center, Munich.',
      websiteDomain: 'veridian.halsteadgroup.ch',
      capabilities: [
        {
          title: 'Geopolymer Structural Binders',
          detail: 'Clinker-reduced mineral chemistries certified for high-load civic infrastructure.',
        },
        {
          title: 'Precision Architectural Precast',
          detail: 'Millimeter-tolerance facades and long-span structural beams fabricated off-site.',
        },
        {
          title: 'Circular Aggregate Recovery',
          detail: 'Closed-loop crushing and re-mineralization of demolished concrete streams.',
        },
      ],
      keyMetrics: [
        { label: 'Carbon Reduction', value: '-64%', context: 'Verified cradle-to-gate EPD audit' },
        { label: 'Annual Output', value: '910 kt', context: 'Precast and structural binder volume' },
        { label: 'Annual Revenue', value: '$520M', context: 'FY 2025 audited operating revenue' },
        { label: 'Team Size', value: '790', context: 'Munich, Stuttgart, and Basel plants' },
      ],
      milestones: [
        { year: '2004', event: 'Acquired by Halstead Group; initiated 10-year mineral binder R&D program.' },
        { year: '2015', event: 'Received full European structural load certification for low-clinker precast.' },
        { year: '2024', event: 'Commissioned zero-waste circular aggregate plant in Bavaria.' },
      ],
    },
    {
      id: 'sub-helio',
      slug: 'helio-biosciences',
      name: 'Helio Biosciences',
      sector: 'Biotech',
      tagline: 'Continuous-flow bioprocessing instruments and closed-loop clinical purification systems.',
      headquarters: 'Boston, United States',
      foundedYear: 2015,
      acquiredYear: 2020,
      ceoName: 'Dr. Julian Patel',
      ceoTitle: 'Chief Executive Officer',
      employees: 470,
      annualRevenueMillions: 310,
      headlineMetric: '3.4x',
      headlineMetricLabel: 'Faster clinical batch purification yield',
      summary:
        'Helio Biosciences builds benchtop-to-GMP stainless steel continuous-flow bioreactors and inline spectroscopy modules for biologics and sterile therapy manufacturers.',
      editorialOverview:
        'Conventional biologics manufacturing relies on massive batch tanks that consume tens of thousands of liters of sterile buffer and require weeks between runs. Helio Biosciences replaces batch bottlenecks with compact, continuous-flow perfusion systems—enabling therapeutic developers to scale from Phase I clinical material to commercial production in one-quarter the cleanroom footprint.',
      image: '/images/sub_helio_biosciences.jpg',
      imageCaption: 'Helio Biosciences continuous-flow perfusion suite in Kendall Square, Boston.',
      websiteDomain: 'helio.halsteadgroup.ch',
      capabilities: [
        {
          title: 'Continuous Perfusion Bioreactors',
          detail: 'Closed-loop stainless and borosilicate systems engineered for 90-day uninterrupted runs.',
        },
        {
          title: 'Inline Raman Process Analytics',
          detail: 'Real-time optical monitoring of metabolite and protein concentrations without sampling.',
        },
        {
          title: 'GMP Modular Cleanroom Skids',
          detail: 'Pre-validated automated purification assemblies deployable in 12 weeks.',
        },
      ],
      keyMetrics: [
        { label: 'Purification Speed', value: '3.4x', context: 'Measured against legacy batch suites' },
        { label: 'Active GMP Sites', value: '48 Labs', context: 'North America and EU clinical networks' },
        { label: 'Annual Revenue', value: '$310M', context: 'FY 2025 audited operating revenue' },
        { label: 'Specialists', value: '470', context: 'Boston and Basel engineering teams' },
      ],
      milestones: [
        { year: '2020', event: 'Halstead Group acquires majority stake to accelerate GMP manufacturing.' },
        { year: '2022', event: 'FDA master file clearance granted for Helios-C continuous perfusion skid.' },
        { year: '2026', event: 'Installed across 48 commercial biologics and diagnostic facilities.' },
      ],
    },
  ],
  visionPillars: [
    {
      id: 'vis-1',
      index: '01',
      title: 'Decade-Scale Industrial Ownership',
      horizon: '2026–2035',
      targetMetric: '0 forced exits',
      description:
        'Our permanent capital structure eliminates fund-life pressure, allowing operating subsidiaries to invest in proprietary metallurgy, marine yards, and clinical tooling with 10-year payback horizons.',
    },
    {
      id: 'vis-2',
      index: '02',
      title: 'Measurable Industrial Decarbonization',
      horizon: '2030 Target',
      targetMetric: '1.2M t CO2/yr avoided',
      description:
        'Every portfolio company tracks verified customer-side emissions displacement annually, prioritizing physical engineering improvements over purchased offsets.',
    },
    {
      id: 'vis-3',
      index: '03',
      title: 'Regional Manufacturing Sovereignty',
      horizon: '2026–2032',
      targetMetric: '85% local sourcing',
      description:
        'We co-locate precision assembly and critical component fabrication within Europe and North America to insulate essential grid and clinical supply chains from disruption.',
    },
    {
      id: 'vis-4',
      index: '04',
      title: 'Apprenticeship & Technical Leadership',
      horizon: 'Ongoing',
      targetMetric: '350 technical fellows',
      description:
        'Through the Halstead Engineering Fellowship, we train machinists, power-systems engineers, and naval architects in rotation across all four subsidiaries.',
    },
  ],
  governanceFaq: [
    {
      id: 'gov-1',
      question: 'How does Halstead Group differ from a traditional private equity fund?',
      answer:
        'Halstead Group invests from a permanent evergreen balance sheet rather than closed-end 7-year funds. We do not load subsidiaries with aggressive leverage or prepare companies for short-term flips; instead, operating earnings are compounded into R&D, capacity expansion, and selective bolt-on acquisitions.',
    },
    {
      id: 'gov-2',
      question: 'What criteria guide new subsidiary acquisitions?',
      answer:
        'We partner with founder-led or family-owned industrial businesses generating $50M–$400M in revenue with defensible engineering IP, mission-critical physical products, and durable customer relationships across energy, maritime, materials, or life sciences.',
    },
    {
      id: 'gov-3',
      question: 'How much autonomy do subsidiary CEOs retain after joining?',
      answer:
        'Subsidiary leadership retains full operational authority over branding, product roadmaps, hiring, and commercial strategy. Halstead Group engages primarily on annual capital allocation, senior leadership succession, cross-portfolio technical exchange, and M&A.',
    },
    {
      id: 'gov-4',
      question: 'How is sustainability performance audited across the group?',
      answer:
        'All four operating companies publish third-party verified Environmental Product Declarations (EPDs) and Scope 1–3 emissions ledgers annually alongside audited financial statements.',
    },
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: 'Dr. Martin Keller',
      email: 'm.keller@alpinenetz.ch',
      organization: 'AlpineNetz Transmission AG',
      topic: 'Institutional Partnership',
      message:
        'Exploring a joint 180 MWh substation storage and precast enclosure tender for Q3 2027 across Graubünden.',
      submittedAt: '2026-11-24T14:20:00.000Z',
      status: 'Reviewed',
    },
    {
      id: 'inq-2',
      name: 'Sofie Lind',
      email: 'sofie.lind@portofaarhus.dk',
      organization: 'Port of Aarhus Authority',
      topic: 'Subsidiary Inquiry',
      message:
        'Requesting executive briefing with Nordhavn Maritime regarding two additional 6 MW automated berth chargers.',
      submittedAt: '2026-11-28T09:15:00.000Z',
      status: 'New',
    },
  ],
};
