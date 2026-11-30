import type { CockroachCharacterProps } from './CockroachBase';
import { PusherShared, type PusherPalette } from './PusherShared';

const PUSHER_C_PALETTE: PusherPalette = {
  ariaLabel: 'Pusher C — Kibrit Gözcüsü',
  blazerLight: '#D8AC42',
  blazerMid: '#BA8B24',
  blazerDark: '#8A6312',
  blazerStroke: '#5C4008',
  lapelFill: '#C99B30',
  buttonFill: '#5A3114',
  shoeLight: '#3F3F46',
  shoeDark: '#09090B',
  shoeStroke: '#000000',
  shoeHighlight: '#D4D4D8',
  hasPocketSquare: false,
  tweedTexture: true,
};

/**
 * Pusher C (Kibrit Gözcüsü)
 * Referans: public/assets/reference/pusher-c.jpg
 * Hardal sarısı tüvit blazer ceket + parlak siyah rugan ayakkabı.
 */
export function PusherC(props: CockroachCharacterProps) {
  return <PusherShared palette={PUSHER_C_PALETTE} personality="pusher-c" {...props} />;
}
