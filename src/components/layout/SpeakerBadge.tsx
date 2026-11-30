import type { SpeakerName } from '../../config/speakers';

interface SpeakerBadgeProps {
  speaker: SpeakerName;
  isMuted?: boolean;
}

/**
 * Ekranın en sol alt köşesinde sade konuşmacı rozeti (+ yalnızca sessize alındığında küçük M göstergesi).
 */
export function SpeakerBadge({ speaker, isMuted = false }: SpeakerBadgeProps) {
  return (
    <div className="pointer-events-none absolute bottom-3.5 left-7 z-40 flex items-center gap-2">
      <div
        className="flex items-center gap-2.5 rounded-full bg-[#FAF9F5]/95 px-4 py-2 border border-paper-border shadow-sm"
        aria-label={`Konuşmacı: ${speaker}`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-accent-amber" />
        <span className="text-[17px] font-bold tracking-tight text-paper-ink leading-none">
          {speaker}
        </span>
      </div>

      {isMuted ? (
        <span className="rounded-full border border-paper-border bg-[#292524] px-3 py-1.5 font-ledger text-[13px] font-bold text-[#FAF9F5] shadow-sm">
          Sessiz (M)
        </span>
      ) : null}
    </div>
  );
}
