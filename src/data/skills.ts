export interface SkillCategory {
  title: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: ["JavaScript", "Python", "TypeScript"],
  },
  {
    title: "Frontend & mobile",
    items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
  },
  {
    title: "Backend & data",
    items: ["Supabase", "Firebase", "Node.js", "MongoDB", "PostgreSQL", "REST APIs"],
  },
  {
    title: "AI",
    items: ["AI-integrated systems", "LLM API integration", "Chat assistants & agents", "AI automation"],
  },
  {
    title: "Shipping",
    items: ["App Store", "Google Play", "Vercel", "Railway"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman"],
  },
];
