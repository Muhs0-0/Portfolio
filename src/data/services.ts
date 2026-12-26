export type ServiceIcon = "code" | "smartphone" | "sparkles" | "rocket";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
}

export const services: Service[] = [
  {
    title: "Websites & web apps",
    description:
      "Full-stack websites and web apps with React and Next.js, running on Supabase, Firebase or a custom backend.",
    icon: "code",
  },
  {
    title: "Mobile apps",
    description:
      "React Native apps built end to end and published to the App Store and Google Play.",
    icon: "smartphone",
  },
  {
    title: "AI-integrated systems",
    description:
      "Chat assistants, WhatsApp agents and automations built into your product or business.",
    icon: "sparkles",
  },
  {
    title: "Idea to launch",
    description:
      "Bring the idea. I'll design, build and ship it, then keep improving it with real users.",
    icon: "rocket",
  },
];
