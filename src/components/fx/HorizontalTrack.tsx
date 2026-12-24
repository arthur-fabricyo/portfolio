"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  header: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
};

const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Em telas largas, a seção fica presa enquanto a rolagem vertical move os
 * cartões na horizontal. Em telas estreitas ou com movimento reduzido, vira
 * uma grade comum.
 */
export function HorizontalTrack({ header, footer, children }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);

  // Liga e desliga o modo fixado conforme a largura e a preferência de movimento.
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Mede o quanto a faixa passa da tela e move a faixa conforme a rolagem.
  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!pinned || !o || !t) {
      if (t) t.style.transform = "";
      return;
    }
    let dist = 0;
    let raf = 0;
    const update = () => {
      const rect = o.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      t.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
      o.style.setProperty("--progress", String(p));
    };
    const measure = () => {
      dist = Math.max(0, t.scrollWidth - window.innerWidth);
      setDistance(dist);
      update();
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pinned]);

  return (
    <div
      ref={outer}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16"
            : ""
        }
      >
        <div className="mx-auto w-full max-w-6xl px-6">{header}</div>
        <div
          ref={track}
          className={
            pinned
              ? "flex w-max gap-5 px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] will-change-transform"
              : "mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-2 lg:grid-cols-3"
          }
        >
          {Children.map(children, (child) => (
            <div className={pinned ? "w-[380px] shrink-0" : ""}>{child}</div>
          ))}
        </div>
        {pinned && (
          <div className="mx-auto mt-8 w-full max-w-6xl px-6">
            <div className="h-px w-full bg-line">
              <div
                className="h-px origin-left bg-gradient-to-r from-accent to-accent-2"
                style={{ transform: "scaleX(var(--progress, 0))" }}
              />
            </div>
          </div>
        )}
        {footer && <div className="mx-auto w-full max-w-6xl px-6">{footer}</div>}
      </div>
    </div>
  );
}
