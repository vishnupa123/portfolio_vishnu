import React from "react";
import { motion } from "framer-motion";

const Bar = () => {
  const metrics = [
    { label: "MERN Dev Experience", value: "9+ Months", glow: "shadow-[0_0_15px_rgba(6,182,212,0.15)]", border: "hover:border-cyber-cyan/30" },
    { label: "Teaching Web Dev", value: "1.5+ Years", glow: "shadow-[0_0_15px_rgba(168,85,247,0.15)]", border: "hover:border-cyber-purple/30" },
    { label: "Completed Projects", value: "20+ Works", glow: "shadow-[0_0_15px_rgba(236,72,153,0.15)]", border: "hover:border-cyber-pink/30" },
    { label: "Latest Launch", value: "PingUp Live", glow: "shadow-[0_0_15px_rgba(234,179,8,0.15)]", border: "hover:border-yellow-500/30" },
  ];

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metrics.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className={`glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-center items-center text-center transition-all duration-300 ${item.border} ${item.glow} hover:scale-105 group`}
          >
            <h2 className="text-3xl font-extrabold font-display bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:from-cyber-cyan group-hover:to-cyber-purple transition-all duration-300">
              {item.value}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-medium tracking-wider uppercase mt-2">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Bar;
