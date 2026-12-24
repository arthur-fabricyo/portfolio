/**
 * O construtor (imagem enviada pelo Arthur) consertando um poste de luz
 * (desenho próprio), como no jogo: o corpo fica parado e só o martelo mexe,
 * em batidinhas rápidas e contínuas no poste (~0,28 s cada), por trás da
 * cabeça. A lanterna vai acendendo aos poucos. Tudo em CSS (.builder-*).
 */

function Lamp() {
  return (
    <svg viewBox="0 0 60 120" className="builder-lamp" aria-hidden>
      <g stroke="#07080c" strokeLinecap="round" strokeLinejoin="round">
        {/* base e poste */}
        <path d="M18 118 L42 118 L38 110 L22 110 Z" fill="#3a4152" strokeWidth="2" />
        <path d="M30 110 L30 30" stroke="#3a4152" strokeWidth="5" />
        {/* braço curvo com ornamento */}
        <path d="M30 34 C30 20 44 18 48 26" fill="none" stroke="#3a4152" strokeWidth="3.5" />
        <path d="M30 26 L26 18 L30 12 L34 18 Z" fill="#5b6478" strokeWidth="1.5" />
        {/* lanterna pendurada */}
        <path d="M48 26 L48 32" strokeWidth="1.5" />
        <path d="M42 32 L54 32 L52 50 L44 50 Z" fill="#232838" strokeWidth="2" />
      </g>
      <path d="M44.5 34 L51.5 34 L50.3 48 L45.7 48 Z" className="builder-lamp-light" />
      <path d="M42 32 L54 32 L52 50 L44 50 Z M48 32 L48 50" fill="none" stroke="#07080c" strokeWidth="1.4" />
    </svg>
  );
}

export function Builder() {
  return (
    <div
      aria-hidden
      className="builder pointer-events-none absolute bottom-6 right-10 hidden md:block lg:relative lg:bottom-auto lg:right-auto lg:mt-20 lg:ml-auto lg:mr-4"
    >
      <span className="builder-glow" />
      <Lamp />
      <span className="builder-guy">
      {/* martelo atrás da cabeça */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/critters/construtor-martelo.webp" alt="" width={84} height={80} className="builder-hammer" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/critters/construtor-corpo.webp" alt="" width={84} height={80} className="builder-body" draggable={false} />
      </span>
    </div>
  );
}
