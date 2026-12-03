// Site-wide copy and canonical facts. Source of truth: docs/BRIEF.md (§2, §3, §6).
// Components read from here; do not hard-code this copy in components.
// Anything not confirmed by Naufal is marked "TODO:" and rendered visibly.

export type ServiceKey =
  | "pcb"
  | "cad"
  | "firmware"
  | "iot"
  | "fabrication"
  | "dashboard";

export const site = {
  name: "Naufal Auzan Ramadhan",
  shortName: "Naufal Auzan",
  tagline: "hardware product development",
  // TODO: confirm production domain (used for canonical URLs, sitemap and OG tags).
  url: "https://port-jan.vercel.app",
  location: "Bogor, Indonesia (GMT+7) · works remotely",
  positioning:
    "Hardware product development — PCB design, mechanical CAD and firmware for IoT and robotics prototypes.",
  support:
    "I take an idea from schematic to enclosure to working prototype, and can deliver a simple monitoring dashboard alongside it.",
  description:
    "Naufal Auzan Ramadhan — hardware product development: PCB design, mechanical CAD and firmware for IoT and robotics prototypes. Based in Bogor, Indonesia, working remotely.",
  email: "nozanwork@gmail.com",
  linkedin: "https://www.linkedin.com/in/naufalauzanr",
  github: "https://github.com/nojanzzz",
  // TODO: Naufal supplies an updated English CV; this is the v1 file.
  cv: "/files/CV_Naufal_Auzan_ATS.pdf",
  // Web3Forms public access key (carried over from v1; safe to expose client-side).
  web3formsKey: "c0d0a289-4d7e-4eb7-a7b6-b37350b88cef",
};

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const services: {
  key: ServiceKey;
  title: string;
  short: string;
  deliverables: string[];
  onHome: boolean;
  note?: string;
}[] = [
  {
    key: "pcb",
    title: "PCB design",
    short: "Schematic capture and 2-layer board layout, ready to send to a fab house.",
    deliverables: ["Schematic", "2-layer layout", "Gerbers", "BOM"],
    onHome: true,
  },
  {
    key: "cad",
    title: "Mechanical CAD & enclosures",
    short: "Fusion 360 models and enclosures designed around your board and your use case.",
    deliverables: ["Fusion 360 models", "STEP files", "3D-print-ready parts", "Renders"],
    onHome: true,
  },
  {
    key: "firmware",
    title: "Firmware",
    short: "C/C++ firmware on ESP32 and Arduino boards, written in the Arduino framework.",
    deliverables: ["C/C++ firmware (Arduino framework)", "ESP32 / Arduino targets"],
    onHome: true,
  },
  {
    key: "iot",
    title: "IoT prototypes",
    short: "A working device that sends its data over MQTT to your existing backend.",
    deliverables: ["Device prototype", "MQTT integration with your backend"],
    onHome: true,
  },
  {
    key: "fabrication",
    title: "Fabrication",
    short: "Welded steel frames, lathe and metal work for prototypes that need a real structure.",
    deliverables: ["Welded steel frames", "Lathe and metal work"],
    onHome: false,
    note: "Supporting service",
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

export const serviceLabel = (key: ServiceKey) =>
  services.find((s) => s.key === key)?.title ?? key;

export const process = [
  { title: "Brief", text: "You describe what the device must do, where it will live and what it can cost." },
  { title: "Design", text: "Schematic, board, enclosure and firmware are designed together, around the same constraints." },
  { title: "Review", text: "You review models, renders and the plan before anything is fabricated." },
  { title: "Files delivered", text: "You receive the source files, Gerbers, STEP files and firmware." },
];

// TODO: confirm wording — "devices" (plural) and whether the school may be named.
export const proof = [
  "Field-tested UGV",
  "Deployed attendance devices",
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

export const skills = [
  { group: "Firmware", items: ["C/C++ (Arduino framework)", "ESP32", "Arduino boards"] },
  // TODO: confirm PCB tools actually used (KiCad and/or Eagle).
  { group: "CAD & PCB", items: ["Fusion 360", "TODO: PCB tool (KiCad / Eagle)"] },
  { group: "Fabrication", items: ["Welding", "Lathe and metal work", "3D printing"] },
];

export const english = "IELTS 7.0 overall (Nov 2024)";
