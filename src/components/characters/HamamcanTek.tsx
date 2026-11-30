import type { CockroachCharacterProps } from './CockroachBase';
import { PusherShared, type PusherPalette } from './PusherShared';

const HAMAMCAN_PALETTE: PusherPalette = {
  ariaLabel: 'Hamamcan Tek — Tütün Gözcüsü (Pusher A)',
  blazerLight: '#E59AA3',
  blazerMid: '#D47B87',
  blazerDark: '#A8525F',
  blazerStroke: '#7B3440',
  lapelFill: '#DE8B96',
  buttonFill: '#9B4652',
  shoeLight: '#E11D48',
  shoeDark: '#881337',
  shoeStroke: '#500724',
  shoeHighlight: '#FDA4AF',
  hasPocketSquare: false,
  tweedTexture: true,
};

/**
 * Hamamcan Tek (Pusher A — Tütün Gözcüsü)
 * Referans: public/assets/reference/hamamcan-tek.jpg
 * Pembe tüvit blazer ceket (beyaz manşetli) + parlak kırmızı rugan ayakkabı.
 */
export function HamamcanTek(props: CockroachCharacterProps) {
  return <PusherShared palette={HAMAMCAN_PALETTE} personality="hamamcan" {...props} />;
}
