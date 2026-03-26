import { Project, Skill, Experience, Education } from "./types";

export const SKILLS: Skill[] = [
  { name: "JavaScript", icon: "Javascript", category: "Frontend" },
  { name: "TypeScript", icon: "Typescript", category: "Frontend" },
  { name: "React", icon: "React", category: "Frontend" },
  { name: "Next.js", icon: "Nextjs", category: "Frontend" },
  { name: "Tailwind CSS", icon: "Tailwind", category: "Frontend" },
  { name: "Node.js", icon: "Nodejs", category: "Backend" },
  { name: "Express", icon: "Express", category: "Backend" },
  { name: "SQL", icon: "Sql", category: "Database" },
  { name: "PostgreSQL", icon: "Postgres", category: "Database" },
  { name: "Git", icon: "Git", category: "Tools" },
  { name: "Docker", icon: "Docker", category: "Tools" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory, payment integration, and admin dashboard.",
    image: "https://picsum.photos/seed/shop/800/600",
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "https://github.com/Jasmina888Dev",
  },
  {
    id: "2",
    title: "Task Management App",
    description:
      "Collaborative task manager with drag-and-drop, real-time updates, and team workspaces.",
    image: "https://picsum.photos/seed/task/800/600",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "#",
    githubUrl: "https://github.com/Jasmina888Dev",
  },
  {
    id: "3",
    title: "AI Content Generator",
    description:
      "Platform that leverages Gemini AI to generate blog posts, social media content, and code snippets.",
    image: "https://picsum.photos/seed/ai/800/600",
    tags: ["Next.js", "Gemini API", "Tailwind", "Vercel"],
    liveUrl: "#",
    githubUrl: "https://github.com/Jasmina888Dev",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "1",
    company: "Freelance",
    position: "Full-stack Developer",
    period: "2024 - Present",
    description: [
      "Developed custom web applications for small businesses using React and Node.js.",
      "Optimized website performance and SEO, resulting in 40% faster load times.",
      "Implemented responsive designs ensuring seamless experience across all devices.",
    ],
  },
  {
    id: "2",
    company: "Tech Academy",
    position: "Full-stack Boot Camp",
    period: "2023 - 2024",
    description: [
      "Intensive 6-month program focused on modern web development technologies.",
      "Built multiple full-stack projects using the MERN stack.",
      "Collaborated in agile teams to deliver production-ready applications.",
    ],
  },
];

export const EDUCATIONS: Education[] = [
  {
    id: "1",
    school: "Motion Web",
    degree: "FULL-STACK developer",
    period: "2024 - 2026",
  },
];
