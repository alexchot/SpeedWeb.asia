import {
  Hammer, Wind, Truck, UtensilsCrossed,
  Stethoscope, Baby, ShoppingBag, Briefcase, Wrench, Home, Flower2,
  type LucideIcon,
} from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { INDUSTRIES } from '../i18n/content';

const ICONS: Record<string, LucideIcon> = {
  Hammer, Wind, Truck, UtensilsCrossed,
  Stethoscope, Baby, ShoppingBag, Briefcase, Wrench, Home, Flower2,
};

export default function Industries() {
  const { lang, t } = useLang();

  return (
    <section id="industries" className="scroll-mt-20 bg-slate-50 py-20 lg:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">{t.industries.eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
            {t.industries.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{t.industries.subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[ind.icon] ?? Briefcase;
            return (
              <div
                key={ind.en}
                className="reveal group flex flex-col items-center gap-3 rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-soft transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                style={{ transitionDelay: `${(i % 4) * 60}ms` }}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-700 group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <p className="text-sm font-semibold text-slate-700">
                  {lang === 'zh' ? ind.zh : ind.en}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
