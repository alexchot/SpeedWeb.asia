import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, BadgeCheck, Sparkles } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { DEMOS } from '../i18n/content';

const ACCENT_STYLES: Record<string, { ring: string; chip: string; hover: string }> = {
  gold: {
    ring: 'group-hover:ring-gold-400/40',
    chip: 'bg-gold-100 text-gold-700',
    hover: 'from-gold-400/20 to-gold-500/5',
  },
  teal: {
    ring: 'group-hover:ring-teal-400/40',
    chip: 'bg-teal-100 text-teal-700',
    hover: 'from-teal-400/20 to-teal-500/5',
  },
  brand: {
    ring: 'group-hover:ring-brand-400/40',
    chip: 'bg-brand-100 text-brand-700',
    hover: 'from-brand-400/20 to-brand-500/5',
  },
};

export default function Portfolio() {
  const { lang, t, prefix } = useLang();

  return (
    <section id="portfolio" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">{t.portfolio.eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
            {t.portfolio.title}
          </h2>
          <p className="mt-4 text-lg text-slate-600">{t.portfolio.subtitle}</p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DEMOS.map((demo, i) => {
            const accent = ACCENT_STYLES[demo.accent] ?? ACCENT_STYLES.brand;
            const isExternal = 'externalUrl' in demo && demo.externalUrl;
            const label = lang === 'zh' ? demo.industryZh : demo.industryEn;
            const viewLabel = isExternal
              ? (lang === 'zh' ? '访问真实网站' : 'Visit Live Site')
              : t.portfolio.viewDemo;

            const cardContent = (
              <>
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={demo.image}
                    alt={label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-brand-900/10 to-transparent" />
                  {/* Industry chip */}
                  <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm ${accent.chip}`}>
                    {label}
                  </span>
                  {/* Real client badge */}
                  {('isReal' in demo && demo.isReal) ? (
                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-teal-500 px-2.5 py-1 text-xs font-bold text-white shadow-md">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {lang === 'zh' ? '真实客户' : 'Real Client'}
                    </span>
                  ) : (
                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-xs font-semibold text-brand-700 shadow-md backdrop-blur-sm">
                      <Sparkles className="h-3.5 w-3.5" />
                      {lang === 'zh' ? '演示网站' : 'Demo Website'}
                    </span>
                  )}
                  {/* View overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-brand-800 shadow-glow backdrop-blur-sm">
                      <ExternalLink className="h-4 w-4" />
                      {viewLabel}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-brand-900">{label}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-500">
                    {lang === 'zh' ? demo.taglineZh : demo.taglineEn}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors group-hover:text-teal-600">
                    {viewLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </>
            );

            const className = `reveal group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft ring-1 ring-transparent transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow ${accent.ring}`;
            const style = { transitionDelay: `${(i % 3) * 80}ms` } as const;

            if (isExternal) {
              return (
                <a
                  key={demo.slug}
                  href={demo.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  style={style}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <Link
                key={demo.slug}
                to={`${prefix}/demo/${demo.slug}`}
                className={className}
                style={style}
              >
                {cardContent}
              </Link>
            );
          })}

          {/* CTA card */}
          <div className="reveal flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/50 p-8 text-center">
            <p className="font-display text-lg font-bold text-brand-800">
              {lang === 'zh' ? '您的行业不在列表上？' : "Don't see your industry?"}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              {lang === 'zh'
                ? '我们为各行各业打造网站。告诉我们您的业务，我们来设计。'
                : 'We build for every industry. Tell us your business and we will design it.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
