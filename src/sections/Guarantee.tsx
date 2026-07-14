import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink } from '../i18n/content';

export default function Guarantee() {
  const { lang, t } = useLang();

  return (
    <section id="guarantee" className="relative scroll-mt-20 overflow-hidden bg-brand-900 py-20 text-white lg:py-28">
      {/* Decorative */}
      <div className="bg-grid-dark absolute inset-0 opacity-30" />
      <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-px relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow bg-white/10 text-teal-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.guarantee.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {t.guarantee.title}
          </h2>
          <p className="mt-4 text-lg text-slate-300">{t.guarantee.subtitle}</p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.guarantee.steps.map((step, i) => (
            <div
              key={step.num}
              className="reveal group relative rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all hover:border-teal-400/30 hover:bg-white/10"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="font-display text-5xl font-extrabold text-white/10 transition-colors group-hover:text-teal-400/30">
                {step.num}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.desc}</p>
              {i < 2 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-teal-400/40 md:block" />
              )}
            </div>
          ))}
        </div>

        {/* Badge + CTA */}
        <div className="reveal mt-12 flex flex-col items-center justify-center gap-6 rounded-2xl border border-teal-400/20 bg-teal-500/10 p-8 text-center sm:flex-row sm:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-400 text-brand-900">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <p className="font-display text-xl font-bold text-white">{t.guarantee.badge}</p>
            <p className="mt-1 text-sm text-slate-300">{t.guarantee.badgeDesc}</p>
          </div>
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold shrink-0"
          >
            {t.guarantee.cta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
