export interface Venture {
  slug: string;
  name: string;
  /** Your role at the company, e.g. "CEO" or "CTO". */
  role: string;
  tagline: string;
  description: string;
  /** Short status label, e.g. "Live" or "Building". */
  status: string;
  /** Brand colour (hex) used for small accents on the venture's cards. */
  brand: string;
  /**
   * "square" logos fill a square tile; "wide" wordmarks get a wider tile.
   * tone "dark" puts a light-on-black logo on a black tile instead of the default white one.
   */
  logo: { src: string; shape: "square" | "wide"; tone?: "light" | "dark" };
  highlights: string[];
  /** Products the company has built. Add new ones to the list as they launch. */
  products?: Product[];
  /** Company website. Omit while there isn't one yet. */
  url?: string;
  /** Screenshot of the product or its website (16:10). Omit to show the logo instead. */
  image?: string;
}

export interface Product {
  name: string;
  /** Square app icon. */
  logo: string;
  summary: string;
  url?: string;
}

export const ventures: Venture[] = [
  {
    slug: "qaf",
    name: "QAF",
    role: "CEO & Co-founder",
    tagline: "Software products for businesses",
    description:
      "QAF's first product is QAF Inventory, a mobile inventory and bookkeeping app that keeps track of a shop's stock, sales, customer debts and expenses, and shows the profit it really made. No more notebooks, no more guessing.",
    status: "Live",
    brand: "#f59e0b",
    logo: { src: "/logos/qaf.webp", shape: "wide", tone: "dark" },
    highlights: [
      "QAF Inventory is live on Google Play",
      "Stock, sales, debts and expenses in one app",
      "Barcode scanning and low-stock alerts",
    ],
    products: [
      {
        name: "QAF Inventory",
        logo: "/logos/qaf-inventory.webp",
        summary: "Inventory & bookkeeping app for shops",
        url: "https://qafinventory.com",
      },
    ],
    image: "/work/qaf-inventory.webp",
  },
  {
    slug: "ubora-ai",
    name: "Ubora AI",
    role: "CTO",
    tagline: "AI WhatsApp agents for businesses",
    description:
      "Gives businesses a 24/7 AI assistant on WhatsApp that answers customer questions, shares products and prices, and takes orders and bookings in English and Kiswahili, handing over to staff when a person is needed.",
    status: "Launching soon",
    brand: "#2563eb",
    logo: { src: "/logos/ubora-ai.webp", shape: "wide" },
    highlights: [
      "24/7 replies in English and Kiswahili",
      "Catalogue, orders and bookings inside WhatsApp",
      "Official Meta Tech Provider",
    ],
    url: "https://company.uboraai.com/",
    image: "/work/ubora-ai.webp",
  },
  {
    slug: "amaan-solution",
    name: "Amaan Solution",
    role: "CTO",
    tagline: "One partner for finance, tech & operations",
    description:
      "A Nairobi-based business solutions firm that helps startups and SMEs set up, run and scale, with business systems, finance, technology and marketing under one partner instead of many vendors.",
    status: "Active",
    brand: "#01b0d8",
    logo: { src: "/logos/amaan-solution.webp", shape: "wide" },
    highlights: [
      "Odoo / ERP business systems and eTIMS compliance",
      "AI automation, custom modules and mobile apps",
      "Bookkeeping, websites and growth marketing",
    ],
    url: "https://amaansolution.com/",
    image: "/work/amaan-solution.webp",
  },
  {
    slug: "cova-connect",
    name: "COVA Connect",
    role: "CTO",
    tagline: "Find the right people to build with",
    description:
      "A platform that helps people with skills, ideas and projects find the right people to collaborate and build with.",
    status: "Launching soon",
    brand: "#0d9488",
    logo: { src: "/logos/cova-connect.webp", shape: "square" },
    highlights: [
      "Connects skills, ideas and projects",
      "Helps builders find collaborators and co-founders",
    ],
  },
];
