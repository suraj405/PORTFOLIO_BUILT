import { useEffect, useRef } from "react";

/** Animated particle + neural-net canvas background. Low overhead, 60fps friendly. */
export function AmbientBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    const colors = ["#22d3ee", "#38bdf8", "#8b5cf6", "#ec4899"];
    let pts: P[] = [];

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((w * h) / 22000);
      pts = new Array(count).fill(0).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.4,
        c: colors[Math.floor(Math.random() * colors.length)],
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    let mx = w / 2, my = h / 2;
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      // links
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        // mouse parallax attract
        const dxm = mx - a.x, dym = my - a.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 160) {
          a.vx += (dxm / dm) * 0.002;
          a.vy += (dym / dm) * 0.002;
        }
        a.vx = Math.max(-0.6, Math.min(0.6, a.vx));
        a.vy = Math.max(-0.6, Math.min(0.6, a.vy));

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 130) {
            const alpha = (1 - d / 130) * 0.28;
            ctx.strokeStyle = `rgba(56,189,248,${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = a.c;
        ctx.shadowColor = a.c;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {/* light rays */}
      <div className="absolute -top-40 left-1/4 h-[60vh] w-[20vw] rotate-12 bg-gradient-to-b from-cyan/20 to-transparent blur-3xl" style={{ background: "linear-gradient(180deg, rgba(34,211,238,0.15), transparent)" }} />
      <div className="absolute top-1/3 right-1/4 h-[50vh] w-[18vw] -rotate-12 blur-3xl" style={{ background: "linear-gradient(180deg, rgba(139,92,246,0.18), transparent)" }} />
    </div>
  );
}
