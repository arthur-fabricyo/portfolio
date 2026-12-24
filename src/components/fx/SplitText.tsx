type Props = {
  text: string;
  /** "chars" anima letra a letra; "words", palavra a palavra. */
  by?: "chars" | "words";
  /** Atraso inicial, em ms. */
  delay?: number;
  step?: number;
  className?: string;
  /** Cores (hex) inicial e final: cada parte recebe um tom do degradê. */
  gradient?: [string, string];
};

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
}

/**
 * Divide o texto em partes animáveis. O texto completo fica num rótulo para
 * leitores de tela; as partes são decorativas.
 */
export function SplitText({ text, by = "words", delay = 0, step, className, gradient }: Props) {
  const parts = by === "chars" ? Array.from(text) : text.split(" ");
  const gap = step ?? (by === "chars" ? 45 : 60);
  return (
    <span
      className={[by === "chars" ? "inline-block whitespace-nowrap" : "", className].filter(Boolean).join(" ")}
      aria-label={text}
      role="text"
    >
      {parts.map((part, i) => (
        <span
          key={i}
          aria-hidden
          className="split-part"
          style={{
            animationDelay: `${delay + i * gap}ms`,
            transitionDelay: `${delay + i * gap}ms`,
            color: gradient ? mix(gradient[0], gradient[1], parts.length > 1 ? i / (parts.length - 1) : 0) : undefined,
          }}
        >
          {part === " " ? " " : part}
          {by === "words" && i < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
