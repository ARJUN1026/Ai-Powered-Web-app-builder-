import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Animated3DIcon({ src, style, scrollSpeed = 1, rotationSpeed = 1 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax translation
  const y = useTransform(scrollYProgress, [0, 1], [100 * scrollSpeed, -100 * scrollSpeed]);
  // 3D Rotation based on scroll
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 360 * rotationSpeed]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 180 * rotationSpeed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <motion.img
      ref={ref}
      src={src}
      style={{
        ...style,
        position: "absolute",
        y,
        rotateX,
        rotateY,
        scale,
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.8,
        filter: "drop-shadow(0px 10px 20px rgba(0,0,0,0.5))",
      }}
    />
  );
}

export default Animated3DIcon;
