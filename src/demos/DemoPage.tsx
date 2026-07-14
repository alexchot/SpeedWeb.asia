import { Link } from 'react-router-dom';
import {
  Phone, MapPin, Clock, Mail, CheckCircle2, Star, ArrowRight,
  MessageCircle, ChevronRight,
} from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink, CONTACT, DEMOS } from '../i18n/content';
import DemoBanner from '../components/DemoBanner';
import { useReveal } from '../hooks/useReveal';
import type { DemoConfig } from './demoConfigs';

const ACCENT: Record<string, { bg: string; text: string; ring: string; chip: string; gradient: string }> = {
  brand: {
    bg: 'bg-brand-700',
    text: 'text-brand-700',
    ring: 'ring-brand-200',
    chip: 'bg-brand-100 text-brand-700',
    gradient: 'from-brand-700 to-brand-800',
  },
  teal: {
    bg: 'bg-teal-500',
    text: 'text-teal-600',
    ring: 'ring-teal-200',
    chip: 'bg-teal-100 text-teal-700',
    gradient: 'from-teal-500 to-teal-600',
  },
  gold: {
    bg: 'bg-gold-400',
    text: 'text-gold-600',
    ring: 'ring-gold-200',
    chip: 'bg-gold-100 text-gold-700',
    gradient: 'from-gold-500 to-gold-600',
  },
};

export default function DemoPage({ config }: { config: DemoConfig }) {
  const { lang, t, prefix } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const accent = ACCENT[config.accent] ?? ACCENT.brand;
  const brand = lang === 'zh' ? config.brandZh : config.brandEn;
  const industry = DEMOS.find((d) => d.slug === config.slug)!;
  const industryName = lang === 'zh' ? industry.industryZh : industry.industryEn;

  return (
    <div ref={ref}>
      <DemoBanner />

      {/* Demo site nav */}
      <header className="sticky top-12 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
        <div className="container-px flex h-16 items-center justify-between">
          <Link to={`${prefix}/`} className="flex items-center gap-2.5">
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${accent.bg} text-white`}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </span>
            <span className="font-display text-lg font-extrabold text-brand-800">{brand}</span>
          </Link>
          <div className="flex items-center gap-3">
            <a href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, '')}`} className="hidden items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-brand-700 sm:flex">
              <Phone className="h-4 w-4" />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all hover:bg-[#1fb855]"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{lang === 'zh' ? '立即联系' : 'Contact Us'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={config.heroImage} alt={brand} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/70 to-brand-900/40" />
        </div>
        <div className="container-px relative py-24 lg:py-36">
          <div className="reveal max-w-2xl">
            <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${accent.chip}`}>
              {industryName}
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              {brand}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-200">
              {lang === 'zh' ? industry.taglineZh : industry.taglineEn}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                {lang === 'zh' ? 'WhatsApp 咨询' : 'WhatsApp Us'}
              </a>
              <a href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, '')}`} className="btn-outline border-white/30 bg-white/10 text-white hover:bg-white/20">
                <Phone className="h-4 w-4" />
                {lang === 'zh' ? '拨打电话' : 'Call Now'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-100 bg-white py-10">
        <div className="container-px">
          <div className="grid grid-cols-3 gap-4">
            {config.stats.map((s, i) => (
              <div key={i} className="reveal text-center">
                <p className={`font-display text-3xl font-extrabold sm:text-4xl ${accent.text}`}>{s.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {lang === 'zh' ? s.labelZh : s.labelEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About + Services */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="container-px">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* About image */}
            <div className="reveal relative">
              <div className="overflow-hidden rounded-3xl shadow-glow">
                <img src={config.aboutImage} alt={brand} className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className={`absolute -bottom-5 -right-5 hidden rounded-2xl bg-white p-5 shadow-card sm:block`}>
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {lang === 'zh' ? '客户好评' : 'Customer Reviews'}
                </p>
              </div>
            </div>

            {/* About + services */}
            <div className="reveal">
              <span className="section-eyebrow">
                {lang === 'zh' ? '关于我们' : 'About Us'}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
                {lang === 'zh'
                  ? `为什么选择 ${brand}？`
                  : `Why choose ${brand}?`}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {lang === 'zh'
                  ? `我们是一家专业的${industryName}公司，致力于为马来西亚本地客户提供优质、可靠的服务。多年经验，值得信赖。`
                  : `We are a professional ${industryName.toLowerCase()} company committed to delivering quality, reliable service to local Malaysian clients. Years of experience you can trust.`}
              </p>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-brand-700">
                {lang === 'zh' ? '我们的服务' : 'Our Services'}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {config.services.map((s) => (
                  <div key={s.en} className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white p-3.5">
                    <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${accent.text}`} />
                    <span className="text-sm font-medium text-slate-700">{lang === 'zh' ? s.zh : s.en}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-px">
          <div className="reveal mx-auto max-w-3xl rounded-3xl border border-slate-100 bg-slate-50 p-8 text-center shadow-soft sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-400/20 text-gold-500">
              <Star className="h-7 w-7 fill-gold-400" />
            </div>
            <p className="mt-6 font-display text-xl font-medium leading-relaxed text-brand-900 sm:text-2xl">
              "{lang === 'zh' ? config.testimonial.quoteZh : config.testimonial.quoteEn}"
            </p>
            <p className="mt-5 text-sm font-semibold text-slate-500">
              — {lang === 'zh' ? config.testimonial.authorZh : config.testimonial.authorEn}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${accent.gradient} py-16 text-white lg:py-20`}>
        <div className="bg-grid-dark absolute inset-0 opacity-30" />
        <div className="container-px relative text-center">
          <h2 className="reveal font-display text-3xl font-extrabold sm:text-4xl">
            {lang === 'zh' ? '准备好开始了吗？' : 'Ready to get started?'}
          </h2>
          <p className="reveal mx-auto mt-3 max-w-md text-slate-100">
            {lang === 'zh'
              ? '立即联系我们，获取免费咨询与报价。'
              : 'Contact us today for a free consultation and quote.'}
          </p>
          <div className="reveal mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-800 shadow-glow transition-all hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4" />
              {lang === 'zh' ? 'WhatsApp 咨询' : 'WhatsApp Us'}
            </a>
            <a href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10">
              <Phone className="h-4 w-4" />
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Demo footer */}
      <footer className="bg-brand-900 py-10 text-slate-400">
        <div className="container-px">
          <div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
            <p>© {new Date().getFullYear()} {brand} — {lang === 'zh' ? '版权所有' : 'All rights reserved.'}</p>
            <Link
              to={`${prefix}/`}
              className="inline-flex items-center gap-1.5 text-teal-300 hover:text-teal-200"
            >
              {t.demoBanner.back}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 sm:justify-start">
            <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />{CONTACT.phoneDisplay}</span>
            <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" />{CONTACT.email}</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{lang === 'zh' ? CONTACT.addressZh : CONTACT.addressEn}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{lang === 'zh' ? CONTACT.hoursZh : CONTACT.hoursEn}</span>
          </div>
        </div>
      </footer>

      {/* Other demos */}
      <section className="border-t border-slate-100 bg-slate-50 py-10">
        <div className="container-px">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
            {lang === 'zh' ? '其他示范网站' : 'Other Demo Sites'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {DEMOS.filter((d) => d.slug !== config.slug).map((d) => (
              <Link
                key={d.slug}
                to={`${prefix}/demo/${d.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 transition-all hover:border-brand-300 hover:text-brand-700"
              >
                {lang === 'zh' ? d.industryZh : d.industryEn}
                <ChevronRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
