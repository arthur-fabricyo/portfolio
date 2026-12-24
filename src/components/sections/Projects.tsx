import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { HorizontalTrack } from "@/components/fx/HorizontalTrack";


export function Projects() {
  return (
    <section id="projetos" className="relative border-b border-line py-20 lg:py-0">
      <HorizontalTrack
        header={
          <SectionHeading
            index="03 / projetos"
            title={`open source · github.com/${profile.github.handle}`}
            subtitle="Projetos em destaque"
          />
        }
        footer={
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            data-spotlight
            className="group mt-8 flex items-center justify-between rounded-xl border border-dashed border-line bg-background/60 px-6 py-5 backdrop-blur-sm transition hover:border-accent/30"
          >
            <div>
              <p className="text-sm text-foreground">
                Veja todos os repositórios no GitHub
              </p>
              <p className="font-mono text-xs text-dim">
                labs, clones de UI e experimentos
              </p>
            </div>
            <ArrowUpRight
              className="h-5 w-5 text-muted transition group-hover:text-accent"
              aria-hidden
            />
          </a>
        }
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </HorizontalTrack>
    </section>
  );
}
