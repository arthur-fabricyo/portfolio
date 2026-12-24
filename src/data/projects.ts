export type Project = {
  id: string;
  index: string;
  year: string;
  title: string;
  tags: string[];
  description: string;
  stack: string[];
  href?: string;
};

const gh = (repo: string) => `https://github.com/arthur-fabricyo/${repo}`;

export const projects: Project[] = [
  {
    id: "wallet-pay",
    index: "01",
    year: "2026",
    title: "OutPay — Wallet Pay",
    tags: ["fintech", "eventos"],
    description:
      "API de carteira digital: cadastro com CPF/CNPJ validado, JWT com refresh token, depósitos, transferências com comprovante, extrato paginado e notificações via outbox transacional + RabbitMQ.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "RabbitMQ", "JWT"],
    href: gh("wallet-pay"),
  },
  {
    id: "gestao-vagas",
    index: "02",
    year: "2026",
    title: "Gestão de Vagas",
    tags: ["api", "observabilidade"],
    description:
      "API de vagas com autenticação separada para candidatos e empresas, e-mails assíncronos com retry e DLQ, currículos no Cloudflare R2, logs em MongoDB e métricas com Prometheus/Grafana.",
    stack: ["Java", "Spring Boot", "RabbitMQ", "MongoDB", "Grafana"],
    href: gh("gestao_vagas"),
  },
  {
    id: "helpdesk",
    index: "03",
    year: "2026",
    title: "Helpdesk",
    tags: ["full stack", "tempo real"],
    description:
      "Central de chamados com triagem automática de categoria e prioridade, perfis ADMIN/solicitante, histórico de alterações e dashboard em tempo real via Server-Sent Events. Testes unitários e de integração.",
    stack: ["Java 21", "Spring Boot", "React", "PostgreSQL", "Docker"],
    href: gh("helpdesk"),
  },
  {
    id: "vagacerta",
    index: "04",
    year: "2026",
    title: "VagaCerta",
    tags: ["ia", "em produção"],
    description:
      "Sistema de operação de estacionamento: reservas, veículos no pátio, cobrança e histórico por placa. A leitura da placa por foto usa IA, com o operador conferindo a sugestão antes de confirmar.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Groq"],
    href: gh("VagaCerta"),
  },
  {
    id: "rag-chatbot",
    index: "05",
    year: "2026",
    title: "Next RAG Chatbot",
    tags: ["ia", "rag"],
    description:
      "Chat com IA ancorado em base de conhecimento própria: ingestão de PDFs, chunking semântico, recuperação dos trechos relevantes e resposta em streaming com markdown, código e fórmulas.",
    stack: ["Next.js", "AI SDK", "Drizzle", "Neon", "LangChain"],
    href: gh("nextjs-rag-chatbot"),
  },
  {
    id: "dt-money",
    index: "06",
    year: "2025",
    title: "DT Money",
    tags: ["mobile", "offline-first"],
    description:
      "App Android nativo de finanças pessoais: transações e categorias em SQLite no aparelho, funcionamento offline e sincronização opcional com backend próprio.",
    stack: ["Kotlin", "Jetpack Compose", "SQLite", "Fastify"],
    href: gh("dt-money-app"),
  },
];
