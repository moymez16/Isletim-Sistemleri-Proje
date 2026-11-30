import { getSpeakerForSlide } from '../../config/speakers';
import {
  DeckKeyboardBridge,
  usePresentationStep,
} from '../../engine/usePresentationStep';
import { SemaphoreTopBar } from './SemaphoreTopBar';
import { SpeakerBadge } from './SpeakerBadge';

/**
 * Spectacle <Deck> üst katmanı:
 * - Klavye kontrol köprüsü (Sağ Ok / Space / Sol Ok / R / F / M + Spectacle menü engeli)
 * - Alt-orta canlı SemaphoreTopBar (KESİNLİKLE yalnızca Slayt 4–9'da)
 * - Sol-alt sade SpeakerBadge (+ sessize alındığında M göstergesi)
 */
export function DeckOverlay() {
  const { slideIndex, currentSlide, currentStep, isMuted } = usePresentationStep();
  const speaker = getSpeakerForSlide(slideIndex);

  const isSemaphoreBarVisible =
    currentSlide.showTopSemaphoreBar && slideIndex >= 4 && slideIndex <= 9;

  return (
    <>
      <DeckKeyboardBridge />
      <SemaphoreTopBar
        visible={isSemaphoreBarVisible}
        slideIndex={slideIndex}
        stepIndex={currentStep.stepIndex}
        semaphores={currentStep.semaphores}
        alertBadge={currentStep.alertBadge}
      />
      <SpeakerBadge speaker={speaker} isMuted={isMuted} />
    </>
  );
}
