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

export interface BlueprintCase {
  category: string;
  title: string;
  problem: string;
  architecture: string;
  stack: string[];
  result: string;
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
    role: "AI-Forward Web & Automation Developer",
    summary:
      "Shipping Next.js applications with AI-assisted engineering (vibe coding) backed by 18 years of architecture, paired with 24/7 AI voice and SMS workflows.",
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
          "Hey! Sorry we missed your call at Oakridge Dental. How can we help today? Reply here or grab a time: cal.link/oakridge",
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

export const BLUEPRINT_CASES: BlueprintCase[] = [
  {
    category: "Web + Voice Automation",
    title: "Service Business Lead Capture System",
    problem:
      "After-hours calls were going to voicemail, and prospects were booking with the next listing on Google.",
    architecture:
      "Built a fast Next.js service site connected to a 24/7 AI Voice Receptionist and Missed-Call Text-Back fallback.",
    stack: ["Next.js", "Tailwind CSS", "Voice AI", "Twilio SMS", "Calendar API"],
    result: "Every inbound call receives an immediate human-sounding answer or a 12-second SMS follow-up.",
  },
  {
    category: "Brand Identity to Production Web",
    title: "Legacy WordPress to Static Next.js Migration",
    problem:
      "Bloated page-builder templates slowed mobile load times and hid the core offer below generic stock sections.",
    architecture:
      "Refined the visual identity, restructured the information hierarchy, and shipped a clean static-exported Next.js build.",
    stack: ["Brand System", "UI/UX", "Next.js Static Export", "GitHub Pages"],
    result: "Sub-second static page delivery with zero plugin maintenance overhead.",
  },
  {
    category: "Custom Ops Workflow",
    title: "Automated Intake, Qualification & Follow-Up",
    problem:
      "Leads arriving from web forms, phone calls, and DMs sat in separate inboxes for hours before anyone replied.",
    architecture:
      "Unified all inbound channels into a single webhook pipeline that qualifies intent, updates the CRM, and triggers instant replies.",
    stack: ["Webhooks", "TypeScript", "CRM Sync", "Automated SMS/Email"],
    result: "Consistent sub-minute first response across web, voice, and text.",
  },
];
