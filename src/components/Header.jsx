import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="block">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-600">
            TimeTravel Agency
          </p>

        </Link>

        <nav className="hidden gap-8 text-sm text-slate-600 md:flex">
          <Link to="/" className="transition hover:text-slate-900">
            Accueil
          </Link>
          <a href="/#destinations" className="transition hover:text-slate-900">
            Destinations
          </a>
          <a href="/#quiz" className="transition hover:text-slate-900">
            FAQ

          </a>
          <a href="/#reservation" className="transition hover:text-slate-900">
            Réserver
          </a>
        </nav>
      </div>
    </header>
  );
}