import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let rx = x, ry = y;
    let raf = 0;

    const onMove = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const onDown = () => ring.current?.classList.add("scale-75");
    const onUp = () => ring.current?.classList.remove("scale-75");
    const onOverInteractive = () => ring.current?.classList.add("scale-150", "opacity-100");
    const onOutInteractive = () => ring.current?.classList.remove("scale-150", "opacity-100");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    document.querySelectorAll("a, button, [role='button'], input, textarea").forEach((el) => {
      el.addEventListener("mouseenter", onOverInteractive);
      el.addEventListener("mouseleave", onOutInteractive);
    });

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-cyan mix-blend-difference"
        style={{ background: "#22d3ee", boxShadow: "0 0 12px #22d3ee" }}
      />
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-9 w-9 rounded-full border border-cyan/60 opacity-70 transition-[transform,opacity] duration-200"
        style={{ borderColor: "rgba(34,211,238,0.6)" }}
      />
    </>
  );
}
