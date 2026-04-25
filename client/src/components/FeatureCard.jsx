import { motion } from "framer-motion";

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div 
      className="feature-card"
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        rotateX: 5,
        rotateY: -5
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="feature-card-step">{icon}</div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-desc">{description}</p>
    </motion.div>
  );
}

export default FeatureCard;
