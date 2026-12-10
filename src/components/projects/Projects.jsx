import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { mainproject } from '../../assets/files';
import job from '../../assets/jobapp/home2.png';
import Reveal from '../ui/Reveal';

const showcaseProjects = mainproject.filter(
  (project) => project.liveUrl || project.featured
);

const Projects = () => {
  return (
    <section id="projects" className="relative overflow-hidden py-14 md:py-18">
      <div className="aurora-blob left-[-6%] bottom-[10%] h-72 w-72 bg-aurora-violet/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <span className="font-small text-xs font-semibold uppercase tracking-[0.22em] text-aurora-coral">
            Selected work
          </span>
          <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.15] tracking-tight text-aurora-ink sm:text-4xl">
            Projects worth{' '}
            <span className="text-aurora-violet-gradient">a look</span>.
          </h2>
          <p className="mt-2 max-w-md font-small text-[13px] leading-5 text-aurora-muted sm:leading-6">
            A few featured MERN builds and live apps.
          </p>
        </Reveal>

        <div className="mt-12 space-y-8">
          {showcaseProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} y={28}>
              <article className="glass-card glass-hover relative overflow-hidden rounded-2xl p-3 sm:p-4">
                <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
                  {/* Project image */}
                  <div className="relative overflow-hidden rounded-xl bg-aurora-sand">
                    <img
                      src={project.image || job}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />

                    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-small text-[11px] font-semibold text-aurora-ink shadow-lg backdrop-blur">
                      {project.liveUrl ? (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aurora-teal opacity-70" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-teal" />
                        </span>
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-aurora-violet" />
                      )}
                      {project.liveUrl ? 'Live now' : 'Featured build'}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/85 px-2.5 py-1 font-small text-[10px] font-semibold text-aurora-soft backdrop-blur"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col justify-between p-2 sm:p-3">
                    <div>
                      <div className="flex items-center gap-2 font-small text-[10px] font-semibold uppercase tracking-[0.18em] text-aurora-violet">
                        <ExternalLink className="h-3.5 w-3.5" />
                        {project.liveUrl ? 'Live project' : 'Featured build'}
                      </div>

                      <h3 className="mt-2 font-sans text-xl font-bold leading-tight text-aurora-ink sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-small text-[13px] leading-5 text-aurora-muted sm:leading-6">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {project.features.slice(0, 2).map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-2.5 font-small text-xs leading-relaxed text-aurora-muted"
                          >
                            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-aurora-teal/15 text-aurora-teal">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.liveUrl && (
                      <div className="mt-7">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-aurora-violet to-aurora-teal px-5 py-3 font-small text-sm font-semibold text-white shadow-lg shadow-aurora-violet/25 transition-shadow duration-300 hover:shadow-aurora-violet/45"
                        >
                          View app
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {showcaseProjects.length === 0 && (
            <div className="glass-card rounded-2xl p-10 text-center">
              <p className="font-small text-sm text-aurora-muted">
                New projects are on the way.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
