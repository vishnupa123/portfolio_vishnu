import React from 'react';
import { motion } from 'framer-motion';
import { use3DTilt } from '../../hooks/use3DTilt';
import abou from '../../assets/about.jpg';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from 'react-icons/si';

const About = () => {
  const { cardRef, style, handleMouseMove, handleMouseLeave } = use3DTilt(10);

  return (
    <section id="about" className="relative py-24 px-6 md:px-12 bg-cyber-dark overflow-hidden">
      {/* Background spot */}
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 rounded-full bg-cyber-cyan/5 filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Column: 3D interactive graphic card */}
        <div className="flex-1 w-full flex justify-center lg:justify-start">
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={style}
            className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] rounded-3xl preserve-3d cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyber-cyan to-cyber-purple p-[1px]">
              <div className="relative w-full h-full rounded-3xl bg-[#12131e]/90 overflow-hidden flex items-center justify-center">
                <img
                  src={abou}
                  alt="About Vishnu"
                  className="w-full h-full object-cover filter brightness-[0.75]"
                />
                
                {/* Floating MERN Icons overlaying in 3D */}
                <div 
                  style={{ transform: 'translateZ(50px)' }} 
                  className="absolute bottom-6 left-6 right-6 p-4 glass-panel rounded-2xl border border-white/10 flex justify-around items-center"
                >
                  <SiMongodb className="text-green-500 text-3xl hover:scale-120 transition" />
                  <span className="text-white/20">|</span>
                  <SiExpress className="text-gray-300 text-3xl hover:scale-120 transition" />
                  <span className="text-white/20">|</span>
                  <SiReact className="text-cyber-cyan text-3xl hover:scale-120 transition" />
                  <span className="text-white/20">|</span>
                  <SiNodedotjs className="text-green-400 text-3xl hover:scale-120 transition" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative and details */}
        <div className="flex-1 space-y-8 text-left">
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs font-bold tracking-widest text-cyber-cyan uppercase font-display"
            >
              My Story & Background
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display text-white"
            >
              Who is <span className="bg-gradient-to-r from-cyber-cyan to-cyber-purple bg-clip-text text-transparent">Vishnu</span>?
            </motion.h2>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg relative group"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full rounded-l-2xl bg-cyber-cyan" />
              <h3 className="text-lg font-bold font-display text-white mb-2 flex items-center gap-2">
                🖥️ MERN Stack Specialist <span className="text-xs px-2 py-0.5 rounded bg-cyber-cyan/20 text-cyber-cyan font-sans font-medium">9 Months Exp</span>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">
                I build functional and responsive full-stack applications. My core expertise is crafting responsive interfaces in **React.js** and structuring clean RESTful APIs utilizing **Node.js, Express**, and persistent storage models in **MongoDB**.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg relative group"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full rounded-l-2xl bg-cyber-purple" />
              <h3 className="text-lg font-bold font-display text-white mb-2 flex items-center gap-2">
                🎓 Web Development Instructor <span className="text-xs px-2 py-0.5 rounded bg-cyber-purple/20 text-cyber-purple font-sans font-medium">1.5 Years Exp</span>
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">
                I have spent the last 18 months breaking down complex software ideas for aspiring developers. Teaching web development (HTML, CSS, JavaScript, and MERN) has enabled me to cultivate deep clarity and maintain exceptional code hygiene.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 shadow-lg relative group"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full rounded-l-2xl bg-cyber-pink" />
              <h3 className="text-lg font-bold font-display text-white mb-2 flex items-center gap-2">
                🤝 The Synergy
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">
                Teaching forces you to understand things at a foundational level. I write exceptionally structured code and build software with robust architectures, documentation, and ease of collaborative editing.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
