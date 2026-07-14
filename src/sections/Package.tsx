import {
  Globe, ShieldCheck, LayoutGrid, Smartphone, MessageCircle, Server, Search, RefreshCw, Languages,
  XCircle, ArrowRight, CheckCircle2, type LucideIcon,
} from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink } from '../i18n/content';

const ICONS: Record<string, LucideIcon> = {
  Globe, ShieldCheck, LayoutGrid, Smartphone, MessageCircle, Server, Search, RefreshCw, Languages,
};

export default function Package() {
  const { lang, t } = useLang();

  return (
    <section id="package" className="relative scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container-px">
        {/* Header */}
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">{t.package.eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
            {t.package.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{t.package.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          {/* Included grid */}
          <div className="reveal">
            <h3 className="flex items-center gap-2 text-lg font-bold text-brand-800">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/15 text-teal-600">
                <CheckCircle2Small />
              </span>
              {t.package.includedTitle}
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {t.package.included.map((item) => {
                const Icon = ICONS[item.icon] ?? Globe;
                return (
                  <div
                    key={item.title}
                    className="group card-surface p-5 hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-brand-900">{item.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Not included + price */}
          <div className="reveal flex flex-col gap-6">
            {/* Price card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 to-brand-800 p-7 text-white shadow-glow">
              <div className="bg-grid-dark absolute inset-0 opacity-30" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  {t.package.priceLabel}
                </p>
                <p className="mt-1 font-display text-5xl font-extrabold">{t.package.price}</p>
                <p className="mt-1 text-sm text-slate-300">{t.package.priceNote}</p>
                <ul className="mt-5 space-y-2">
                  {t.package.priceHighlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-100">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 w-full"
                >
                  {t.package.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <div className="mt-4 rounded-xl bg-white/10 p-3 text-center text-xs text-slate-200">
                  {t.package.renewalNote}
                </div>
              </div>
            </div>

            {/* Not included */}
            <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/60 p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-sm font-bold text-rose-700">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                  <XCircle className="h-4 w-4" />
                </span>
                {t.package.notIncludedTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {t.package.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-rose-900/80">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckCircle2Small() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  );
}
