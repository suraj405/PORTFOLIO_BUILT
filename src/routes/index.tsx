import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import profile from "@/assets/profile.png";
import { MagneticButton } from "@/components/ui-fx/MagneticButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Suraj — Software Developer" },
      { name: "description", content: "Hi, I'm Suraj. A React & software developer building immersive, AI-inspired web experiences." },
      { property: "og:title", content: "Suraj — Software Developer" },
      { property: "og:description", content: "React developer crafting futuristic, AI-inspired interfaces." },
    ],
  }),
  component: Home,
});

const roles = ["Software Developer", "Frontend Developer", "React Developer"];

function Home() {
  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-8rem)] w-[min(96%,1280px)] flex-col items-center gap-12 px-4 py-10 lg:flex-row lg:gap-16">
      {/* LEFT */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        className="flex-1"
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-slate-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" style={{ background: "#22d3ee" }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "#22d3ee" }} />
          </span>
          Available for freelance & full-time
        </motion.div>

        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Hi, I'm{" "}
          <span className="relative inline-block">
            <span className="text-gradient animated-gradient" style={{ backgroundSize: "200% 200%" }}>Suraj</span>
            <motion.span
              aria-hidden
              className="absolute -bottom-1 left-0 h-1 w-full rounded-full"
              style={{ background: "linear-gradient(90deg,#22d3ee,#8b5cf6,#ec4899)" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </span>
        </h1>

        {/* rotating role */}
        <div className="mt-5 h-10 overflow-hidden font-mono text-lg text-slate-300 sm:text-xl">
          <motion.ul
            animate={{ y: [0, -40, -80, -120, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", times: [0, 0.24, 0.48, 0.72, 1] }}
            className="space-y-2"
          >
            {[...roles, roles[0]].map((r, i) => (
              <li key={i} className="flex items-center gap-2 text-slate-200">
                <Sparkles size={16} className="text-cyan" style={{ color: "#22d3ee" }} /> {r}
              </li>
            ))}
          </motion.ul>
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
          I build secure blockchain systems, intelligent AI applications, and responsive web experiences. Passionate about solving complex problems.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MagneticButton as="a" href="mailto:suraj004774@gmail.com" variant="cyan">
            <Mail size={16} /> Email Me
          </MagneticButton>
          <Link to="/description">
            <MagneticButton variant="violet">
              View Projects <ArrowRight size={16} />
            </MagneticButton>
          </Link>
          <MagneticButton as="a" href="https://docs.google.com/document/d/1IVJqA8SA2-P7KdOUVUI5howh5hiKUcEc/export?format=pdf" variant="ghost">
            <Download size={16} /> Resume
          </MagneticButton>
        </div>

        {/* Stats */}
        <div className="mt-12 grid max-w-lg grid-cols-3 gap-3">
          {[
            { k: "2", v: "Internships" },
            { k: "4", v: "Major Projects" },
            { k: "15+", v: "Tech Stack" },
          ].map((s) => (
            <div key={s.v} className="glass rounded-2xl p-4">
              <div className="font-display text-2xl font-bold text-gradient-cool">{s.k}</div>
              <div className="text-xs uppercase tracking-widest text-slate-400">{s.v}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT — holographic portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative flex flex-1 items-center justify-center"
      >
        <div className="relative aspect-square w-[min(90vw,520px)]">
          {/* orbit rings */}
          <div className="ring-orbit absolute inset-0 rounded-full border border-cyan/30" style={{ borderColor: "rgba(34,211,238,0.3)" }} />
          <div className="ring-orbit-slow absolute inset-4 rounded-full border border-dashed border-violet/40" style={{ borderColor: "rgba(139,92,246,0.4)" }} />
          <div className="ring-orbit absolute inset-10 rounded-full border border-pink/30" style={{ borderColor: "rgba(236,72,153,0.3)" }} />

          {/* orbit particles */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <div
              key={i}
              className="absolute inset-0 ring-orbit"
              style={{ animationDuration: `${18 + i * 3}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
            >
              <div
                className="absolute h-3 w-3 rounded-full"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: `rotate(${deg}deg) translate(${180 + (i % 3) * 20}px) rotate(-${deg}deg)`,
                  background: i % 2 ? "#22d3ee" : "#8b5cf6",
                  boxShadow: `0 0 16px ${i % 2 ? "#22d3ee" : "#8b5cf6"}`,
                }}
              />
            </div>
          ))}

          {/* holo glow */}
          <div className="pulse-glow absolute inset-16 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(34,211,238,0.35), transparent 70%)" }} />

          {/* image plate */}
          <div className="float-y absolute inset-16 overflow-hidden rounded-full neon-cyan">
            <img
              src={profile}
              alt="Suraj portrait"
              width={520}
              height={520}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            {/* Scan line overlay */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="scan-line absolute inset-x-0 h-24"
                style={{ background: "linear-gradient(180deg, transparent, rgba(34,211,238,0.35), transparent)" }}
              />
            </div>
            {/* HUD frame */}
            <div className="pointer-events-none absolute inset-0 rounded-full" style={{ boxShadow: "inset 0 0 0 2px rgba(34,211,238,0.35), inset 0 0 60px rgba(139,92,246,0.25)" }} />
          </div>

          {/* corner tags */}
          <div className="glass absolute -left-2 top-8 rounded-xl px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-cyan" style={{ color: "#22d3ee" }}>
            ID · 0x22D3EE
          </div>
          <div className="glass absolute -right-2 bottom-14 rounded-xl px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-pink" style={{ color: "#ec4899" }}>
            STATUS · ONLINE
          </div>
        </div>
      </motion.div>
    </section>
  );
}
