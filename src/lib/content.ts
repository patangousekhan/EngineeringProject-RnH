/**
 * All website copy lives here. Every statement is taken from the official
 * RnH company profile (Rv4). Edit this file to update the site.
 */

export const company = {
  name: "RnH Engineering & Projects Private Limited",
  shortName: "RnH",
  tagline: "Where Engineering Meets Execution.",
  heroSupport:
    "Integrated Engineering, Fabrication, Erection, Testing and Maintenance Solutions — From Concept to Commissioning.",
  subtitle: "From Concept to Commissioning — we ensure precision at every step.",
  disciplines: [
    "Engineering",
    "Fabrication",
    "Erection",
    "Testing",
    "Maintenance",
  ] as const,
  established: "27 November 2026",
  phone: "+91 9187808100",
  phoneHref: "tel:+919187808100",
  email: "info.rnheprojects@gmail.com",
  website: "www.rnheprojects.com",
  websiteHref: "https://www.rnheprojects.com",
  headOffice: {
    label: "Head Office",
    lines: [
      "Ground Floor, PID No. 20-527-13,",
      "Ashraya Colony, Kampli, Hospet,",
      "Bellary - 583132, Karnataka",
    ],
    short: "Kampli, Hospet, Bellary - 583132, Karnataka",
    mapQuery: "Kampli, Karnataka 583132",
  },
  centralOffice: {
    label: "Central Office",
    lines: [
      "No. 1693, Ward No. 2, Adarsh Nagar,",
      "Tornagallu, Sandur TQ,",
      "Bellary - 583123, Karnataka",
    ],
    short: "Tornagallu, Sandur TQ, Bellary - 583123, Karnataka",
    mapQuery: "Toranagallu, Karnataka 583123",
  },
  contractModels: ["Turnkey", "EPC", "LSTK", "BOT / BOOT", "Man-days"],
  disciplinesList: [
    "Mechanical",
    "Electrical",
    "Civil",
    "Structural",
    "Piping",
    "Instrumentation",
  ],
  /** Registration details (from the certificate of incorporation and GST registration). */
  cin: "U71100KA2026PTC232138",
  gstin: "29AAQCR5847P1Z5",
  /** Social profiles shown in the footer. Add only real company pages. */
  social: [
    {
      key: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/rnheprojects",
    },
  ] as { key: "linkedin"; label: string; href: string }[],
  /** WhatsApp support (number in international format, digits only). */
  whatsapp: {
    number: "919187808100",
    message: "Hello RnH, I would like to enquire about ",
  },
  legal: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

export const about = {
  title: "Designed, built and installed under one roof.",
  body: [
    "RnH Engineering & Projects Private Limited is an engineering, fabrication, erection, testing and maintenance company headquartered in Kampli, Hospet, Bellary, Karnataka, with a central office at Tornagallu, Sandur Taluk.",
    "We combine engineering design and consultancy with fabrication, erection, commissioning, repair and long-term maintenance — giving clients a single accountable engineering partner from concept to handover.",
    "We serve industrial plants, manufacturing units, infrastructure projects and commercial establishments across mechanical, electrical, civil, structural, piping and instrumentation disciplines, on Turnkey, EPC, LSTK, BOT/BOOT and Man-days contract models, in India and abroad.",
  ],
  pillars: [
    { title: "Engineering", detail: "Design, detailing, consultancy" },
    { title: "Fabrication", detail: "Structures, vessels, piping" },
    { title: "Erection", detail: "Installation and commissioning" },
    { title: "Testing", detail: "Inspection, NDT, performance" },
    { title: "Maintenance", detail: "Repair, overhaul, long-term support" },
  ],
  areas: [
    "Rotating Equipment",
    "Static Equipment",
    "Fabrication and Piping",
    "Structural and Material Building",
    "Electrical and Instrumentation",
    "Mechanical and Electrical Testing",
    "HVAC and Crane Installation",
  ],
  dealsWith: "Fabrication, Erection, Repair, Testing, Maintenance & Supply",
};

export const directors = [
  {
    name: "Md. Shadab Raza",
    role: "Managing Director",
    email: "shadab.raza@rnheprojects.com",
    image: "/director-shadab.jpeg",
    eyebrow: "A note from our Managing Director",
    heading: "Engineering you can rely on, from concept to commissioning.",
    message: [
      "RnH Engineering & Projects was built on a simple belief: industry deserves one dependable partner for engineering, fabrication, erection, testing and long-term maintenance. Too often, plants juggle several vendors and responsibility gets lost between them. We exist to change that.",
      "We bring together engineers, fabricators and skilled field teams who understand machines, plant shutdowns, tight schedules and strict quality and safety requirements — and we measure ourselves by what we deliver on site.",
      "Safety, quality and honest communication are not negotiable. Every job, large or small, is planned, inspected and documented, so you always know where your project stands. We look forward to earning your trust, one project at a time.",
    ],
  },
  {
    name: "Hosanna Modhu",
    role: "Director",
    email: "hosanna.m@rnheprojects.com",
    image: "/director-hosanna.jpeg",
    eyebrow: "A message from our Director",
    heading: "Safe people. Strong engineering.",
    message: [
      "Strong engineering starts with skilled people and a safe, disciplined workplace. Every job is planned carefully, procedures are followed, and every team member is encouraged to speak up when something is not right.",
      "We invest in training, respect your schedule, and stand behind our work after handover. Your plant's safety and performance are our responsibility — and we take that seriously every day.",
    ],
  },
];

export const visionMission = {
  vision:
    "To be a trusted engineering and projects partner for Indian industry, known for technical depth, dependable delivery and uncompromising safety and quality.",
  mission:
    "To deliver complete engineering, fabrication, erection and testing solutions that meet specification, schedule and budget, supported by transparent communication and skilled people.",
  values: [
    {
      id: "01",
      icon: "shield",
      title: "Safety First",
      detail:
        "Every task planned and executed with people's wellbeing as the priority.",
    },
    {
      id: "02",
      icon: "award",
      title: "Quality",
      detail: "Right-first-time work, verified through documented inspection.",
    },
    {
      id: "03",
      icon: "scale",
      title: "Integrity",
      detail: "Honest commitments, clear communication and ethical practice.",
    },
    {
      id: "04",
      icon: "clock",
      title: "On-time Delivery",
      detail: "Disciplined planning and tracking to protect client schedules.",
    },
  ],
} as const;

export const services = [
  {
    id: "01",
    icon: "compass",
    title: "Engineering Design & Consultancy",
    short: "Feasibility, detailed design, drawings and technical audits.",
    image: "/photos/service-design.jpg",
    imageAlt: "Engineering drawings and design work (illustrative image)",
    detail:
      "Feasibility studies, conceptual and detailed engineering, drawings, layouts, specifications, calculations, design reviews, technical audits and cost estimation.",
    highlights: [
      "Mechanical, electrical, civil and structural",
      "Piping and instrumentation design",
      "Drawings, layouts and specifications",
      "Engineering calculations and design review",
      "Technical audits and project evaluation",
    ],
  },
  {
    id: "02",
    icon: "workflow",
    title: "Project Management & Execution",
    short: "Turnkey, EPC and LSTK delivery with site supervision.",
    image: "/photos/service-project.jpg",
    imageAlt: "Cranes and scaffolding on a project site (illustrative image)",
    detail:
      "Turnkey, EPC, LSTK, BOT and BOOT delivery: procurement coordination, construction and contract management, site supervision, quality and safety management.",
    highlights: [
      "Turnkey, EPC, LSTK, BOT / BOOT and Man-days",
      "Procurement coordination",
      "Construction and contract management",
      "Site supervision",
      "Quality and safety management",
    ],
  },
  {
    id: "03",
    icon: "flame",
    title: "Fabrication & Manufacturing",
    short: "Steel structures, vessels, tanks, piping and panels.",
    image: "/photos/service-fabrication.jpg",
    imageAlt: "Steel fabrication and welding in a workshop (illustrative image)",
    detail:
      "Steel structures, pressure vessels, tanks, pipelines, process equipment, electrical panels and control systems, built to drawing and code.",
    highlights: [
      "Structural steel and steel structures",
      "Pressure vessels and tanks",
      "Pipelines and piping systems",
      "Process equipment and assemblies",
      "Welding and machining",
    ],
  },
  {
    id: "04",
    icon: "construction",
    title: "Installation, Erection & Commissioning",
    short: "Plant, equipment, piping and E&I erection to commissioning.",
    image: "/photos/service-erection.jpg",
    imageAlt: "Tower crane on a construction site (illustrative image)",
    detail:
      "Erection of plants, rotating and static equipment, piping networks, electrical and instrumentation systems, with expansion, modernization and commissioning.",
    highlights: [
      "Plant and machinery erection",
      "Equipment integration",
      "Expansion and modernization",
      "Commissioning support",
      "Site supervision and safety",
    ],
  },
  {
    id: "05",
    icon: "gauge",
    title: "Maintenance, Inspection & Testing",
    short: "Preventive and shutdown maintenance, NDT and testing.",
    image: "/photos/service-maintenance.jpg",
    imageAlt: "Control panel with pressure gauges (illustrative image)",
    detail:
      "Preventive, predictive, breakdown and shutdown maintenance, calibration, NDT, load, pressure, electrical and performance testing.",
    highlights: [
      "Preventive and predictive maintenance",
      "Breakdown and shutdown maintenance",
      "Calibration",
      "NDT, load and pressure testing",
      "Electrical and performance testing",
    ],
  },
  {
    id: "06",
    icon: "wrench",
    title: "Repair, Overhauling & Asset Restoration",
    short: "Overhaul, refurbishment and retrofitting of plant assets.",
    image: "/photos/service-repair.jpg",
    imageAlt: "Technician repairing an engine (illustrative image)",
    detail:
      "Repair, overhaul, refurbishment and restoration of mechanical, electrical and structural assets, with retrofitting and replacement to restore performance and extend service life.",
    highlights: [
      "Mechanical, electrical and structural assets",
      "Overhaul and refurbishment",
      "Retrofitting and replacement",
      "Restored performance, extended service life",
    ],
  },
  {
    id: "07",
    icon: "hardhat",
    title: "Skilled Field Services & Long-term Support",
    short: "Site crews for shutdowns and long-term service contracts.",
    image: "/photos/service-field.jpg",
    imageAlt: "Site worker in a safety helmet (illustrative image)",
    detail:
      "Skilled site teams for mechanical, electrical and structural work, shutdown support and long-term service arrangements for plant reliability.",
    highlights: [
      "Fitters, welders, riggers and electricians for site work",
      "Mechanical, electrical and structural site work",
      "Shutdown support",
      "Long-term service arrangements",
    ],
  },
  {
    id: "08",
    icon: "package",
    title: "Industrial Supply & Trading",
    short: "Machinery, spares, E&I components and project materials.",
    image: "/photos/service-supply.jpg",
    imageAlt: "Steel pipe and industrial material stock (illustrative image)",
    detail:
      "Machinery, tools, spares, electrical and instrumentation components, piping and structural materials for industrial projects.",
    highlights: [
      "Machinery and tools",
      "Spares",
      "Electrical and instrumentation components",
      "Piping and structural materials",
    ],
  },
] as const;

export const capabilityBlocks = [
  {
    icon: "compass",
    title: "Engineering",
    items: [
      "Mechanical, electrical, civil and structural",
      "Piping and instrumentation design",
      "Drawings, layouts and specifications",
      "Engineering calculations and design review",
      "Technical audits and project evaluation",
      "Rotating and static equipment erection, repairing and maintenance",
    ],
  },
  {
    icon: "flame",
    title: "Fabrication",
    items: [
      "Structural steel and steel structures",
      "Pressure vessels and tanks",
      "Pipelines and piping systems",
      "Process equipment and assemblies",
      "Welding and machining",
    ],
  },
  {
    icon: "zap",
    title: "Electrical & Automation",
    items: [
      "Electrical panels",
      "Control systems",
      "Power distribution systems",
      "Instrumentation equipment",
      "Automation systems",
    ],
  },
  {
    icon: "construction",
    title: "Erection & Site",
    items: [
      "Plant and machinery erection",
      "Equipment integration",
      "Expansion and modernization",
      "Commissioning support",
      "Site supervision and safety",
    ],
  },
] as const;

export const workAreas = [
  {
    id: "01",
    icon: "fan",
    title: "Rotating Equipment",
    summary:
      "Erection, alignment, overhauling, repair and maintenance of rotating machinery in process plants, mills and utilities, with spares supply to keep your plant running.",
    scope: [
      "Pumps and compressors",
      "Fans, blowers and agitators",
      "Turbines and gearboxes",
      "Motors, couplings and bearings",
      "Alignment, balancing and vibration checks",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and overhauling",
      "Maintenance and shutdown support",
      "Supply of spares and materials",
    ],
  },
  {
    id: "02",
    icon: "cylinder",
    title: "Static Equipment",
    summary:
      "Fabrication, erection, repair and maintenance of static equipment, including modification, retrofitting and shutdown work on existing plant.",
    scope: [
      "Pressure vessels and columns",
      "Storage tanks and silos",
      "Heat exchangers and coolers",
      "Hoppers, chutes and ducting",
      "Repair, retrofit and modification",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and modification",
      "Maintenance and shutdown support",
      "Supply of materials and fittings",
    ],
  },
  {
    id: "03",
    icon: "waypoints",
    title: "Fabrication and Piping",
    summary:
      "Workshop and site fabrication of process and utility piping, spools and skids, with welding to approved procedures, testing and erection.",
    scope: [
      "Process and utility piping",
      "Pipe spools, skids and supports",
      "Welding to approved procedures",
      "Machining and fitting",
      "Hydro and pressure testing of piping",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and overhauling",
      "Maintenance and shutdown support",
      "Supply of spares and materials",
    ],
  },
  {
    id: "04",
    icon: "blocks",
    title: "Structural and Material Building",
    summary:
      "Fabrication and erection of structural steel and material handling structures for plants, sheds and industrial buildings.",
    scope: [
      "Structural steel, platforms and stairs",
      "Pipe racks and equipment supports",
      "Conveyor galleries, hoppers and chutes",
      "Roofing, cladding and sheds",
      "Crane-assisted erection and alignment",
    ],
    whatWeDo: [
      "Fabrication and erection",
      "Repair and strengthening",
      "Maintenance and inspection",
      "Supply of steel and materials",
    ],
  },
  {
    id: "05",
    icon: "zap",
    title: "Electrical and Instrumentation",
    summary:
      "Installation, repair and maintenance of electrical and instrumentation systems, with calibration and loop checking.",
    scope: [
      "Transformers, panels and switchgear",
      "Cabling, trays and earthing",
      "Motors and drives",
      "Transmitters and gauges",
      "Control valves and loops",
      "Calibration and commissioning",
    ],
    whatWeDo: ["Erection", "Repair", "Maintenance", "Supply"],
  },
  {
    id: "06",
    icon: "gauge",
    title: "Mechanical and Electrical Testing",
    summary:
      "Testing to verify safety and performance before handover, with clear records and reports.",
    scope: [
      "Hydro and pressure testing",
      "All electrical testing",
      "Insulation and continuity tests",
      "Earth resistance testing",
      "Performance and run tests",
      "DT and NDT tests",
    ],
    whatWeDo: ["Erection", "Repair", "Maintenance", "Supply"],
  },
  {
    id: "07",
    icon: "wind",
    title: "HVAC and Crane Installation",
    summary:
      "Installation, commissioning and maintenance of ventilation, air-conditioning and overhead lifting systems.",
    scope: [
      "Ducting and air handling units",
      "Ventilation and cooling systems",
      "Overhead (EOT) crane erection",
      "Gantry cranes and hoists",
      "Load testing and commissioning",
      "Annual maintenance support",
    ],
    whatWeDo: ["Erection", "Repair", "Maintenance", "Supply"],
  },
] as const;

export const testing = {
  groups: [
    {
      icon: "gauge",
      title: "Mechanical Testing",
      items: [
        "Hydrostatic and pressure testing",
        "Leak and tightness testing",
        "Load testing of cranes and lifting gear",
        "Alignment and vibration checks",
        "Performance and run-in testing",
      ],
    },
    {
      icon: "zap",
      title: "Electrical Testing",
      items: [
        "Insulation resistance testing",
        "Continuity and earth resistance",
        "Panel and relay functional checks",
        "Motor and drive testing",
        "Loop checks and calibration",
      ],
    },
    {
      icon: "scan",
      title: "NDT & Inspection",
      items: [
        "Visual and dimensional inspection",
        "Dye penetrant testing",
        "Magnetic particle testing",
        "Ultrasonic thickness testing",
        "Reports and certification",
      ],
    },
  ],
  process: [
    { step: "01", title: "Plan", detail: "Scope and test plan" },
    { step: "02", title: "Prepare", detail: "Isolate, set up, calibrate" },
    { step: "03", title: "Test", detail: "Perform as per procedure" },
    { step: "04", title: "Record", detail: "Log readings and results" },
    { step: "05", title: "Report", detail: "Documented test reports" },
  ],
  note: "Testing is carried out by qualified personnel, supported by calibrated instruments.",
} as const;

export const industries = [
  {
    id: "01",
    title: "Steel & Metals",
    detail: "Plant structures, material handling, maintenance",
    scope: [
      "Structural steel and material-handling structures",
      "Conveyor galleries, hoppers and chutes",
      "Fan, blower and gearbox overhaul",
      "Shutdown maintenance support",
    ],
    image: "/photos/industry-steel.jpg",
  },
  {
    id: "02",
    title: "Power & Renewable Energy",
    detail:
      "Mechanical systems, solar electrical systems, structures and piping",
    scope: [
      "Solar plant structures and electrical works",
      "Piping and pressure-part fabrication",
      "Pump, fan and auxiliary equipment maintenance",
      "Electrical testing and commissioning",
    ],
    image: "/photos/industry-power.jpg",
  },
  {
    id: "03",
    title: "Refineries / Oil & Gas",
    detail: "Plant erection, shutdown maintenance and testing",
    scope: [
      "Erection of vessels, exchangers and columns",
      "Process piping fabrication and hydro testing",
      "Shutdown and turnaround maintenance",
      "NDT and inspection support",
    ],
    image: "/photos/industry-oil-gas.jpg",
  },
  {
    id: "04",
    title: "Mining & Minerals",
    detail: "Process plant, conveyors, structures",
    scope: [
      "Conveyor and crusher-house structures",
      "Hoppers, chutes and liner replacement",
      "Pump and gearbox overhaul",
      "Plant expansion and modification",
    ],
    image: "/photos/industry-mining.jpg",
  },
  {
    id: "05",
    title: "Oxygen Plants",
    detail: "Erection, piping, repair and maintenance",
    scope: [
      "Erection of vessels and adsorber towers",
      "Process and utility piping installation",
      "Compressor and blower maintenance",
      "Pressure and leak testing",
    ],
    image: "/photos/industry-oxygen.jpg",
  },
  {
    id: "06",
    title: "Cement",
    detail: "Plant erection and shutdown maintenance",
    scope: [
      "Structural and ducting work around kiln and mills",
      "Hoppers, chutes and bag-house ducting",
      "Fan, mill-drive and gearbox maintenance",
      "Annual shutdown support",
    ],
    image: "/photos/industry-cement.jpg",
  },
  {
    id: "07",
    title: "Manufacturing",
    detail: "Machinery, lines and modernisation",
    scope: [
      "Machinery installation and alignment",
      "Production-line modification and modernisation",
      "Electrical panels and power distribution",
      "Preventive maintenance contracts",
    ],
    image: "/photos/industry-manufacturing.jpg",
  },
  {
    id: "08",
    title: "Commercial Establishments",
    detail: "Buildings, utilities, HVAC and MEP support",
    scope: [
      "HVAC ducting and air-handling units",
      "Electrical panels, cabling and earthing",
      "Utility pumps and piping",
      "Annual maintenance support",
    ],
    image: "/photos/industry-commercial.jpg",
  },
] as const;

export const processSteps = [
  { step: "01", title: "Enquiry", detail: "Requirement study and scope definition" },
  { step: "02", title: "Engineering", detail: "Design, drawings and bill of quantities" },
  { step: "03", title: "Procurement", detail: "Material and vendor coordination" },
  { step: "04", title: "Fabrication", detail: "Workshop manufacture to approved drawings" },
  { step: "05", title: "Inspection", detail: "QA/QC, NDT and testing before dispatch" },
  { step: "06", title: "Dispatch", detail: "Packing, logistics and delivery to site" },
  { step: "07", title: "Erection", detail: "Site installation and alignment" },
  { step: "08", title: "Handover", detail: "Commissioning, documentation and closure" },
] as const;

export const qhse = {
  pillars: [
    {
      icon: "clipboard",
      title: "Quality Assurance",
      summary:
        "Documented inspection and test plans, material traceability, welding procedure control, and NDT, pressure and load testing, subject to applicable approvals.",
      points: [
        "Inspection and test plans for every job",
        "Material traceability and welding procedure control",
        "NDT, pressure and load testing",
      ],
    },
    {
      icon: "hardhat",
      title: "Health & Safety",
      summary:
        "Site safety management, toolbox talks, permit-to-work, PPE compliance and safety inspections on every workshop and site activity.",
      points: [
        "Toolbox talks and daily safety briefings",
        "Permit-to-work and PPE compliance",
        "Regular workshop and site safety inspections",
      ],
    },
    {
      icon: "leaf",
      title: "Environment",
      summary:
        "Responsible material use, waste handling and housekeeping, aligned to client and statutory environmental requirements.",
      points: [
        "Responsible material use and waste handling",
        "Good housekeeping at workshop and site",
        "Compliance with client and statutory requirements",
      ],
    },
  ],
  quality: [
    {
      title: "Drawing and document control",
      detail: "Approved drawings and specifications issued before work starts.",
    },
    {
      title: "Material inspection",
      detail: "Incoming checks and traceability of all materials.",
    },
    {
      title: "In-process inspection",
      detail: "Inspection and test plan with hold and witness points.",
    },
    {
      title: "Final inspection and testing",
      detail: "Dimensional checks, NDT, pressure or load tests.",
    },
    {
      title: "Records and handover",
      detail: "Test reports and as-built documents handed over.",
    },
  ],
  safety: [
    {
      title: "Risk assessment",
      detail: "Job hazard analysis before every activity.",
    },
    {
      title: "Permit to work",
      detail: "Hot work, height, confined space and electrical permits.",
    },
    { title: "Toolbox talks", detail: "Daily briefings for every crew." },
    {
      title: "PPE and safe tools",
      detail: "Mandatory PPE, with inspected tools and tackles.",
    },
    {
      title: "Reporting and review",
      detail: "Incident and near-miss reporting with corrective action.",
    },
  ],
  principles: [
    {
      icon: "award",
      title: "Right First Time",
      detail: "Get the work right the first time and avoid rework.",
    },
    {
      icon: "shield",
      title: "Safety Without Compromise",
      detail: "Every person goes home safe, every day.",
    },
    {
      icon: "clipboard",
      title: "Complete Traceability",
      detail: "Materials, tests and records, fully documented.",
    },
  ],
  /**
   * The company profile lists these standards. They are hidden until the
   * certificates (number, certifying body, validity) have been confirmed.
   * Set `showCertifications` to true once verified.
   */
  showCertifications: false,
  certifications: [
    { code: "ISO 9001:2015", title: "Quality Management System" },
    { code: "ISO 14001:2015", title: "Environmental Management System" },
    {
      code: "ISO 45001:2018",
      title: "Occupational Health & Safety Management System",
    },
  ],
} as const;

/**
 * Project portfolio. Intentionally empty: the company profile does not yet
 * contain approved project or client references. Add entries in this shape and
 * they appear automatically in the Projects section.
 */
export type Project = {
  title: string;
  client: string;
  location: string;
  industry: string;
  scope: string;
  year?: string;
  image?: string;
};

export const projects: Project[] = [];

/** Client logos, shown only when added (path to an image in /public). */
export const clients: { name: string; logo: string }[] = [];

/** Header menu. Home is reached through the logo. */
export const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Footer and 404 page: every page of the site. */
export const siteLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/industries", label: "Industries" },
  { href: "/quality-safety", label: "Quality & Safety" },
  { href: "/projects", label: "Project References" },
  { href: "/contact", label: "Contact Us" },
] as const;

export type AreaOfWork = {
  id: string;
  title: string;
  icon: string;
  summary: string;
  scope: string[];
  whatWeDo: string[];
  image: string;
  imageAlt: string;
};

/** The seven areas of work from the company profile (pages 09 to 11). */
export const areasOfWork: AreaOfWork[] = [
  {
    id: "rotating",
    title: "Rotating Equipment",
    icon: "fan",
    summary:
      "Erection, alignment, overhauling, repair and maintenance of rotating machinery in process plants, mills and utilities, with spares supply to keep your plant running.",
    scope: [
      "Pumps and compressors",
      "Fans, blowers and agitators",
      "Turbines and gearboxes",
      "Motors, couplings and bearings",
      "Alignment, balancing and vibration checks",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and overhauling",
      "Maintenance and shutdown support",
      "Supply of spares and materials",
    ],
    image: "/photos/area-rotating.jpg",
    imageAlt: "Large industrial machine with a drive and gearbox (illustrative image)",
  },
  {
    id: "static",
    title: "Static Equipment",
    icon: "cylinder",
    summary:
      "Fabrication, erection, repair and maintenance of static equipment, including modification, retrofitting and shutdown work on existing plant.",
    scope: [
      "Pressure vessels and columns",
      "Storage tanks and silos",
      "Heat exchangers and coolers",
      "Hoppers, chutes and ducting",
      "Repair, retrofit and modification",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and modification",
      "Maintenance and shutdown support",
      "Supply of materials and fittings",
    ],
    image: "/photos/area-static.jpg",
    imageAlt: "Stainless steel storage tanks with access platforms (illustrative image)",
  },
  {
    id: "piping",
    title: "Fabrication and Piping",
    icon: "flame",
    summary:
      "Workshop and site fabrication of process and utility piping, spools and skids, with welding to approved procedures, testing and erection.",
    scope: [
      "Process and utility piping",
      "Pipe spools, skids and supports",
      "Welding to approved procedures",
      "Machining and fitting",
      "Hydro and pressure testing of piping",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and overhauling",
      "Maintenance and shutdown support",
      "Supply of spares and materials",
    ],
    image: "/photos/area-piping.jpg",
    imageAlt: "Steel sections being cut with sparks in a fabrication shop (illustrative image)",
  },
  {
    id: "structural",
    title: "Structural and Material Building",
    icon: "building",
    summary:
      "Fabrication and erection of structural steel and material handling structures for plants, sheds and industrial buildings.",
    scope: [
      "Structural steel, platforms and stairs",
      "Pipe racks and equipment supports",
      "Conveyor galleries, hoppers and chutes",
      "Roofing, cladding and sheds",
      "Crane-assisted erection and alignment",
    ],
    whatWeDo: [
      "Fabrication and erection",
      "Repair and strengthening",
      "Maintenance and inspection",
      "Supply of steel and materials",
    ],
    image: "/photos/area-structural.jpg",
    imageAlt: "Structural steel roof framework against the sky (illustrative image)",
  },
  {
    id: "electrical",
    title: "Electrical and Instrumentation",
    icon: "zap",
    summary:
      "Installation, repair and maintenance of electrical and instrumentation systems, with calibration and loop checking.",
    scope: [
      "Transformers, panels and switchgear",
      "Cabling, trays and earthing",
      "Motors and drives",
      "Transmitters and gauges",
      "Control valves and loops",
      "Calibration and commissioning",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and troubleshooting",
      "Maintenance and shutdown support",
      "Supply of components",
    ],
    image: "/photos/area-electrical.jpg",
    imageAlt: "Open industrial control panel with wiring and modules (illustrative image)",
  },
  {
    id: "testing",
    title: "Mechanical and Electrical Testing",
    icon: "gauge",
    summary:
      "Testing to verify safety and performance before handover, with clear records and reports.",
    scope: [
      "Hydro and pressure testing",
      "Electrical testing",
      "Insulation and continuity tests",
      "Earth resistance testing",
      "Performance and run tests",
      "DT and NDT testing",
    ],
    whatWeDo: [
      "Test planning and set-up",
      "Testing as per procedure",
      "Recording of readings and results",
      "Documented test reports",
    ],
    image: "/photos/area-testing.jpg",
    imageAlt: "Pressure gauges on industrial machinery (illustrative image)",
  },
  {
    id: "hvac-crane",
    title: "HVAC and Crane Installation",
    icon: "wind",
    summary:
      "Installation, commissioning and maintenance of ventilation, air-conditioning and overhead lifting systems.",
    scope: [
      "Ducting and air handling units",
      "Ventilation and cooling systems",
      "Overhead (EOT) crane erection",
      "Gantry cranes and hoists",
      "Load testing and commissioning",
      "Annual maintenance support",
    ],
    whatWeDo: [
      "Erection and installation",
      "Repair and overhauling",
      "Maintenance and annual support",
      "Supply of spares",
    ],
    image: "/photos/area-crane.jpg",
    imageAlt: "Gantry crane over a factory floor (illustrative image)",
  },
];

/** Banner content for each inner page. */
export const pages = {
  about: {
    index: "01",
    eyebrow: "About Us",
    title: "One engineering partner, concept to commissioning.",
    description:
      "An engineering, fabrication, erection, testing and maintenance company from Kampli, Hospet, Bellary. Meet the company, its directors and the values behind every job.",
    image: "/photos/service-field.jpg",
  },
  services: {
    index: "02",
    eyebrow: "Our Services",
    title: "Engineering services, end to end.",
    description:
      "From feasibility study to long-term plant support, engaged individually or as a complete Turnkey, EPC or LSTK package.",
    image: "/photos/service-design.jpg",
  },
  capabilities: {
    index: "03",
    eyebrow: "Capabilities",
    title: "From the drawing board to the plant floor.",
    description:
      "Technical scope across engineering, fabrication, electrical and site work, the equipment we handle, how we test it and how a project moves from enquiry to handover.",
    image: "/photos/service-fabrication.jpg",
  },
  industries: {
    index: "04",
    eyebrow: "Industries",
    title: "Built for heavy industry.",
    description:
      "The sectors we work in and the typical scope we take on in each.",
    image: "/photos/industry-steel.jpg",
  },
  qualitySafety: {
    index: "05",
    eyebrow: "Quality & Safety",
    title: "Every job inspected. Everyone home safe.",
    description:
      "How we plan, inspect, document and protect people on every workshop and site activity.",
    image: "/photos/qhse.jpg",
  },
  contact: {
    index: "06",
    eyebrow: "Contact Us",
    title: "Talk to our engineering team.",
    description:
      "Share your scope, site and timeline. We respond with clear next steps.",
    image: "/photos/service-project.jpg",
  },
  projects: {
    index: "07",
    eyebrow: "Project References",
    title: "Project references.",
    description:
      "RnH Engineering & Projects was incorporated in November 2026. Our project references are being compiled.",
    image: "/photos/service-erection.jpg",
  },
} as const;

export type PageKey = keyof typeof pages;

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Other / General enquiry",
];
