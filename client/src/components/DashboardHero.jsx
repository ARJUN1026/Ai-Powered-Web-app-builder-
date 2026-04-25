import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "../styles/dashboardHero.css";

// Sub-component: a scroll-driven 3D floating image
function Parallax3DImage({ src, alt, className }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-20, 10, -20]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 0.85]);

  return (
    <motion.div ref={ref} className={className} style={{ y, rotateX, rotateY, scale }}>
      <img src={src} alt={alt} />
    </motion.div>
  );
}

const TECH_CARDS = [
  { icon: "⚡", label: "Instant Generation", color: "#818cf8" },
  { icon: "🧠", label: "Gemini AI Core", color: "#c084fc" },
  { icon: "🎨", label: "Live Preview", color: "#34d399" },
  { icon: "📦", label: "Export Ready", color: "#f472b6" },
];

const STATS = [
  { value: "50ms", label: "Avg Response" },
  { value: "10k+", label: "Apps Created" },
  { value: "99%", label: "Uptime" },
  { value: "∞", label: "Possibilities" },
];

function FloatingCard({ card, index }) {
  return (
    <motion.div
      className="dash-hero-tech-card"
      style={{ "--card-color": card.color }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ scale: 1.08, rotateX: 8, rotateY: -5 }}
    >
      <span className="dash-hero-tech-icon">{card.icon}</span>
      <span className="dash-hero-tech-label">{card.label}</span>
    </motion.div>
  );
}

function DashboardHero({ onNewProject }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <motion.section className="dash-hero" ref={heroRef} style={{ y: heroY, opacity: heroOpacity }}>
      {/* Background glow orbs */}
      <div className="dash-hero-orb dash-hero-orb-1" />
      <div className="dash-hero-orb dash-hero-orb-2" />

      <div className="dash-hero-inner">
        {/* LEFT: Text Content */}
        <motion.div
          className="dash-hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.span
            className="dash-hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            ✦ AI-Powered Development
          </motion.span>

          <motion.h2
            className="dash-hero-headline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Turn ideas into<br />
            <span className="dash-hero-gradient-text">living applications</span>
          </motion.h2>

          <motion.p
            className="dash-hero-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          >
            Your AI synthesizer is ready. Describe, build, iterate — all in one unified workspace.
          </motion.p>

          <motion.div
            className="dash-hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <button className="dash-hero-cta" onClick={onNewProject}>
              ＋ Start a New Project
            </button>
            <span className="dash-hero-hint">or scroll to your projects ↓</span>
          </motion.div>

          {/* Floating tech pills */}
          <div className="dash-hero-cards">
            {TECH_CARDS.map((card, i) => (
              <FloatingCard key={i} card={card} index={i} />
            ))}
          </div>
        </motion.div>

        {/* RIGHT: 3D Scroll Images */}
        <div className="dash-hero-visuals">
          <Parallax3DImage
            src="/3d_cube.png"
            alt="3D Cube"
            className="dash-hero-img dash-hero-img-cube"
          />
          <Parallax3DImage
            src="/3d_sphere.png"
            alt="3D Sphere"
            className="dash-hero-img dash-hero-img-sphere"
          />
          {/* Decorative ring */}
          <motion.div
            className="dash-hero-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

      {/* Stats row */}
      <motion.div
        className="dash-hero-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {STATS.map((s, i) => (
          <div key={i} className="dash-hero-stat">
            <span className="dash-hero-stat-val">{s.value}</span>
            <span className="dash-hero-stat-lbl">{s.label}</span>
          </div>
        ))}
      </motion.div>
    </motion.section>
  );
}

export default DashboardHero;
