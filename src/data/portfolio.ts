export interface TimelineEra {
  period: string;
  role: string;
  summary: string;
  deliverables: string[];
}

export interface AutomationScenario {
  id: "voice" | "textback" | "workflow";
  label: string;
  badge: string;
  trigger: string;
  latency: string;
  outcome: string;
  steps: {
    actor: "Caller" | "Lead" | "AI Voice" | "SMS Engine" | "Workflow" | "Calendar" | "CRM";
    time: string;
    message: string;
  }[];
}

export interface PortfolioCase {
  id: string;
  index: string;
  category: string;
  title: string;
  clientType: string;
  problem: string;
  architecture: string;
  deliverables: string[];
  stack: string[];
  outcome: string;
}

export interface ServiceOffer {
  id: string;
  tag: string;
  title: string;
  cadence: string;
  summary: string;
  included: string[];
  bestFor: string;
}

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    period: "2008 – 2012",
    role: "Brand Identity Designer",
    summary:
      "Started in visual communication: logo systems, typography, print collateral, and brand guidelines built to hold up across every medium.",
    deliverables: ["Visual identity systems", "Typography & grid discipline", "Brand guidelines"],
  },
  {
    period: "2013 – 2017",
    role: "UI/UX Designer",
    summary:
      "Moved into digital product design, turning brand systems into wireframes, component libraries, and conversion-focused user flows.",
    deliverables: ["Design systems", "User journey mapping", "Interactive prototypes"],
  },
  {
    period: "2018 – 2022",
    role: "WordPress & Web Developer",
    summary:
      "Built production websites for service businesses and growing teams, owning custom themes, technical SEO, and fast page loads.",
    deliverables: ["Custom WordPress builds", "Conversion landing pages", "Core Web Vitals tuning"],
  },
  {
    period: "2023 – Present",
    role: "AI-Forward Web & Automation Principal",
    summary:
      "Shipping Next.js applications with AI-assisted engineering backed by 18 years of architecture, paired with 24/7 AI voice and SMS workflows.",
    deliverables: ["Next.js & React apps", "AI Voice Receptionists", "Missed-Call Text-Back"],
  },
];

export const AUTOMATION_SCENARIOS: AutomationScenario[] = [
  {
    id: "voice",
    label: "AI Voice Receptionist",
    badge: "24/7 Inbound",
    trigger: "Incoming call at 8:42 PM",
    latency: "420ms response",
    outcome: "Qualified & booked on calendar",
    steps: [
      {
        actor: "Caller",
        time: "00:00",
        message: "Hi, I need an estimate for a full roof inspection this week.",
      },
      {
        actor: "AI Voice",
        time: "00:01",
        message:
          "Happy to help with that. Are you looking at a residential or commercial property, and what zip code are you in?",
      },
      {
        actor: "Caller",
        time: "00:08",
        message: "Residential, in 78704. Thursday morning works best.",
      },
      {
        actor: "Calendar",
        time: "00:11",
        message: "Slot verified: Thu 9:30 AM. Appointment created & SMS confirmation sent.",
      },
    ],
  },
  {
    id: "textback",
    label: "Missed-Call Text-Back",
    badge: "SMS Recovery",
    trigger: "Unanswered call after 4 rings",
    latency: "11s recovery",
    outcome: "Lead captured before calling a competitor",
    steps: [
      {
        actor: "Lead",
        time: "00:00",
        message: "Dialed main office line while team was on-site (call missed).",
      },
      {
        actor: "SMS Engine",
        time: "00:11",
        message:
          "Hey! Sorry we missed your call. How can we help today? Reply here or grab a time directly on our calendar.",
      },
      {
        actor: "Lead",
        time: "00:46",
        message: "Looking to book a new patient cleaning next Tuesday.",
      },
      {
        actor: "CRM",
        time: "00:49",
        message: "Conversation tagged 'New Patient', booking link sent, front desk notified.",
      },
    ],
  },
  {
    id: "workflow",
    label: "Lead-to-CRM Workflow",
    badge: "Ops Pipeline",
    trigger: "Website quote form submitted",
    latency: "1.8s end-to-end",
    outcome: "Zero manual data entry",
    steps: [
      {
        actor: "Lead",
        time: "00:00",
        message: "Submitted Next.js project brief: Web redesign + AI call handling.",
      },
      {
        actor: "Workflow",
        time: "00:01",
        message: "Validated payload, enriched company domain, scored intent as High.",
      },
      {
        actor: "CRM",
        time: "00:01",
        message: "Created deal record, attached brief, and assigned follow-up task.",
      },
      {
        actor: "Calendar",
        time: "00:02",
        message: "Sent tailored intro email with direct 20-minute discovery booking link.",
      },
    ],
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: "voice-web-system",
    index: "01",
    category: "Web + Voice AI",
    title: "24/7 Inbound Call & Web Conversion Engine",
    clientType: "Home Services & Field Trades",
    problem:
      "After-hours calls went straight to voicemail while field crews were on jobs, sending high-intent prospects to the next Google listing.",
    architecture:
      "Designed a conversion-first Next.js service site wired to a custom AI Voice Receptionist and a 12-second Missed-Call Text-Back fallback.",
    deliverables: [
      "Conversion copy & service landing architecture",
      "24/7 AI Voice qualification & calendar booking",
      "Automated Missed-Call Text-Back SMS recovery",
    ],
    stack: ["Next.js", "Tailwind CSS", "Voice AI", "Twilio SMS", "Calendar API"],
    outcome: "Every inbound call receives an immediate answer or an 11-second SMS follow-up.",
  },
  {
    id: "wp-to-nextjs",
    index: "02",
    category: "Brand Identity -> Next.js",
    title: "Legacy WordPress to Static Edge Rebuild",
    clientType: "B2B Consultancy & Solo Founders",
    problem:
      "Bloated page-builder plugins slowed mobile load times and buried the core service offer beneath generic stock templates.",
    architecture:
      "Rebuilt the visual identity from typographic fundamentals, restructured the page hierarchy, and shipped a static-exported Next.js app.",
    deliverables: [
      "Refined brand mark, typography & color tokens",
      "Accessible UI system with zero template bloat",
      "GitHub Pages / Vercel static edge deployment",
    ],
    stack: ["Brand System", "UI/UX", "Next.js Static Export", "GSAP"],
    outcome: "Sub-second static page delivery with zero plugin maintenance overhead.",
  },
  {
    id: "ops-pipeline",
    index: "03",
    category: "AI Ops & CRM Automation",
    title: "Unified Lead Intake, Qualification & Dispatch",
    clientType: "Clinics & Appointment-Driven Teams",
    problem:
      "Inquiries from web forms, missed phone calls, and direct messages sat in disconnected inboxes for hours before staff replied.",
    architecture:
      "Consolidated all inbound channels into a single typed webhook pipeline that qualifies intent, updates the CRM, and triggers instant replies.",
    deliverables: [
      "Unified webhook intake & intent scoring",
      "Automated CRM deal creation & tagging",
      "Instant SMS + email booking handoff",
    ],
    stack: ["TypeScript", "Webhooks", "CRM Sync", "Automated SMS/Email"],
    outcome: "Consistent sub-minute first response across web, voice, and text.",
  },
];

export const SERVICE_OFFERS: ServiceOffer[] = [
  {
    id: "flagship-web",
    tag: "01 / WEB ENGINEERING",
    title: "Brand-Led Website & Next.js Build",
    cadence: "2–3 week sprint",
    summary:
      "From positioning and visual identity to production Next.js or clean WordPress—built directly by one senior principal with zero agency handoffs.",
    included: [
      "Brand & UI/UX system tailored to your offer",
      "Conversion copywriting & information architecture",
      "Production Next.js or WordPress build you own 100%",
    ],
    bestFor: "Founders & service businesses replacing a slow or generic template site.",
  },
  {
    id: "ai-revenue",
    tag: "02 / AI AUTOMATIONS",
    title: "AI Voice Receptionist & Missed-Call Text-Back",
    cadence: "1–2 week setup",
    summary:
      "Practical voice and SMS automations that answer every inbound call, recover missed calls in seconds, and book qualified leads onto your calendar.",
    included: [
      "24/7 AI Voice Receptionist trained on your services",
      "Instant Missed-Call Text-Back SMS recovery flow",
      "Calendar + CRM sync with zero manual data entry",
    ],
    bestFor: "Teams losing leads while on jobs, in meetings, or after hours.",
  },
  {
    id: "studio-partner",
    tag: "03 / FULL SYSTEM",
    title: "Complete Web + AI Growth Partner",
    cadence: "End-to-end build",
    summary:
      "Your flagship website and automated lead-capture backend engineered together as one cohesive revenue system.",
    included: [
      "Everything in Brand-Led Web + AI Automations",
      "Custom Lead-to-CRM qualification workflows",
      "Ongoing iteration, tracking, and workflow tuning",
    ],
    bestFor: "Businesses ready to modernize both their front-end credibility and lead follow-up.",
  },
];
