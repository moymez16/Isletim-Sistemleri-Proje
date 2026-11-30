/**
 * Modüler Özellik Kontrolü (#1 - #6)
 * Beğenilmeyen herhangi bir özellik numarasına göre buradan tek satırda kapatılabilir.
 */
export const PRESENTATION_FEATURES = {
  /** #1: Gerçekçi sahne yürüyüşü/sarma aksiyonları + animasyonlu konuşma balonları */
  1: true,
  /** #2: Sağ alt köşeden açılan interaktif Canlı Simülatör çekmecesi ('S' tuşu / buton) */
  2: true,
  /** #3: Slayt 7 için interaktif Parnas Bitwise Kod Çözücü mini panosu */
  3: true,
  /** #4: Alt ilerleme çizgisi, hızlı slayt atlama menüsü ve sinematik slayt geçişi */
  4: true,
  /** #5: 7 karaktere özgü ruh hali ve imza animasyonları (kibrit sallama, uyuklama vb.) */
  5: true,
  /** #6: 08/11 Slayt 7'de Bitwise kombinasyonuna göre uyanan/uyuyan sahne senkronizasyonu */
  6: true,
  /** #7: Zenginleştirilmiş Web Audio sahne, dekor, aksiyon ve etkileşim ses efektleri */
  7: true,
} as const;

export type FeatureId = keyof typeof PRESENTATION_FEATURES;

export function isFeatureEnabled(id: FeatureId): boolean {
  return PRESENTATION_FEATURES[id];
}
