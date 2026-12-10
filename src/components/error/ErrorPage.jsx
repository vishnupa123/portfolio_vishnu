import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';

const ErrorPage = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="glass-card relative z-10 max-w-md rounded-[2rem] p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-aurora-violet to-aurora-teal text-white shadow-lg shadow-aurora-violet/30">
          <Sparkles className="h-6 w-6" />
        </span>

        <p className="mt-6 font-display text-6xl font-semibold leading-none text-aurora-gradient">
          404
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-aurora-ink">
          This page drifted away.
        </h1>
        <p className="mt-2 font-small text-sm leading-relaxed text-aurora-muted">
          The link may be broken, or the page may have moved. Let&apos;s get you
          back to the portfolio.
        </p>

        <Link
          to="/"
          className="group mt-7 inline-flex items-center gap-2 rounded-full bg-aurora-ink px-6 py-3 font-small text-sm font-semibold text-aurora-cream transition-colors duration-300 hover:bg-aurora-violet"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Back home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
