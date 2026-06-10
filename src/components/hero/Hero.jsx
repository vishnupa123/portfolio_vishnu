import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { use3DTilt } from '../../hooks/use3DTilt';
import img1 from '../../assets/coding.jpg';
import img2 from '../../assets/learning.jpg';
import img3 from '../../assets/teaching.jpg';

import { FaGithub, FaLinkedinIn, FaChevronRight } from "react-icons/fa";
import { MdEmail, MdClass } from "react-icons/md";
import { SiReact } from "react-icons/si";

const Hero = () => {
  const images = [img1, img2, img3];
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Rotating slide images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Custom high-performance Typewriter
  const roles = [
    "MERN Stack Developer (9 Months Exp)",
    "Web Dev Instructor (1.5 Years Exp)",
    "Full-Stack Architect",
    "Real-time Systems Creator"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const activeRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 25 : 55;

    if (!isDeleting && currentText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? activeRole.substring(0, currentText.length - 1)
            : activeRole.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Hook for 3D card tilt
  const { cardRef, style, handleMouseMove, handleMouseLeave } = use3DTilt(15);

  return (
    <div id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-12 px-6 md:px-12 bg-cyber-dark">
      {/* Glow Ambient Spots */}
      <div className="glow-spotlight -top-10 -left-10" />
      <div className="glow-spotlight-cyan bottom-10 right-10" />

      {/* Floating 3D Background Spheres */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-80 h-80 rounded-full bg-cyber-purple/8 filter blur-[80px] top-[15%] left-[5%]"
        />
        <motion.div
          animate={{
            y: [0, 50, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute w-96 h-96 rounded-full bg-cyber-cyan/6 filter blur-[100px] bottom-[10%] right-[10%]"
        />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Text Area */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-purple/30 bg-cyber-purple/10 text-cyber-purple text-xs font-semibold uppercase tracking-widest font-display"
          >
            <SiReact className="animate-spin text-sm" /> Available For Hire
          </motion.div>

          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display text-white"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
                Vishnu
              </span>
            </motion.h1>

            {/* Typewriter Role Descriptor */}
            <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-sans text-gray-200">
                <span className="bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">
                  {currentText}
                </span>
                <span className="typewriter-caret ml-1"></span>
              </h3>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            I am a full-stack engineer specializing in the **MERN Stack** (MongoDB, Express, React, Node) with 9 months of active development experience. I also bring 1.5 years of experience **teaching web development**, enabling me to write clean, self-documenting code and collaborate seamlessly.
          </motion.p>

          {/* Call-to-action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a href="#projects">
              <button
                className="w-full sm:w-auto relative group overflow-hidden bg-gradient-to-r from-cyber-cyan to-cyber-purple px-8 py-3.5 rounded-xl cursor-pointer text-cyber-dark font-bold tracking-wide shadow-[0_4px_20px_rgba(6,182,212,0.35)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.6)] hover:scale-102 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View Projects <FaChevronRight className="text-xs" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></span>
              </button>
            </a>

            <a href="#contact">
              <button
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-white/10 hover:border-cyber-purple/50 bg-white/5 hover:bg-cyber-purple/10 text-white font-semibold transition-all duration-300"
              >
                Let's Talk
              </button>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-4 flex gap-5 items-center justify-center lg:justify-start"
          >
            {[
              { icon: FaGithub, url: "https://github.com/vishnupa123", color: "hover:text-white hover:border-white" },
              { icon: FaLinkedinIn, url: "#", color: "hover:text-cyber-cyan hover:border-cyber-cyan" },
              { icon: MdEmail, url: "mailto:vishnupanil999@gmail.com", color: "hover:text-cyber-pink hover:border-cyber-pink" },
              { icon: MdClass, url: "#about", color: "hover:text-yellow-400 hover:border-yellow-400", title: "Teaching Bio" }
            ].map((soc, idx) => {
              const Icon = soc.icon;
              return (
                <a
                  key={idx}
                  href={soc.url}
                  target={soc.url.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  title={soc.title}
                  className={`w-11 h-11 flex items-center justify-center rounded-xl border border-white/10 bg-white/3 text-gray-400 text-lg transition-all duration-300 ${soc.color} hover:-translate-y-1`}
                >
                  <Icon />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* 3D Image Slider Showcase */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={style}
            className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[420px] md:h-[420px] rounded-3xl preserve-3d cursor-pointer"
          >
            {/* Outer Glowing Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-pink p-[2px] shadow-[0_0_50px_rgba(168,85,247,0.3)]">
              {/* Inner Card Container */}
              <div className="relative w-full h-full rounded-3xl bg-[#12131e] overflow-hidden flex items-center justify-center preserve-3d">
                
                {/* Image Gallery */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImgIndex}
                    src={images[currentImgIndex]}
                    alt="Vishnu Showcase"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
                  />
                </AnimatePresence>

                {/* Cyber Layer Overlays (3D Parallax effect) */}
                <div 
                  style={{ transform: "translateZ(40px)" }}
                  className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-white/10 text-white shadow-2xl flex items-center gap-3 preserve-3d pointer-events-none"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyber-cyan/25 flex items-center justify-center text-cyber-cyan text-xl">
                    ⚡
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Vishnu</h4>
                    <p className="text-[10px] text-gray-400">MERN Developer & Mentor</p>
                  </div>
                </div>

                {/* Decorative floating badge */}
                <div
                  style={{ transform: "translateZ(60px) translateX(20px) translateY(-20px)" }}
                  className="absolute top-6 right-6 px-3 py-1 bg-cyber-purple text-white text-[11px] font-bold rounded-lg shadow-lg pointer-events-none"
                >
                 9 Months in Web Development
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
