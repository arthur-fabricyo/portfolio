"use client";

import { useEffect, useRef } from "react";

/**
 * Fundo fixo em Canvas 2D: "almas" pálidas que flutuam pela página inteira e
 * se afastam do cursor, gotas de seiva azul que pulsam como um coração e
 * um clique abre um golpe em arco de luz pálida com faíscas. Pausa com a aba oculta; com movimento reduzido,
 * desenha um quadro parado.
 */

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  ember: boolean;
  /** Gota de seiva azul: maior, lenta, com pulso de batimento. */
  blood?: boolean;
};

/** Batimento duplo (tum-tum, pausa), de 0 a 1. */
function heartbeat(t: number, phase: number) {
  const x = ((t * 0.0011 + phase) % 1 + 1) % 1;
  const beat = (c: number) => Math.exp(-((x - c) ** 2) / 0.0018);
  return Math.min(1, beat(0.1) + 0.7 * beat(0.24));
}

/** Cor das almas em cada região (r, g, b) e quanto ela "escurece" no vazio. */
const ZONES: Record<string, { rgb: [number, number, number]; void: number }> = {
  top: { rgb: [200, 222, 255], void: 0 },
  sobre: { rgb: [196, 212, 242], void: 0 },
  stack: { rgb: [160, 240, 170], void: 0 },
  projetos: { rgb: [150, 215, 255], void: 0 },
  experiencia: { rgb: [245, 222, 150], void: 0 },
  formacao: { rgb: [255, 190, 236], void: 0 },
  contato: { rgb: [170, 150, 220], void: 1 },
};

function sprite(rgb: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.25, `rgba(${rgb},0.55)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

export function AbyssCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let soul = sprite("200,222,255");
    const shade = (() => {
      // Sombra do vazio: miolo preto com borda pálida.
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d")!;
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(0.45, "rgba(4,2,10,0.95)");
      grad.addColorStop(0.62, "rgba(200,190,235,0.35)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      return c;
    })();
    const color = { now: [...ZONES.top.rgb], to: [...ZONES.top.rgb], v: 0, vTo: 0 };
    const setZone = (zone: string) => {
      const z = ZONES[zone] ?? ZONES.top;
      color.to = [...z.rgb];
      color.vTo = z.void;
    };
    const onZone = (e: Event) => setZone((e as CustomEvent<string>).detail);
    setZone(document.documentElement.dataset.zone ?? "top");
    const ember = sprite("190,215,255");
    const blood = sprite("70,180,255");

    let w = 0;
    let h = 0;
    let motes: Mote[] = [];
    const pointer = { x: -9999, y: -9999 };
    type Slash = { x: number; y: number; a: number; len: number; life: number; dir: number };
    const slashes: Slash[] = [];
    type Spark = { x: number; y: number; vx: number; vy: number; life: number };
    const sparks: Spark[] = [];
    let raf = 0;
    let running = true;

    const spawn = (ember: boolean, anywhere: boolean): Mote => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 20,
      r: ember ? 2 + Math.random() * 3 : 3 + Math.random() * 7,
      vx: (Math.random() - 0.5) * 0.15,
      vy: ember ? -(0.6 + Math.random() * 1.1) : -(0.08 + Math.random() * 0.3),
      phase: Math.random() * Math.PI * 2,
      ember,
    });

    const spawnBlood = (anywhere: boolean): Mote => ({
      ...spawn(false, anywhere),
      r: 6 + Math.random() * 6,
      vy: -(0.05 + Math.random() * 0.12),
      blood: true,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const souls = Math.min(70, Math.round((w * h) / 22000));
      const embers = 0;
      motes = [
        ...Array.from({ length: souls }, () => spawn(false, true)),
        ...Array.from({ length: embers }, () => spawn(true, true)),
        ...Array.from({ length: Math.min(14, Math.round((w * h) / 70000)) }, () => spawnBlood(true)),
      ];
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      // Aproxima a cor das almas da cor da região, quadro a quadro.
      let moved = false;
      for (let k = 0; k < 3; k++) {
        const d = color.to[k] - color.now[k];
        if (Math.abs(d) > 0.5) {
          color.now[k] += d * (reduce ? 1 : 0.04);
          moved = true;
        }
      }
      if (moved) soul = sprite(color.now.map(Math.round).join(","));
      color.v += (color.vTo - color.v) * (reduce ? 1 : 0.04);
      // As brasas pertencem ao topo: somem conforme a página desce.
      const emberAlpha = Math.max(0, 1 - window.scrollY / (h * 1.1));
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reduce) {
          const dx = m.x - pointer.x;
          const dy = m.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 140 * 140 && d2 > 1) {
            const f = (1 - Math.sqrt(d2) / 140) * 0.9;
            m.vx += (dx / Math.sqrt(d2)) * f * 0.12;
            m.vy += (dy / Math.sqrt(d2)) * f * 0.12;
          }
          m.vx *= 0.97;
          m.x += m.vx + Math.sin(t * 0.0006 + m.phase) * (m.ember ? 0.5 : 0.25);
          m.y += m.vy;
          const base = m.ember
            ? -(0.6 + (m.r / 5) * 0.8)
            : m.blood
              ? -(0.05 + m.r * 0.008)
              : -(0.08 + m.r * 0.03);
          m.vy += (base - m.vy) * 0.02;
          if (m.y < -30 || m.x < -40 || m.x > w + 40) motes[i] = m.blood ? spawnBlood(false) : spawn(m.ember, false);
        }

        if (m.blood) {
          if (color.v > 0.98) continue;
          const beat = reduce ? 0.4 : heartbeat(t, m.phase);
          ctx.globalAlpha = 0.35 + beat * 0.55;
          const s = m.r * (2 + beat * 0.6);
          ctx.drawImage(blood, m.x - s, m.y - s, s * 2, s * 2);
          ctx.globalAlpha = 0.5 + beat * 0.5;
          const c = m.r * 0.55;
          ctx.drawImage(soul, m.x - c, m.y - c, c * 2, c * 2);
          continue;
        }
        const flicker = 0.55 + 0.45 * Math.sin(t * (m.ember ? 0.008 : 0.0015) + m.phase);
        const a = m.ember ? flicker * emberAlpha * 0.9 : flicker * 0.45;
        if (a <= 0.01) continue;
        const s = m.r * 2;
        if (!m.ember && color.v > 0.02) {
          // No vazio, parte das almas vira sombra: desenho normal por cima.
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = color.v * (0.6 + flicker * 0.4);
          const z = s * 1.6;
          ctx.drawImage(shade, m.x - z, m.y - z, z * 2, z * 2);
          ctx.globalCompositeOperation = "lighter";
        }
        ctx.globalAlpha = a * (1 - color.v * 0.6);
        ctx.drawImage(m.ember ? ember : soul, m.x - s, m.y - s, s * 2, s * 2);
      }

      // Golpes: a lâmina cresce rápido e o rastro some devagar.
      for (let i = slashes.length - 1; i >= 0; i--) {
        const c = slashes[i];
        c.life -= 0.028;
        if (c.life <= 0) {
          slashes.splice(i, 1);
          continue;
        }
        // Golpe do ferrão como na folha de golpes (Jab/Fair): lua crescente
        // cheia e fina (~20% do raio), cauda longa e fina no começo e ponta
        // curta no fim. Não tem buraco no meio, então nunca vira anel. Cresce
        // varrendo de uma ponta à outra e depois some devagar.
        const sweepT = Math.min(1, (1 - c.life) * 4.5);
        const ease = 1 - Math.pow(1 - sweepT, 3);
        const R = c.len * 0.27;
        const span = 3.0;
        const W = R * 0.3 * (0.65 + 0.35 * c.life);
        const p = 1.25;
        const q = 0.8;
        const peak = Math.pow(p / (p + q), p) * Math.pow(q / (p + q), q);
        // Centro atrás do clique, para o meio da lâmina passar pelo cursor.
        const ox = c.x - Math.cos(c.a) * (R * 0.72);
        const oy = c.y - Math.sin(c.a) * (R * 0.72);
        const steps = 48;
        const outer: [number, number][] = [];
        const inner: [number, number][] = [];
        for (let k = 0; k <= steps; k++) {
          const u = k / steps;
          const th = c.a + c.dir * (-span / 2 + span * u * ease);
          const w = (W * Math.pow(u, p) * Math.pow(1 - u, q)) / peak;
          const cx = Math.cos(th);
          const cy = Math.sin(th);
          outer.push([ox + R * cx, oy + R * cy]);
          inner.push([ox + (R - w) * cx, oy + (R - w) * cy]);
        }
        ctx.globalAlpha = Math.min(1, c.life * 1.4);
        ctx.shadowColor = "rgba(150,190,255,0.9)";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "rgba(245,248,255,0.95)";
        ctx.beginPath();
        outer.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        for (let k = inner.length - 1; k >= 0; k--) ctx.lineTo(inner[k][0], inner[k][1]);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= 0.03;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.97;
        ctx.globalAlpha = p.life;
        const s = 2 + p.life * 4;
        ctx.drawImage(ember, p.x - s, p.y - s, s * 2, s * 2);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (t: number) => {
      draw(t);
      if (running) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onDown = (e: PointerEvent) => {
      // Cliques em links e botões continuam normais; o corte é só decoração.
      const a = (Math.random() - 0.5) * 0.9 - Math.PI / 2 + (Math.random() < 0.5 ? 0 : Math.PI / 2);
      slashes.push({ x: e.clientX, y: e.clientY, a, len: 180 + Math.random() * 120, life: 1, dir: Math.random() < 0.5 ? 1 : -1 });
      for (let i = 0; i < 14; i++) {
        const dir = a + (Math.random() < 0.5 ? Math.PI / 2 : -Math.PI / 2) + (Math.random() - 0.5) * 1.4;
        const v = 2 + Math.random() * 5;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(dir) * v, vy: Math.sin(dir) * v - 1.5, life: 1 });
      }
      if (slashes.length > 6) slashes.shift();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      running = !document.hidden && !reduce;
      if (running) raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (reduce) {
      draw(0);
      const redraw = (e: Event) => {
        onZone(e);
        draw(0);
      };
      window.addEventListener("zonechange", redraw);
      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("zonechange", redraw);
      };
    }
    window.addEventListener("zonechange", onZone);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("zonechange", onZone);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
