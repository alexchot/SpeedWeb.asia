import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink, CONTACT, DEMOS } from '../i18n/content';

export default function Footer() {
  const { lang, t, prefix } = useLang();

  const navLinks = [
    { label: t.nav.package, href: '#package' },
    { label: t.nav.guarantee, href: '#guarantee' },
    { label: t.nav.industries, href: '#industries' },
    { label: t.nav.portfolio, href: '#portfolio' },
    { label: t.nav.faq, href: '#faq' },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-brand-900 text-slate-300">
      {/* Decorative grid */}
      <div className="bg-grid-dark absolute inset-0 opacity-40" />
      <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

      <div className="container-px relative">
        {/* CTA band */}
        <div className="grid gap-8 border-b border-white/10 py-14 lg:grid-cols-[1.4fr_1fr] lg:py-20">
          <div className="reveal">
            <span className="section-eyebrow bg-white/10 text-teal-300">
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-300/90">
              {t.contact.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                {t.contact.cta}
              </a>
              <a href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, '')}`} className="btn-outline border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10">
                <Phone className="h-4 w-4" />
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Contact details */}
          <div className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <ContactRow icon={<Phone className="h-4 w-4" />} label={t.contact.phoneLabel} value={CONTACT.phoneDisplay} href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, '')}`} />
            <ContactRow icon={<Mail className="h-4 w-4" />} label={t.contact.emailLabel} value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
            <ContactRow icon={<MapPin className="h-4 w-4" />} label={t.contact.addressLabel} value={lang === 'zh' ? CONTACT.addressZh : CONTACT.addressEn} />
            <ContactRow icon={<Clock className="h-4 w-4" />} label={t.contact.hoursLabel} value={lang === 'zh' ? CONTACT.hoursZh : CONTACT.hoursEn} />
          </div>
        </div>

        {/* Links grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to={`${prefix}/`} className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-700">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                SpeedWeb<span className="text-teal-400">.asia</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {lang === 'zh'
                ? '专为马来西亚中小企业打造的专业网站。RM499 一次性全包，满意才付款。'
                : 'Professional websites for Malaysian SMEs. All-inclusive. Pay only when satisfied.'}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.contact.linksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={`${prefix}/`}
                    onClick={() => setTimeout(() => document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' }), 60)}
                    className="group flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Demos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.contact.demosTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {DEMOS.map((d) => (
                <li key={d.slug}>
                  <Link
                    to={`${prefix}/demo/${d.slug}`}
                    className="group flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {lang === 'zh' ? d.industryZh : d.industryEn}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SpeedWeb.asia — {t.contact.rights}</p>
          <p className="text-slate-600">
            {lang === 'zh' ? '为马来西亚企业打造' : 'Built for Malaysian businesses'}
          </p>
        </div>
      </div>
    </footer>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-teal-400/30 hover:bg-white/10">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/15 text-teal-300">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}
