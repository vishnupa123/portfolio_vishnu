import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#projects' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500 ${
          scrolled
            ? 'glass-card-strong px-5 py-2.5 md:px-7'
            : 'border border-transparent px-5 py-3 md:px-7 md:py-4'
        }`}
      >
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-aurora-violet to-aurora-teal text-white shadow-lg shadow-aurora-violet/30 transition-transform duration-500 group-hover:rotate-6">
            <span className="absolute -inset-1 rounded-2xl border border-dashed border-aurora-violet/40 animate-spin-slow" />
            <span className="font-display text-xl font-semibold leading-none">V</span>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-aurora-ink">
            Vishnu<span className="text-aurora-violet">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <AnchorLink
              key={item.label}
              href={item.href}
              offset={item.href === '#home' ? 0 : 96}
              className="group relative rounded-full px-4 py-2 font-small text-sm font-medium text-aurora-muted transition-colors duration-300 hover:text-aurora-ink"
            >
              {item.label}
              <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-aurora-violet opacity-0 transition-all duration-300 group-hover:opacity-100" />
            </AnchorLink>
          ))}

          <AnchorLink href="#contact" offset={96} className="ml-2">
            <span className="group inline-flex items-center gap-1.5 rounded-full bg-aurora-ink px-5 py-2.5 font-small text-sm font-semibold text-aurora-cream shadow-lg shadow-aurora-ink/20 transition-all duration-300 hover:bg-aurora-violet hover:shadow-aurora-violet/30">
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </AnchorLink>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-aurora-ink/10 bg-white/60 text-aurora-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card-strong mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl p-4 md:hidden"
          >
            <ul className="flex flex-col">
              {[...navItems, { label: 'Contact', href: '#contact' }].map((item) => (
                <li key={item.label}>
                  <AnchorLink
                    href={item.href}
                    offset={item.href === '#home' ? 0 : 96}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-aurora-soft transition-colors hover:bg-aurora-violet/10 hover:text-aurora-violet"
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 opacity-40" />
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
