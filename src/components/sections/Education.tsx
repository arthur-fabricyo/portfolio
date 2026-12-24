import { education, languages } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProficiencyBar } from "@/components/ui/ProficiencyBar";

export function Education() {
  return (
    <section id="formacao" className="relative border-b border-line">
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          index="05 / formação"
          title="aprendizado contínuo"
          subtitle="Educação & idiomas"
        />

        <div data-reveal className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-dim">
              Formação
            </h3>
            <ul className="space-y-6">
              {education.map((item) => (
                <li
                  key={item.id}
                  data-spotlight
                  className="rounded-xl border border-dashed border-line bg-background/60 p-5 backdrop-blur-sm"
                >
                  <h4 className="text-base font-medium text-foreground">
                    {item.degree}
                  </h4>
                  <p className="font-mono text-xs text-accent">
                    {item.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-dim">
                    {item.period}
                  </p>
                  {item.notes && (
                    <ul className="mt-4 space-y-1.5 text-sm text-muted">
                      {item.notes.map((note, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-accent/70" aria-hidden>
                            ·
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-dim">
              Idiomas
            </h3>
            <ul className="space-y-5 rounded-xl border border-dashed border-line bg-surface/30 p-5">
              {languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between gap-6"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {lang.name}
                    </p>
                    <p className="font-mono text-xs text-dim">{lang.level}</p>
                  </div>
                  <ProficiencyBar value={lang.proficiency} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
