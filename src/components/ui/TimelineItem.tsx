import type { ExperienceItem } from "@/data/experience";
import { formatPeriod } from "@/lib/experience-time";

type TimelineItemProps = {
  item: ExperienceItem;
};

export function TimelineItem({ item }: TimelineItemProps) {
  return (
    <article className="relative pl-8">
      <span
        className="absolute left-0 top-2 flex h-3 w-3 items-center justify-center"
        aria-hidden
      >
        <span className="absolute h-3 w-3 rounded-full bg-accent/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <span
        className="absolute left-[5px] top-5 bottom-0 w-px bg-line"
        aria-hidden
      />

      <header className="mb-4 flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h3 className="text-lg font-medium text-foreground">{item.role}</h3>
          <span className="text-muted">@</span>
          <span className="text-accent">{item.company}</span>
        </div>
        <span className="font-mono text-xs text-dim">{formatPeriod(item)}</span>
      </header>

      <ul className="space-y-2 text-sm leading-relaxed text-muted">
        {item.achievements.map((achievement, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-0.5 text-accent/70" aria-hidden>
              →
            </span>
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
