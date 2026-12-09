import { motion } from 'framer-motion';
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiBootstrap,
  SiTailwindcss,
  SiReact,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SiGit,
} from 'react-icons/si';
import Reveal from '../ui/Reveal';

const frontend = [
  { name: 'React JS', value: 92, icon: SiReact, color: 'text-[#149eca]' },
  { name: 'JavaScript', value: 88, icon: SiJavascript, color: 'text-[#c9a400]' },
  { name: 'Tailwind CSS', value: 85, icon: SiTailwindcss, color: 'text-[#0ea5e9]' },
  { name: 'HTML5', value: 95, icon: SiHtml5, color: 'text-[#e34f26]' },
  { name: 'CSS3', value: 90, icon: SiCss3, color: 'text-[#1572b6]' },
  { name: 'Bootstrap', value: 80, icon: SiBootstrap, color: 'text-[#7952b3]' },
];

const backend = [
  { name: 'Node JS', value: 85, icon: SiNodedotjs, color: 'text-[#339933]' },
  { name: 'Express.js', value: 80, icon: SiExpress, color: 'text-aurora-soft' },
  { name: 'MongoDB', value: 82, icon: SiMongodb, color: 'text-[#47a248]' },
  { name: 'Git & GitHub', value: 84, icon: SiGit, color: 'text-[#f05032]' },
];

const marqueeItems = [
  'React',
  'Node.js',
  'MongoDB',
  'Express',
  'JavaScript',
  'Tailwind',
  'HTML5',
  'CSS3',
  'Git',
  'REST APIs',
  'Socket.io',
];

const SkillRow = ({ skill, delay = 0, gradient }) => {
  const Icon = skill.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay }}
      className="group flex items-center gap-3 rounded-xl px-1 py-2"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/70 shadow-sm ring-1 ring-white/70 transition-transform duration-300 group-hover:scale-110">
        <Icon className={`text-lg ${skill.color}`} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm font-semibold text-aurora-soft">{skill.name}</span>
          <span className="text-[11px] font-medium tabular-nums text-aurora-muted">
            {skill.value}%
          </span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-aurora-ink/8">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.value}%` }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.1, delay: 0.15 + delay, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
          />
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-28">
      <div className="aurora-blob right-[-8%] top-[12%] h-80 w-80 bg-aurora-pink/20" />

      {/* Marquee */}
      <div className="marquee-mask relative mb-16 overflow-hidden border-y border-aurora-ink/8 bg-white/25 py-5">
        <div className="animate-marquee flex w-max items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              <span className="font-display text-lg italic text-aurora-soft/70">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-aurora-violet/50" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-aurora-teal">
            Toolkit
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-aurora-ink sm:text-5xl">
            Skills across the{' '}
            <span className="italic text-aurora-gradient">whole stack</span>.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-aurora-muted">
            From pixel-level UI to APIs and databases. Every build is responsive,
            accessible, and easy to maintain.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Frontend */}
          <Reveal y={26}>
            <div className="glass-card glass-hover rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-aurora-violet">
                    Interface
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-aurora-ink">
                    Frontend
                  </h3>
                </div>
                <span className="rounded-full bg-aurora-violet/10 px-3 py-1 text-xs font-semibold text-aurora-violet">
                  6 tools
                </span>
              </div>

              <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {frontend.map((skill, index) => (
                  <SkillRow
                    key={skill.name}
                    skill={skill}
                    delay={index * 0.04}
                    gradient="from-aurora-teal to-aurora-violet"
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Backend */}
          <Reveal y={26} delay={0.1}>
            <div className="glass-card glass-hover rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-aurora-coral">
                    Data &amp; delivery
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-aurora-ink">
                    Backend &amp; tools
                  </h3>
                </div>
                <span className="rounded-full bg-aurora-coral/10 px-3 py-1 text-xs font-semibold text-aurora-coral">
                  4 tools
                </span>
              </div>

              <div className="grid gap-x-6 gap-y-1">
                {backend.map((skill, index) => (
                  <SkillRow
                    key={skill.name}
                    skill={skill}
                    delay={index * 0.04}
                    gradient="from-aurora-coral to-aurora-pink"
                  />
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-aurora-ink/8 bg-white/40 p-4">
                <p className="text-xs leading-relaxed text-aurora-muted">
                  Also comfortable with REST APIs, Socket.io, JWT auth, and
                  component-driven design systems.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Skills;
