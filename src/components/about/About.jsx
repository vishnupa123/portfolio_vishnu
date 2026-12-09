import { useEffect, useRef, useState } from 'react';
import { Code2, GraduationCap, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from 'react-icons/si';
import Reveal from '../ui/Reveal';
import { use3DTilt } from '../../hooks/use3DTilt';

const cards = [
  {
    icon: Code2,
    title: 'Full-stack developer',
    tag: '10 months',
    accent: 'text-aurora-violet',
    bar: 'bg-aurora-violet',
    body: 'I build responsive React interfaces and clean Node, Express, and MongoDB APIs.',
  },
  {
    icon: GraduationCap,
    title: 'Web development instructor',
    tag: '1.5 years',
    accent: 'text-aurora-teal',
    bar: 'bg-aurora-teal',
    body: 'I teach HTML, CSS, JavaScript, and the MERN stack to new developers.',
  },
  {
    icon: Sparkles,
    title: 'The overlap',
    tag: 'Why it matters',
    accent: 'text-aurora-coral',
    bar: 'bg-aurora-coral',
    body: 'Teaching keeps my code simple, readable, and easy for a team to pick up.',
  },
];

const About = () => {
  const { cardRef, style, handleMouseMove, handleMouseLeave } = use3DTilt(9);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isAboutVoiceOn, setIsAboutVoiceOn] = useState(false);
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const playVideo = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => setIsVideoPlaying(false));
      }
    };

    playVideo();

    const section = document.getElementById('about');
    if (!section || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playVideo();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsVideoPlaying(true))
        .catch(() => setIsVideoPlaying(false));
    } else {
      video.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleAboutVoice = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isAboutVoiceOn) {
      audio.pause();
      setIsAboutVoiceOn(false);
      return;
    }

    document.querySelectorAll('audio').forEach((el) => {
      if (el !== audio) el.pause();
    });

    const video = videoRef.current;
    if (video?.paused) {
      video
        .play()
        .then(() => setIsVideoPlaying(true))
        .catch(() => {});
    }

    audio.currentTime = 0;
    audio
      .play()
      .then(() => setIsAboutVoiceOn(true))
      .catch(() => setIsAboutVoiceOn(false));
  };

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-28">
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
              className="relative rounded-[2rem] preserve-3d"
            >
              <div className="aurora-border rounded-[2rem] shadow-[0_40px_90px_-45px_rgba(63,45,140,0.55)]">
                <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-aurora-sand">
                  <div className="relative aspect-square w-full">
                    <video
                      ref={videoRef}
                      src="/intro.mp4"
                      poster="/intro-poster.jpg"
                      autoPlay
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

                    <div className="absolute left-5 top-5 z-20 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold text-aurora-ink shadow-lg backdrop-blur">
                      <Code2 className="h-3 w-3 text-aurora-violet" />
                      At work
                    </div>

                    {!isVideoPlaying && (
                      <button
                        onClick={toggleVideo}
                        aria-label="Play the coding video"
                        className="absolute inset-0 z-10 grid place-items-center"
                      >
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-white/85 text-aurora-ink shadow-2xl backdrop-blur transition-transform duration-300 hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                        </span>
                      </button>
                    )}

                    {/* MERN strip */}
                    <div
                      style={{ transform: 'translateZ(40px)' }}
                      className="glass-card-strong absolute inset-x-5 bottom-5 z-20 flex items-center justify-around rounded-2xl px-4 py-3"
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
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-aurora-muted">
                Based in
              </p>
              <p className="font-display text-base font-semibold text-aurora-ink">
                Trivandrum, India
              </p>
            </div>

            {/* Video and voice controls */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={toggleVideo}
                aria-label={isVideoPlaying ? 'Pause the coding video' : 'Play the coding video'}
                className="inline-flex items-center gap-2 rounded-full border border-aurora-ink/10 bg-white/60 px-4 py-2 text-[11px] font-semibold text-aurora-soft backdrop-blur transition-all duration-300 hover:border-aurora-violet/40 hover:text-aurora-violet"
              >
                {isVideoPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                {isVideoPlaying ? 'Pause video' : 'Play video'}
              </button>

              <button
                onClick={toggleAboutVoice}
                aria-label={isAboutVoiceOn ? 'Stop the about voiceover' : 'Play the about voiceover'}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold transition-all duration-300 ${
                  isAboutVoiceOn
                    ? 'border border-aurora-violet/30 bg-white/70 text-aurora-violet backdrop-blur'
                    : 'bg-gradient-to-r from-aurora-violet to-aurora-teal text-white shadow-lg shadow-aurora-violet/25 hover:shadow-aurora-violet/40'
                }`}
              >
                {isAboutVoiceOn ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
                {isAboutVoiceOn ? 'Stop voice' : 'Hear about me'}
              </button>
            </div>

            <p className="mt-2.5 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-aurora-muted">
              About voiceover · 26 sec
            </p>

            <audio
              ref={audioRef}
              src="/about-voice.wav"
              preload="metadata"
              onEnded={() => setIsAboutVoiceOn(false)}
              onPause={() => setIsAboutVoiceOn(false)}
            />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="w-full lg:w-[54%]">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-aurora-violet">
              About me
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-aurora-ink sm:text-5xl">
              A developer who also{' '}
              <span className="italic text-aurora-violet-gradient">teaches</span>.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-aurora-muted">
              That combination shapes how I build: clear, deliberate, and easy to
              maintain.
            </p>
          </Reveal>

          <div className="mt-8 space-y-4">
            {cards.map(({ icon: Icon, title, tag, accent, bar, body }, index) => (
              <Reveal key={title} delay={0.08 * index} y={22}>
                <div className="glass-card glass-hover group relative overflow-hidden rounded-2xl p-5">
                  <div className={`absolute inset-y-0 left-0 w-1 ${bar}`} />
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/70 shadow-sm">
                      <Icon className={`h-5 w-5 ${accent}`} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-semibold text-aurora-ink">
                          {title}
                        </h3>
                        <span className="rounded-full bg-aurora-ink/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-aurora-muted">
                          {tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-aurora-muted">{body}</p>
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
