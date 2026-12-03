export type ProjectCategory = "Web Apps" | "Mobile Apps" | "SaaS / Enterprise";
export type ProjectFilter = "All" | ProjectCategory;

export type PortfolioProject = {
  id: string;
  title: string;
  category: ProjectCategory;
  eyebrow: string;
  summary: string;
  focus: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  labels: string[];
  techStack?: string[];
  liveUrl?: string;
  demoUrl?: string;
  projectBrief: string;
  approach: string;
  architectureHighlights?: string[];
};

export const projectFilters: ProjectFilter[] = [
  "All",
  "Web Apps",
  "Mobile Apps",
  "SaaS / Enterprise",
];

export const projects: PortfolioProject[] = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    category: "Web Apps",
    eyebrow: "Commerce experience",
    summary:
      "A product-led storefront concept with space for discovery, details, and a clear next step.",
    focus: "Product discovery",
    image: "/projects/ecommerce-store.svg",
    imageAlt: "Illustrated storefront interface for the E-Commerce Platform project",
    gallery: [
      {
        src: "/projects/ecommerce-store.svg",
        alt: "Storefront layout with product categories and featured items",
      },
      {
        src: "/projects/ecommerce-detail.svg",
        alt: "Product detail layout with image, options, and purchase action",
      },
    ],
    labels: ["Commerce", "Storefront", "Product discovery"],
    projectBrief:
      "A commerce experience that brings product discovery and the path to purchase into focus.",
    approach:
      "The visual direction pairs expressive product imagery with concise information and clear next actions.",
  },
  {
    id: "job-portal",
    title: "Job Portal Dashboard",
    category: "SaaS / Enterprise",
    eyebrow: "Hiring workflow",
    summary:
      "A dashboard concept for bringing job listings and candidate activity into one considered workspace.",
    focus: "Workspace clarity",
    image: "/projects/job-dashboard.svg",
    imageAlt: "Illustrated hiring dashboard interface for the Job Portal Dashboard project",
    gallery: [
      {
        src: "/projects/job-dashboard.svg",
        alt: "Hiring dashboard with summary cards, activity chart, and open roles",
      },
      {
        src: "/projects/job-candidates.svg",
        alt: "Candidate management interface with profile cards and status labels",
      },
    ],
    labels: ["Dashboard", "Hiring", "Workspace"],
    projectBrief:
      "A hiring workspace that keeps open roles, candidate activity, and next steps easy to scan.",
    approach:
      "A compact information hierarchy and visual status cues help important updates stand out.",
  },
  {
    id: "food-court",
    title: "Food Court",
    category: "Mobile Apps",
    eyebrow: "Food discovery",
    summary:
      "A mobile-first food court concept that brings menus, places, and ordering into a welcoming view.",
    focus: "Menu browsing",
    image: "/projects/food-court.svg",
    imageAlt: "Illustrated food discovery interface for the Food Court project",
    gallery: [
      {
        src: "/projects/food-court.svg",
        alt: "Food court discovery screen with restaurant cards and menu highlights",
      },
      {
        src: "/projects/food-order.svg",
        alt: "Food ordering screen with an item list and order summary",
      },
    ],
    labels: ["Food", "Mobile-first", "Discovery"],
    projectBrief:
      "An inviting food-court experience for browsing nearby options and finding a meal.",
    approach:
      "Warm color, concise venue details, and a simple menu layout make exploration feel approachable.",
  },
  {
    id: "stock-screener",
    title: "Stock Screener",
    category: "SaaS / Enterprise",
    eyebrow: "Market research",
    summary:
      "A dashboard concept for exploring market data, comparing companies, and organizing a watchlist.",
    focus: "Financial data",
    image: "/projects/stock-screener.svg",
    imageAlt: "Illustrative stock screener dashboard interface",
    gallery: [
      {
        src: "/projects/stock-screener.svg",
        alt: "Illustrative market screener interface with filter controls and chart",
      },
      {
        src: "/projects/stock-watchlist.svg",
        alt: "Illustrative stock watchlist interface with company rows and chart",
      },
    ],
    labels: ["Market research", "Data dashboard", "Watchlists"],
    projectBrief:
      "A stock screener interface concept for browsing market information and shaping a personal watchlist.",
    approach:
      "A calm, high-contrast workspace gives filters, chart context, and company comparisons distinct places without implying live market data.",
  },
];
