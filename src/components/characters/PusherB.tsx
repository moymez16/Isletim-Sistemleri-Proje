import type { CockroachCharacterProps } from './CockroachBase';
import { PusherShared, type PusherPalette } from './PusherShared';

const PUSHER_B_PALETTE: PusherPalette = {
  ariaLabel: 'Pusher B — Kağıt Gözcüsü',
  blazerLight: '#3B6EE8',
  blazerMid: '#2350C2',
  blazerDark: '#163587',
  blazerStroke: '#0F2460',
  lapelFill: '#2E5ED6',
  buttonFill: '#122B70',
  shoeLight: '#FFFFFF',
  shoeDark: '#CBD5E1',
  shoeStroke: '#64748B',
  shoeHighlight: '#FFFFFF',
  hasPocketSquare: true,
  tweedTexture: false,
};

/**
 * Pusher B (Kağıt Gözcüsü)
 * Referans: public/assets/reference/pusher-b.jpg
 * Kobalt mavisi blazer ceket (beyaz mendilli) + parlak beyaz rugan ayakkabı.
 */
export function PusherB(props: CockroachCharacterProps) {
  return <PusherShared palette={PUSHER_B_PALETTE} personality="pusher-b" {...props} />;
}
