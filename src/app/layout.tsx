import type { Metadata } from "next";
import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";
import { AbyssCanvas } from "@/components/fx/AbyssCanvas";
import { MotionEffects } from "@/components/fx/MotionEffects";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["500", "600"],
  display: "swap",
});

// Marca o documento antes da pintura: só então os blocos começam escondidos
// para a revelação ao rolar. Sem JS ou com movimento reduzido, tudo aparece.
const motionFlag = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.motion="on"`;

export const metadata: Metadata = {
  title: "Arthur Fabrícyo — Desenvolvedor Full Stack",
  description:
    "Desenvolvedor full stack em Java/Spring Boot e TypeScript (React, Next.js, Node.js), com IA aplicada a produto. Baseado em Teresina, PI.",
  authors: [{ name: "Arthur Fabrícyo" }],
  openGraph: {
    title: "Arthur Fabrícyo — Desenvolvedor Full Stack",
    description:
      "Sistemas web e mobile de ponta a ponta com Java, Spring Boot, TypeScript e IA aplicada.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrains.variable} ${cinzel.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="min-h-screen">
        <AbyssCanvas />
        {children}
        <MotionEffects />
      </body>
    </html>
  );
}
