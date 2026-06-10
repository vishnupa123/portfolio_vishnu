import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  SiHtml5, SiCss3, SiJavascript, SiBootstrap, SiTailwindcss, 
  SiReact, SiMongodb, SiNodedotjs, SiExpress, SiGit 
} from "react-icons/si";

const Skills = () => {
  const skillsRef = useRef(null);
  const [startAnimation, setStartAnimation] = useState(false);

  const skillsData = {
    frontend: [
      { name: "React JS", value: 92, icon: SiReact, color: "text-[#61dafb]", glow: "shadow-[0_0_12px_rgba(97,218,251,0.25)]" },
      { name: "JavaScript", value: 88, icon: SiJavascript, color: "text-[#f7df1e]", glow: "shadow-[0_0_12px_rgba(247,223,30,0.25)]" },
      { name: "Tailwind CSS", value: 85, icon: SiTailwindcss, color: "text-[#38bdf8]", glow: "shadow-[0_0_12px_rgba(56,189,248,0.25)]" },
      { name: "HTML5", value: 95, icon: SiHtml5, color: "text-[#e34f26]", glow: "shadow-[0_0_12px_rgba(227,79,38,0.25)]" },
      { name: "CSS3", value: 90, icon: SiCss3, color: "text-[#1572b6]", glow: "shadow-[0_0_12px_rgba(21,114,182,0.25)]" },
      { name: "Bootstrap", value: 80, icon: SiBootstrap, color: "text-[#7952b3]", glow: "shadow-[0_0_12px_rgba(121,82,179,0.25)]" }
    ],
    backend: [
      { name: "Node JS", value: 85, icon: SiNodedotjs, color: "text-[#339933]", glow: "shadow-[0_0_12px_rgba(51,153,51,0.25)]" },
      { name: "Express.js", value: 80, icon: SiExpress, color: "text-gray-300", glow: "shadow-[0_0_12px_rgba(200,200,200,0.20)]" },
      { name: "MongoDB", value: 82, icon: SiMongodb, color: "text-[#47a248]", glow: "shadow-[0_0_12px_rgba(71,162,72,0.25)]" },
      { name: "Git & GitHub", value: 84, icon: SiGit, color: "text-[#f05032]", glow: "shadow-[0_0_12px_rgba(240,80,50,0.25)]" }
    ]
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
        }
      },
      { threshold: 0.2 }
    );

    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => {
      if (skillsRef.current) observer.unobserve(skillsRef.current);
    };
  }, []);

  return (
    <section id="skills" className="relative py-24 px-6 md:px-12 bg-[#090a10]" ref={skillsRef}>
      {/* Glow Effects */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] bg-cyber-pink/5 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-cyber-cyan/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title Section */}
        <div className="text-center md:text-left space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={startAnimation ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-bold tracking-widest text-cyber-pink uppercase font-display"
          >
            Technical Skillset
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={startAnimation ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display text-white"
          >
            Skills &amp; Technologies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={startAnimation ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-sm sm:text-base max-w-xl font-sans"
          >
            My specialized training as an instructor guarantees structured, semantic code layouts, robust debugging workflows, and high adherence to clean architecture principles.
          </motion.p>
        </div>

        {/* Skill Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Frontend Category */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-display text-cyber-cyan border-b border-cyber-cyan/25 pb-2">
              Frontend Development
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillsData.frontend.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={startAnimation ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.05 * index }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className={`glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between transition-all duration-300 ${skill.glow}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-2xl ${skill.color}`}>
                        <Icon />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">{skill.name}</h4>
                        <p className="text-[10px] text-gray-500">Expertise Level</p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-xs text-gray-400 font-semibold">
                        <span>Proficiency</span>
                        <span className={skill.color}>{skill.value}%</span>
                      </div>
                      <div className="w-full bg-[#181926] rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={startAnimation ? { width: `${skill.value}%` } : {}}
                          transition={{ duration: 1.2, delay: 0.4 }}
                          className="h-full rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-purple"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Backend & Database Category */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-display text-cyber-pink border-b border-cyber-pink/25 pb-2">
              Backend, Databases &amp; Versioning
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillsData.backend.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={startAnimation ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.05 * index }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className={`glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between transition-all duration-300 ${skill.glow}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-2xl ${skill.color}`}>
                        <Icon />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">{skill.name}</h4>
                        <p className="text-[10px] text-gray-500">Expertise Level</p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-1.5">
                      <div className="flex justify-between text-xs text-gray-400 font-semibold">
                        <span>Proficiency</span>
                        <span className={skill.color}>{skill.value}%</span>
                      </div>
                      <div className="w-full bg-[#181926] rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={startAnimation ? { width: `${skill.value}%` } : {}}
                          transition={{ duration: 1.2, delay: 0.4 }}
                          className="h-full rounded-full bg-gradient-to-r from-cyber-pink to-cyber-purple"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
