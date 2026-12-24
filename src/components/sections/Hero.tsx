import { ArrowDown, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { Terminal } from "@/components/ui/Terminal";
import { Eclipse } from "@/components/fx/Eclipse";
import { SplitText } from "@/components/fx/SplitText";
import { Vines } from "@/components/fx/Hallow";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 0%, rgba(127,151,196,0.16), transparent 60%), radial-gradient(ellipse 50% 40% at 0% 30%, rgba(184,212,255,0.10), transparent 70%)",
        }}
      />

      <Vines />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div className="flex flex-col gap-8">
          <span className="inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-px w-8 bg-muted" aria-hidden />
            {profile.hero.eyebrow}
          </span>

          <h1 className="split-in font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <SplitText text={profile.name} by="chars" delay={150} />{" "}
            <SplitText
              text={profile.surname}
              by="chars"
              delay={150 + profile.name.length * 45 + 120}
              gradient={["#f4f7ff", "#8fa8d6"]}
            />
            <span
              className="cursor-blink ml-1 inline-block h-[0.9em] w-[3px] -translate-y-1 bg-accent align-middle"
              aria-hidden
            />
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.lede}
          </p>

          <dl className="grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 font-mono text-xs">
            {profile.hero.meta.map((entry) => (
              <div key={entry.label} className="flex flex-col gap-1">
                <dt className="text-dim uppercase tracking-widest">
                  {entry.label}
                </dt>
                <dd className="text-foreground">{entry.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              data-magnetic
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition hover:bg-accent/90"
            >
              Ver projetos
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#contato"
              data-magnetic
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-foreground transition hover:border-accent/40 hover:text-accent"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Falar comigo
            </a>
          </div>
        </div>

        <div className="relative flex flex-col items-center lg:pl-6">
          <div className="pointer-events-none">
            <Eclipse />
          </div>
          <div className="relative -mt-[10%] w-full max-w-md lg:translate-x-10">
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
}
