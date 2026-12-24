export type StackCategory = {
  id: string;
  label: string;
  items: string[];
};

export const stack: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Shadcn/UI",
      "Radix UI",
      "TanStack Query",
      "React Hook Form",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "Java / Spring Boot",
      "Spring Security (JWT)",
      "Spring Data JPA",
      "Node.js",
      "Fastify",
      "oRPC",
      "REST APIs",
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: ["React Native / Expo", "Kotlin", "Jetpack Compose"],
  },
  {
    id: "languages",
    label: "Linguagens",
    items: ["TypeScript", "JavaScript", "Java", "Kotlin", "Python"],
  },
  {
    id: "data",
    label: "Dados & Mensageria",
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "Drizzle",
      "MongoDB",
      "Redis",
      "RabbitMQ",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: [
      "Docker / Compose",
      "Git / GitHub Actions",
      "Coolify",
      "Vercel",
      "Prometheus / Grafana",
      "Linux",
    ],
  },
  {
    id: "ai",
    label: "IA",
    items: ["AI SDK", "RAG", "Gemini", "Groq"],
  },
  {
    id: "other",
    label: "Integrações & Práticas",
    items: [
      "Assinatura eletrônica",
      "Stripe",
      "AWS S3 / Cloudflare R2",
      "Better Auth / Zod",
      "TDD",
      "Specs & ADRs",
    ],
  },
];
