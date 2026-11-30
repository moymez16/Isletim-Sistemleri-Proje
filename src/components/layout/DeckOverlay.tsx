import { isFeatureEnabled } from '../../config/features';
import { getSpeakerForSlide } from '../../config/speakers';
import {
  DeckKeyboardBridge,
  usePresentationStep,
} from '../../engine/usePresentationStep';
import { LiveSimulatorDrawer } from './LiveSimulatorDrawer';
import { SemaphoreTopBar } from './SemaphoreTopBar';
import { SlideNavHud } from './SlideNavHud';
import { SpeakerBadge } from './SpeakerBadge';

/**
 * Spectacle <Deck> üst katmanı:
 * - Klavye kontrol köprüsü (Sağ Ok / Space / Sol Ok / R / F / M / S / G / Esc)
 * - Alt-orta canlı SemaphoreTopBar (KESİNLİKLE yalnızca Slayt 4–9'da)
 * - Sol-alt sade SpeakerBadge (+ sessize alındığında M göstergesi)
 * - Özellik #2: LiveSimulatorDrawer ('S')
 * - Özellik #4: SlideNavHud (İlerleme çizgisi + 'G' menüsü)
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
      {isFeatureEnabled(2) ? <LiveSimulatorDrawer /> : null}
      {isFeatureEnabled(4) ? <SlideNavHud /> : null}
    </>
  );
}
