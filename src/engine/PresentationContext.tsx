import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { DeckContext } from 'spectacle';
import { SLIDES, type SlideData, type SlideStep } from '../data/slides';
import { playStepSound, soundEngine } from './soundEngine';

export interface PresentationContextValue {
  slideIndex: number;
  stepIndex: number;
  direction: 1 | -1;
  currentSlide: SlideData;
  currentStep: SlideStep;
  totalSlides: number;
  totalSteps: number;
  isFullscreen: boolean;
  isMuted: boolean;
  /** R tuşuna her basıldığında artar; aktif sahnenin mevcut adım animasyonunu baştan oynatır */
  replayCount: number;
  getStepForSlide: (index: number) => number;
  goNext: () => void;
  goPrev: () => void;
  replayCurrentStep: () => void;
  toggleMute: () => void;
  toggleFullscreen: () => void;
  _registerDeckControls: (controls: DeckControls) => void;
  _syncSlideFromDeck: (deckSlideIndex: number) => void;
}

interface DeckControls {
  skipTo: (options: { slideIndex: number; stepIndex: number }) => void;
}

export const PresentationContext = createContext<PresentationContextValue | null>(null);

export function PresentationProvider({ children }: { children: ReactNode }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [stepBySlide, setStepBySlide] = useState<Record<number, number>>({});
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  const deckControlsRef = useRef<DeckControls | null>(null);
  const stateRef = useRef({ slideIndex: 0, stepIndex: 0 });

  const currentSlide = SLIDES[slideIndex] ?? SLIDES[0];
  const rawStep = stepBySlide[slideIndex] ?? 0;
  const maxStep = Math.max(0, currentSlide.steps.length - 1);
  const stepIndex = Math.min(Math.max(0, rawStep), maxStep);
  const currentStep = currentSlide.steps[stepIndex] ?? currentSlide.steps[0];

  stateRef.current = { slideIndex, stepIndex };

  const _registerDeckControls = useCallback((controls: DeckControls) => {
    deckControlsRef.current = controls;
  }, []);

  const _syncSlideFromDeck = useCallback((deckSlideIndex: number) => {
    const clamped = Math.min(Math.max(0, deckSlideIndex), SLIDES.length - 1);
    setSlideIndex((prev) => (prev === clamped ? prev : clamped));
  }, []);

  const goNext = useCallback(() => {
    const { slideIndex: curSlide, stepIndex: curStep } = stateRef.current;
    const slide = SLIDES[curSlide];
    if (!slide) return;

    setDirection(1);

    if (curStep < slide.steps.length - 1) {
      const nextStep = curStep + 1;
      setStepBySlide((prev) => ({ ...prev, [curSlide]: nextStep }));
      playStepSound(curSlide, nextStep);
      return;
    }

    if (curSlide < SLIDES.length - 1) {
      const nextSlide = curSlide + 1;
      setStepBySlide((prev) => ({ ...prev, [nextSlide]: 0 }));
      setSlideIndex(nextSlide);
      deckControlsRef.current?.skipTo({ slideIndex: nextSlide, stepIndex: 0 });
      playStepSound(nextSlide, 0);
    }
  }, []);

  const goPrev = useCallback(() => {
    const { slideIndex: curSlide, stepIndex: curStep } = stateRef.current;
    setDirection(-1);

    if (curStep > 0) {
      const prevStep = curStep - 1;
      setStepBySlide((prev) => ({ ...prev, [curSlide]: prevStep }));
      return;
    }

    if (curSlide > 0) {
      const prevSlide = curSlide - 1;
      const lastStepOfPrev = Math.max(0, SLIDES[prevSlide].steps.length - 1);
      setStepBySlide((prev) => ({ ...prev, [prevSlide]: lastStepOfPrev }));
      setSlideIndex(prevSlide);
      deckControlsRef.current?.skipTo({ slideIndex: prevSlide, stepIndex: 0 });
    }
  }, []);

  const replayCurrentStep = useCallback(() => {
    const { slideIndex: curSlide, stepIndex: curStep } = stateRef.current;
    setReplayCount((c) => c + 1);
    playStepSound(curSlide, curStep);
  }, []);

  const toggleMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.flip();
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const getStepForSlide = useCallback(
    (index: number) => {
      const slide = SLIDES[index];
      if (!slide) return 0;
      const stored = stepBySlide[index] ?? 0;
      return Math.min(Math.max(0, stored), Math.max(0, slide.steps.length - 1));
    },
    [stepBySlide],
  );

  const value = useMemo<PresentationContextValue>(
    () => ({
      slideIndex,
      stepIndex,
      direction,
      currentSlide,
      currentStep,
      totalSlides: SLIDES.length,
      totalSteps: currentSlide.steps.length,
      isFullscreen,
      isMuted,
      replayCount,
      getStepForSlide,
      goNext,
      goPrev,
      replayCurrentStep,
      toggleMute,
      toggleFullscreen,
      _registerDeckControls,
      _syncSlideFromDeck,
    }),
    [
      slideIndex,
      stepIndex,
      direction,
      currentSlide,
      currentStep,
      isFullscreen,
      isMuted,
      replayCount,
      getStepForSlide,
      goNext,
      goPrev,
      replayCurrentStep,
      toggleMute,
      toggleFullscreen,
      _registerDeckControls,
      _syncSlideFromDeck,
    ],
  );

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
}

/**
 * Spectacle <Deck> içinde çalışır: DeckContext ile PresentationProvider'ı köprüler
 * ve tüm sunum kısayollarını (Sağ/Sol Ok, Space, R, F, M) deterministik olarak yönetir.
 */
export function DeckKeyboardBridge() {
  const deck = useContext(DeckContext);
  const pres = useContext(PresentationContext);

  useEffect(() => {
    if (!pres) return;
    pres._registerDeckControls({ skipTo: deck.skipTo });
  }, [pres, deck.skipTo]);

  useEffect(() => {
    if (!pres) return;
    pres._syncSlideFromDeck(deck.activeView.slideIndex);
  }, [pres, deck.activeView.slideIndex]);

  useEffect(() => {
    if (!pres) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const keyLower = event.key.toLowerCase();

      // Spectacle yerleşik overview / presenter / print / export / command bar engellenir
      if (
        (event.altKey && ['o', 'p', 'r', 'e'].includes(keyLower)) ||
        ((event.ctrlKey || event.metaKey) && keyLower === 'k') ||
        ((event.ctrlKey || event.metaKey) &&
          event.shiftKey &&
          ['o', 'p', 'd', 'r', 'e'].includes(keyLower))
      ) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key === 'ArrowRight' || event.code === 'Space' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        pres.goNext();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        pres.goPrev();
        return;
      }

      if (keyLower === 'r') {
        event.preventDefault();
        event.stopPropagation();
        pres.replayCurrentStep();
        return;
      }

      if (keyLower === 'm') {
        event.preventDefault();
        event.stopPropagation();
        pres.toggleMute();
        return;
      }

      if (keyLower === 'f') {
        event.preventDefault();
        event.stopPropagation();
        pres.toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, [pres]);

  return null;
}
