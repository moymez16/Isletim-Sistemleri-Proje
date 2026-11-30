import type { ReactNode } from 'react';

interface SplitSlideLayoutProps {
  /** Erişilebilirlik için slayt başlığı (görsel üst başlık kaldırıldı — tam boy panel) */
  title: string;
  eyebrow?: string;
  slideIndex: number;
  /** Sol %55 animasyon sahnesi */
  leftStage: ReactNode;
  /** Sağ %45 kod editörü veya kavram kartları */
  rightPanel: ReactNode;
  /** Sağ panel koyu kod editörü temasında mı? (Slayt 4–9) */
  darkRightPanel?: boolean;
  /** Slayt 4–9'da alt-orta semafor göstergesi için alt boşluk bırak */
  reserveTopBarSpace?: boolean;
}

/**
 * Kilitli %55 Sol Sahne / %45 Sağ Panel — Tam Dikey Yükseklik Düzeni (Seçenek 2).
 * Üst başlık ve kitap sayfa satırı kaldırılarak tüm dikey alan sahne ve koda ayrılmıştır.
 */
export function SplitSlideLayout({
  title,
  leftStage,
  rightPanel,
  darkRightPanel = false,
  reserveTopBarSpace = false,
}: SplitSlideLayoutProps) {
  return (
    <div
      className={`relative flex flex-1 h-full w-full flex-col bg-paper-bg text-paper-ink px-7 pt-5 ${
        reserveTopBarSpace ? 'pb-[88px]' : 'pb-14'
      }`}
      aria-label={title}
    >
      {/* Kilitli %55 Sol / %45 Sağ Tam Boy Gövde */}
      <div className="flex flex-1 min-h-0 w-full gap-6">
        {/* Sol Panel: %55 Tam Dolu Sahne */}
        <section
          className="relative w-[55%] h-full rounded-2xl bg-paper-stage border border-paper-border/90 overflow-hidden shadow-sm"
          aria-label="Animasyon Sahnesi"
        >
          {leftStage}
        </section>

        {/* Sağ Panel: %45 Tam Dikey Kod Editörü veya Kavram Kartları */}
        <section
          className={`relative w-[45%] h-full rounded-2xl overflow-hidden flex flex-col ${
            darkRightPanel
              ? 'bg-editor-bg text-slate-100 border border-slate-700/70 shadow-md'
              : 'bg-white/80 text-paper-ink border border-paper-border/90 shadow-sm'
          }`}
          aria-label={darkRightPanel ? 'Kod Paneli' : 'İçerik Paneli'}
        >
          {rightPanel}
        </section>
      </div>
    </div>
  );
}
