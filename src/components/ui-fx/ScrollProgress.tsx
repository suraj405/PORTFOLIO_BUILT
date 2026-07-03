import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left"
      style={{
        scaleX: x,
        background: "linear-gradient(90deg,#22d3ee,#38bdf8,#8b5cf6,#ec4899)",
        boxShadow: "0 0 12px rgba(34,211,238,0.7)",
      }}
    />
  );
}
