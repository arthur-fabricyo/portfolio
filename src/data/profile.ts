import { experienceShort } from "@/lib/experience-time";

export const profile = {
  brand: "~/arthur.fabricyo",
  name: "Arthur",
  surname: "Fabrícyo",
  title: "Desenvolvedor Full Stack",
  location: "Teresina, PI",
  timezone: "UTC-3",
  email: "arthur.fabricyo@gmail.com",
  github: {
    handle: "arthur-fabricyo",
    url: "https://github.com/arthur-fabricyo",
  },
  linkedin: {
    handle: "arthur-fabrícyo-8b88722b9",
    url: "https://www.linkedin.com/in/arthur-fabr%C3%ADcyo-8b88722b9/",
  },
  available: true,
  lede: "Construo sistemas web e mobile de ponta a ponta com Java/Spring Boot e TypeScript (React, Next.js, Node.js) — de APIs modulares e integrações a interfaces que as pessoas usam no dia a dia, com IA aplicada onde ela resolve problema de verdade.",
  hero: {
    eyebrow: "Teresina, PI · Desenvolvedor Full Stack",
    meta: [
      { label: "Experiência", value: `${experienceShort()} · Full Stack` },
      { label: "Foco atual", value: "Java + TypeScript" },
      { label: "Formação", value: "B.A.I · PIT '29" },
      { label: "Stack base", value: "Spring · Next · TS" },
    ],
  },
  about: {
    tagline: "quem está do outro lado do commit",
    bio: [
      `Sou desenvolvedor full stack com ${experienceShort()} de experiência profissional. Trabalho de ponta a ponta — do schema do banco e da API ao botão que o usuário aperta — e gosto de produtos onde regra de negócio bem modelada, performance e UX coexistem.`,
      "Hoje desenvolvo sistemas internos para uma fundação de apoio à pesquisa: uma plataforma de gestão de projetos em Java/Spring Boot e Next.js, um serviço de assinatura eletrônica de documentos e o site institucional com painel de conteúdo. Antes, construí plataformas de tracking e CRM com integrações de Meta Ads, pagamentos e IA generativa. Estudo Inteligência Artificial na graduação.",
    ],
    principles: [
      "Produto, não só código",
      "Teste antes, decisão registrada",
      "Automação > repetição",
      "IA como ferramenta, não enfeite",
    ],
  },
  contact: {
    heading: "Do vazio, nasce o código",
    body: "Estou aberto a conversas sobre oportunidades full stack, freelances e parcerias de produto envolvendo Java, React, Node e IA. Se algo aqui te chamou atenção, me chama.",
  },
};
