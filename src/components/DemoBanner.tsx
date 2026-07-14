import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useLang } from '../i18n/LangContext';

/**
 * Top banner shown on all demo sub-pages.
 * "Demo Site by SpeedWeb.asia — Back to Main Site"
 */
export default function DemoBanner() {
  const { t, prefix } = useLang();

  return (
    <div className="sticky top-0 z-[60] border-b border-teal-500/20 bg-gradient-to-r from-brand-700 to-brand-800 text-white">
      <div className="container-px flex h-12 items-center justify-between gap-3">
        <Link
          to={`${prefix}/`}
          className="group flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
            <ArrowLeft className="h-4 w-4" />
          </span>
          <span className="hidden sm:inline">{t.demoBanner.back}</span>
          <span className="sm:hidden">{t.demoBanner.back}</span>
        </Link>

        <div className="flex items-center gap-2 text-xs font-medium text-white/80 sm:text-sm">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-teal-400/20 text-teal-300">
            <ExternalLink className="h-3 w-3" />
          </span>
          <span className="font-semibold text-white">{t.demoBanner.text}</span>
          <span className="hidden text-white/50 sm:inline">— SpeedWeb.asia</span>
        </div>
      </div>
    </div>
  );
}
