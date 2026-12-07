// Site-wide copy and canonical facts. Source of truth: docs/BRIEF.md v4.3 (§2, §3, §6, §12).
// Components read from here; do not hard-code this copy in components.
// Anything not confirmed by Naufal is marked "TODO:" and rendered visibly.

export type ServiceKey =
  | "cad"
  | "fabrication"
  | "firmware" // "Electronics & firmware" (key kept so content files stay unchanged)
  | "iot"
  | "dashboard"
  | "pcb";

export const site = {
  name: "Naufal Auzan Ramadhan",
  shortName: "Naufal Auzan",
  tagline: "hardware prototypes",
  // TODO: confirm production domain (used for canonical URLs, sitemap and OG tags).
  url: "https://port-jan.vercel.app",
  location: "Bogor, Indonesia (GMT+7) · works remotely",
  headline: "I design and build hardware prototypes.",
  support:
    "Mechanical CAD, fabrication, and electronics and firmware for IoT and robotics prototypes.",
  description:
    "Naufal Auzan Ramadhan designs and builds hardware prototypes: mechanical CAD, fabrication, and electronics and firmware for IoT and robotics. Based in Bogor, Indonesia, working remotely.",
  email: "nozanwork@gmail.com",
  linkedin: "https://www.linkedin.com/in/naufalauzanr",
  github: "https://github.com/nojanzzz",
  // English CV (BRIEF §12). The About page shows the download button when this is set.
  cv: "/files/Naufal_Auzan_Ramadhan_CV.pdf" as string | null,
  // Web3Forms public access key (carried over from v1; safe to expose client-side).
  web3formsKey: "c0d0a289-4d7e-4eb7-a7b6-b37350b88cef",
  // Shown in the title-block footer, like the revision field of a drawing sheet.
  revision: "v2",
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Order follows BRIEF §3 (strongest proof first).
export const services: {
  key: ServiceKey;
  title: string;
  short: string;
  deliverables: string[];
  onHome: boolean;
  note?: string;
  // Hidden services are not shown anywhere on the site.
  hidden?: boolean;
}[] = [
  {
    key: "cad",
    title: "Mechanical CAD & enclosures",
    short: "Fusion 360 models and enclosures, designed around your electronics and how the device will be used.",
    deliverables: ["Fusion 360 models", "STEP files", "3D-print-ready parts", "Renders"],
    onHome: true,
  },
  {
    key: "fabrication",
    title: "Prototype fabrication",
    short: "Welded steel frames, machined parts and drivetrain parts for prototypes that need a real structure.",
    deliverables: ["Welded steel frames", "Lathe and machined parts", "Drivetrain parts"],
    onHome: true,
  },
  {
    key: "pcb",
    title: "PCB design",
    short: "Simple, practical carrier boards: schematic and layout in KiCad, ready to send to a fabrication service.",
    deliverables: ["Schematic and layout in KiCad", "Gerber files ready for fabrication"],
    onHome: true,
  },
  {
    key: "firmware",
    title: "Electronics & firmware",
    short: "Wiring schematics, perfboard assembly and C/C++ firmware for ESP32 and Arduino boards.",
    deliverables: ["Wiring schematics", "Perfboard assembly", "C/C++ firmware (Arduino framework)", "ESP32 / Arduino"],
    onHome: true,
    note: "Firmware written by me, often with AI assistance",
  },
  {
    key: "iot",
    title: "IoT devices",
    short: "A working device that sends its data over MQTT to your existing backend.",
    deliverables: ["Device", "MQTT integration with your existing backend"],
    onHome: true,
  },
  {
    key: "dashboard",
    title: "Monitoring dashboard",
    short: "A simple web dashboard for the device, delivered as an add-on.",
    deliverables: ["Simple web dashboard for the device"],
    onHome: false,
    note: "Add-on · built with AI-assisted development",
  },
];

export const visibleServices = services.filter((s) => !s.hidden);

export const serviceLabel = (key: ServiceKey) =>
  services.find((s) => s.key === key)?.title ?? key;

export const process = [
  { title: "Brief", text: "You describe what the device must do, where it will be used and what it can cost." },
  { title: "Design", text: "CAD model, frame, wiring and firmware are planned together, around the same constraints." },
  { title: "Review", text: "You review models, renders and the plan before anything is fabricated." },
  { title: "Files delivered", text: "You receive the Fusion 360 and STEP files, wiring schematics and firmware source." },
];

// Services page, "Working together" (BRIEF §3). Copy used as written; no prices on the site.
export const workingTogether = [
  {
    title: "Fixed price per project.",
    text: "Tell me what the device has to do. I reply with a written quote: what you will receive, how many revision rounds are included, the timeline, and one fixed price. No hourly billing.",
  },
  {
    title: "Payment in two parts.",
    text: "50% to start, 50% on delivery of the final files or device. Larger projects can be paid by milestone instead.",
  },
  {
    title: "What I need from you.",
    text: "A short description of what the device must do, any limits on size, power or budget, and any drawings, schematics or code you already have.",
  },
  {
    title: "Timeline.",
    text: "Agreed in each quote — a single enclosure and a full prototype are very different jobs.",
  },
  {
    title: "What you receive.",
    text: "Source files (Fusion 360, KiCad, firmware code) and, where relevant, manufacturing files (STEP, STL, Gerber).",
  },
  {
    title: "Language.",
    text: "Written updates in English or Indonesian; based in GMT+7.",
  },
];

// Home hero figure (BRIEF §4): the modular UGV render. The caption must say it is a
// design, never imply it is built.
export const heroFigure = {
  slug: "modular-ugv",
  caption: "Modular UGV, Fusion 360 design · fabrication planned 2027",
};

// Home "Selected projects", in display order. The modular UGV is left out because
// it is already the hero figure above.
export const selectedWork = [
  "anthracnose-ugv",
  "nfc-attendance",
  "heavy-duty-ugv-chassis",
  "grease-sprayer",
];

export const proof = [
  "10 NFC attendance devices built for a school, 7 in use",
  "Team-built ANTRACT robot, tested on real chili plants",
  "IELTS 7.0",
];

export const education = [
  {
    degree: "D-IV Computer Engineering Technology",
    institution: "Vocational School, IPB University",
    period: "2022 – present · expected graduation 2027",
    detail: "GPA 3.56 / 4.00",
  },
];

export const experience = [
  {
    role: "Engineering Research Intern",
    org: "Politeknik Enjiniring Pertanian Indonesia (PEPI), Serpong",
    period: "Sep – Dec 2025",
  },
  {
    role: "Research Assistant, Embedded Systems & Fabrication",
    org: "Electromechanical Workshop, IPB University",
    period: "Feb – Jun 2025",
  },
  {
    role: "Robotics Engineering Intern",
    org: "Roboratory Indonesia, Bogor",
    period: "Feb – Jun 2021 · vocational-school internship",
  },
];

// About page story (BRIEF §12), rendered as paragraphs.
export const aboutStory = [
  "I'm Naufal, a hardware engineer based in Bogor, Indonesia. I design and build prototypes: the 3D model, the welded or printed structure, and the electronics and firmware that make it work.",
  "Most of what I know, I learned because a project needed it. I started with robotics kits during a vocational-school internship, then moved on to microcontrollers, and picked up welding, machining and CAD at IPB University's Electromechanical Workshop, building agricultural robots with a research team. Since 2025 I've also taken on freelance work — ten NFC attendance devices for a school and an automatic grease sprayer for an industrial machine, both installed and in use.",
  "I'm finishing a D-IV in Computer Engineering Technology at IPB University (expected 2027). My thesis is a modular ground robot for corn fields that can carry different tools.",
  "I work remotely, write in English and Indonesian, and I'm most useful on small hardware projects where one person takes a device from idea to working prototype.",
];

// Skills (BRIEF §12). No percentages or bars (BRIEF §7).
export const skills: { group: string; items: string[]; note?: string }[] = [
  { group: "CAD", items: ["Fusion 360"] },
  { group: "Fabrication", items: ["SMAW and MIG/FCAW welding", "Plasma cutting", "Lathe", "Bench and hand drills", "3D printing"] },
  { group: "Electronics", items: ["PCB design (KiCad)", "Wiring schematics (Fritzing)", "Perfboard assembly", "Soldering"], note: "One custom PCB so far: designed in KiCad and fabricated (grease sprayer)." },
  { group: "Firmware & IoT", items: ["C/C++ (Arduino framework)", "ESP32 / ESP32-S3", "Raspberry Pi", "MQTT", "NFC (PN532)"], note: "Written by me, often with AI assistance." },
  { group: "Software (supporting)", items: ["Python", "JavaScript", "React", "FastAPI", "PHP/Laravel", "MySQL", "PostgreSQL"] },
];

export const english = "IELTS 7.0 overall (Nov 2024)";
