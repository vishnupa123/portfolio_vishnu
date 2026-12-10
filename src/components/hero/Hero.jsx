import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Video } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import AuroraScene from '../../three/AuroraScene';
import Magnetic from '../ui/Magnetic';
import { use3DTilt } from '../../hooks/use3DTilt';
import heroVideo from '../../assets/4974883-hd_1920_1080_25fps.mp4';

const roles = [
  'MERN Stack Developer',
  '4+ Years in Software',
  'Full-Stack Architect',
  'Real-Time Systems Builder',
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const { cardRef, style, handleMouseMove, handleMouseLeave } = use3DTilt(12);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const attempt = video.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => setIsPlaying(false));
    }

    return undefined;
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    let timer;
    const activeRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 28 : 62;

    if (!isDeleting && currentText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && currentText === '') {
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

  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] items-center overflow-hidden pb-10 pt-8 md:pb-12 md:pt-16"
    >
      {/* Real WebGL aurora on the right half */}
      <div className="pointer-events-none absolute right-0 top-0 z-0 hidden h-full w-1/2 lg:block">
        <AuroraScene className="h-full w-full" />
      </div>

      {/* Soft mobile backdrop */}
      <div className="pointer-events-none absolute right-[-20%] top-[8%] z-0 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-aurora-violet/20 via-aurora-pink/10 to-aurora-teal/20 blur-3xl lg:hidden" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-xl">


          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.9rem] font-semibold leading-[1.02] tracking-tight text-aurora-ink sm:text-6xl xl:text-[4.6rem]"
          >
            Hi, I&apos;m <span className="text-aurora-gradient">Vishnu</span>.
            <span className="mt-2 block font-light italic text-aurora-soft">
              I build calm, crafted interfaces.
            </span>
          </motion.h1>

          <motion.div variants={item} className="mt-5 flex h-8 items-center">
            <span className="font-display text-lg italic text-aurora-violet sm:text-xl">
              {currentText}
            </span>
            <span className="aurora-caret" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 hidden max-w-md font-small text-sm leading-relaxed text-aurora-muted sm:block"
          >
            I&apos;m a full-stack engineer working mainly with the MERN stack
            (MongoDB, Express, React, Node). I have 4+ years of software
            development experience, so I write clean, well-documented code.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-aurora-violet to-aurora-teal px-6 py-3.5 font-small text-sm font-semibold text-white shadow-xl shadow-aurora-violet/30 transition-shadow duration-300 hover:shadow-aurora-violet/50"
              >
                Explore my work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-aurora-ink/10 bg-white/50 px-6 py-3.5 font-small text-sm font-semibold text-aurora-soft backdrop-blur transition-all duration-300 hover:border-aurora-violet/40 hover:bg-white/80 hover:text-aurora-violet"
            >
              <Mail className="h-4 w-4" />
              Let&apos;s talk
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-3">
            {[
              { icon: FaGithub, href: 'https://github.com/vishnupa123', label: 'GitHub' },
              { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:vishnupanil999@gmail.com', label: 'Email', lucide: true },
            ].map(({ icon: Icon, href, label, lucide }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-aurora-ink/10 bg-white/55 text-aurora-muted backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-aurora-violet/40 hover:text-aurora-violet"
              >
                <Icon className={lucide ? 'h-4 w-4' : 'text-base'} />
              </a>
            ))}
            <span className="ml-1 hidden font-small text-xs text-aurora-muted sm:block">
              Trivandrum, India
            </span>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, filter: 'blur(14px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px]"
        >
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-aurora-violet/25 via-transparent to-aurora-teal/25 blur-3xl" />

          {/* Floating stat chip */}
          <div className="glass-card absolute -left-4 top-10 z-20 animate-floaty rounded-2xl px-4 py-3 sm:-left-8">
            <p className="font-display text-2xl font-semibold leading-none text-aurora-ink">4+</p>
            <p className="mt-1 font-small text-[10px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
              Years in software
            </p>
          </div>

          <div className="glass-card absolute -right-3 bottom-20 z-20 animate-floaty rounded-2xl px-4 py-3 [animation-delay:-3s] sm:-right-7">
            <p className="font-display text-2xl font-semibold leading-none text-aurora-ink">10+</p>
            <p className="mt-1 font-small text-[10px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
              Projects shipped
            </p>
          </div>

          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={style}
            className="relative rounded-[2rem] preserve-3d"
          >
            <div className="aurora-border rounded-[2rem] shadow-[0_40px_90px_-40px_rgba(63,45,140,0.55)]">
              <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-aurora-lilac/30">
                <div className="relative aspect-[4/5] w-full">
                  <video
                    ref={videoRef}
                    src={heroVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Software developer working on a laptop and building software"
                    style={{ objectPosition: '50% 50%' }}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-aurora-ink/70 via-aurora-ink/5 to-transparent" />

                  {/* Top badge */}
                  <div
                    style={{ transform: 'translateZ(45px)' }}
                    className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 font-small text-[11px] font-semibold text-aurora-ink shadow-lg backdrop-blur"
                  >
                    <Video className="h-3 w-3 text-aurora-violet" />
                    At work
                  </div>

                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="absolute inset-0 z-10"
                  />

                  {/* Bottom identity panel */}
                  <div
                    style={{ transform: 'translateZ(55px)' }}
                    className="glass-card-strong absolute inset-x-4 bottom-4 z-20 flex items-center justify-between rounded-2xl px-4 py-3"
                  >
                    <div>
                      <p className="font-display text-lg font-semibold leading-tight text-aurora-ink">
                        Vishnu
                      </p>
                      <p className="font-small text-[11px] text-aurora-muted">Full-Stack Developer</p>
                    </div>
                    <a
                      href="#about"
                      className="grid h-9 w-9 place-items-center rounded-full bg-aurora-ink text-white transition-transform duration-300 hover:scale-110"
                      aria-label="Read about Vishnu"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>


        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
