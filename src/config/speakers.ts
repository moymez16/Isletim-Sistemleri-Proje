export type SpeakerName =
  | 'Mahmut'
  | 'Mehmet Can'
  | 'Semih'
  | 'Mahmut • Mehmet Can • Semih';

export const SLIDE_SPEAKERS: Record<number, SpeakerName> = {
  0: 'Mahmut • Mehmet Can • Semih', // Kapak (Hep birlikte)
  1: 'Semih',                       // Gündem (İlk 4 slayt: 1-4)
  2: 'Semih',                       // 4 Thread & OS Analojisi
  3: 'Semih',                       // 3 Versiyon
  4: 'Semih',                       // Agent A, B, C
  5: 'Mehmet Can',                  // Doğal Çözüm & Deadlock #6 (Sonraki 4 slayt: 5-8)
  6: 'Mehmet Can',                  // Parnas'ın Fikri: Pushers
  7: 'Mehmet Can',                  // Pusher A + Mutex + Boolean
  8: 'Mehmet Can',                  // Generalized Smokers Kaos
  9: 'Mahmut',                      // Scoreboard Deseni (Son 2 slayt: 9-10)
  10: 'Mahmut',                     // Kapanış
  11: 'Mahmut • Mehmet Can • Semih', // Sıra Sizde! Soru 1
  12: 'Mahmut • Mehmet Can • Semih', // Sıra Sizde! Soru 2
  13: 'Mahmut • Mehmet Can • Semih', // Sıra Sizde! Soru 3
};

export function getSpeakerForSlide(slideIndex: number): SpeakerName {
  return SLIDE_SPEAKERS[slideIndex] ?? 'Mahmut • Mehmet Can • Semih';
}
