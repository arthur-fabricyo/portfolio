export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  notes?: string[];
};

export type Language = {
  name: string;
  level: string;
  proficiency: number; // 0..5
};

export const education: EducationItem[] = [
  {
    id: "bai-pit",
    degree: "Bacharelado em Inteligência Artificial (B.A.I)",
    institution: "Piauí Instituto de Tecnologia (PIT)",
    period: "previsão: ago 2029",
    notes: [
      "Autodidata em React, Node.js, Java/Spring Boot e Kotlin/Android.",
      "Certificações Rocketseat, Udemy e Alura — incluindo Administração de Sistemas Linux.",
    ],
  },
];

export const languages: Language[] = [
  { name: "Português", level: "Nativo", proficiency: 5 },
  { name: "Inglês", level: "Técnico / Intermediário", proficiency: 3 },
];
