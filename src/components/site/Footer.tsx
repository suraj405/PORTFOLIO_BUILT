import { Link } from "@tanstack/react-router";
import { ArrowUp, Github, Linkedin, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mx-auto mt-24 w-[min(96%,1200px)] pb-8">
      <div className="glass-strong flex flex-col gap-8 rounded-3xl p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display text-2xl font-semibold">
            Let's build the <span className="text-gradient">future</span>.
          </div>
          <p className="mt-2 text-sm text-slate-400">
            © {new Date().getFullYear()} Suraj R · Crafted with React, Three.js & GSAP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav className="flex gap-4 text-sm text-slate-300">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/description" className="hover:text-white">Work</Link>
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </nav>

          <div className="flex items-center gap-2">
            <a href="https://github.com/suraj405?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass rounded-full p-2.5 text-white transition hover:neon-cyan"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/suraj-r-b121332a0/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass rounded-full p-2.5 text-white transition hover:neon-cyan"><Linkedin size={16} /></a>
            <a href="https://www.instagram.com/stephensuraj_007/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="glass rounded-full p-2.5 text-white transition hover:neon-pink"><Instagram size={16} /></a>
            <a href="mailto:stephensuraj004774@gmail.com" aria-label="Email" className="glass rounded-full p-2.5 text-white transition hover:neon-cyan"><Mail size={16} /></a>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white hover:neon-violet"
          >
            <ArrowUp size={14} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
