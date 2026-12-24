import { stack } from "@/data/stack";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechChip } from "@/components/ui/TechChip";

export function Stack() {
  return (
    <section id="stack" className="relative border-b border-line">
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          index="02 / stack"
          title="ferramentas que uso no dia a dia"
          subtitle="O ferramental que sustenta meus produtos"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stack.map((category, i) => (
            <div
              key={category.id}
              data-reveal
             
              style={{ transitionDelay: `${(i % 3) * 90}ms` }}
              className="flex flex-col gap-4"
            >
              <h3 className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-dim">
                <span>{category.label}</span>
                <span className="h-px flex-1 bg-line" aria-hidden />
                <span>{category.items.length}</span>
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item}>
                    <TechChip label={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
