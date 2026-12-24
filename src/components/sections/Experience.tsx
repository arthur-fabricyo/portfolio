import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { ScrollLine } from "@/components/fx/ScrollLine";

export function Experience() {
  return (
    <section id="experiencia" className="relative border-b border-line">
      <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          index="04 / trajetória"
          title="onde tenho colocado código em produção"
          subtitle="Experiência profissional"
        />

        <div className="max-w-3xl">
          <ScrollLine>
            <div className="space-y-12">
              {experience.map((item) => (
                <div key={item.id} data-reveal>
                  <TimelineItem item={item} />
                </div>
              ))}
            </div>
          </ScrollLine>
        </div>
      </div>
    </section>
  );
}
