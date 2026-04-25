import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import FeatureCard from "../components/FeatureCard.jsx";
import Background3D from "../components/Background3D.jsx";
import "../styles/landing.css";

function LandingPage() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="landing-page">
      <Background3D />
      
      <motion.nav 
        className="landing-nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="landing-logo">
          <span className="landing-logo-mark">&lt;/&gt;</span> NxtBuild
        </div>
        <div className="landing-nav-right">
          <button
            className="landing-nav-login"
            onClick={() => navigate("/login")}
          >
            Log In
          </button>
          <button
            className="landing-nav-cta"
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>
        </div>
      </motion.nav>

      <section className="landing-hero">
        <motion.span 
          className="landing-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          Next Gen AI Engine
        </motion.span>
        
        <motion.h1 
          className="landing-hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Build the Future,
          <span className="landing-hero-accent">Powered by AI</span>
        </motion.h1>
        
        <motion.p 
          className="landing-hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Experience the most advanced web builder ever created. Describe your vision, and watch as our AI constructs production-ready applications in real-time.
        </motion.p>

        <motion.div 
          className="landing-prompt-box"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <input 
            type="text" 
            className="landing-prompt-input" 
            placeholder="Describe your next big idea..."
            onKeyDown={(e) => e.key === 'Enter' && navigate("/login")}
          />
          <button
            className="landing-prompt-btn"
            onClick={() => navigate("/login")}
          >
            Start Building
          </button>
        </motion.div>

        <motion.div 
          className="landing-stats"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="landing-stat" variants={itemVariants}>
            <span className="landing-stat-number">50ms</span>
            <span className="landing-stat-label">Response Time</span>
          </motion.div>
          <motion.div className="landing-stat" variants={itemVariants}>
            <span className="landing-stat-number">10k+</span>
            <span className="landing-stat-label">Apps Built</span>
          </motion.div>
          <motion.div className="landing-stat" variants={itemVariants}>
            <span className="landing-stat-number">99%</span>
            <span className="landing-stat-label">Clean Code</span>
          </motion.div>
        </motion.div>
      </section>

      <motion.section 
        className="landing-features"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="landing-section-title">A New Standard</h2>
        <p className="landing-section-subtitle">
          Everything you need to go from concept to deployment in minutes.
        </p>
        <div className="landing-features-grid">
          <FeatureCard
            icon="01"
            title="Intelligent Synthesis"
            description="Our AI doesn't just copy-paste; it understands your intent and synthesizes unique, optimized architectures."
          />
          <FeatureCard
            icon="02"
            title="Real-time Evolution"
            description="Watch your app evolve with every prompt. Instant live previews allow for rapid iteration and refinement."
          />
          <FeatureCard
            icon="03"
            title="Zero-Config Export"
            description="Download clean, modular React code ready for production. No lock-in, no mess, just pure efficiency."
          />
        </div>
      </motion.section>

      <footer className="landing-footer">
        <div className="landing-footer-content">
          <div className="landing-footer-logo">
            <span className="landing-logo-mark">&lt;/&gt;</span> NxtBuild
          </div>
          <p className="landing-footer-text">
            Built for the future. &copy; 2025 NxtBuild AI.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
