import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, Globe, MessageCircle } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink } from '../i18n/content';
import { useScrolled } from '../hooks/useReveal';

const NAV_ITEMS = [
  { key: 'package', href: '#package' },
  { key: 'guarantee', href: '#guarantee' },
  { key: 'industries', href: '#industries' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
] as const;

export default function Navbar() {
  const { lang, t, prefix, switchLang } = useLang();
  const scrolled = useScrolled(20);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    setOpen(false);
    // If we're not on the landing page, navigate home first then scroll
    if (location.pathname !== prefix && location.pathname !== `${prefix}/`) {
      navigate(`${prefix}/`);
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const otherLang = lang === 'en' ? 'zh' : 'en';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between lg:h-20">
        {/* Logo */}
        <Link
          to={`${prefix}/`}
          className="flex items-center gap-2.5"
          aria-label="SpeedWeb.asia home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white shadow-soft">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </span>
          <span className={`font-display text-lg font-extrabold tracking-tight ${scrolled ? 'text-brand-800' : 'text-brand-800'}`}>
            SpeedWeb<span className="text-teal-500">.asia</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.href)}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {t.nav[item.key]}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language switcher */}
          <Link
            to={switchLang(otherLang)}
            className="group flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-all hover:border-brand-300 hover:text-brand-700"
            aria-label={`Switch to ${otherLang === 'zh' ? '中文' : 'English'}`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span className={lang === 'en' ? 'text-brand-700' : ''}>EN</span>
            <span className="text-slate-300">|</span>
            <span className={lang === 'zh' ? 'text-brand-700' : ''}>中文</span>
          </Link>

          {/* WhatsApp CTA (desktop) */}
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all hover:bg-[#1fb855] hover:shadow-glow sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            {t.nav.cta}
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-700 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden">
          <div className="container-px pb-4">
            <div className="card-surface flex flex-col gap-1 p-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.href)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                >
                  {t.nav[item.key]}
                </button>
              ))}
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-2 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                {t.nav.cta}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
