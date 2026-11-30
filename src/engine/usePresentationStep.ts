import { useContext } from 'react';
import {
  DeckKeyboardBridge,
  PresentationContext,
  PresentationProvider,
  type PresentationContextValue,
} from './PresentationContext';

/**
 * Sunumun deterministik adım motoruna (ileri / birebir geri sarma / tam ekran) erişim kancası.
 */
export function usePresentationStep(): Omit<
  PresentationContextValue,
  '_registerDeckControls' | '_syncSlideFromDeck'
> {
  const ctx = useContext(PresentationContext);
  if (!ctx) {
    throw new Error('usePresentationStep yalnızca PresentationProvider içinde kullanılabilir.');
  }
  return ctx;
}

export { DeckKeyboardBridge, PresentationProvider };
