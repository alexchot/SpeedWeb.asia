import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink, XIAOHONGSHU_URL, XIAOHONGSHU_DISPLAY } from '../i18n/content';

export default function Hero() {
  const { lang, t, prefix } = useLang();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-white pt-28 lg:pt-36">
      {/* Decorative background */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -top-20 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-px relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left: copy */}
          <div className="reveal">
            <span className="section-eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              {t.hero.eyebrow}
            </span>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-900 sm:text-5xl lg:text-6xl">
              {t.hero.title1}
              <br />
              <span className="bg-gradient-to-r from-brand-700 to-teal-500 bg-clip-text text-transparent">
                {t.hero.title2}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                {t.hero.ctaPrimary}
              </a>
              <Link
                to={`${prefix}/demo/cabinet`}
                className="btn-outline"
              >
                {t.hero.ctaSecondary}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Xiaohongshu follow */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={XIAOHONGSHU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-full border border-rose-200 bg-rose-50/80 px-4 py-2 transition-all hover:border-rose-400 hover:bg-rose-100 hover:shadow-md"
              >
                <XiaohongshuLogo className="h-5 w-5" />
                <span className="text-sm font-semibold text-rose-600">
                  {lang === 'zh' ? `@${XIAOHONGSHU_DISPLAY} · 小红书` : `@${XIAOHONGSHU_DISPLAY} · Xiaohongshu`}
                </span>
                <span className="rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold text-white transition-colors group-hover:bg-rose-600">
                  {lang === 'zh' ? '关注' : 'Follow'}
                </span>
              </a>
            </div>
          </div>

          {/* Right: price card */}
          <div className="reveal relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-700/5 to-teal-500/5 blur-2xl" />
            <div className="relative card-surface overflow-hidden p-8 sm:p-10">
              {/* Top ribbon */}
              <div className="absolute right-0 top-0 rounded-bl-2xl bg-gold-400 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-900">
                {lang === 'zh' ? '首年全包' : 'All-inclusive'}
              </div>

              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
                {t.package.priceLabel}
              </p>
              <div className="mt-2 flex items-end gap-2">
                <span className="font-display text-6xl font-extrabold text-brand-800">
                  {t.package.price}
                </span>
                <span className="mb-2 text-sm text-slate-400 line-through">RM1,200</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">{t.package.priceNote}</p>

              <div className="my-6 h-px bg-slate-100" />

              <ul className="space-y-3">
                {[
                  lang === 'zh' ? '.com / .net 域名' : '.com / .net Domain',
                  lang === 'zh' ? 'SSL 安全证书' : 'SSL Certificate',
                  lang === 'zh' ? '3–5 页响应式网站' : '3–5 page responsive site',
                  lang === 'zh' ? 'WhatsApp 一键联系' : 'WhatsApp chat button',
                  lang === 'zh' ? '主机与全套设置' : 'Hosting & full setup',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 w-full"
              >
                {t.package.cta}
                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-500" />
                {lang === 'zh' ? '满意才付款 · 零风险' : 'Pay only when satisfied · Zero risk'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="reveal mt-16 grid grid-cols-3 gap-4 rounded-2xl border border-slate-100 bg-white/60 p-6 shadow-soft backdrop-blur-sm sm:gap-8 sm:p-8">
          {[
            { v: t.hero.stat1Value, l: t.hero.stat1Label },
            { v: t.hero.stat2Value, l: t.hero.stat2Label },
            { v: t.hero.stat3Value, l: t.hero.stat3Label },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-3xl font-extrabold text-brand-800 sm:text-4xl">
                {s.v}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function XiaohongshuLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#FF2442" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="white"
        fontFamily="sans-serif"
      >
        小红
      </text>
    </svg>
  );
}
