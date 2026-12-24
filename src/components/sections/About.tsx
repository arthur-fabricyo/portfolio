import { Builder } from "@/components/fx/Builder";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="sobre" className="border-b border-line">
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          index="01 / sobre"
          title="resumo profissional"
          subtitle={profile.about.tagline}
        />

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div data-reveal className="space-y-5">
            {profile.about.bio.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <aside
            data-reveal
            data-spotlight
            className="relative min-h-[190px] rounded-xl border border-dashed border-line bg-background/60 p-6 backdrop-blur-sm"
          >
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-dim">
              princípios
            </h3>
            <ul className="space-y-3 text-sm text-foreground">
              {profile.about.principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3">
                  <span className="mt-0.5 text-accent" aria-hidden>
                    →
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
            <Builder />
          </aside>
        </div>
      </div>
    </section>
  );
}
