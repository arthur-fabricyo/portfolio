"use client";

import { useEffect, useRef } from "react";

/**
 * Disco escuro com coroa de luz pálida, no topo. A coroa gira e pulsa em CSS; a rolagem aproxima e
 * apaga o eclipse (scroll zoom).
 */
export function Eclipse() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current!;
    let raf = 0;
    const update = () => {
      const p = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      el.style.transform = `translate3d(0, ${p * -60}px, 0) scale(${1 + p * 0.55})`;
      el.style.opacity = String(1 - p * 0.85);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="eclipse will-change-transform">
      <div className="eclipse-halo" />
      <div className="eclipse-corona" />
      <div className="eclipse-ring" />
      <div className="eclipse-disc" />
      <div className="eclipse-avatar">
        {/* Avatar do GitHub, em pixel art: sem suavização ao ampliar. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar.jpg" alt="" width={460} height={460} />
      </div>
    </div>
  );
}
