/**
 * Clima de caverna: cipós com espinhos pendendo dos cantos, com casulos de
 * seiva azul que pulsam como um coração. Desenhos originais, só CSS e SVG.
 */

function Vine({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 320"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <g className="vine-sway">
        <path
          className="vine-draw"
          strokeWidth="3"
          d="M0 8 C40 20 70 30 82 70 C94 110 70 140 92 182 C110 218 150 226 144 270 C141 292 128 304 132 318"
        />
        <path className="vine-draw" strokeWidth="2" d="M82 70 C110 62 130 76 150 60 C164 49 176 52 190 40" />
        <path className="vine-draw" strokeWidth="1.5" d="M92 182 C70 196 52 192 40 214 C32 228 34 240 26 252" />
        {/* espinhos */}
        <path strokeWidth="1.5" d="M46 26 l-4 -10 M70 46 l10 -6 M88 96 l-11 -2 M80 128 l10 4 M100 196 l-6 9 M126 222 l9 -6 M146 252 l-10 2 M120 66 l2 -10 M160 56 l2 10 M58 198 l-2 -10 M38 222 l-9 0" />
        {/* casulos de seiva azul pendurados */}
        <g className="cocoon">
          <ellipse cx="132" cy="306" rx="7" ry="10" />
          <ellipse cx="124" cy="296" rx="4.5" ry="6" />
          <ellipse cx="141" cy="297" rx="4" ry="5.5" />
        </g>
        <g className="cocoon" style={{ animationDelay: "-0.7s" }}>
          <ellipse cx="26" cy="246" rx="5.5" ry="8" />
          <ellipse cx="33" cy="238" rx="3.5" ry="4.5" />
        </g>
        <g className="cocoon" style={{ animationDelay: "-1.3s" }}>
          <ellipse cx="190" cy="44" rx="4" ry="5.5" />
        </g>
      </g>
    </svg>
  );
}

export function Vines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-80 text-[#3a3f55] md:block">
      <Vine className="absolute left-0 top-0 h-72 w-48 opacity-70" />
      <Vine className="absolute right-0 top-0 h-80 w-56 opacity-60" flip />
    </div>
  );
}

/** Ornamento sob os títulos: traço que se desenha com losango no centro. */
export function Ornament() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 16"
      className="ornament mt-1 h-4 w-56 text-accent/60"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <path className="ornament-line" strokeWidth="1" d="M4 8 H96 C104 8 106 3 112 3 M236 8 H144 C136 8 134 3 128 3" />
      <path className="ornament-line" strokeWidth="1" d="M96 8 C104 8 106 13 112 13 M144 8 C136 8 134 13 128 13" />
      <path strokeWidth="1.2" d="M120 1 L127 8 L120 15 L113 8 Z" className="ornament-gem" />
    </svg>
  );
}
