import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import type { Lang } from './i18n/content';
import { CONTENT } from './i18n/content';
import { LangContext, type LangContextValue } from './i18n/LangContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import LandingPage from './sections/LandingPage';
import DemoPage from './demos/DemoPage';
import { getDemoConfig } from './demos/demoConfigs';
import { DEMOS } from './i18n/content';

function useLangValue(lang: Lang): LangContextValue {
  const location = useLocation();
  const prefix = lang === 'zh' ? '/zh' : '';

  // Strip the language prefix to get the bare pathname
  const pathname = lang === 'zh'
    ? location.pathname.replace(/^\/zh/, '') || '/'
    : location.pathname;

  const switchLang = (to: Lang) => {
    const toPrefix = to === 'zh' ? '/zh' : '';
    return `${toPrefix}${pathname}`.replace(/\/$/, '') || '/';
  };

  return useMemo(
    () => ({ lang, t: CONTENT[lang], prefix, pathname, switchLang }),
    [lang, prefix, pathname],
  );
}

function LangLayout({ lang }: { lang: Lang }) {
  const value = useLangValue(lang);

  return (
    <LangContext.Provider value={value}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainSite />} />
        <Route path="/demo/:slug" element={<DemoRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LangContext.Provider>
  );
}

function MainSite() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <LandingPage />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function DemoRoute() {
  return <DemoRouteInner />;
}

function DemoRouteInner() {
  const location = useLocation();
  const slug = location.pathname.split('/demo/')[1]?.split('/')[0] ?? '';
  const config = getDemoConfig(slug);

  // External demos (e.g. real client sites) — redirect to the live URL
  const externalDemo = DEMOS.find((d) => d.slug === slug);
  if (!config && externalDemo && 'externalUrl' in externalDemo && externalDemo.externalUrl) {
    window.location.href = externalDemo.externalUrl;
    return null;
  }

  if (!config) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DemoPage config={config} />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Chinese (must come first — more specific prefix) */}
        <Route path="/zh/*" element={<LangLayout lang="zh" />} />
        {/* English (default) */}
        <Route path="/*" element={<LangLayout lang="en" />} />
      </Routes>
    </BrowserRouter>
  );
}
