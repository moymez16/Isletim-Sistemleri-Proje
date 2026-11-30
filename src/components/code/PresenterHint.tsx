import { AnimatePresence, motion } from 'framer-motion';
import type { HighlightTone } from '../../data/slides';

interface PresenterHintProps {
  hint?: string;
  tone?: HighlightTone;
  stepKey: string;
}

/**
 * Kod editörü altında yer alan yüksek okunabilirlikli sunucu ipucu kutusu (#283040) — Seçenek 2 (22px).
 */
export function PresenterHint({ hint, tone = 'amber', stepKey }: PresenterHintProps) {
  if (!hint) return null;

  const isDanger = tone === 'danger';

  return (
    <div
      className={`shrink-0 border-t px-6 py-4 bg-editor-hint ${
        isDanger ? 'border-accent-danger/70' : 'border-slate-700/80'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <span
          className={`mt-2 h-3 w-3 shrink-0 rounded-full ${
            isDanger ? 'bg-accent-danger animate-pulse' : 'bg-accent-amber'
          }`}
        />
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.p
              key={stepKey}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="text-[21.5px] font-semibold leading-snug text-[#F1F5F9]"
            >
              {hint}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
