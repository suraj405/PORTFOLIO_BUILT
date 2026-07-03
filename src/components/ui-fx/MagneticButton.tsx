import { forwardRef, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "cyan" | "ghost" | "violet";
  as?: "a";
  href?: string;
}

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { children, variant = "cyan", className = "", as, href, ...rest },
  _ref,
) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = wrap.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    if (inner.current) inner.current.style.transform = `translate(${x * 0.1}px, ${y * 0.15}px)`;
  };
  const onLeave = () => {
    if (wrap.current) wrap.current.style.transform = "";
    if (inner.current) inner.current.style.transform = "";
  };

  const styles =
    variant === "cyan"
      ? "mag-btn mag-btn-cyan"
      : variant === "violet"
      ? "mag-btn text-white"
      : "mag-btn mag-btn-ghost";

  const violetStyle =
    variant === "violet"
      ? { background: "linear-gradient(135deg,#8b5cf6,#ec4899)", boxShadow: "0 10px 30px -10px rgba(139,92,246,0.6)" }
      : undefined;

  const content = (
    <span ref={inner} className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300">
      {children}
    </span>
  );

  const shared = `relative inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide ${styles} ${className}`;

  return (
    <div
      ref={wrap}
      className="inline-block transition-transform duration-300 will-change-transform"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {as === "a" ? (
        <a href={href} className={shared} style={violetStyle}>
          {content}
        </a>
      ) : (
        <button className={shared} style={violetStyle} {...rest}>
          {content}
        </button>
      )}
    </div>
  );
});
