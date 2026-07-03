import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Compass, Rocket, Target, Trophy } from "lucide-react";
import fullbody from "@/assets/fullbody.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Suraj R" },
      { name: "description", content: "About Suraj R: journey, strengths, achievements and goals as a software developer." },
      { property: "og:title", content: "About — Suraj R" },
      { property: "og:description", content: "The story, values and goals behind the work." },
    ],
  }),
  component: About,
});

const blocks = [
  { icon: <Compass size={16} />, title: "Journey", body: "Integrated M.Tech in Computer Science Engineering student (2023–2028). Eager to design and implement innovative solutions at the intersection of web tech, Core CS, and blockchain." },
  { icon: <Target size={16} />, title: "Career Objective", body: "To build clean, secure, and highly functional full-stack platforms and decentralized web systems that solve real-world problems." },
  { icon: <Trophy size={16} />, title: "Strengths", body: "React.js, Node.js, PHP, Solidity, smart contracts, OOP, DSA, database design, and responsive design." },
  { icon: <Rocket size={16} />, title: "Goals", body: "Develop impactful decentralized technologies, build highly optimized web systems, and contribute to open-source communities." },
];

function About() {
  return (
    <div className="relative mx-auto w-[min(96%,1280px)] px-4">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        {/* LEFT */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-slate-300"
          >
            About the operator
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl"
          >
            Engineer by day.
            <br />
            <span className="text-gradient">Designer by instinct.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-xl text-slate-300"
          >
            I'm Suraj R — a software developer focused on building secure blockchain applications, intelligent AI integrations, and responsive frontend systems. I enjoy translating complex business logic and smart contracts into clean code and interactive interfaces.
          </motion.p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {blocks.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="glass rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 text-cyan" style={{ color: "#22d3ee" }}>
                  {b.icon}
                  <span className="font-display text-sm font-semibold uppercase tracking-widest">{b.title}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{b.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Achievements marquee */}
          <div className="mt-10 overflow-hidden">
            <div className="marquee-track flex w-max gap-6 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-slate-400">
              {[..."Intelina Hackathon Finalist · Code O Clock Finalist · CIT Paper Presenter · K. Ramakrishnan Eng College Presenter · ".repeat(4)]}
            </div>
          </div>
        </div>

        {/* RIGHT — full body holo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="relative aspect-[3/4]">
            {/* rotating frame */}
            <div className="ring-orbit absolute -inset-4 rounded-[36px] border" style={{ borderColor: "rgba(34,211,238,0.3)" }} />
            <div className="ring-orbit-slow absolute -inset-8 rounded-[42px] border border-dashed" style={{ borderColor: "rgba(139,92,246,0.35)" }} />

            {/* particles */}
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute h-2 w-2 rounded-full float-y"
                style={{
                  top: `${(i * 37) % 90 + 5}%`,
                  left: `${(i * 53) % 90 + 5}%`,
                  background: i % 2 ? "#22d3ee" : "#ec4899",
                  boxShadow: `0 0 12px ${i % 2 ? "#22d3ee" : "#ec4899"}`,
                  animationDelay: `${i * 0.4}s`,
                }}
              />
            ))}

            <div className="float-y relative h-full w-full overflow-hidden rounded-[28px] neon-violet">
              <img src={fullbody} alt="Suraj R full body" width={520} height={693} loading="lazy" className="h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="scan-line absolute inset-x-0 h-24" style={{ background: "linear-gradient(180deg, transparent, rgba(139,92,246,0.35), transparent)" }} />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-[28px]" style={{ boxShadow: "inset 0 0 0 2px rgba(139,92,246,0.35), inset 0 0 80px rgba(34,211,238,0.2)" }} />
              {/* HUD corners */}
              {[
                "top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3",
              ].map((pos, i) => (
                <div key={i} className={`absolute ${pos} h-6 w-6 border-cyan`} style={{ borderColor: "#22d3ee", borderTop: pos.includes("top") ? "2px solid" : "none", borderBottom: pos.includes("bottom") ? "2px solid" : "none", borderLeft: pos.includes("left") ? "2px solid" : "none", borderRight: pos.includes("right") ? "2px solid" : "none" }} />
              ))}
            </div>

            <div className="glass absolute -left-2 top-10 rounded-xl px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest" style={{ color: "#22d3ee" }}>UNIT · SURAJ R v3</div>
            <div className="glass absolute -right-2 bottom-16 rounded-xl px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest" style={{ color: "#ec4899" }}>STATUS · BUILDING</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
