export type Shot = { src: string; width: number; height: number; alt: string; caption?: string };

export type Project = {
  id: string;
  title: string;
  category: string;
  /** Background of the thumbnail in the project list. */
  colour: string;
  summary: string;
  points: string[];
  stack: string[];
  shots: [Shot, ...Shot[]];
  github: string;
  live?: string;
};

const shot = (id: string, file: string, width: number, height: number, alt: string, caption?: string): Shot => ({
  src: `/images/${id}/${file}.webp`, width, height, alt, caption,
});

const GITHUB = "https://github.com/Chiranjeevi0106-dev";

export const PROJECTS: Project[] = [
  {
    id: "phishguard",
    title: "PhishGuard",
    category: "Phishing detector",
    colour: "#d93636",
    summary: "Paste a link, or a whole SMS, and PhishGuard tells you whether each link is safe, shows where it really goes, and explains why.",
    points: [
      "Eight hand-written rules catch tricks such as swapped letters and borrowed brand names.",
      "Two scikit-learn models catch scams the rules have never seen. Together they score 96.1% accuracy on 35,315 test links.",
      "It can open the page in a sandboxed browser on the server and report what the page tried to do.",
      "Every scam it finds is remembered, and the models retrain themselves after every ten new ones.",
    ],
    stack: ["Python", "Flask", "scikit-learn", "Playwright", "SQLite"],
    shots: [
      shot("phishguard", "report", 1600, 1200, "A PhishGuard report stamped Phishing, with the link split into labelled parts and a checklist of eight rules"),
      shot("phishguard", "home", 1600, 1075, "The PhishGuard home page, with a box to paste a link"),
    ],
    github: `${GITHUB}/phishguard`,
  },
  {
    id: "smarterp",
    title: "SmartERP",
    category: "Billing and stock",
    colour: "#2f5bea",
    summary: "Billing and stock for small businesses that keep books for more than one company. Post a sale, and the GST, stock count and customer ledger all follow from it.",
    points: [
      "Each invoice is saved in a single database transaction, so stock can’t change without a matching bill.",
      "Invoices download as PDFs with GST worked out per line.",
      "Purchases, payments, ledgers and low-stock reports are all kept separate for each company.",
      "The main screens have keyboard shortcuts for people who bill all day.",
    ],
    stack: ["TypeScript", "Next.js", "Express", "Prisma", "PostgreSQL"],
    shots: [
      shot("smarterp", "dashboard", 1600, 1025, "The SmartERP dashboard with totals and a monthly sales chart", "Shown with sample data"),
      shot("smarterp", "invoice", 1600, 900, "The SmartERP sales invoice screen with two line items and a GST total", "Shown with sample data"),
    ],
    github: `${GITHUB}/SmartERP`,
  },
  {
    id: "wanderlust",
    title: "Wanderlust",
    category: "Travel listings",
    colour: "#ff5a6e",
    summary: "A travel listing site in the style of Airbnb. Anyone can browse, and members can post places to stay and review them.",
    points: [
      "Members sign up, add listings with photos, and leave star ratings.",
      "Only the owner of a listing can change or delete it.",
      "Listings can be searched by place and filtered by category, and new ones are placed on a map.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Docker"],
    shots: [shot("wanderlust", "listings", 1600, 1075, "The Wanderlust home page with category filters and a grid of places to stay", "Shown with the project’s sample listings")],
    github: `${GITHUB}/wanderlust-travel-platform`,
  },
  {
    id: "medicine",
    title: "Medicine Search",
    category: "Health data",
    colour: "#12a594",
    summary: "Look up a medicine by brand name and read its official US FDA label.",
    points: [
      "Searches the openFDA drug label database directly from the browser.",
      "Repeat searches come from a cache instead of the network.",
      "Each medicine has its own link, so a result can be shared or bookmarked.",
    ],
    stack: ["React", "Vite", "openFDA API"],
    shots: [shot("medicine", "results", 1600, 1075, "Medicine Search showing FDA results for Advil")],
    github: `${GITHUB}/MediBuddy`,
    live: "https://medi-buddy-opal.vercel.app",
  },
  {
    id: "smartstore",
    title: "Smart Store",
    category: "Retail dashboard",
    colour: "#7c4dff",
    summary: "A dashboard for a grocery chain’s shelves, queues and alerts. It’s a student design that runs on simulated sensor data.",
    points: [
      "Shows shelf stock, queue length and alerts for each store as they change.",
      "The interface switches between English, Hindi and Kannada.",
      "The design covers cameras and shelf sensors in the store, through to the dashboard.",
    ],
    stack: ["React", "FastAPI", "WebSockets", "MQTT"],
    shots: [shot("smartstore", "dashboard", 1600, 734, "The Smart Store overview with six headline figures", "Simulated store data")],
    github: `${GITHUB}/smart-store-operations`,
  },
  {
    id: "analyzer",
    title: "Code Analyzer",
    category: "Developer tool",
    colour: "#f5a524",
    summary: "Paste some code to see how complex it is and what to simplify.",
    points: [
      "Counts lines, loops and conditions, and measures cyclomatic complexity.",
      "Recognises Python, Java, C and C++, and JavaScript.",
      "Saves past results and exports them to PDF.",
    ],
    stack: ["Python", "Flask", "Socket.IO", "Lizard"],
    shots: [shot("analyzer", "result", 1600, 1075, "Code Analyzer showing the result for a short Python function")],
    github: `${GITHUB}/AI-Code-Complexity-Analyzer`,
  },
];
