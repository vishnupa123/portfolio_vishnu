import { ArrowUpRight } from 'lucide-react';
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from 'react-icons/fa6';
import { MdOutlineEmail, MdPhone, MdLocationPin } from 'react-icons/md';

const explore = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const projects = [
  {
    label: 'PingUp Chat App',
    href: 'https://pingup-frontend-mu.vercel.app/login',
    external: true,
  },
  {
    label: 'Movie Ticket Booking',
    href: 'https://movie-booking-frontend-pi.vercel.app/',
    external: true,
  },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/vishnupa123', label: 'GitHub' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaXTwitter, href: '#', label: 'X' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
];

const Footer = () => {
  return (
    <footer className="relative mt-8 overflow-hidden bg-aurora-ink text-aurora-cream">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-aurora-violet/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-aurora-teal/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-aurora-violet to-aurora-teal font-display text-xl font-semibold text-white">
                V
              </span>
              <span className="font-display text-xl font-semibold">
                Vishnu<span className="text-aurora-teal">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs font-small text-sm leading-relaxed text-aurora-cream/60">
              Full-stack developer with 4+ years of experience, based in
              Trivandrum, India. I build calm, crafted web experiences.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-aurora-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-aurora-teal/40 hover:text-aurora-teal"
                >
                  <Icon className="font-small text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-small text-[11px] font-semibold uppercase tracking-[0.2em] text-aurora-cream/40">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5">
              {explore.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1 font-small text-sm text-aurora-cream/70 transition-colors hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="font-small text-[11px] font-semibold uppercase tracking-[0.2em] text-aurora-cream/40">
              Projects
            </h4>
            <ul className="mt-4 space-y-2.5">
              {projects.map((project) => (
                <li key={project.label}>
                  <a
                    href={project.href}
                    target={project.external ? '_blank' : '_self'}
                    rel={project.external ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-1 font-small text-sm text-aurora-cream/70 transition-colors hover:text-white"
                  >
                    {project.label}
                    {project.external && (
                      <ArrowUpRight className="h-3 w-3 opacity-40 transition-opacity group-hover:opacity-100" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-small text-[11px] font-semibold uppercase tracking-[0.2em] text-aurora-cream/40">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 font-small text-sm text-aurora-cream/70">
              <li>
                <a
                  href="mailto:vishnupanil999@gmail.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MdOutlineEmail className="h-4 w-4 text-aurora-teal" />
                  vishnupanil999@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:9809978217"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MdPhone className="h-4 w-4 text-aurora-violet" />
                  9809978217
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MdLocationPin className="h-4 w-4 text-aurora-coral" />
                Trivandrum, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-small text-xs text-aurora-cream/50">
            © {new Date().getFullYear()} Vishnu. All rights reserved.
          </p>
          <p className="font-small text-xs text-aurora-cream/40">
            Built with React, Three.js &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
