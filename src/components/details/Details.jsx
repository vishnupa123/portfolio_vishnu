import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Check, ArrowUpRight } from 'lucide-react';
import { mainproject } from '../../assets/files';

const Details = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const project =
    location.state || mainproject.find((item) => String(item.id) === String(id));
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!project) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
        <h1 className="relative font-display text-4xl font-semibold text-aurora-ink">
          No project data found
        </h1>
        <p className="relative max-w-sm font-small text-sm text-aurora-muted">
          The project details are only available when you open a card from the
          portfolio.
        </p>
        <button
          onClick={() => navigate('/')}
          className="relative inline-flex items-center gap-2 rounded-full bg-aurora-ink px-6 py-3 font-small text-sm font-semibold text-aurora-cream"
        >
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </button>
      </div>
    );
  }

  const total = project.imageCollection.length;
  const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  const handleNext = () => setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));

  return (
    <div className="relative min-h-screen bg-aurora-cream text-aurora-ink">
      <div className="aurora-wash" aria-hidden="true" />

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 pt-8 md:px-8">
        <button
          onClick={() => navigate('/')}
          className="group inline-flex items-center gap-2 rounded-full border border-aurora-ink/10 bg-white/60 px-4 py-2 font-small text-sm font-medium text-aurora-soft backdrop-blur transition-all duration-300 hover:border-aurora-violet/40 hover:text-aurora-violet"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Back to portfolio
        </button>

        <a href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-aurora-violet to-aurora-teal font-display text-lg font-semibold text-white">
            V
          </span>
          <span className="font-display text-lg font-semibold">
            Vishnu<span className="text-aurora-violet">.</span>
          </span>
        </a>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-aurora-ink/10 bg-white/55 px-3 py-1 font-small text-[11px] font-semibold uppercase tracking-[0.1em] text-aurora-soft backdrop-blur"
            >
              {tech}
            </span>
          ))}
        </div>

        <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-aurora-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl font-small text-sm leading-relaxed text-aurora-muted">
          {project.description}
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          {/* Gallery */}
          <div>
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-aurora-sand sm:aspect-[16/10]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentIndex}
                    src={project.imageCollection[currentIndex]}
                    alt={`${project.title} screen ${currentIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                <button
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-aurora-ink shadow-lg backdrop-blur transition-transform hover:scale-105"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-aurora-ink shadow-lg backdrop-blur transition-transform hover:scale-105"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <span className="absolute bottom-3 right-3 rounded-full bg-aurora-ink/70 px-3 py-1 font-small text-[11px] font-medium text-white backdrop-blur">
                  {currentIndex + 1} / {total}
                </span>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {project.imageCollection.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to image ${index + 1}`}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                    index === currentIndex
                      ? 'border-aurora-violet opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${project.title} thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <aside className="glass-card-strong h-fit rounded-[2rem] p-6 sm:p-7">
            <h2 className="font-display text-xl font-semibold text-aurora-ink">
              Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 font-small text-sm leading-relaxed text-aurora-muted">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-aurora-teal/15 text-aurora-teal">
                    <Check className="h-3 w-3" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            {project.liveUrl && (
              <div className="mt-6 border-t border-aurora-ink/10 pt-5">
                <p className="font-small text-[10px] font-semibold uppercase tracking-[0.18em] text-aurora-muted">
                  Try it yourself
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aurora-violet to-aurora-teal px-5 py-3 font-small text-sm font-semibold text-white shadow-lg shadow-aurora-violet/25 transition-shadow hover:shadow-aurora-violet/45"
                >
                  Open live app
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Details;
