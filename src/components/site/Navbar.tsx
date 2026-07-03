import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/description", label: "Description" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[min(96%,1200px)] -translate-x-1/2">
      <nav className="glass flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <Link to="/" className="group flex items-center gap-2">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "linear-gradient(135deg,#22d3ee,#8b5cf6)" }}>
            <span className="absolute inset-0 animate-ping rounded-full opacity-40" style={{ background: "linear-gradient(135deg,#22d3ee,#8b5cf6)" }} />
            <span className="relative font-display text-sm font-bold text-[#0b1020]">A</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Ananth<span className="text-gradient">an</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="group relative rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:text-white"
                >
                  <span className="relative z-10">{l.label}</span>
                  {active && (
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{ background: "rgba(34,211,238,0.12)", boxShadow: "inset 0 0 0 1px rgba(34,211,238,0.4)" }}
                    />
                  )}
                  <span
                    className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    style={{ background: "linear-gradient(90deg,#22d3ee,#8b5cf6)" }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href="mailto:hello@ananthan.dev"
          className="hidden rounded-full px-4 py-2 text-sm font-semibold text-[#0b1020] md:inline-flex mag-btn-cyan"
        >
          Hire Me
        </a>

        <button
          className="md:hidden rounded-full p-2 text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="glass mt-2 rounded-2xl p-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2 text-sm text-slate-200 hover:bg-white/5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
