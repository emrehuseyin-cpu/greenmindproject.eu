/* Centralised project data for GreenMind: Philosophical Approaches to Sustainability.
 * Single source of truth for Dashboard, International Activities, Methodology,
 * Interactive Master Gantt Chart, Educational Outputs, Milestones, and Roadmap.
 * Updating dates or verified statuses here updates every section automatically.
 */
(function (global) {
  "use strict";

  var PARTNERS = {
    gy: {
      id: "gy",
      name: "GreenYOUnion e.V.",
      short: "GreenYOUnion",
      role: "Coordinator",
      city: "Bonn",
      country: "Germany",
      flag: "🇩🇪",
      logo: "images/partners/1-greenyounion-ev.png"
    },
    ar: {
      id: "ar",
      name: "Associação Ramifica",
      short: "Associação Ramifica",
      role: "Partner",
      city: "Funchal, Madeira",
      country: "Portugal",
      flag: "🇵🇹",
      logo: "images/partners/2-associacao-ramifica.png"
    },
    mg: {
      id: "mg",
      name: "Modern Gelişim Derneği",
      short: "Modern Gelişim",
      role: "Partner",
      city: "Eskişehir",
      country: "Türkiye",
      flag: "🇹🇷",
      logo: "images/partners/3-modern-gelisim-dernegi.png"
    }
  };

  var ACTIVITIES = [
    {
      id: "A1",
      code: "A1",
      type: "management",
      title: "Project Management, Implementation & Dissemination",
      start: "2025-09-01",
      end: "2027-08-31",
      dateLabel: "1 Sep 2025 – 31 Aug 2027",
      city: "All partner countries",
      country: "Germany, Portugal, Türkiye",
      flag: "🇪🇺",
      host: "GreenYOUnion e.V., with all partners",
      partnerIds: ["gy", "ar", "mg"],
      status: "ongoing",
      statusLabel: "Ongoing",
      participants: "All partner teams",
      description: "Continuous project coordination, quality assurance, partner communication, output development oversight, dissemination, sustainability and Erasmus+ reporting across the full 24-month lifecycle.",
      objectives: [
        "Project coordination and management",
        "Quality assurance and partner communication",
        "Monitoring, evaluation and project reporting",
        "Educational output development oversight, dissemination and sustainability"
      ],
      expectedResults: [
        "Timely implementation of all international activities and six educational outputs",
        "Sustained dissemination through the website, social media, EPALE and the Erasmus+ Project Results Platform"
      ],
      relatedOutputs: ["PR1", "PR2", "PR3", "PR4", "PR5", "PR6"]
    },
    {
      id: "A2",
      code: "A2",
      type: "international",
      title: "Know-How Meeting",
      start: "2025-12-25",
      end: "2025-12-28",
      dateLabel: "25–28 Dec 2025",
      city: "Madeira",
      country: "Portugal",
      flag: "🇵🇹",
      host: "Associação Ramifica",
      partnerIds: ["ar", "gy", "mg"],
      hostId: "ar",
      status: "completed",
      statusLabel: "Completed",
      participants: "6 representatives (planned)",
      illustration: "madeira-knowhow",
      description: "Foundational partner meeting in Madeira focusing on good practices in adult education, green philosophy teaching methodologies, responsibility sharing and the detailed project action plan.",
      objectives: [
        "Exchange of good practices in adult education and green philosophy methodologies",
        "Project-based, inquiry-based learning, philosophical thinking and Web 2.0 tools",
        "Project management, distribution of responsibilities and development of the action plan",
        "Preparation for subsequent international activities"
      ],
      expectedResults: [
        "Shared pedagogical framework and clear partner responsibilities for PR1–PR6",
        "Approved project implementation action plan and timeline"
      ],
      relatedOutputs: ["PR1", "PR2", "PR3", "PR4", "PR5"]
    },
    {
      id: "A3",
      code: "A3",
      type: "international",
      title: "Green Philosophy for Adults Training",
      start: "2026-05-19",
      end: "2026-05-24",
      dateLabel: "19–24 May 2026",
      city: "Eskişehir",
      country: "Türkiye",
      flag: "🇹🇷",
      host: "Modern Gelişim Derneği",
      partnerIds: ["mg", "gy", "ar"],
      hostId: "mg",
      status: "completed",
      statusLabel: "Completed",
      participants: "12 educators and trainers (planned)",
      illustration: "eskisehir-training",
      description: "Intensive adult educator training in Eskişehir covering philosophy for adults, critical inquiry, environmental ethics, Stoicism, minimalism, lesson plan design and initial testing of educational tools.",
      objectives: [
        "Introduction to philosophy for adults, philosophical inquiry and critical thinking",
        "Green philosophy, environmental ethics, Stoicism and minimalism",
        "Educational lesson plan development, practical applications and action planning",
        "Initial testing of educational tools as foreseen in the original proposal, plus reflection and evaluation"
      ],
      expectedResults: [
        "Trained adult educators equipped to integrate green philosophy into learning sessions",
        "Lesson plans and initial feedback to guide refinement of PR1–PR5"
      ],
      relatedOutputs: ["PR1", "PR2", "PR3", "PR4", "PR5"]
    },
    {
      id: "A4",
      code: "A4",
      type: "international",
      title: "Ecology & Climate Action from a Green Philosophy Perspective Workshop",
      start: "2026-12-20",
      end: "2026-12-25",
      dateLabel: "20–25 Dec 2026",
      city: "Madeira",
      country: "Portugal",
      flag: "🇵🇹",
      host: "Associação Ramifica",
      partnerIds: ["ar", "gy", "mg"],
      hostId: "ar",
      status: "upcoming",
      statusLabel: "Upcoming",
      participants: "12 educators and trainers (planned)",
      illustration: "madeira-workshop",
      description: "Collaborative workshop in Madeira bringing educators together to co-create, test and evaluate the project's educational tools, explore climate justice and the rights of nature, and draft the Green Future Declaration.",
      objectives: [
        "Research philosophers' ecological perspectives and collaboratively create the History Strip",
        "Explore climate justice, rights of nature, environmental ethics and SDGs 12 & 13",
        "Collaboratively create and test the TABU Game and evaluate PR2, PR3 and PR4 prototypes",
        "Collaboratively draft the Declaration of Creative Philosophical Ideas for a Green Future"
      ],
      expectedResults: [
        "Tested and improved prototypes of PR1–PR5 ready for finalisation in Jan–Feb 2027",
        "Collaborative first draft of PR6 (Declaration) and planning for A5"
      ],
      relatedOutputs: ["PR1", "PR2", "PR3", "PR4", "PR5", "PR6"],
      programme: [
        {
          day: "20 December",
          title: "Arrival",
          items: ["Arrival of international participants."]
        },
        {
          day: "21 December",
          title: "Philosophers' Views Workshop",
          items: [
            "Research into philosophers and their ecological perspectives.",
            "International group work and digital presentations.",
            "Collaborative creation of the History of Environmental Philosophy Strip."
          ]
        },
        {
          day: "22 December",
          title: "Climate Justice and Environmental Ethics",
          items: [
            "Climate justice workshop.",
            "Inquiry circle on the rights of nature.",
            "Environmental ethics, philosophical perspectives and international group discussions."
          ]
        },
        {
          day: "23 December",
          title: "The Future of the World Workshop",
          items: [
            "Sustainable Development Goals 12 and 13.",
            "Development of educational infographics.",
            "Collaborative creation and testing of the TABU Game."
          ]
        },
        {
          day: "24 December",
          title: "We Make Decisions Workshop",
          items: [
            "Collaborative development of the Declaration of Creative Philosophical Ideas for a Green Future.",
            "Field visit, reflection and evaluation.",
            "Planning the next international meeting and certification."
          ]
        },
        {
          day: "25 December",
          title: "Departure",
          items: [
            "Departure of participants. Throughout the workshop, teams also test, evaluate and improve the Ecology Calendar, Ecosystem Pyramid and Digital Booklet."
          ]
        }
      ]
    },
    {
      id: "A5",
      code: "A5",
      type: "international",
      title: "Final Meeting & Green Philosophical Solutions",
      start: "2027-04-20",
      end: "2027-04-23",
      dateLabel: "20–23 Apr 2027",
      city: "Bonn",
      country: "Germany",
      flag: "🇩🇪",
      host: "GreenYOUnion e.V.",
      partnerIds: ["gy", "ar", "mg"],
      hostId: "gy",
      status: "upcoming",
      statusLabel: "Upcoming",
      participants: "6 representatives (planned)",
      illustration: "bonn-final",
      description: "Concluding transnational meeting in Bonn exploring minimalism, wisdom over consumption and Cynic philosophy, presenting and evaluating all outputs, finalising the Green Future Declaration and agreeing sustainability plans.",
      objectives: [
        "Workshops: What Makes Sustainability Possible?, Can Minimalism Be the Solution?, Seeking Happiness in Wisdom and Cynic Philosophy",
        "Visit to a lifelong learning centre",
        "Presentation and evaluation of all educational outputs",
        "Finalisation of the Green Future Declaration, overall evaluation and sustainability planning"
      ],
      expectedResults: [
        "Finalised Declaration of Creative Philosophical Ideas for a Green Future (PR6)",
        "Completed project evaluation and post-project dissemination and sustainability roadmap"
      ],
      relatedOutputs: ["PR1", "PR2", "PR3", "PR4", "PR5", "PR6"]
    }
  ];

  var OUTPUTS = [
    {
      id: "PR1",
      code: "PR1",
      title: "History of Environmental Philosophy Strip",
      responsible: "GreenYOUnion e.V. (Development) · Associação Ramifica (Finalisation)",
      partnerIds: ["gy", "ar"],
      color: "--lilac",
      icon: "strip",
      purpose: "Help adult educators and learners trace how philosophical views of nature evolved across 2,600 years.",
      description: "A visual timeline of how thinkers from Thales to Arne Næss and Roderick Nash understood humanity's relationship with nature.",
      timelineSummary: "Dev: Dec 2025–May 2026 · Review: Jun–Nov 2026 · Prep ready: 15 Dec 2026 · Publication: Feb–Aug 2027",
      testingPhase: "Initial testing planned during A3 (May 2026); collaborative creation & testing during A4 (20–25 Dec 2026)",
      finalisationDeadline: "31 January 2027",
      finalisationDate: "2027-01-31",
      relatedActivities: ["A2", "A3", "A4", "A5"],
      status: "under-development",
      statusLabel: "Under Development",
      resourceUrl: null,
      prototypeTab: "t-strip"
    },
    {
      id: "PR2",
      code: "PR2",
      title: "Ecology Calendar",
      responsible: "Modern Gelişim Derneği",
      partnerIds: ["mg"],
      color: "--butter",
      icon: "calendar",
      purpose: "Connect key international environmental dates with accessible philosophical inquiry questions for adult classrooms.",
      description: "A year-round calendar of global environmental days, each paired with a thought-provoking question for group dialogue.",
      timelineSummary: "Dev: Dec 2025–May 2026 · Review: Jun–Nov 2026 · Prototype ready: 15 Dec 2026 · Publication: Feb–Aug 2027",
      testingPhase: "Initial testing planned during A3 (May 2026); further testing during A4 (20–25 Dec 2026)",
      finalisationDeadline: "31 January 2027",
      finalisationDate: "2027-01-31",
      relatedActivities: ["A2", "A3", "A4", "A5"],
      status: "under-development",
      statusLabel: "Under Development",
      resourceUrl: null,
      prototypeTab: "t-cal"
    },
    {
      id: "PR3",
      code: "PR3",
      title: "Ecosystem Pyramid",
      responsible: "Associação Ramifica",
      partnerIds: ["ar"],
      color: "--peach",
      icon: "pyramid",
      purpose: "Illustrate ecological interdependence and support ethical reflection on how human pressures ripple across trophic levels.",
      description: "An interactive educational teaching model showing how human pressures cascade from producers to apex predators.",
      timelineSummary: "Dev: Dec 2025–May 2026 · Review: Jun–Nov 2026 · Prototype ready: 15 Dec 2026 · Publication: Feb–Aug 2027",
      testingPhase: "Initial testing planned during A3 (May 2026); further testing during A4 (20–25 Dec 2026)",
      finalisationDeadline: "31 January 2027",
      finalisationDate: "2027-01-31",
      relatedActivities: ["A2", "A3", "A4", "A5"],
      status: "under-development",
      statusLabel: "Under Development",
      resourceUrl: null,
      prototypeTab: "t-pyr"
    },
    {
      id: "PR4",
      code: "PR4",
      title: "Philosophers and Their Perspectives on Nature – Digital Booklet",
      responsible: "GreenYOUnion e.V.",
      partnerIds: ["gy"],
      color: "--sky",
      icon: "booklet",
      purpose: "Provide adult educators with structured philosophical texts, case studies and facilitation guidance for sustainability courses.",
      description: "A digital educational booklet combining philosophical perspectives on nature with classroom case studies for adult learners.",
      timelineSummary: "Dev: Dec 2025–May 2026 · Review: Jun–Nov 2026 · Draft ready: 15 Dec 2026 · Publication: Mar–Aug 2027",
      testingPhase: "Initial testing planned during A3 (May 2026); collaborative research & development during A4 (20–25 Dec 2026)",
      finalisationDeadline: "28 February 2027",
      finalisationDate: "2027-02-28",
      relatedActivities: ["A2", "A3", "A4", "A5"],
      status: "under-development",
      statusLabel: "Under Development",
      resourceUrl: null,
      prototypeTab: "t-eth"
    },
    {
      id: "PR5",
      code: "PR5",
      title: "TABU Game on Environmental Ethics",
      responsible: "Modern Gelişim Derneği",
      partnerIds: ["mg"],
      color: "--rose",
      icon: "tabu",
      purpose: "Make environmental ethics vocabulary active, playful and debate-oriented in non-formal adult learning groups.",
      description: "A participatory word-explanation game on green philosophy and environmental ethics designed to spark group reflection.",
      timelineSummary: "Dev: Dec 2025–May 2026 · Review: Jun–Nov 2026 · Templates ready: 15 Dec 2026 · Publication: Mar–Aug 2027",
      testingPhase: "Initial testing planned during A3 (May 2026); collaborative creation & testing during A4 (20–25 Dec 2026)",
      finalisationDeadline: "28 February 2027",
      finalisationDate: "2027-02-28",
      relatedActivities: ["A2", "A3", "A4", "A5"],
      status: "under-development",
      statusLabel: "Under Development",
      resourceUrl: null,
      prototypeTab: "t-tabu"
    },
    {
      id: "PR6",
      code: "PR6",
      title: "Declaration of Creative Philosophical Ideas for a Green Future",
      responsible: "GreenYOUnion e.V., in collaboration with all partners",
      partnerIds: ["gy", "ar", "mg"],
      color: "--mint",
      icon: "declaration",
      purpose: "Articulate shared philosophical principles and creative commitments for sustainable living developed across the partnership.",
      description: "A joint manifesto of creative philosophical ideas for a green future, drafted in Madeira (A4) and finalised in Bonn (A5).",
      timelineSummary: "Framework: 18 Dec 2026 · Drafting at A4: 20–25 Dec 2026 · Improvement: Jan–Apr 2027 · Publication: Apr–Aug 2027",
      testingPhase: "Collaborative drafting during A4 (20–25 Dec 2026); collaborative finalisation during A5 (20–23 Apr 2027)",
      finalisationDeadline: "23 April 2027",
      finalisationDate: "2027-04-23",
      relatedActivities: ["A4", "A5"],
      status: "coming-soon",
      statusLabel: "Coming Soon",
      resourceUrl: null,
      prototypeTab: null
    }
  ];

  var METHODOLOGY = [
    {
      stage: "Phase 1 · Foundation & Early Prototypes",
      rhythm: "Before & During A2–A3",
      tone: "--sky",
      steps: [
        { num: 1, title: "Planning & responsibilities during A2", tag: "A2 · Madeira", detail: "Partners establish the pedagogical framework and distribute development leads for PR1–PR5." },
        { num: 2, title: "Research & initial development", tag: "Dec 2025 – May 2026", detail: "Lead partners research content and build first versions of each educational tool." },
        { num: 3, title: "Initial testing & educator training during A3", tag: "A3 · Eskişehir", detail: "Educators explore green philosophy methods and run initial tool testing as foreseen in the proposal." }
      ]
    },
    {
      stage: "Phase 2 · Preparation & Co-Creation",
      rhythm: "Before & During A4",
      tone: "--butter",
      steps: [
        { num: 4, title: "Review & improvement of materials", tag: "Jun – Nov 2026", detail: "Partners revise drafts and prototypes based on curriculum review and A3 insights." },
        { num: 5, title: "Preparation of updated prototypes before A4", tag: "Ready 15–18 Dec 2026", detail: "Five updated tool prototypes and the Declaration discussion framework are finalised prior to departure." },
        { num: 6, title: "Collaborative creation & testing during A4", tag: "A4 · Madeira", detail: "Twelve educators co-create the History Strip & TABU Game, test PR2–PR4 and draft PR6." }
      ]
    },
    {
      stage: "Phase 3 · Refinement & Local Piloting",
      rhythm: "After A4 · Local Implementation",
      tone: "--lilac",
      steps: [
        { num: 7, title: "Improvement based on participant feedback", tag: "Jan – Feb 2027", detail: "Workshop feedback from A4 is integrated into all educational tools." },
        { num: 8, title: "Local implementation & testing with adult learners", tag: "Jan – Mar 2027", detail: "All three organisations pilot the tools locally with adult learners and run quality reviews." },
        { num: 9, title: "Finalisation of educational outputs", tag: "Jan – Apr 2027", detail: "PR1–PR3 finalised by 31 Jan, PR4–PR5 by 28 Feb, and PR6 refined ahead of A5." }
      ]
    },
    {
      stage: "Phase 4 · Validation & Open Sharing",
      rhythm: "During A5 & Follow-Up",
      tone: "--mint",
      steps: [
        { num: 10, title: "Final presentation & evaluation during A5", tag: "A5 · Bonn", detail: "All six outputs are presented, evaluated and PR6 is finalised collaboratively." },
        { num: 11, title: "Publication, dissemination & sustainability", tag: "Feb – Aug 2027+", detail: "Open publication on greenmindproject.eu, EPALE and the Erasmus+ Project Results Platform." }
      ]
    }
  ];

  var MILESTONES = [
    { id: "MS01", date: "2025-09-01", dateLabel: "1 Sep 2025", title: "Project start", category: "management", status: "completed", partners: ["gy", "ar", "mg"] },
    { id: "MS02", date: "2025-12-28", dateLabel: "28 Dec 2025", title: "A2 – Know-How Meeting completed", category: "activities", status: "completed", partners: ["ar", "gy", "mg"], location: "Madeira, Portugal" },
    { id: "MS03", date: "2026-05-24", dateLabel: "24 May 2026", title: "A3 – Green Philosophy for Adults Training completed", category: "activities", status: "completed", partners: ["mg", "gy", "ar"], location: "Eskişehir, Türkiye" },
    { id: "MS04", date: "2026-12-15", dateLabel: "15 Dec 2026", title: "Five educational tools ready for A4", category: "outputs", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS05", date: "2026-12-18", dateLabel: "18 Dec 2026", title: "Green Future Declaration framework ready", category: "outputs", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS06", date: "2026-12-20", dateLabel: "20 Dec 2026", title: "A4 begins in Madeira", category: "activities", status: "upcoming", partners: ["ar", "gy", "mg"], location: "Madeira, Portugal" },
    { id: "MS07", date: "2026-12-25", dateLabel: "25 Dec 2026", title: "Scheduled completion of A4", category: "activities", status: "upcoming", partners: ["ar", "gy", "mg"], location: "Madeira, Portugal" },
    { id: "MS08", date: "2027-01-31", dateLabel: "31 Jan 2027", title: "History Strip, Ecology Calendar and Ecosystem Pyramid finalisation deadline", category: "outputs", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS09", date: "2027-02-15", dateLabel: "Feb 2027", title: "Third online coordination meeting", category: "management", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS10", date: "2027-02-28", dateLabel: "28 Feb 2027", title: "Digital Booklet and TABU Game finalisation deadline", category: "outputs", status: "upcoming", partners: ["gy", "mg"] },
    { id: "MS11", date: "2027-03-31", dateLabel: "31 Mar 2027", title: "Local testing and quality review deadline", category: "outputs", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS12", date: "2027-04-20", dateLabel: "20 Apr 2027", title: "A5 begins in Bonn", category: "activities", status: "upcoming", partners: ["gy", "ar", "mg"], location: "Bonn, Germany" },
    { id: "MS13", date: "2027-04-23", dateLabel: "23 Apr 2027", title: "Scheduled completion of A5 and Green Future Declaration finalisation", category: "activities", status: "upcoming", partners: ["gy", "ar", "mg"], location: "Bonn, Germany" },
    { id: "MS14", date: "2027-06-05", dateLabel: "5 Jun 2027", title: "World Environment Day", category: "dissemination", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS15", date: "2027-06-30", dateLabel: "30 Jun 2027", title: "Final impact measurement deadline", category: "evaluation", status: "upcoming", partners: ["ar", "gy", "mg"] },
    { id: "MS16", date: "2027-07-31", dateLabel: "31 Jul 2027", title: "Sustainability arrangements deadline", category: "dissemination", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS17", date: "2027-08-15", dateLabel: "Aug 2027", title: "Fourth online coordination meeting", category: "management", status: "upcoming", partners: ["gy", "ar", "mg"] },
    { id: "MS18", date: "2027-08-31", dateLabel: "31 Aug 2027", title: "Project closure", category: "evaluation", status: "upcoming", partners: ["gy", "ar", "mg"] }
  ];

  /* Helper to construct the standard multi-phase bar segments for PR1–PR5 */
  function prStandardPhases(finalEnd, pubStart, responsible, title) {
    return [
      { label: "Original development", start: "2025-12-01", end: "2026-05-31", tone: "grey", status: "baseline", responsible: responsible, note: "Original proposal baseline development window for " + title + "." },
      { label: "Initial testing (A3)", start: "2026-05-19", end: "2026-05-24", tone: "amber", status: "baseline", location: "Eskişehir, Türkiye", responsible: responsible, note: "Initial testing planned during A3 (19–24 May 2026)." },
      { label: "Review & improvement", start: "2026-06-01", end: "2026-11-30", tone: "purple", status: "ongoing", responsible: responsible, note: "Ongoing review and refinement between A3 and A4." },
      { label: "Preparation for A4", start: "2026-12-08", end: "2026-12-15", tone: "amber", status: "upcoming", responsible: responsible, note: "Updated prototype/materials ready by 15 Dec 2026." },
      { label: "Joint review & prep", start: "2026-12-16", end: "2026-12-19", tone: "amber", status: "upcoming", responsible: "All partners", note: "Joint partner review before A4 workshop." },
      { label: "Co-creation & testing (A4)", start: "2026-12-20", end: "2026-12-25", tone: "amber", status: "upcoming", location: "Madeira, Portugal", responsible: "All partners (Host: Associação Ramifica)", note: "Collaborative creation and testing during A4." },
      { label: "Finalisation", start: "2027-01-01", end: finalEnd, tone: "purple", status: "upcoming", responsible: responsible, note: "Finalisation deadline: " + (finalEnd === "2027-01-31" ? "31 Jan 2027" : "28 Feb 2027") + "." },
      { label: "Local piloting & QA", start: "2027-01-15", end: "2027-03-31", tone: "amber", status: "upcoming", location: "DE, PT, TR", responsible: "All partners", note: "Local implementation with adult learners and quality review (Jan–Mar 2027)." },
      { label: "Final presentation (A5)", start: "2027-04-20", end: "2027-04-23", tone: "blue", status: "upcoming", location: "Bonn, Germany", responsible: "All partners (Host: GreenYOUnion e.V.)", note: "Presentation and evaluation during A5." },
      { label: "Publication & dissemination", start: pubStart, end: "2027-08-31", tone: "teal", status: "upcoming", responsible: "All partners", note: "Open publication on website, EPALE and Erasmus+ Project Results Platform." }
    ];
  }

  var GANTT_CATEGORIES = [
    {
      id: "management",
      title: "1. Project Management",
      views: ["master"],
      rows: [
        {
          id: "pm-coord",
          label: "Project management & coordination",
          responsible: "GreenYOUnion e.V. & all partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "ongoing",
          segments: [{ label: "Project management & coordination", start: "2025-09-01", end: "2027-08-31", tone: "teal", status: "ongoing", responsible: "GreenYOUnion e.V. (Coordinator)", location: "All partner countries" }],
          milestones: [{ date: "2025-09-01", title: "Project start (1 Sep 2025)" }]
        },
        {
          id: "pm-qa",
          label: "Quality management",
          responsible: "Associação Ramifica & all partners",
          partnerIds: ["ar", "gy", "mg"],
          status: "ongoing",
          segments: [{ label: "Quality management", start: "2025-09-01", end: "2027-08-31", tone: "purple", status: "ongoing", responsible: "Associação Ramifica & all partners", location: "All partner countries" }]
        },
        {
          id: "pm-ocm1",
          label: "Online coordination meeting 1",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "baseline",
          segments: [{ label: "Online coordination meeting 1", start: "2026-02-10", end: "2026-02-18", tone: "grey", status: "baseline", responsible: "All partners", location: "Online", note: "Baseline schedule: February 2026" }]
        },
        {
          id: "pm-ocm2",
          label: "Online coordination meeting 2",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "baseline",
          segments: [{ label: "Online coordination meeting 2", start: "2026-08-10", end: "2026-08-18", tone: "grey", status: "baseline", responsible: "All partners", location: "Online", note: "Baseline schedule: August 2026" }]
        },
        {
          id: "pm-midterm",
          label: "Mid-term evaluation",
          responsible: "Associação Ramifica & all partners",
          partnerIds: ["ar", "gy", "mg"],
          status: "baseline",
          segments: [{ label: "Mid-term evaluation", start: "2026-08-01", end: "2026-08-31", tone: "grey", status: "baseline", responsible: "Associação Ramifica & all partners", note: "Baseline schedule: August 2026" }]
        },
        {
          id: "pm-ocm3",
          label: "Online coordination meeting 3",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Online coordination meeting 3", start: "2027-02-10", end: "2027-02-18", tone: "amber", status: "upcoming", responsible: "All partners", location: "Online", note: "Scheduled: February 2027" }],
          milestones: [{ date: "2027-02-15", title: "Third online coordination meeting (Feb 2027)" }]
        },
        {
          id: "pm-ocm4",
          label: "Online coordination meeting 4",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Online coordination meeting 4", start: "2027-08-10", end: "2027-08-18", tone: "amber", status: "upcoming", responsible: "All partners", location: "Online", note: "Scheduled: August 2027" }],
          milestones: [{ date: "2027-08-15", title: "Fourth online coordination meeting (Aug 2027)" }]
        }
      ]
    },
    {
      id: "activities",
      title: "2. International Activities",
      views: ["master", "activities"],
      rows: [
        {
          id: "act-a2",
          label: "A2 – Know-How Meeting (Madeira)",
          responsible: "Associação Ramifica",
          partnerIds: ["ar", "gy", "mg"],
          status: "completed",
          segments: [{ label: "A2 – Know-How Meeting", start: "2025-12-25", end: "2025-12-28", tone: "green", status: "completed", location: "Madeira, Portugal", responsible: "Host: Associação Ramifica · 6 representatives", note: "Confirmed completed: 25–28 Dec 2025" }],
          milestones: [{ date: "2025-12-28", title: "A2 – Know-How Meeting completed (28 Dec 2025)" }]
        },
        {
          id: "act-a3",
          label: "A3 – Green Philosophy Training (Eskişehir)",
          responsible: "Modern Gelişim Derneği",
          partnerIds: ["mg", "gy", "ar"],
          status: "completed",
          segments: [{ label: "A3 – Green Philosophy for Adults Training", start: "2026-05-19", end: "2026-05-24", tone: "green", status: "completed", location: "Eskişehir, Türkiye", responsible: "Host: Modern Gelişim Derneği · 12 educators", note: "Confirmed completed: 19–24 May 2026" }],
          milestones: [{ date: "2026-05-24", title: "A3 – Green Philosophy Training completed (24 May 2026)" }]
        },
        {
          id: "act-a4",
          label: "A4 – Ecology & Climate Workshop (Madeira)",
          responsible: "Associação Ramifica",
          partnerIds: ["ar", "gy", "mg"],
          status: "upcoming",
          segments: [{ label: "A4 – Ecology & Climate Action Workshop", start: "2026-12-20", end: "2026-12-25", tone: "blue", status: "upcoming", location: "Madeira, Portugal", responsible: "Host: Associação Ramifica · 12 educators", note: "Upcoming: 20–25 Dec 2026" }],
          milestones: [
            { date: "2026-12-20", title: "A4 begins in Madeira (20 Dec 2026)" },
            { date: "2026-12-25", title: "Scheduled completion of A4 (25 Dec 2026)" }
          ]
        },
        {
          id: "act-a5",
          label: "A5 – Final Meeting (Bonn)",
          responsible: "GreenYOUnion e.V.",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "A5 – Final Meeting & Green Philosophical Solutions", start: "2027-04-20", end: "2027-04-23", tone: "blue", status: "upcoming", location: "Bonn, Germany", responsible: "Host: GreenYOUnion e.V. · 6 representatives", note: "Upcoming: 20–23 Apr 2027" }],
          milestones: [
            { date: "2027-04-20", title: "A5 begins in Bonn (20 Apr 2027)" },
            { date: "2027-04-23", title: "Scheduled completion of A5 & PR6 finalisation (23 Apr 2027)" }
          ]
        }
      ]
    },
    {
      id: "outputs",
      title: "3. Educational Output Development",
      views: ["master", "outputs"],
      rows: [
        {
          id: "out-pr1",
          label: "PR1 – History of Environmental Philosophy Strip",
          responsible: "GreenYOUnion e.V. / Associação Ramifica",
          partnerIds: ["gy", "ar"],
          status: "ongoing",
          segments: prStandardPhases("2027-01-31", "2027-02-01", "GreenYOUnion e.V. (Dev) · Associação Ramifica (Final)", "PR1"),
          milestones: [
            { date: "2026-12-15", title: "PR1 updated workshop materials ready (15 Dec 2026)" },
            { date: "2027-01-31", title: "PR1 finalisation deadline (31 Jan 2027)" }
          ]
        },
        {
          id: "out-pr2",
          label: "PR2 – Ecology Calendar",
          responsible: "Modern Gelişim Derneği",
          partnerIds: ["mg"],
          status: "ongoing",
          segments: prStandardPhases("2027-01-31", "2027-02-01", "Modern Gelişim Derneği", "PR2"),
          milestones: [
            { date: "2026-12-15", title: "PR2 updated prototype ready (15 Dec 2026)" },
            { date: "2027-01-31", title: "PR2 finalisation deadline (31 Jan 2027)" }
          ]
        },
        {
          id: "out-pr3",
          label: "PR3 – Ecosystem Pyramid",
          responsible: "Associação Ramifica",
          partnerIds: ["ar"],
          status: "ongoing",
          segments: prStandardPhases("2027-01-31", "2027-02-01", "Associação Ramifica", "PR3"),
          milestones: [
            { date: "2026-12-15", title: "PR3 updated prototype ready (15 Dec 2026)" },
            { date: "2027-01-31", title: "PR3 finalisation deadline (31 Jan 2027)" }
          ]
        },
        {
          id: "out-pr4",
          label: "PR4 – Philosophers Digital Booklet",
          responsible: "GreenYOUnion e.V.",
          partnerIds: ["gy"],
          status: "ongoing",
          segments: prStandardPhases("2027-02-28", "2027-03-01", "GreenYOUnion e.V.", "PR4"),
          milestones: [
            { date: "2026-12-15", title: "PR4 updated draft ready (15 Dec 2026)" },
            { date: "2027-02-28", title: "PR4 finalisation deadline (28 Feb 2027)" }
          ]
        },
        {
          id: "out-pr5",
          label: "PR5 – TABU Game on Environmental Ethics",
          responsible: "Modern Gelişim Derneği",
          partnerIds: ["mg"],
          status: "ongoing",
          segments: prStandardPhases("2027-02-28", "2027-03-01", "Modern Gelişim Derneği", "PR5"),
          milestones: [
            { date: "2026-12-15", title: "PR5 updated templates & sample cards ready (15 Dec 2026)" },
            { date: "2027-02-28", title: "PR5 finalisation deadline (28 Feb 2027)" }
          ]
        },
        {
          id: "out-pr6",
          label: "PR6 – Declaration for a Green Future",
          responsible: "GreenYOUnion e.V. & all partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [
            { label: "Preparation & discussion framework", start: "2026-12-01", end: "2026-12-18", tone: "amber", status: "upcoming", responsible: "GreenYOUnion e.V. & all partners", note: "Discussion framework ready 18 Dec 2026." },
            { label: "Collaborative drafting (A4)", start: "2026-12-20", end: "2026-12-25", tone: "amber", status: "upcoming", location: "Madeira, Portugal", responsible: "All partners (Host: Associação Ramifica)", note: "Collaborative drafting during A4." },
            { label: "Improvement & refinement", start: "2027-01-01", end: "2027-04-19", tone: "purple", status: "upcoming", responsible: "GreenYOUnion e.V. & all partners", note: "Iterative refinement across all partners (Jan–Apr 2027)." },
            { label: "Finalisation (A5)", start: "2027-04-20", end: "2027-04-23", tone: "blue", status: "upcoming", location: "Bonn, Germany", responsible: "All partners (Host: GreenYOUnion e.V.)", note: "Collaborative finalisation during A5 (deadline 23 Apr 2027)." },
            { label: "Publication & dissemination", start: "2027-04-24", end: "2027-08-31", tone: "teal", status: "upcoming", responsible: "All partners", note: "Open publication and dissemination (Apr–Aug 2027)." }
          ],
          milestones: [
            { date: "2026-12-18", title: "PR6 discussion framework ready (18 Dec 2026)" },
            { date: "2027-04-23", title: "PR6 finalisation deadline at A5 (23 Apr 2027)" }
          ]
        }
      ]
    },
    {
      id: "dissemination",
      title: "4. Dissemination and Sustainability",
      views: ["master"],
      rows: [
        {
          id: "dis-plan",
          label: "Dissemination plan",
          responsible: "Modern Gelişim Derneği & all partners",
          partnerIds: ["mg", "gy", "ar"],
          status: "baseline",
          segments: [{ label: "Dissemination plan", start: "2026-02-01", end: "2026-02-28", tone: "grey", status: "baseline", responsible: "Modern Gelişim Derneği", note: "Baseline schedule: February 2026" }]
        },
        {
          id: "dis-web",
          label: "Website & social media management",
          responsible: "Modern Gelişim Derneği & all partners",
          partnerIds: ["mg", "gy", "ar"],
          status: "ongoing",
          segments: [{ label: "Website & social media management", start: "2025-11-01", end: "2027-08-31", tone: "teal", status: "ongoing", responsible: "All partners", location: "greenmindproject.eu & social channels" }]
        },
        {
          id: "dis-local",
          label: "Local dissemination activities",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "ongoing",
          segments: [{ label: "Local dissemination activities", start: "2025-09-01", end: "2027-08-31", tone: "teal", status: "ongoing", responsible: "All partners", location: "Germany, Portugal, Türkiye" }]
        },
        {
          id: "dis-pub",
          label: "Publication of educational outputs",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Publication of PR1–PR6", start: "2027-02-01", end: "2027-08-31", tone: "teal", status: "upcoming", responsible: "All partners", note: "Open publication as each output is finalised (Feb–Aug 2027)." }]
        },
        {
          id: "dis-events",
          label: "Final dissemination events",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Final dissemination events", start: "2027-04-24", end: "2027-08-31", tone: "teal", status: "upcoming", responsible: "All partners", location: "Germany, Portugal, Türkiye" }]
        },
        {
          id: "dis-epale",
          label: "EPALE publications",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "ongoing",
          segments: [{ label: "EPALE publications", start: "2025-12-01", end: "2027-08-31", tone: "teal", status: "ongoing", responsible: "All partners", note: "Throughout implementation and follow-up." }]
        },
        {
          id: "dis-eprp",
          label: "Erasmus+ Project Results Platform",
          responsible: "GreenYOUnion e.V. & all partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "ongoing",
          segments: [{ label: "Erasmus+ Project Results Platform", start: "2026-06-01", end: "2027-08-31", tone: "teal", status: "ongoing", responsible: "GreenYOUnion e.V.", note: "Throughout implementation and finalisation." }]
        },
        {
          id: "dis-wed",
          label: "World Environment Day activities",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "World Environment Day activities", start: "2027-06-01", end: "2027-06-15", tone: "teal", status: "upcoming", responsible: "All partners", location: "Germany, Portugal, Türkiye", note: "5 June 2027 community activities." }],
          milestones: [{ date: "2027-06-05", title: "World Environment Day (5 Jun 2027)" }]
        },
        {
          id: "dis-sust",
          label: "Sustainability & follow-up",
          responsible: "All partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Sustainability & follow-up", start: "2027-04-01", end: "2027-08-31", tone: "teal", status: "upcoming", responsible: "All partners", note: "Sustainability arrangements deadline: 31 Jul 2027." }],
          milestones: [{ date: "2027-07-31", title: "Sustainability arrangements deadline (31 Jul 2027)" }]
        }
      ]
    },
    {
      id: "evaluation",
      title: "5. Evaluation and Reporting",
      views: ["master"],
      rows: [
        {
          id: "ev-cont",
          label: "Continuous monitoring & evaluation",
          responsible: "Associação Ramifica & all partners",
          partnerIds: ["ar", "gy", "mg"],
          status: "ongoing",
          segments: [{ label: "Continuous monitoring & evaluation", start: "2025-09-01", end: "2027-08-31", tone: "purple", status: "ongoing", responsible: "Associação Ramifica & all partners" }]
        },
        {
          id: "ev-mid",
          label: "Mid-term evaluation",
          responsible: "Associação Ramifica & all partners",
          partnerIds: ["ar", "gy", "mg"],
          status: "baseline",
          segments: [{ label: "Mid-term evaluation", start: "2026-08-01", end: "2026-08-31", tone: "grey", status: "baseline", responsible: "Associação Ramifica", note: "Baseline schedule: August 2026" }]
        },
        {
          id: "ev-final",
          label: "Final project evaluation",
          responsible: "Associação Ramifica & all partners",
          partnerIds: ["ar", "gy", "mg"],
          status: "upcoming",
          segments: [{ label: "Final project evaluation", start: "2027-04-01", end: "2027-04-30", tone: "amber", status: "upcoming", responsible: "Associação Ramifica & all partners", location: "Bonn, Germany / All partners" }]
        },
        {
          id: "ev-impact",
          label: "Final impact measurement",
          responsible: "Associação Ramifica & all partners",
          partnerIds: ["ar", "gy", "mg"],
          status: "upcoming",
          segments: [{ label: "Final impact measurement", start: "2027-06-01", end: "2027-06-30", tone: "amber", status: "upcoming", responsible: "Associação Ramifica & all partners", note: "Deadline: 30 Jun 2027" }],
          milestones: [{ date: "2027-06-30", title: "Final impact measurement deadline (30 Jun 2027)" }]
        },
        {
          id: "ev-report",
          label: "Final report preparation",
          responsible: "GreenYOUnion e.V. & all partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Final report preparation", start: "2027-06-01", end: "2027-08-31", tone: "purple", status: "upcoming", responsible: "GreenYOUnion e.V. (Coordinator)" }]
        },
        {
          id: "ev-close",
          label: "Project closure",
          responsible: "GreenYOUnion e.V. & all partners",
          partnerIds: ["gy", "ar", "mg"],
          status: "upcoming",
          segments: [{ label: "Project closure", start: "2027-08-25", end: "2027-08-31", tone: "purple", status: "upcoming", responsible: "All partners", note: "Project end date: 31 Aug 2027" }],
          milestones: [{ date: "2027-08-31", title: "Project closure (31 Aug 2027)" }]
        }
      ]
    }
  ];

  var ROADMAP = [
    {
      month: "December 2026",
      mCode: "M16",
      accent: "--butter",
      highlight: "A4 Workshop · Madeira",
      items: [
        "Preparation of educational prototypes (ready 15 Dec) and Declaration framework (18 Dec).",
        "Joint partner review (16–19 Dec).",
        "A4 workshop in Madeira, Portugal (20–25 Dec).",
        "Collaborative creation and testing of educational outputs."
      ]
    },
    {
      month: "January 2027",
      mCode: "M17",
      accent: "--mint",
      highlight: "PR1–PR3 Finalisation",
      items: [
        "Improvement of educational materials based on A4 feedback.",
        "Local testing with adult learners.",
        "Finalisation of History Strip (PR1), Ecology Calendar (PR2) and Ecosystem Pyramid (PR3) by 31 Jan."
      ]
    },
    {
      month: "February 2027",
      mCode: "M18",
      accent: "--lilac",
      highlight: "PR4–PR5 Finalisation",
      items: [
        "Third online coordination meeting.",
        "Finalisation of Digital Booklet (PR4) and TABU Game (PR5) by 28 Feb.",
        "Educational quality assurance and start of open publication for PR1–PR3."
      ]
    },
    {
      month: "March 2027",
      mCode: "M19",
      accent: "--peach",
      highlight: "Local Piloting & QA",
      items: [
        "Local implementation of educational tools across Germany, Portugal and Türkiye.",
        "Collection of participant feedback.",
        "Final quality review (deadline 31 Mar) and preparation for A5."
      ]
    },
    {
      month: "April 2027",
      mCode: "M20",
      accent: "--sky",
      highlight: "A5 Final Meeting · Bonn",
      items: [
        "Final international meeting in Bonn, Germany (20–23 Apr).",
        "Presentation of all six educational outputs.",
        "Finalisation of Green Future Declaration (PR6) by 23 Apr.",
        "Overall project evaluation."
      ]
    },
    {
      month: "May 2027",
      mCode: "M21",
      accent: "--rose",
      highlight: "Local Dissemination",
      items: [
        "Local dissemination events in partner communities.",
        "Stakeholder engagement with adult education organisations.",
        "Promotion of open educational resources."
      ]
    },
    {
      month: "June 2027",
      mCode: "M22",
      accent: "--mint",
      highlight: "World Environment Day",
      items: [
        "World Environment Day activities (5 June).",
        "EPALE publications sharing project resources and insights.",
        "Final impact measurement (deadline 30 Jun)."
      ]
    },
    {
      month: "July 2027",
      mCode: "M23",
      accent: "--butter",
      highlight: "Sustainability & Reporting",
      items: [
        "Sustainability planning and long-term arrangements (deadline 31 Jul).",
        "Documentation review and follow-up activities.",
        "Final Erasmus+ report preparation."
      ]
    },
    {
      month: "August 2027",
      mCode: "M24",
      accent: "--lilac",
      highlight: "Project Closure",
      items: [
        "Fourth and final online coordination meeting.",
        "Erasmus+ Project Results Platform uploads.",
        "Final dissemination and formal project closure (31 Aug 2027)."
      ]
    }
  ];

  global.GREENMIND_DATA = {
    meta: {
      title: "GreenMind: Philosophical Approaches to Sustainability",
      programme: "Erasmus+ KA210-ADU – Small-scale Partnerships in Adult Education",
      projectNo: "2025-1-DE02-KA210-ADU-000364296",
      start: "2025-09-01",
      end: "2027-08-31",
      durationMonths: 24,
      partnerCount: 3,
      countryCount: 3,
      internationalTotal: 4,
      outputTotal: 6
    },
    partners: PARTNERS,
    activities: ACTIVITIES,
    outputs: OUTPUTS,
    methodology: METHODOLOGY,
    milestones: MILESTONES,
    ganttCategories: GANTT_CATEGORIES,
    roadmap: ROADMAP
  };
})(window);
