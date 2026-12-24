import { profile } from "@/data/profile";

export function Terminal() {
  return (
    <div className="rounded-xl border border-line bg-surface/40 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/70" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-yellow-500/70" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-green-500/70" aria-hidden />
        </div>
        <span className="font-mono text-[11px] tracking-widest text-dim">
          ~ / whoami.ts
        </span>
        <span className="font-mono text-[11px] text-dim">tsx</span>
      </div>

      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
        <code>
          <span className="text-accent-2">const</span>{" "}
          <span className="text-accent">arthur</span>{" "}
          <span className="text-muted">=</span>{" "}
          <span className="text-muted">{"{"}</span>
          {"\n  "}
          <span className="text-foreground">name</span>
          <span className="text-muted">:</span>{" "}
          <span className="text-accent">{`"${profile.name} ${profile.surname}"`}</span>
          <span className="text-muted">,</span>
          {"\n  "}
          <span className="text-foreground">role</span>
          <span className="text-muted">:</span>{" "}
          <span className="text-accent">{`"${profile.title}"`}</span>
          <span className="text-muted">,</span>
          {"\n  "}
          <span className="text-foreground">location</span>
          <span className="text-muted">:</span>{" "}
          <span className="text-accent">{`"${profile.location}"`}</span>
          <span className="text-muted">,</span>
          {"\n  "}
          <span className="text-foreground">stack</span>
          <span className="text-muted">:</span>{" "}
          <span className="text-muted">[</span>
          <span className="text-accent">{`"Java"`}</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-accent">{`"TypeScript"`}</span>
          <span className="text-muted">,</span>{" "}
          <span className="text-accent">{`"React"`}</span>
          <span className="text-muted">]</span>
          <span className="text-muted">,</span>
          {"\n  "}
          <span className="text-foreground">focus</span>
          <span className="text-muted">:</span>{" "}
          <span className="text-accent">{`"Spring + Next + IA"`}</span>
          <span className="text-muted">,</span>
          {"\n  "}
          <span className="text-foreground">status</span>
          <span className="text-muted">:</span>{" "}
          <span className="text-accent">{`"aberto a conversas"`}</span>
          <span className="text-muted">,</span>
          {"\n"}
          <span className="text-muted">{"}"}</span>{" "}
          <span className="text-accent-2">as const</span>
          <span className="text-muted">;</span>
          <span className="cursor-blink ml-1 inline-block h-4 w-2 -translate-y-0.5 bg-accent align-middle" />
        </code>
      </pre>
    </div>
  );
}
