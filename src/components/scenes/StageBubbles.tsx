import { AnimatePresence, motion } from 'framer-motion';

export type BubbleTone = 'amber' | 'danger' | 'success' | 'neutral';
export type BubbleTail = 'bottom' | 'top' | 'left' | 'right';

const TONE_CLASSES: Record<BubbleTone, string> = {
  amber: 'border-amber-500 bg-amber-50/95 text-amber-950',
  danger: 'border-rose-600 bg-rose-50/95 text-rose-950',
  success: 'border-emerald-600 bg-emerald-50/95 text-emerald-950',
  neutral: 'border-stone-400 bg-[#FAF9F5]/95 text-stone-900',
};

const TAIL_BORDER: Record<BubbleTone, string> = {
  amber: '#F59E0B',
  danger: '#E11D48',
  success: '#059669',
  neutral: '#A8A29E',
};

/**
 * Özellik #1 — Karikatür Konuşma / Düşünce Balonu
 */
export function SpeechBubble({
  visible,
  text,
  tone = 'neutral',
  tail = 'bottom',
  className = '',
}: {
  visible: boolean;
  text: string;
  tone?: BubbleTone;
  tail?: BubbleTail;
  className?: string;
}) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key={text}
          initial={{ opacity: 0, scale: 0.78, y: tail === 'top' ? -6 : 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.78, y: tail === 'top' ? -6 : 6 }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          className={`pointer-events-none relative z-40 rounded-xl border-2 px-3 py-1.5 font-ledger text-[13.5px] font-bold leading-snug shadow-md whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
        >
          {text}

          {tail === 'bottom' ? (
            <span
              style={{ borderTopColor: TAIL_BORDER[tone] }}
              className="absolute left-1/2 -bottom-2 -translate-x-1/2 h-0 w-0 border-x-[6px] border-t-[7px] border-x-transparent"
            />
          ) : null}

          {tail === 'top' ? (
            <span
              style={{ borderBottomColor: TAIL_BORDER[tone] }}
              className="absolute left-1/2 -top-2 -translate-x-1/2 h-0 w-0 border-x-[6px] border-b-[7px] border-x-transparent"
            />
          ) : null}

          {tail === 'left' ? (
            <span
              style={{ borderRightColor: TAIL_BORDER[tone] }}
              className="absolute -left-2 top-1/2 -translate-y-1/2 h-0 w-0 border-y-[6px] border-r-[7px] border-y-transparent"
            />
          ) : null}

          {tail === 'right' ? (
            <span
              style={{ borderLeftColor: TAIL_BORDER[tone] }}
              className="absolute -right-2 top-1/2 -translate-y-1/2 h-0 w-0 border-y-[6px] border-l-[7px] border-y-transparent"
            />
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
