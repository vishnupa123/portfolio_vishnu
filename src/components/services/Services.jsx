import { ArrowUpRight, Check, Globe, Layers, Megaphone, Smartphone } from 'lucide-react';
import websiteImg from '../../assets/services/website.jpg';
import softwareImg from '../../assets/services/software.jpg';
import mobileImg from '../../assets/services/mobile.jpg';
import marketingImg from '../../assets/services/marketing.jpg';
import Reveal from '../ui/Reveal';

const services = [
  {
    icon: Globe,
    image: websiteImg,
    imageAlt: 'Business website preview',
    tag: 'Websites',
    title: 'Business Websites',
    body: 'Fast, responsive websites and landing pages built to match your brand and win customers.',
    points: ['Business & portfolio sites', 'Responsive on every screen', 'SEO-friendly structure'],
    accent: 'text-aurora-violet',
  },
  {
    icon: Layers,
    image: softwareImg,
    imageAlt: 'Custom software dashboard preview',
    tag: 'Software',
    title: 'Custom Software',
    body: 'Tailored web apps and dashboards that automate your workflow and scale with you.',
    points: ['Admin panels & dashboards', 'Secure APIs and databases', 'Role-based access control'],
    accent: 'text-aurora-teal',
  },
  {
    icon: Smartphone,
    image: mobileImg,
    imageAlt: 'Mobile application interface preview',
    tag: 'Mobile',
    title: 'Mobile Applications',
    body: 'Cross-platform apps for Android and iOS with a smooth, native-feeling experience.',
    points: ['Android & iOS builds', 'Clean, modern UI', 'API-connected backends'],
    accent: 'text-aurora-coral',
  },
  {
    icon: Megaphone,
    image: marketingImg,
    imageAlt: 'Digital marketing analytics preview',
    tag: 'Marketing',
    title: 'Digital Marketing',
    body: 'SEO, social media, and campaigns that get your business found by the right people.',
    points: ['SEO & local search', 'Social media campaigns', 'Analytics & reporting'],
    accent: 'text-aurora-sky',
  },
];

const Services = () => {
  return (
    <section id="services" className="relative overflow-hidden pb-14 pt-4 md:pb-18 md:pt-6">
      <div className="aurora-blob right-[-8%] top-[12%] h-80 w-80 bg-aurora-pink/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <span className="font-small text-xs font-semibold uppercase tracking-[0.22em] text-aurora-teal">
            Services
          </span>
          <h2 className="mt-3 font-sans text-3xl font-bold leading-[1.15] tracking-tight text-aurora-ink sm:text-4xl">
            What I can{' '}
            <span className="text-aurora-violet-gradient">build for you</span>.
          </h2>
          <p className="mt-2 max-w-md font-small text-[13px] leading-5 text-aurora-muted sm:leading-6">
            Websites, custom software, mobile apps, and digital marketing —
            designed and delivered end to end.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({ icon: Icon, image, imageAlt, tag, title, body, points, accent }, index) => (
            <Reveal
              key={title}
              delay={0.08 * index}
              x={index % 2 === 0 ? -40 : 40}
              y={0}
            >
              <div className="glass-card glass-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="relative h-32 overflow-hidden sm:h-28">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-aurora-ink/45 via-transparent to-transparent" />
                  <span className="absolute left-4 top-3 grid h-8 w-8 place-items-center rounded-lg bg-white/85 shadow-sm backdrop-blur">
                    <Icon className={`h-3.5 w-3.5 ${accent}`} />
                  </span>
                  <span className="absolute right-3 top-3 font-small text-[9px] font-semibold uppercase tracking-[0.18em] text-white/90">
                    0{index + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 pt-4">
                  <p className={`font-small text-[9px] font-semibold uppercase tracking-[0.2em] ${accent}`}>
                    {tag}
                  </p>
                  <h3 className="mt-1 font-sans text-base font-bold text-aurora-ink">{title}</h3>
                  <p className="mt-1.5 font-small text-[12px] leading-5 text-aurora-muted">
                    {body}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-1.5 font-small text-[11px] text-aurora-soft">
                        <Check className={`mt-0.5 h-3 w-3 shrink-0 ${accent}`} />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 font-small text-[11px] font-semibold text-aurora-ink transition-colors hover:text-aurora-violet"
                  >
                    Start a project
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
