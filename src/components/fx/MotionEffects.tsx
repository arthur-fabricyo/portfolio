"use client";

import { useEffect } from "react";

/**
 * Comportamentos globais, ligados por atributo no HTML do servidor:
 * - [data-reveal]: ganha a classe "is-in" ao entrar na tela (revelação em tinta);
 * - [data-spotlight]: recebe --mx/--my com a posição do cursor (brilho que segue);
 * - [data-magnetic]: é puxado de leve em direção ao cursor;
 * - section: ganha "is-in" ao entrar, o que dispara o corte na divisa;
 * - html[data-zone]: id da seção no meio da tela, que troca a paleta.
 */
export function MotionEffects() {
  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );
    reveals.forEach((el) => io.observe(el));
    document.querySelectorAll<HTMLElement>("main > section:not(#top)").forEach((el) => {
      el.dataset.slash = "";
      io.observe(el);
    });

    // Região: a seção que ocupa o meio da tela dá a paleta (html[data-zone]).
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let zoneRaf = 0;
    const syncZone = () => {
      const mid = window.innerHeight / 2;
      const current =
        sections.find((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= mid && r.bottom > mid;
        }) ?? sections[sections.length - 1];
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const zone =
        window.scrollY < 40 ? "top" : atBottom ? sections[sections.length - 1].id : current?.id ?? "top";
      if (document.documentElement.dataset.zone !== zone) {
        document.documentElement.dataset.zone = zone;
        window.dispatchEvent(new CustomEvent("zonechange", { detail: zone }));
      }
    };
    const onZoneScroll = () => {
      cancelAnimationFrame(zoneRaf);
      zoneRaf = requestAnimationFrame(syncZone);
    };
    syncZone();
    window.addEventListener("scroll", onZoneScroll, { passive: true });
    const stopZones = () => {
      cancelAnimationFrame(zoneRaf);
      window.removeEventListener("scroll", onZoneScroll);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine)
      return () => {
        io.disconnect();
        stopZones();
      };

    let raf = 0;
    let last: PointerEvent | null = null;
    const spots = () => document.querySelectorAll<HTMLElement>("[data-spotlight]");
    const update = () => {
      if (!last) return;
      const { clientX: x, clientY: y } = last;
      spots().forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${x - r.left}px`);
        el.style.setProperty("--my", `${y - r.top}px`);
      });
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const magnets = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const cleanups: (() => void)[] = [];
    magnets.forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`;
      };
      const leave = () => {
        el.style.transform = "";
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      io.disconnect();
      stopZones();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
