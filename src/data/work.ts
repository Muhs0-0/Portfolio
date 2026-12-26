export interface ClientProject {
  name: string;
  /** Kind of project, e.g. "Business website". */
  category: string;
  location?: string;
  /** One short line about the project. */
  summary: string;
  url: string;
  /** Screenshot of the live site (16:10, ideally 1200×750) in public/work/. Omit to show a placeholder. */
  image?: string;
  /** Show this project on the home page (the first 4 featured are shown). */
  featured?: boolean;
}

// To add a project, copy one entry below and edit it. Newest first.
export const clientProjects: ClientProject[] = [
  {
    name: "Dal-Ifiye Exploring",
    category: "Creator platform",
    location: "East Africa",
    summary: "Bilingual site for a Somali-language travel and history YouTube channel.",
    url: "https://www.dalifiye.com/",
    image: "/work/dalifiye.webp",
    featured: true,
  },
  {
    name: "Gur Gur Express",
    category: "Business website",
    location: "Djibouti",
    summary: "Moving and home-services company, with online booking in three languages.",
    url: "https://gurgurexpress.vercel.app/en",
    image: "/work/gurgur-express.webp",
    featured: true,
  },
  {
    name: "Kaldeeq Foundation",
    category: "Nonprofit",
    location: "Somalia",
    summary: "Foundation training Somali youth in practical vocational skills.",
    url: "https://kaldeeq.org",
    image: "/work/kaldeeq.webp",
    featured: true,
  },
  {
    name: "Soomaali Community Solution",
    category: "Learning platform",
    location: "Somalia",
    summary: "Community learning platform with courses, articles and user accounts.",
    url: "https://scs-steel.vercel.app/",
    image: "/work/scs.webp",
    featured: true,
  },
];
