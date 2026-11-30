import { AnimatePresence, motion } from 'framer-motion';
import { SLIDES } from '../../data/slides';
import { usePresentationStep } from '../../engine/usePresentationStep';

/**
 * Özellik #4 — Alt İlerleme Çubuğu ve Hızlı Slayt Atlama Menüsü ('G' tuşu / buton)
 */
export function SlideNavHud() {
  const {
    slideIndex,
    totalSlides,
    isSlideMapOpen,
    setSlideMapOpen,
    setSimulatorOpen,
    goToSlide,
  } = usePresentationStep();

  const progressPct =
    totalSlides > 1 ? (slideIndex / (totalSlides - 1)) * 100 : 100;

  return (
    <>
      {/* En Altta İnce İlerleme Çizgisi */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-[3px] bg-stone-300/60">
        <div
          style={{ width: `${progressPct}%` }}
          className="h-full bg-accent-amber transition-all duration-300 ease-out"
        />
      </div>

      {/* Sağ Alt Hızlı Slayt Atlama Hapı */}
      <button
        type="button"
        onClick={() => {
          const next = !isSlideMapOpen;
          setSlideMapOpen(next);
          if (next) setSimulatorOpen(false);
        }}
        className="pointer-events-auto absolute bottom-3.5 right-7 z-40 flex items-center gap-1.5 rounded-full border border-paper-border bg-[#FAF9F5]/95 px-3.5 py-2 font-ledger text-[14px] font-bold text-paper-ink shadow-sm hover:border-amber-500 hover:bg-amber-50 transition-colors cursor-pointer"
        title="Hızlı Slayt Menüsü (G)"
      >
        <span>
          {String(slideIndex + 1).padStart(2, '0')}/{totalSlides}
        </span>
        <span className="text-paper-muted">• Slayt (G)</span>
      </button>

      {/* Hızlı Slayt Atlama Menüsü */}
      <AnimatePresence>
        {isSlideMapOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-auto fixed inset-0 z-[70] flex items-end justify-end bg-stone-950/35 p-16"
            onClick={() => setSlideMapOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-2xl border-2 border-paper-border bg-[#FAF9F5] p-4 shadow-2xl"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-paper-border pb-2">
                <span className="font-ledger text-[15px] font-bold text-paper-ink">
                  Hızlı Slayt Atlama
                </span>
                <button
                  type="button"
                  onClick={() => setSlideMapOpen(false)}
                  className="rounded-lg px-2 py-0.5 font-ledger text-[13px] font-bold text-paper-muted hover:bg-stone-200 cursor-pointer"
                >
                  Esc
                </button>
              </div>

              <div className="flex max-h-[420px] flex-col gap-1.5 overflow-y-auto pr-1">
                {SLIDES.map((s) => {
                  const isCurrent = s.index === slideIndex;
                  return (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => goToSlide(s.index)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                          : 'border-transparent bg-white/80 text-paper-ink hover:border-paper-border hover:bg-white'
                      }`}
                    >
                      <span className="truncate text-[15px]">
                        <span className="mr-2 font-ledger text-[14px] text-paper-muted">
                          {String(s.index + 1).padStart(2, '0')}
                        </span>
                        {s.title}
                      </span>
                      <span className="ml-2 shrink-0 font-ledger text-[12px] text-paper-muted">
                        {s.steps.length} adım
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
