import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AlertBadge, SemaphoreItem } from '../../data/slides';

interface SemaphoreTopBarProps {
  visible: boolean;
  slideIndex: number;
  stepIndex: number;
  semaphores?: SemaphoreItem[];
  alertBadge?: AlertBadge;
}

type ValueMap = Record<string, number | 'T' | 'F'>;

function toValueMap(items?: SemaphoreItem[]): ValueMap {
  const map: ValueMap = {};
  for (const item of items ?? []) {
    map[item.name] = item.value;
  }
  return map;
}

/**
 * Alt-ortada tam hizalı, mekanik tambur geçişli canlı semafor göstergesi.
 */
export function SemaphoreTopBar({
  visible,
  slideIndex,
  stepIndex,
  semaphores,
  alertBadge,
}: SemaphoreTopBarProps) {
  const lastCommittedRef = useRef<{
    slideIndex: number;
    stepIndex: number;
    values: ValueMap;
  }>({ slideIndex: -1, stepIndex: -1, values: {} });

  const [prevValuesForStep, setPrevValuesForStep] = useState<ValueMap>({});

  useEffect(() => {
    const last = lastCommittedRef.current;
    const currentValues = toValueMap(semaphores);

    if (last.slideIndex === slideIndex && last.stepIndex !== stepIndex) {
      setPrevValuesForStep(last.values);
    } else if (last.slideIndex !== slideIndex) {
      setPrevValuesForStep({});
    }

    lastCommittedRef.current = {
      slideIndex,
      stepIndex,
      values: currentValues,
    };
  }, [slideIndex, stepIndex, semaphores]);

  const computedItems = (semaphores ?? []).map((item) => {
    const prevValue = prevValuesForStep[item.name];
    const hasChanged = prevValue !== undefined && prevValue !== item.value;
    return {
      ...item,
      prevValue,
      hasChanged,
    };
  });

  const anyChanged = computedItems.some((item) => item.hasChanged);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-40 flex justify-center px-44">
      <AnimatePresence>
        {visible && computedItems.length > 0 ? (
          <motion.div
            key="semaphore-bottom-strip"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className={`flex items-center gap-1 rounded-xl border bg-[#EFECE5]/95 px-4 py-2 backdrop-blur-sm transition-shadow duration-300 ${
              alertBadge
                ? 'border-[#BE123C]/70 shadow-[0_4px_24px_rgba(190,18,60,0.22)]'
                : 'border-[#CFC9BE] shadow-[0_4px_16px_rgba(28,25,23,0.1)]'
            }`}
            role="status"
            aria-live="polite"
            aria-label="Canlı Semafor ve Değişken Durumu"
          >
            {computedItems.map((item, idx) => {
              const isChanged = item.hasChanged;
              const isReceded = anyChanged && !isChanged && !alertBadge;

              return (
                <div key={item.name} className="flex items-center">
                  {idx > 0 ? (
                    <span className="mx-1 h-8 w-px bg-[#D1CCC0]" aria-hidden="true" />
                  ) : null}

                  <div
                    className={`relative flex items-baseline gap-2.5 px-4 py-1 transition-opacity duration-300 ${
                      isReceded ? 'opacity-45' : 'opacity-100'
                    }`}
                  >
                    {isChanged ? (
                      <>
                        <motion.span
                          key={`pulse-${item.name}-${stepIndex}`}
                          initial={{ opacity: 0.55, scale: 0.88 }}
                          animate={{ opacity: 0, scale: 1.18 }}
                          transition={{ duration: 0.55, ease: 'easeOut' }}
                          className="pointer-events-none absolute inset-1 rounded-lg bg-amber-400/35"
                        />
                        <motion.span
                          layoutId={`changed-line-${item.name}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                          className="absolute inset-x-3 -bottom-0.5 h-[3.5px] rounded-full bg-[#B45309] shadow-[0_0_8px_rgba(180,83,9,0.5)]"
                        />
                      </>
                    ) : null}

                    <span
                      className={`font-ledger text-[17px] tracking-tight ${
                        isChanged
                          ? 'font-bold text-[#1C1917]'
                          : 'font-semibold text-[#57534E]'
                      }`}
                    >
                      {item.name}
                    </span>

                    <div className="relative inline-flex h-[34px] items-center overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={`${item.name}-val-${String(item.value)}`}
                          initial={isChanged ? { y: 18, opacity: 0, scale: 0.85 } : false}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          exit={{ y: -18, opacity: 0, scale: 0.85 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          className={`inline-block font-ledger text-[31px] font-bold leading-none tabular-nums ${
                            alertBadge && item.tone === 'danger'
                              ? 'text-[#BE123C]'
                              : isChanged
                                ? 'text-[#B45309]'
                                : 'text-[#1C1917]'
                          }`}
                        >
                          {item.value}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    {isChanged && item.prevValue !== undefined ? (
                      <motion.span
                        key={`${item.name}-delta-${String(item.prevValue)}-${String(item.value)}`}
                        initial={{ opacity: 0, x: -6, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                        className="font-ledger text-[15px] font-bold text-[#9A3412]"
                      >
                        ({item.prevValue}→{item.value})
                      </motion.span>
                    ) : null}
                  </div>
                </div>
              );
            })}

            <AnimatePresence>
              {alertBadge ? (
                <motion.div
                  key={alertBadge.text}
                  initial={{ opacity: 0, scale: 0.85, x: 8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.85, x: 8 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className="ml-2 flex items-center gap-2 rounded-lg bg-[#BE123C] px-4 py-1.5 text-white shadow-[0_0_18px_rgba(190,18,60,0.45)]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-white animate-ping" />
                  <span className="font-ledger text-[17px] font-bold tracking-[0.06em] uppercase whitespace-nowrap">
                    {alertBadge.text}
                  </span>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
