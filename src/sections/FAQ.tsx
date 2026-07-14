import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink, FAQS } from '../i18n/content';

export default function FAQ() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-slate-50 py-20 lg:py-28">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: header + CTA */}
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <span className="section-eyebrow">{t.faq.eyebrow}</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl lg:text-5xl">
              {t.faq.title}
            </h2>
            <p className="mt-4 text-lg text-slate-600">{t.faq.subtitle}</p>

            <div className="mt-8 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
              <p className="text-sm font-semibold text-brand-800">{t.faq.stillCurious}</p>
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-4 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                {t.faq.cta}
              </a>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="reveal space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen ? 'border-brand-200 shadow-card' : 'border-slate-100 shadow-soft'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className={`text-base font-semibold transition-colors ${isOpen ? 'text-brand-800' : 'text-slate-800'}`}>
                      {lang === 'zh' ? faq.qZh : faq.qEn}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? 'rotate-180 bg-brand-700 text-white' : 'bg-brand-50 text-brand-700'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                        {lang === 'zh' ? faq.aZh : faq.aEn}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
