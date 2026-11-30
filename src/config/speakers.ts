export type SpeakerName =
  | 'Mahmut'
  | 'Mehmet Can'
  | 'Semih'
  | 'Mahmut • Mehmet Can • Semih';

export const SLIDE_SPEAKERS: Record<number, SpeakerName> = {
  0: 'Mahmut • Mehmet Can • Semih', // Kapak
  1: 'Mahmut',                      // Gündem
  2: 'Mahmut',                      // 4 Thread & OS Analojisi
  3: 'Mahmut',                      // 3 Versiyon
  4: 'Mehmet Can',                  // Agent A, B, C
  5: 'Mehmet Can',                  // Doğal Çözüm & Deadlock #6
  6: 'Mehmet Can',                  // Parnas'ın Fikri: Pushers
  7: 'Semih',                       // Pusher A + Mutex + Boolean
  8: 'Semih',                       // Generalized Smokers Kaos
  9: 'Semih',                       // Scoreboard Deseni
  10: 'Mahmut • Mehmet Can • Semih', // Kapanış
};

export function getSpeakerForSlide(slideIndex: number): SpeakerName {
  return SLIDE_SPEAKERS[slideIndex] ?? 'Mahmut • Mehmet Can • Semih';
}
