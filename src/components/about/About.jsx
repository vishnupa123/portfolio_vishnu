import { useEffect, useRef, useState } from 'react';
import { Code2, GraduationCap, Play, Sparkles } from 'lucide-react';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from 'react-icons/si';
import Reveal from '../ui/Reveal';
import { use3DTilt } from '../../hooks/use3DTilt';

const cards = [
  {
    icon: Code2,
    title: 'Full-stack developer',
    tag: '4+ years',
    accent: 'text-aurora-violet',
    bar: 'bg-aurora-violet',
    body: 'I build responsive React interfaces and clean Node, Express, and MongoDB APIs.',
  },
  {
    icon: GraduationCap,
    title: 'Software development',
    tag: '4+ years',
    accent: 'text-aurora-teal',
    bar: 'bg-aurora-teal',
    body: 'Three-plus years of experience building and shipping web applications end to end.',
  },
  {
    icon: Sparkles,
    title: 'How I work',
    tag: 'Clean by default',
    accent: 'text-aurora-coral',
    bar: 'bg-aurora-coral',
    body: 'I keep code simple, readable, and easy for a team to pick up and maintain.',
  },
];

const About = () => {
  const { cardRef, style, handleMouseMove, handleMouseLeave } = use3DTilt(9);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  const pauseAboutMedia = () => {
    videoRef.current?.pause();
    audioRef.current?.pause();
  };

  const playAboutMedia = (restart = true) => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video || !audio) return;

    document.querySelectorAll('audio').forEach((el) => {
      if (el !== audio) el.pause();
    });

    if (restart) {
      video.currentTime = 0;
      audio.currentTime = 0;
    }

    const videoAttempt = video.play();
    if (videoAttempt && typeof videoAttempt.catch === 'function') {
      videoAttempt.catch(() => setIsVideoPlaying(false));
    }

    // Browsers may require a user gesture before audio can start.
    const audioAttempt = audio.play();
    if (audioAttempt && typeof audioAttempt.catch === 'function') {
      audioAttempt.catch(() => {});
    }
  };

  useEffect(() => {
    const section = document.getElementById('about');
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!section || !video || !audio) return undefined;

    // Ensure paused by default.
    video.pause();
    audio.pause();

    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playAboutMedia(true);
          } else {
            pauseAboutMedia();
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  const toggleMedia = () => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video || !audio) return;

    // Video already playing but voice was blocked: start the voice.
    if (!video.paused && audio.paused) {
      const audioAttempt = audio.play();
      if (audioAttempt && typeof audioAttempt.catch === 'function') {
        audioAttempt.catch(() => {});
      }
      return;
    }

    if (!video.paused || !audio.paused) {
      pauseAboutMedia();
      return;
    }

    playAboutMedia(video.currentTime === 0);
  };

  return (
    <section id="about" className="relative overflow-hidden pb-0 pt-14 md:pb-0 md:pt-18">
      <div className="aurora-blob left-[-10%] top-[20%] h-80 w-80 bg-aurora-teal/20" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-16 px-5 md:px-8 lg:flex-row lg:gap-20">
        {/* Visual */}
        <Reveal className="w-full lg:w-[46%]" y={36}>
          <div className="relative mx-auto max-w-[440px]">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-aurora-violet/20 via-transparent to-aurora-teal/20 blur-2xl" />

            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={style}
              className="relative rounded-2xl preserve-3d"
            >
              <div className="aurora-border rounded-2xl shadow-[0_40px_90px_-45px_rgba(63,45,140,0.55)]">
                <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-aurora-sand">
                  <div className="relative aspect-square w-full">
                    <video
                      ref={videoRef}
                      src="/intro.mp4"
                      poster="/intro-poster.jpg"
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Vishnu introducing himself"
                      style={{ objectPosition: '50% 30%' }}
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-aurora-ink/55 via-transparent to-transparent" />

                    <div className="absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 font-small text-[11px] font-semibold text-aurora-ink shadow-lg backdrop-blur">
                      <Code2 className="h-3 w-3 text-aurora-violet" />
                      At work
                    </div>

                    <button
                      onClick={toggleMedia}
                      aria-label={isVideoPlaying ? 'Pause video' : 'Play video'}
                      className="absolute inset-0 z-10 grid place-items-center"
                    >
                      {!isVideoPlaying && (
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/85 text-aurora-ink shadow-2xl backdrop-blur transition-transform duration-300 hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                        </span>
                      )}
                    </button>

                    {/* MERN strip */}
                    <div
                      style={{ transform: 'translateZ(40px)' }}
                      className="glass-card-strong pointer-events-none absolute inset-x-5 bottom-5 z-20 flex items-center justify-around rounded-2xl px-4 py-3"
                    >
                      {[
                        { Icon: SiMongodb, color: 'text-[#3fa037]' },
                        { Icon: SiExpress, color: 'text-aurora-ink' },
                        { Icon: SiReact, color: 'text-[#2196c9]' },
                        { Icon: SiNodedotjs, color: 'text-[#3d8b3d]' },
                      ].map(({ Icon, color }, index) => (
                        <span key={index} className="flex items-center gap-3">
                          <Icon className={`text-2xl ${color}`} />
                          {index < 3 && <span className="h-4 w-px bg-aurora-ink/10" />}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card absolute -right-4 -top-5 animate-floaty rounded-2xl px-4 py-2.5">
              <p className="font-small text-[10px] font-semibold uppercase tracking-[0.16em] text-aurora-muted">
                Based in
              </p>
              <p className="font-sans text-base font-semibold text-aurora-ink">
                Trivandrum, India
              </p>
            </div>

            <audio
              ref={audioRef}
              src="/about-voice.mp3"
              preload="auto"
              onEnded={() => {
                const video = videoRef.current;
                if (video) {
                  video.pause();
                  video.currentTime = 0;
                }
              }}
            />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="w-full lg:w-[54%]">
          <Reveal x={-40} y={0}>
            <span className="font-small text-xs font-semibold uppercase tracking-[0.22em] text-aurora-violet">
              About me
            </span>
            <h2 className="mt-4 font-sans text-3xl font-bold leading-[1.08] tracking-tight text-aurora-ink sm:text-5xl">
              A developer with{' '}
              <span className="text-aurora-violet-gradient">4+ years</span> of
              experience.
            </h2>
            <p className="mt-3 max-w-md font-small text-[13px] leading-5 text-aurora-muted sm:leading-6">
              I build software that&apos;s clear, deliberate, and easy to
              maintain.
            </p>
          </Reveal>

          <div className="mt-8 space-y-4">
            {cards.map(({ icon: Icon, title, tag, accent, bar, body }, index) => (
              <Reveal key={title} delay={0.08 * index} x={index % 2 === 0 ? 40 : -40} y={0}>
                <div className="glass-card glass-hover group relative overflow-hidden rounded-2xl p-5">
                  <div className={`absolute inset-y-0 left-0 w-1 ${bar}`} />
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/70 shadow-sm">
                      <Icon className={`h-5 w-5 ${accent}`} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-sans text-lg font-semibold text-aurora-ink">
                          {title}
                        </h3>
                        <span className="rounded-full bg-aurora-ink/5 px-2.5 py-0.5 font-small text-[10px] font-semibold uppercase tracking-[0.12em] text-aurora-muted">
                          {tag}
                        </span>
                      </div>
                      <p className="mt-1.5 font-small text-[13px] leading-5 text-aurora-muted sm:leading-6">{body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
