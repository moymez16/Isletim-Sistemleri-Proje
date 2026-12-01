import { motion } from 'framer-motion';
import { Deck, Slide } from 'spectacle';
import { isFeatureEnabled } from './config/features';
import { CodePanel } from './components/code/CodePanel';
import { PresenterHint } from './components/code/PresenterHint';
import { DeckOverlay } from './components/layout/DeckOverlay';
import { SplitSlideLayout } from './components/layout/SplitSlideLayout';
import { Scene00Cover } from './components/scenes/Scene00Cover';
import { Scene01Agenda } from './components/scenes/Scene01Agenda';
import { Scene02Analogy } from './components/scenes/Scene02Analogy';
import { Scene03Versions } from './components/scenes/Scene03Versions';
import { Scene04Agents } from './components/scenes/Scene04Agents';
import { Scene05Deadlock } from './components/scenes/Scene05Deadlock';
import { Scene06PushersIntro } from './components/scenes/Scene06PushersIntro';
import { Scene07PusherSolution } from './components/scenes/Scene07PusherSolution';
import { Scene08GeneralizedChaos } from './components/scenes/Scene08GeneralizedChaos';
import { Scene09Scoreboard } from './components/scenes/Scene09Scoreboard';
import { Scene10Conclusion } from './components/scenes/Scene10Conclusion';
import { SceneQuizStage } from './components/scenes/SceneQuizStage';
import { SLIDES, type ConceptCardItem, type SlideData } from './data/slides';
import {
  PresentationProvider,
  usePresentationStep,
} from './engine/usePresentationStep';

const spectacleTheme = {
  /**
   * 1600.8 x 900.45 tam 16:9 oranındadır ve herhangi bir tam sayı monitör/projeksiyon
   * çözünürlüğünde (ör. 1600x900) Spectacle'ın 1/(1-scaleFactor) = 0/0 NaN hatasını önler.
   */
  size: {
    width: 1600.8,
    height: 900.45,
  },
  colors: {
    primary: '#1C1917',
    secondary: '#1C1917',
    tertiary: '#F4F2ED',
    quaternary: '#F59E0B',
    quinary: '#E7E5E0',
  },
  fonts: {
    header: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
    text: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
    monospace: '"JetBrains Mono", ui-monospace, monospace',
  },
  backdropStyle: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#F4F2ED',
  },
};

const cleanTransition = isFeatureEnabled(4)
  ? {
      from: { opacity: 0, transform: 'translateX(20px)' },
      enter: { opacity: 1, transform: 'translateX(0px)' },
      leave: { opacity: 0, transform: 'translateX(-20px)' },
    }
  : {
      from: { opacity: 0 },
      enter: { opacity: 1 },
      leave: { opacity: 0 },
    };

/**
 * Her slaytın sol %55 GSAP/SVG sahnesini döndürür (R ile tekrar oynatma destekli).
 */
function renderLeftStage(slide: SlideData, stepIndex: number, replayKey: number) {
  switch (slide.index) {
    case 1:
      return <Scene01Agenda stepIndex={stepIndex} replayKey={replayKey} />;
    case 2:
      return <Scene02Analogy stepIndex={stepIndex} replayKey={replayKey} />;
    case 3:
      return <Scene03Versions stepIndex={stepIndex} replayKey={replayKey} />;
    case 4:
      return <Scene04Agents stepIndex={stepIndex} replayKey={replayKey} />;
    case 5:
      return <Scene05Deadlock stepIndex={stepIndex} replayKey={replayKey} />;
    case 6:
      return <Scene06PushersIntro stepIndex={stepIndex} replayKey={replayKey} />;
    case 7:
      return <Scene07PusherSolution stepIndex={stepIndex} replayKey={replayKey} />;
    case 8:
      return <Scene08GeneralizedChaos stepIndex={stepIndex} replayKey={replayKey} />;
    case 9:
      return <Scene09Scoreboard stepIndex={stepIndex} replayKey={replayKey} />;
    case 10:
      return <Scene10Conclusion stepIndex={stepIndex} replayKey={replayKey} />;
    case 11:
      return <SceneQuizStage questionNumber={1} stepIndex={stepIndex} replayKey={replayKey} />;
    case 12:
      return <SceneQuizStage questionNumber={2} stepIndex={stepIndex} replayKey={replayKey} />;
    case 13:
    default:
      return <SceneQuizStage questionNumber={3} stepIndex={stepIndex} replayKey={replayKey} />;
  }
}

const CARD_ACCENT_ACTIVE: Record<NonNullable<ConceptCardItem['accent']>, string> = {
  amber: 'border-accent-amber bg-amber-50/80 shadow-md',
  success: 'border-accent-success bg-emerald-50/80 shadow-md',
  danger: 'border-accent-danger bg-rose-50/80 shadow-md',
  neutral: 'border-paper-ink/40 bg-paper-bg shadow-md',
};

const CARD_BADGE_ACTIVE: Record<NonNullable<ConceptCardItem['accent']>, string> = {
  amber: 'bg-accent-amber/20 text-amber-900',
  success: 'bg-accent-success/20 text-emerald-900',
  danger: 'bg-accent-danger/15 text-rose-900',
  neutral: 'bg-paper-stage text-paper-ink',
};

function ConceptCardsPanel({
  cards,
  stepIndex,
  closingTagline,
}: {
  cards: ConceptCardItem[];
  stepIndex: number;
  closingTagline?: string;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-5 p-8">
      {cards.map((card, idx) => {
        const isActive = idx === stepIndex;
        const isRevealed = idx <= stepIndex;
        const accent = card.accent ?? 'amber';
        const isLockedAnswer = Boolean(card.hiddenUntilActive && !isRevealed);

        return (
          <motion.div
            key={card.id}
            initial={false}
            animate={{
              scale: isActive ? 1.018 : 1,
              y: isActive ? -2 : 0,
              opacity: isLockedAnswer ? 0.65 : isActive ? 1 : isRevealed ? 0.84 : 0.36,
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className={`rounded-2xl border-2 px-6 py-5 transition-colors duration-300 ${
              isLockedAnswer
                ? 'border-dashed border-paper-border bg-paper-stage/60'
                : isActive
                  ? CARD_ACCENT_ACTIVE[accent]
                  : isRevealed
                    ? 'border-paper-border/90 bg-paper-bg/90'
                    : 'border-paper-border/50 bg-paper-bg/40'
            }`}
          >
            {isLockedAnswer ? (
              <div className="flex flex-col items-center justify-center py-4 text-center">
                <span className="rounded-full bg-paper-ink px-4 py-1 font-ledger text-[15px] font-bold text-amber-400">
                  🔒 CEVAP GİZLİ
                </span>
                <p className="mt-2.5 text-[19px] font-bold text-paper-muted">
                  Sınıftan tahminleri aldıktan sonra cevabı ve tiyatroyu açmak için Space / Sağ Ok tuşuna basın.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-2 flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-ledger text-[15px] font-bold whitespace-nowrap transition-colors duration-300 ${
                      isActive
                        ? CARD_BADGE_ACTIVE[accent]
                        : 'bg-paper-stage text-paper-muted'
                    }`}
                  >
                    {card.badge}
                  </span>
                  <h2 className="text-[25px] font-extrabold text-paper-ink leading-snug">
                    {card.title}
                  </h2>
                </div>

                <p className="text-[20px] font-medium text-[#3F3B37] leading-relaxed">
                  {card.body}
                </p>

                {card.highlights && card.highlights.length > 0 ? (
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {card.highlights.map((chip, cIdx) => (
                      <motion.span
                        key={chip}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : isRevealed ? 0.78 : 0.4,
                          y: isActive ? 0 : 2,
                        }}
                        transition={{ duration: 0.25, delay: isActive ? cIdx * 0.06 : 0 }}
                        className="rounded-xl border border-paper-border bg-white/95 px-3.5 py-1.5 font-ledger text-[15px] font-bold text-paper-ink shadow-sm"
                      >
                        {chip}
                      </motion.span>
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </motion.div>
        );
      })}

      {closingTagline ? (
        <motion.div
          initial={false}
          animate={{
            scale: stepIndex >= cards.length - 1 ? 1.02 : 0.98,
            opacity: stepIndex >= cards.length - 1 ? 1 : 0.36,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className={`mt-2 rounded-2xl border-2 px-6 py-4 text-center transition-colors duration-300 ${
            stepIndex >= cards.length - 1
              ? 'border-accent-amber bg-paper-ink text-paper-bg shadow-[0_8px_24px_rgba(245,158,11,0.22)]'
              : 'border-paper-border/50 bg-paper-stage/40 text-paper-muted'
          }`}
        >
          <p className="text-[23px] font-extrabold tracking-tight">{closingTagline}</p>
        </motion.div>
      ) : null}
    </div>
  );
}

function SlideContent({ slide }: { slide: SlideData }) {
  const { slideIndex: activeSlideIndex, replayCount, getStepForSlide } =
    usePresentationStep();

  // Performans Optimizasyonu: Spectacle pasif slaytları unmount etmez (display:none tutar).
  // Aktif olmayan slaytların sahne/GSAP/karakter ağaçlarını render etmeyerek CPU yükünü %90+ düşürürüz.
  if (activeSlideIndex !== slide.index) {
    return <div className="h-full w-full bg-paper-bg" />;
  }

  const stepIndex = getStepForSlide(slide.index);
  const currentStep = slide.steps[stepIndex] ?? slide.steps[0];
  const slideReplayKey = replayCount;

  if (slide.layout === 'cover') {
    return <Scene00Cover slide={slide} replayKey={slideReplayKey} />;
  }

  if (slide.layout === 'split-code' && slide.code) {
    return (
      <SplitSlideLayout
        title={slide.title}
        eyebrow={slide.eyebrow}
        slideIndex={slide.index}
        darkRightPanel
        reserveTopBarSpace={slide.showTopSemaphoreBar}
        leftStage={renderLeftStage(slide, stepIndex, slideReplayKey)}
        rightPanel={
          <div className="flex h-full w-full flex-col">
            <CodePanel
              code={slide.code}
              bookRef={slide.bookRef}
              highlightLines={currentStep.highlightLines}
              highlightTone={currentStep.highlightTone}
              stepIndex={stepIndex}
              totalSteps={slide.steps.length}
            />
            <PresenterHint
              hint={currentStep.hint}
              tone={currentStep.highlightTone}
              stepKey={`${slide.index}-${stepIndex}`}
            />
          </div>
        }
      />
    );
  }

  return (
    <SplitSlideLayout
      title={slide.title}
      eyebrow={slide.eyebrow}
      slideIndex={slide.index}
      darkRightPanel={false}
      reserveTopBarSpace={false}
      leftStage={renderLeftStage(slide, stepIndex, slideReplayKey)}
      rightPanel={
        <ConceptCardsPanel
          cards={slide.cards ?? []}
          stepIndex={stepIndex}
          closingTagline={slide.closingTagline}
        />
      }
    />
  );
}

export function App() {
  return (
    <PresentationProvider>
      <Deck
        theme={spectacleTheme}
        transition={cleanTransition}
        template={() => <DeckOverlay />}
      >
        {SLIDES.map((slide) => (
          <Slide
            key={slide.index}
            id={`slide-${slide.index}`}
            padding={0}
            backgroundColor="#F4F2ED"
            textColor="#1C1917"
          >
            <SlideContent slide={slide} />
          </Slide>
        ))}
      </Deck>
    </PresentationProvider>
  );
}

export default App;
