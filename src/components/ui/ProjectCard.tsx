import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.href ?? "#"}
      target={project.href ? "_blank" : undefined}
      rel={project.href ? "noopener noreferrer" : undefined}
      data-spotlight
      className="group flex h-full flex-col rounded-xl border border-dashed border-line bg-background/60 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-accent/30"
    >
      <header className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-baseline gap-3 font-mono text-xs text-dim">
          <span>{project.index}</span>
          <span className="text-muted">·</span>
          <span>{project.year}</span>
        </div>
        <ArrowUpRight
          className="h-4 w-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden
        />
      </header>

      <h3 className="mb-2 text-lg font-medium text-foreground">
        {project.title}
      </h3>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] text-accent/80"
          >
            #{tag}
          </span>
        ))}
      </div>

      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="flex flex-wrap gap-1.5">
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-dim"
          >
            {item}
          </li>
        ))}
      </ul>
    </a>
  );
}
