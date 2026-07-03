import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, Briefcase, ExternalLink, Github as GhIcon, Layers } from "lucide-react";
import proj1 from "@/assets/project1.jpg";
import proj2 from "@/assets/project2.png";
import proj3 from "@/assets/project3.png";
import proj4 from "@/assets/project4.png";
import { MagneticButton } from "@/components/ui-fx/MagneticButton";

export const Route = createFileRoute("/description")({
  head: () => ({
    meta: [
      { title: "Skills, Experience & Projects — Suraj R" },
      { name: "description", content: "Skills, professional experience and selected projects by Suraj R — Full-Stack React and Blockchain Developer." },
      { property: "og:title", content: "Skills, Experience & Projects — Suraj R" },
      { property: "og:description", content: "Explore the tech stack, timeline, and shipped work." },
    ],
  }),
  component: Description,
});

const skills = [
  { name: "React.js", level: 95 },
  { name: "Vite", level: 90 },
  { name: "HTML5 / CSS3", level: 95 },
  { name: "TypeScript", level: 85 },
  { name: "JavaScript", level: 90 },
  { name: "Core Java", level: 85 },
  { name: "Python", level: 80 },
  { name: "C", level: 75 },
  { name: "Node.js", level: 85 },
  { name: "PHP", level: 80 },
  { name: "Solidity", level: 80 },
  { name: "Hardhat", level: 75 },
  { name: "ethers.js", level: 80 },
  { name: "MySQL", level: 85 },
  { name: "Git / GitHub", level: 90 },
  { name: "VS Code", level: 98 },
  { name: "Hostinger", level: 80 },
];

const experience = [
  {
    company: "Asture",
    role: "Web Developer Intern",
    duration: "Jun 2026 – Jul 2026",
    points: [
      "Developed a 3D-printed products e-commerce platform using React, HTML, CSS and Hostinger.",
      "Built a professional portfolio website.",
      "Collaborated on client web projects and improved responsiveness."
    ],
  },
  {
    company: "Cresta Core Pvt. Ltd.",
    role: "Software Developer Intern",
    duration: "Dec 2025 – Jan 2026",
    points: [
      "Developed and deployed responsive websites using Hostinger.",
      "Customized websites and supported testing and deployment.",
      "Designed marketing creatives."
    ],
  },
];

const projects = [
  {
    title: "Blockchain Sentinel",
    img: proj1,
    desc: "Cyber fraud investigation platform with device fingerprinting, biometrics, and Ethereum smart contract evidence storage.",
    stack: ["Solidity", "Hardhat", "Node.js", "PHP", "MySQL", "ethers.js"],
    live: "#",
    code: "https://github.com/suraj405/cyber-saga",
  },
  {
    title: "NEXUS AI Workout Assistant",
    img: proj2,
    desc: "AI workout coach with real-time pose tracking (MediaPipe), automated repetition counting, and voice feedback (Gemini API).",
    stack: ["React", "TS", "MediaPipe", "Gemini API", "Web Speech"],
    live: "https://suraj405.github.io/NEXUS_COACH/",
    code: "https://github.com/suraj405/NEXUS_COACH",
  },
  {
    title: "Blood Donation Portal",
    img: proj3,
    desc: "Responsive platform optimized for blood group search, donor registrations, and active request tracking.",
    stack: ["React.js", "Vite", "HTML5", "CSS3"],
    live: "https://tiny-marigold-66755c.netlify.app/",
    code: "https://github.com/suraj405/BLOOD-REPO",
  },
  {
    title: "Voice of Governance",
    img: proj4,
    desc: "Civic grievance platform allowing citizens to file complaints, track issues, and view categories.",
    stack: ["React.js", "Vite", "Tailwind CSS"],
    live: "https://69d8a5497d5e5069500d5ecc--dulcet-sherbet-6d9c13.netlify.app/",
    code: "https://github.com/suraj405/voice-of-governance",
  },
];

function Description() {
  const parRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: parRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <div className="relative mx-auto w-[min(96%,1280px)] px-4">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="glass mx-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-slate-300">
          <Layers size={12} /> System · Modules
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl md:text-6xl">
          The <span className="text-gradient">stack</span>, the story, the ships.
        </h1>
        <p className="mt-4 text-slate-400">
          A living index of what I use, where I've been, and what I've built.
        </p>
      </motion.div>

      {/* Skills */}
      <section ref={parRef} className="mt-20">
        <SectionTitle icon={<Sparkle />} label="01 · Skills" title="Tools I ship with" />
        <motion.div style={{ y }} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 6) * 0.05, duration: 0.6 }}
              className="glass group relative overflow-hidden rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1"
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const r = el.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
                el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
              }}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
            >
              <div className="flex items-baseline justify-between">
                <div className="font-display text-lg font-semibold text-white">{s.name}</div>
                <div className="font-mono text-xs text-cyan" style={{ color: "#22d3ee" }}>{s.level}%</div>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg,#22d3ee,#8b5cf6,#ec4899)", boxShadow: "0 0 12px rgba(34,211,238,0.6)" }}
                />
              </div>
              <div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(139,92,246,0.15))" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Experience */}
      <section className="mt-28">
        <SectionTitle icon={<Briefcase size={14} />} label="02 · Experience" title="A timeline in motion" />
        <div className="relative mt-10 grid gap-6 md:grid-cols-[220px_1fr]">
          <div className="hidden md:block" />
          <div className="relative">
            <div className="absolute left-0 top-0 h-full w-px" style={{ background: "linear-gradient(180deg,#22d3ee,#8b5cf6,#ec4899)" }} />
            <div className="space-y-8 pl-8">
              {experience.map((e, i) => (
                <motion.div
                  key={e.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="glass relative rounded-2xl p-6"
                >
                  <span className="absolute -left-[38px] top-6 h-3 w-3 rounded-full" style={{ background: "#22d3ee", boxShadow: "0 0 14px #22d3ee" }} />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div className="font-display text-xl font-semibold text-white">{e.role}</div>
                      <div className="text-sm text-slate-400">{e.company}</div>
                    </div>
                    <div className="glass rounded-full px-3 py-1 text-xs font-mono uppercase tracking-widest text-slate-300">{e.duration}</div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 rounded-full" style={{ background: "#8b5cf6" }} />{p}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <MagneticButton variant="violet"><Award size={16} /> View Certificates</MagneticButton>
        </div>
      </section>

      {/* Projects */}
      <section className="mt-28">
        <SectionTitle icon={<Layers size={14} />} label="03 · Projects" title="Selected work, in the wild" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="glass group relative overflow-hidden rounded-3xl"
            >
              <a
                href={p.live}
                target={p.live.startsWith("http") ? "_blank" : undefined}
                rel={p.live.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent" />
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(135deg, rgba(34,211,238,0.2), rgba(139,92,246,0.2))" }} />
                </div>
              </a>
              <div className="p-5">
                <a
                  href={p.live}
                  target={p.live.startsWith("http") ? "_blank" : undefined}
                  rel={p.live.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block"
                >
                  <h3 className="font-display text-lg font-semibold text-white transition-colors hover:text-cyan">{p.title}</h3>
                </a>
                <p className="mt-2 line-clamp-2 text-sm text-slate-400">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-cyan" style={{ background: "rgba(34,211,238,0.1)", color: "#22d3ee" }}>{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={p.live} className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-cyan"><ExternalLink size={12} /> Live</a>
                  <a href={p.code} className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-cyan"><GhIcon size={12} /> Code</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Sparkle() {
  return <span className="inline-block h-3 w-3 rotate-45" style={{ background: "linear-gradient(135deg,#22d3ee,#8b5cf6)" }} />;
}

function SectionTitle({ icon, label, title }: { icon: React.ReactNode; label: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-slate-300">
          {icon} {label}
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      </div>
      <div className="hidden h-px flex-1 md:block" style={{ background: "linear-gradient(90deg, transparent, rgba(34,211,238,0.5), transparent)" }} />
    </div>
  );
}
