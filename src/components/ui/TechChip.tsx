type TechChipProps = {
  label: string;
};

export function TechChip({ label }: TechChipProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/60 px-3 py-1 font-mono text-xs text-muted backdrop-blur-sm transition hover:border-accent/50 hover:text-foreground hover:shadow-[0_0_16px_-2px_rgba(184,212,255,0.45)]">
      <span className="h-1.5 w-1.5 rounded-full bg-accent/60" aria-hidden />
      {label}
    </span>
  );
}
