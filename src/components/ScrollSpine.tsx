import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ScrollSpine = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
      setProgress(window.scrollY / maxScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed left-6 lg:left-10 top-0 bottom-0 z-20 pointer-events-none hidden md:block" style={{ width: "2px" }}>
      {/* Track */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to bottom, transparent 5%, rgba(86,255,214,0.12) 15%, rgba(86,255,214,0.12) 85%, transparent 95%)",
      }} />
      {/* Fill */}
      <div className="absolute top-0 left-0 right-0" style={{
        height: `${progress * 100}%`,
        background: "linear-gradient(to bottom, transparent 5%, rgba(86,255,214,0.55) 15%, rgba(255,110,247,0.4))",
        transition: "height 0.1s linear",
      }} />
      {/* Cursor dot */}
      <motion.div className="absolute left-1/2" style={{
        top: `${progress * 100}%`, transform: "translate(-50%, -50%)",
        width: "8px", height: "8px", borderRadius: "50%",
        background: "#56ffd6",
        boxShadow: "0 0 10px rgba(86,255,214,0.7), 0 0 20px rgba(86,255,214,0.3)",
      }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Section ticks */}
      {[0.08, 0.22, 0.38, 0.55, 0.72, 0.9].map((pos, i) => {
        const isPassed = progress >= pos - 0.02;
        return (
          <div key={i} className="absolute left-1/2" style={{
            top: `${pos * 100}%`, transform: "translate(-50%, -50%)",
            width: isPassed ? "6px" : "4px",
            height: isPassed ? "6px" : "4px",
            borderRadius: "50%",
            background: isPassed ? "#56ffd6" : "rgba(86,255,214,0.2)",
            boxShadow: isPassed ? "0 0 8px rgba(86,255,214,0.5)" : "none",
            transition: "all 0.3s ease",
          }} />
        );
      })}
    </div>
  );
};

export default ScrollSpine;
