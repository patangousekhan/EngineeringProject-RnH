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
  /**
   * Social profiles shown in the footer.
   * TODO: replace each href with the company's real profile URL
   * (these currently point to the platform home pages as placeholders).
   */
  social: [
    { key: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { key: "x", label: "X", href: "https://x.com/" },
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] as { key: "instagram" | "facebook" | "x" | "linkedin"; label: string; href: string }[],
  /** WhatsApp support (number in international format, digits only). */
  whatsapp: {
    number: "919187808100",
    message: "Hey, how can I help you?",
  },
  /** Legal pages — content to be added later; they show the 404 page for now. */
  legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

export const about = {
  title: "Designed, built and installed under one roof.",
  body: [
    "RnH Engineering & Projects Private Limited is an engineering, fabrication, erection, testing and maintenance company headquartered in Kampli, Hospet, Bellary, Karnataka, with a central office at Tornagallu, Sandur Taluk.",
    "We combine in-house design and consultancy with fabrication, erection, commissioning, repair and long-term maintenance — giving clients a single accountable engineering partner from concept to handover.",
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
      "We invest in training, respect your schedule, and stand behind our work long after handover. Your plant's safety and performance are our responsibility — and we take that seriously every day.",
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

export const whyChoose = [
  {
    icon: "share",
    title: "Single-Point Responsibility",
    detail:
      "Engineering, fabrication, erection and testing under one accountable partner.",
  },
  {
    icon: "compass",
    title: "In-House Engineering",
    detail:
      "Design, detailing and technical review carried out by our own engineers.",
  },
  {
    icon: "factory",
    title: "Workshop to Site",
    detail: "Fabrication in our workshop and erection by our own site teams.",
  },
  {
    icon: "hardhat",
    title: "Skilled Field Teams",
    detail: "Trained fitters, welders, riggers and electricians for site work.",
  },
  {
    icon: "clipboard",
    title: "Verified Quality",
    detail: "Inspection plans, material traceability and documented testing.",
  },
  {
    icon: "shield",
    title: "Safety First",
    detail: "Permits, toolbox talks and PPE discipline on every job.",
  },
  {
    icon: "wrench",
    title: "Long-Term Support",
    detail: "Maintenance, shutdown and repair support after handover.",
  },
  {
    icon: "clock",
    title: "On-Time Delivery",
    detail: "Planning and progress tracking to protect your schedule.",
  },
] as const;

export const services = [
  {
    id: "01",
    icon: "compass",
    title: "Engineering Design & Consultancy",
    image: "/img-services.jpeg",
    imageAlt: "Engineering drawings, hard hat and plant design on a laptop",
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
    image: "/images/service-project-management.jpeg",
    imageAlt: "Project delivery timeline graphic",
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
    image: "/images/workshop.jpeg",
    imageAlt: "Fabrication workshop with lathe, milling and welding sections",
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
    image: "/img-safety.jpeg",
    imageAlt: "Process plant with pressure vessel, columns and control panels",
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
    image: "/images/service-maintenance.jpeg",
    imageAlt: "Technicians inspecting pumps, gauges and instruments",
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
    image: "/images/service-repair.jpeg",
    imageAlt: "Technicians overhauling rotating and electrical equipment",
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
    image: "/images/service-field-teams.jpeg",
    imageAlt: "Site team reviewing drawings at an industrial plant",
    detail:
      "Skilled site teams for mechanical, electrical and structural work, shutdown support and long-term service arrangements for plant reliability.",
    highlights: [
      "Trained fitters, welders, riggers and electricians",
      "Mechanical, electrical and structural site work",
      "Shutdown support",
      "Long-term service arrangements",
    ],
  },
  {
    id: "08",
    icon: "package",
    title: "Industrial Supply & Trading",
    image: "/images/service-supply.jpeg",
    imageAlt: "Industrial spares, motors, valves and pipe stock",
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
    image: "/images/industry-steel.jpeg",
  },
  {
    id: "02",
    title: "Power & Renewable Energy",
    detail:
      "Mechanical systems, solar system electrical systems, structures and piping",
    image: "/images/industry-power.jpeg",
  },
  {
    id: "03",
    title: "Refineries / Oil & Gas",
    detail: "Plant erection, shutdown maintenance and testing",
    image: "/images/industry-oil-gas.jpeg",
  },
  {
    id: "04",
    title: "Mining & Minerals",
    detail: "Process plant, conveyors, structures",
    image: "/images/industry-mining.jpeg",
  },
  {
    id: "05",
    title: "Oxygen Plants",
    detail: "Erection, piping, repair and maintenance",
    image: "/img-equipment.jpeg",
  },
  {
    id: "06",
    title: "Cement",
    detail: "Plant erection and shutdown maintenance",
    image: "/images/industry-cement.jpeg",
  },
  {
    id: "07",
    title: "Manufacturing",
    detail: "Machinery, lines and modernisation",
    image: "/images/industry-manufacturing.jpeg",
  },
  {
    id: "08",
    title: "Commercial Establishments",
    detail: "Buildings, utilities, HVAC and MEP support",
    image: "/images/industry-commercial.jpeg",
  },
] as const;

export const equipmentCare = {
  title: "Maintenance & repair of equipment across all sectors",
  groups: [
    {
      icon: "fan",
      title: "Rotating Equipment",
      items: [
        "Pumps and compressors",
        "Fans and blowers",
        "Turbines and gearboxes",
        "Motors, couplings, bearings",
      ],
    },
    {
      icon: "cylinder",
      title: "Static Equipment",
      items: [
        "Pressure vessels",
        "Tanks and storage",
        "Heat exchangers",
        "Columns and piping",
      ],
    },
    {
      icon: "zap",
      title: "Electrical Equipment",
      items: [
        "Motors and drives",
        "Panels and switchgear",
        "Transformers",
        "Cabling and earthing",
      ],
    },
  ],
  note: "Erection, overhaul, repair, replacement, retrofitting and shutdown maintenance, with inspection and testing.",
} as const;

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

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/leadership", label: "Leadership" },
  { href: "/services", label: "Services" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/quality-safety", label: "Quality & Safety" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Banner content for each inner page. */
export const pages = {
  about: {
    index: "01",
    eyebrow: "About Us",
    title: "One engineering partner, concept to commissioning.",
    description:
      "An engineering, fabrication, erection, testing and maintenance company from Hospet, Bellary — one accountable partner from concept to handover.",
    image: "/images/service-field-teams.jpeg",
  },
  leadership: {
    index: "02",
    eyebrow: "Leadership",
    title: "The people behind every RnH job.",
    description:
      "Our directors set the standard for safety, quality and honest communication on every job, large or small.",
    image: "/images/vision-india.jpeg",
  },
  services: {
    index: "03",
    eyebrow: "Our Services",
    title: "Engineering services, end to end.",
    description:
      "From feasibility study to long-term plant support — engaged individually or as a complete Turnkey, EPC or LSTK package.",
    image: "/img-services.jpeg",
  },
  capabilities: {
    index: "04",
    eyebrow: "Capabilities",
    title: "From the drawing board to the plant floor.",
    description:
      "Design, workshop manufacture, site erection, testing and commissioning — by our own engineers, fabricators and field teams.",
    image: "/images/workshop.jpeg",
  },
  industries: {
    index: "05",
    eyebrow: "Industries",
    title: "Built for heavy industry.",
    description:
      "Plant erection, shutdown maintenance, structures, piping and electrical work for the sectors that keep India running.",
    image: "/images/industry-steel.jpeg",
  },
  projects: {
    index: "06",
    eyebrow: "Projects",
    title: "How we deliver projects.",
    description:
      "Single-point accountability from first enquiry to final handover — every stage planned, inspected and documented.",
    image: "/img-safety.jpeg",
  },
  qualitySafety: {
    index: "07",
    eyebrow: "Quality & Safety",
    title: "Every job inspected. Everyone home safe.",
    description:
      "Every job is planned, inspected and documented. Every person goes home safe, every day.",
    image: "/images/service-maintenance.jpeg",
  },
  contact: {
    index: "08",
    eyebrow: "Contact Us",
    title: "Talk to our engineering team.",
    description:
      "Share your scope, site and timeline. We respond with clear next steps for engineering, fabrication, erection, testing or maintenance.",
    image: "/images/service-repair.jpeg",
  },
} as const;

export type PageKey = keyof typeof pages;

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Other / General enquiry",
];
