import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, Play, Pause, Volume2, VolumeX, Video } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaChalkboardTeacher } from 'react-icons/fa';
import AuroraScene from '../../three/AuroraScene';
import Magnetic from '../ui/Magnetic';
import { use3DTilt } from '../../hooks/use3DTilt';

const roles = [
  'MERN Stack Developer',
  'Web Development Instructor',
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
  const [isVoiceOn, setIsVoiceOn] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const hasVideoStartedRef = useRef(false);

  const { cardRef, style, handleMouseMove, handleMouseLeave } = use3DTilt(12);

  const startVoiceover = useCallback((restart = true) => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video || !audio) return;

    video.muted = true;
    if (restart) audio.currentTime = 0;

    const playVideo = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.then === 'function') {
        attempt
          .then(() => {
            hasVideoStartedRef.current = true;
          })
          .catch(() => setIsPlaying(false));
      }
    };

    playVideo();

    document.querySelectorAll('audio').forEach((el) => {
      if (el !== audio) el.pause();
    });

    const audioAttempt = audio.play();
    if (audioAttempt && typeof audioAttempt.then === 'function') {
      audioAttempt
        .then(() => {
          setIsVoiceOn(true);
          setAudioBlocked(false);
          playVideo();
          window.setTimeout(() => {
            if (video.paused) playVideo();
          }, 500);
        })
        .catch(() => {
          setIsVoiceOn(false);
          setAudioBlocked(true);
        });
    }
  }, []);

  const ensureVideoPlaying = () => {
    const video = videoRef.current;
    if (!video || hasVideoStartedRef.current) return;
    video.muted = true;
    const attempt = video.play();
    if (attempt && typeof attempt.then === 'function') {
      attempt
        .then(() => {
          hasVideoStartedRef.current = true;
        })
        .catch(() => {});
    }
  };

  useEffect(() => {
    startVoiceover(false);
  }, [startVoiceover]);

  useEffect(() => {
    if (!audioBlocked) return undefined;

    const startOnInteraction = (event) => {
      if (event.target instanceof Element && event.target.closest('[data-audio-control]')) {
        return;
      }
      startVoiceover(false);
    };

    const hero = document.getElementById('home');
    if (!hero) return undefined;

    hero.addEventListener('pointerdown', startOnInteraction, { passive: true });
    hero.addEventListener('keydown', startOnInteraction);

    return () => {
      hero.removeEventListener('pointerdown', startOnInteraction);
      hero.removeEventListener('keydown', startOnInteraction);
    };
  }, [audioBlocked, startVoiceover]);

  const togglePlay = () => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => {
          setIsPlaying(true);
          hasVideoStartedRef.current = true;
          if (isVoiceOn && audio) {
            audio.play().catch(() => setIsVoiceOn(false));
          }
        })
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
      audio?.pause();
    }
  };

  const toggleVoice = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isVoiceOn) {
      audio.pause();
      setIsVoiceOn(false);
      setAudioBlocked(false);
      return;
    }

    startVoiceover(true);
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
      className="relative flex min-h-[92vh] items-center overflow-hidden pb-20 pt-16 md:pt-20"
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
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-aurora-violet/20 bg-white/60 px-4 py-1.5 text-xs font-medium tracking-wide text-aurora-soft backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aurora-teal opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-teal" />
            </span>
            Open to new opportunities
          </motion.div>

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
            className="mt-5 max-w-md text-sm leading-relaxed text-aurora-muted"
          >
            I&apos;m a full-stack engineer working mainly with the MERN stack
            (MongoDB, Express, React, Node). I have 10 months of development
            experience and 1.5 years teaching web development, so I write clean,
            well-documented code.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-aurora-violet to-aurora-teal px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-aurora-violet/30 transition-shadow duration-300 hover:shadow-aurora-violet/50"
              >
                Explore my work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-aurora-ink/10 bg-white/50 px-6 py-3.5 text-sm font-semibold text-aurora-soft backdrop-blur transition-all duration-300 hover:border-aurora-violet/40 hover:bg-white/80 hover:text-aurora-violet"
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
              { icon: FaChalkboardTeacher, href: '#about', label: 'Teaching background' },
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
            <span className="ml-1 hidden text-xs text-aurora-muted sm:block">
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
            <p className="font-display text-2xl font-semibold leading-none text-aurora-ink">10+</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
              Months in MERN
            </p>
          </div>

          <div className="glass-card absolute -right-3 bottom-20 z-20 animate-floaty rounded-2xl px-4 py-3 [animation-delay:-3s] sm:-right-7">
            <p className="font-display text-2xl font-semibold leading-none text-aurora-ink">1.5</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
              Years teaching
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
                    src="/intro.mp4"
                    poster="/intro-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    style={{ objectPosition: '50% 30%' }}
                    onCanPlay={ensureVideoPlaying}
                    onPlay={() => {
                      setIsPlaying(true);
                      hasVideoStartedRef.current = true;
                    }}
                    onPause={() => setIsPlaying(false)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-aurora-ink/70 via-aurora-ink/5 to-transparent" />

                  {/* Top badges */}
                  <div
                    style={{ transform: 'translateZ(45px)' }}
                    className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-aurora-ink shadow-lg backdrop-blur"
                  >
                    <Video className="h-3 w-3 text-aurora-violet" />
                    Intro video
                  </div>
                  {audioBlocked && (
                    <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-aurora-ink shadow-lg backdrop-blur">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aurora-violet opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-violet" />
                      </span>
                      Tap for sound
                    </div>
                  )}

                  {/* Center play overlay */}
                  <AnimatePresence>
                    {!isPlaying && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={togglePlay}
                        aria-label="Play intro video"
                        className="absolute inset-0 z-10 grid place-items-center"
                      >
                        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/85 text-aurora-ink shadow-2xl backdrop-blur transition-transform duration-300 hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
                        </span>
                      </motion.button>
                    )}
                  </AnimatePresence>

                  {/* Bottom identity panel */}
                  <div
                    style={{ transform: 'translateZ(55px)' }}
                    className="glass-card-strong absolute inset-x-4 bottom-4 z-20 flex items-center justify-between rounded-2xl px-4 py-3"
                  >
                    <div>
                      <p className="font-display text-lg font-semibold leading-tight text-aurora-ink">
                        Vishnu
                      </p>
                      <p className="text-[11px] text-aurora-muted">MERN Developer & Mentor</p>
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

          {/* Video controls */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
              className="inline-flex items-center gap-2 rounded-full border border-aurora-ink/10 bg-white/60 px-4 py-2 text-[11px] font-semibold text-aurora-soft backdrop-blur transition-all duration-300 hover:border-aurora-violet/40 hover:text-aurora-violet"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={toggleVoice}
              data-audio-control
              aria-label={isVoiceOn ? 'Stop the voiceover' : 'Play the intro voiceover'}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold transition-all duration-300 ${
                isVoiceOn
                  ? 'border border-aurora-violet/30 bg-white/70 text-aurora-violet backdrop-blur'
                  : 'bg-gradient-to-r from-aurora-violet to-aurora-teal text-white shadow-lg shadow-aurora-violet/25 hover:shadow-aurora-violet/40'
              }`}
            >
              {isVoiceOn ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {isVoiceOn ? 'Stop voice' : 'Hear intro'}
            </button>
          </div>
          <p className="mt-2.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
            Voiceover · 19 sec
          </p>
          <audio
            ref={audioRef}
            src="/intro-voice.mp3"
            preload="metadata"
            onEnded={() => setIsVoiceOn(false)}
            onPause={() => setIsVoiceOn(false)}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
