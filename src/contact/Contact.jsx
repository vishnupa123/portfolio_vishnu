import { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { LuPhoneCall } from 'react-icons/lu';
import { MdOutlineEmail, MdLocationPin } from 'react-icons/md';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Reveal from '../components/ui/Reveal';

const contactItems = [
  {
    icon: LuPhoneCall,
    label: 'Call',
    value: '9809978217',
    href: 'tel:9809978217',
    color: 'text-aurora-teal',
    bg: 'bg-aurora-teal/10',
  },
  {
    icon: MdOutlineEmail,
    label: 'Email',
    value: 'vishnupanil999@gmail.com',
    href: 'mailto:vishnupanil999@gmail.com',
    color: 'text-aurora-violet',
    bg: 'bg-aurora-violet/10',
  },
  {
    icon: MdLocationPin,
    label: 'Location',
    value: 'Trivandrum, India',
    href: '#',
    color: 'text-aurora-coral',
    bg: 'bg-aurora-coral/10',
  },
];

const Contact = () => {
  const [status, setStatus] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    formData.append('access_key', '6bf34283-c489-4e38-bd46-07d2b7d8dbe3');

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);
    form.reset();

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: json,
      }).then((response) => response.json());

      if (res.success) setStatus('Message sent. I’ll reply soon.');
      else setStatus('Could not send the message. Please try again.');
    } catch (error) {
      console.error(error);
      setStatus('Something went wrong. Please try again later.');
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-14 md:py-18">
      <div className="aurora-blob right-[-10%] top-[10%] h-96 w-96 bg-aurora-teal/15" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left */}
        <div>
          <Reveal>
            <span className="font-small text-xs font-semibold uppercase tracking-[0.22em] text-aurora-violet">
              Contact
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-aurora-ink sm:text-5xl">
              Let&apos;s build something{' '}
              <span className="italic text-aurora-gradient">good</span>.
            </h2>
            <p className="mt-4 max-w-md font-small text-sm leading-relaxed text-aurora-muted">
              Have a project or a role in mind? Send a message and I&apos;ll reply
              soon.
            </p>
          </Reveal>

          <div className="mt-8 space-y-3">
            {contactItems.map(({ icon: Icon, label, value, href, color, bg }, index) => (
              <Reveal key={label} delay={0.06 * index} y={20}>
                <a
                  href={href}
                  className="glass-card glass-hover group flex items-center gap-4 rounded-2xl p-4"
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${bg}`}>
                    <Icon className={`h-5 w-5 ${color}`} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-small text-[10px] font-semibold uppercase tracking-[0.16em] text-aurora-muted">
                      {label}
                    </span>
                    <span className="block truncate font-small text-sm font-semibold text-aurora-ink">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-aurora-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aurora-violet" />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-7 flex items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border border-aurora-teal/25 bg-aurora-teal/10 px-3 py-1.5 font-small text-xs font-medium text-aurora-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-aurora-teal" />
              Available for work
            </span>
            <div className="flex items-center gap-2">
              {[
                { icon: FaGithub, href: 'https://github.com/vishnupa123', label: 'GitHub' },
                { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-aurora-ink/10 bg-white/55 text-aurora-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-aurora-violet"
                >
                  <Icon className="font-small text-sm" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <Reveal y={30} delay={0.1}>
          <div className="glass-card-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-aurora-violet/50 to-transparent" />

            <h3 className="font-display text-2xl font-semibold text-aurora-ink">
              Send a message
            </h3>
            <p className="mt-1.5 font-small text-xs text-aurora-muted">
              I usually reply within a day.
            </p>

            <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  aria-label="Your name"
                  className="aurora-input w-full rounded-xl border border-aurora-ink/10 bg-white/70 px-4 py-3 font-small text-sm text-aurora-ink placeholder:text-aurora-muted/70"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  aria-label="Your email"
                  className="aurora-input w-full rounded-xl border border-aurora-ink/10 bg-white/70 px-4 py-3 font-small text-sm text-aurora-ink placeholder:text-aurora-muted/70"
                  required
                />
              </div>

              <textarea
                name="message"
                placeholder="Tell me about the project or role…"
                aria-label="Your message"
                rows={5}
                className="aurora-input w-full resize-none rounded-xl border border-aurora-ink/10 bg-white/70 px-4 py-3 font-small text-sm text-aurora-ink placeholder:text-aurora-muted/70"
                required
              ></textarea>

              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aurora-violet to-aurora-teal px-6 py-3.5 font-small text-sm font-semibold text-white shadow-xl shadow-aurora-violet/25 transition-all duration-300 hover:shadow-aurora-violet/45"
              >
                Send message
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </form>

            {status && (
              <p
                className={`mt-4 rounded-xl px-4 py-3 font-small text-xs font-medium ${
                  status.startsWith('Message')
                    ? 'bg-aurora-teal/10 text-aurora-teal'
                    : 'bg-aurora-coral/10 text-aurora-coral'
                }`}
              >
                {status}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
