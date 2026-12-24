export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  /** Início, no formato "AAAA-MM". */
  start: string;
  /** Fim, no formato "AAAA-MM". Ausente = emprego atual. */
  end?: string;
  achievements: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "fadex",
    role: "Assistente de Desenvolvimento TI Jr.",
    company: "FADEX",
    start: "2026-09",
    achievements: [
      "Desenvolvimento full stack da plataforma de gestão de projetos de pesquisa da fundação — do pré-projeto à formalização — com backend Java 25 / Spring Boot 4 modular, PostgreSQL e frontend Next.js com camada BFF e permissões por perfil.",
      "Construção de um serviço de assinatura eletrônica de documentos: assinatura simples por código enviado por e-mail, integração com provedor de assinatura com validade jurídica (envio individual e em lote), webhooks com reconciliação automática e PDF final com o certificado de conclusão.",
      "Site institucional e painel de conteúdo (CMS) em Next.js 16: SEO com dados estruturados, analytics condicionado ao consentimento (LGPD) e cadastros administrativos.",
      "Engenharia com testes antes do código, especificações e registros de decisão, verificação de CI no pre-push e ambientes de homologação com Docker.",
    ],
  },
  {
    id: "act-digital",
    role: "Desenvolvedor Full Stack",
    company: "Act Digital",
    start: "2024-08",
    end: "2026-07",
    achievements: [
      "Liderança técnica nas plataformas N.A.S.A (lead tracking) e NERP, utilizando Next.js, React, TypeScript, Node.js e PostgreSQL.",
      "Construção de features avançadas: CRUD completo de clientes e produtos com upload de imagens para S3, integração com a API do Meta Ads, pagamentos com Stripe e calendário com agendamento drag-and-drop.",
      "Otimização de performance em apps web e mobile, com UI complexa, gerenciamento de estado robusto e autenticação/segurança via Better Auth + Zod.",
      "Inovação com IA: chat de agendamento integrado ao Gemini 2.5 Flash para automação do atendimento.",
      "Infraestrutura: hardening de segurança, automação de deploy com Coolify e refatorações para escalabilidade.",
    ],
  },
];
