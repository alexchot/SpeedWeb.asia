import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { whatsappLink } from '../i18n/content';

export default function WhatsAppFloat() {
  const { lang, t } = useLang();
  const [show, setShow] = useState(false);
  const [bubble, setBubble] = useState(true);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-hide the speech bubble after a while
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => setBubble(false), 6000);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex items-end gap-3 transition-all duration-500 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {bubble && (
        <div className="relative hidden max-w-xs rounded-2xl rounded-br-sm border border-slate-100 bg-white p-4 shadow-glow sm:block">
          <button
            onClick={() => setBubble(false)}
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            aria-label="Dismiss"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <p className="text-sm font-medium text-slate-700">
            {lang === 'zh'
              ? '有问题？立即与我们聊天！'
              : 'Got a question? Chat with us now!'}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {lang === 'zh' ? '通常几分钟内回复' : 'Usually replies in minutes'}
          </p>
        </div>
      )}

      <a
        href={whatsappLink(lang)}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow transition-transform hover:scale-105"
        aria-label={t.nav.cta}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
        <MessageCircle className="relative h-7 w-7" />
      </a>
    </div>
  );
}
