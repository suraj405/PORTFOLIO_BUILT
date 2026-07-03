import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send, Globe, Instagram } from "lucide-react";
import { MagneticButton } from "@/components/ui-fx/MagneticButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Suraj R" },
      { name: "description", content: "Get in touch with Suraj R for full-stack, frontend, or blockchain roles." },
      { property: "og:title", content: "Contact — Suraj R" },
      { property: "og:description", content: "Let's build something amazing together." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [status, setStatus] = useState<null | "sending" | "sent">(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <div className="relative mx-auto w-[min(96%,1280px)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
        className="mx-auto max-w-4xl text-center"
      >
        <div className="glass mx-auto inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-slate-300">
          <span className="h-2 w-2 rounded-full" style={{ background: "#22d3ee", boxShadow: "0 0 10px #22d3ee" }} /> Signal open
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          Let's <span className="text-gradient">Build Something</span>
          <br />Amazing Together
        </h1>
        <p className="mt-4 text-slate-400">
          Have a project, an idea, or an opening? Drop a signal — I usually reply within 24 hours.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        {/* Form */}
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-40 blur-3xl" style={{ background: "radial-gradient(closest-side, #22d3ee, transparent)" }} />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ background: "radial-gradient(closest-side, #8b5cf6, transparent)" }} />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <div className="sm:col-span-2">
              <Field label="Subject" name="subject" />
            </div>
            <div className="sm:col-span-2">
              <Field label="Message" name="message" required textarea />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-xs text-slate-500">By sending, you agree to a friendly, prompt reply.</p>
            <MagneticButton variant="cyan" type="submit">
              {status === "sent" ? "Sent ✓" : status === "sending" ? "Sending…" : (<><Send size={16}/> Send Message</>)}
            </MagneticButton>
          </div>
        </motion.form>

        {/* Info */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="font-display text-lg font-semibold text-white">Direct channels</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <InfoLine icon={<Mail size={14}/>} label="stephensuraj004774@gmail.com" href="mailto:stephensuraj004774@gmail.com" />
              <InfoLine icon={<Phone size={14}/>} label="+91-8838505775" href="tel:+918838505775" />
              <InfoLine icon={<Globe size={14}/>} label="github.com/suraj405" href="https://github.com/suraj405?tab=repositories" />
              <InfoLine icon={<MapPin size={14}/>} label="Erode, Tamil Nadu, India · Remote" />
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="font-display text-lg font-semibold text-white">Find me on</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                { icon: <Github size={16}/>, label: "GitHub", href: "https://github.com/suraj405?tab=repositories" },
                { icon: <Linkedin size={16}/>, label: "LinkedIn", href: "https://www.linkedin.com/in/suraj-r-b121332a0/" },
                { icon: <Instagram size={16}/>, label: "Instagram", href: "https://www.instagram.com/stephensuraj_007/" },
                { icon: <Mail size={16}/>, label: "Email", href: "mailto:stephensuraj004774@gmail.com" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="glass group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white transition hover:neon-cyan"
                >
                  <span className="transition-transform group-hover:-translate-y-0.5">{s.icon}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Interactive map / world */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
            className="glass relative aspect-video overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute inset-0" style={{
              background:
                "radial-gradient(1px 1px at 20% 30%, #22d3ee 50%, transparent), radial-gradient(1px 1px at 60% 50%, #8b5cf6 50%, transparent), radial-gradient(1px 1px at 80% 20%, #ec4899 50%, transparent), radial-gradient(1px 1px at 30% 70%, #38bdf8 50%, transparent), radial-gradient(1px 1px at 75% 75%, #22d3ee 50%, transparent)",
              backgroundSize: "40px 40px",
              opacity: 0.5,
            }} />
            <svg viewBox="0 0 400 200" className="relative h-full w-full">
              <defs>
                <linearGradient id="line" x1="0" x2="1">
                  <stop offset="0" stopColor="#22d3ee" />
                  <stop offset="1" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <circle cx="120" cy="120" r="4" fill="#22d3ee">
                <animate attributeName="r" values="4;9;4" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="280" cy="70" r="4" fill="#ec4899">
                <animate attributeName="r" values="4;9;4" dur="2s" begin="1s" repeatCount="indefinite" />
              </circle>
              <path d="M120,120 Q200,-20 280,70" stroke="url(#line)" strokeWidth="1.5" fill="none" strokeDasharray="4 4">
                <animate attributeName="stroke-dashoffset" values="0;-16" dur="1s" repeatCount="indefinite" />
              </path>
              <text x="128" y="140" fill="#cbd5e1" fontSize="10" fontFamily="monospace">CHENNAI</text>
              <text x="238" y="60" fill="#cbd5e1" fontSize="10" fontFamily="monospace">YOUR CITY</text>
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required, textarea }: { label: string; name: string; type?: string; required?: boolean; textarea?: boolean }) {
  const [val, setVal] = useState("");
  const focused = val.length > 0;
  return (
    <label className="group relative block">
      <span
        className={`pointer-events-none absolute left-4 z-10 origin-left font-mono text-xs uppercase tracking-widest transition-all duration-300 ${focused ? "top-2 scale-90 text-cyan" : "top-1/2 -translate-y-1/2 text-slate-500"}`}
        style={focused ? { color: "#22d3ee" } : undefined}
      >
        {label}{required && " *"}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          rows={5}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="peer w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 pb-3 pt-8 text-sm text-white outline-none transition focus:border-cyan/50 focus:bg-white/10"
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="peer w-full rounded-2xl border border-white/10 bg-white/5 px-4 pb-3 pt-8 text-sm text-white outline-none transition focus:border-cyan/50 focus:bg-white/10"
        />
      )}
      <span
        className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 peer-focus:scale-x-100"
        style={{ background: "linear-gradient(90deg,#22d3ee,#8b5cf6,#ec4899)" }}
      />
    </label>
  );
}

function InfoLine({ icon, label, href }: { icon: React.ReactNode; label: string; href?: string }) {
  const inner = (
    <span className="flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "rgba(34,211,238,0.1)", color: "#22d3ee" }}>{icon}</span>
      <span>{label}</span>
    </span>
  );
  return <li>{href ? <a href={href} className="hover:text-white">{inner}</a> : inner}</li>;
}
