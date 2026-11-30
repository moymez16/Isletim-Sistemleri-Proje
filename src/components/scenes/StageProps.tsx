import type { ReactNode } from 'react';

/**
 * Ortak 2.5B Vektör Sahne Nesneleri (Seçenek 2 — Maksimum Projeksiyon Ölçeği):
 * İkon içi mikro SVG yazıları kaldırılarak tamamı keskin, büyük HTML rozetlere dönüştürülmüştür.
 */

export function BrassBellSvg({
  active = false,
  ringing = false,
  label = 'agentSem',
  value,
  showBadge = true,
  className = 'w-20 h-14',
}: {
  active?: boolean;
  ringing?: boolean;
  label?: string;
  value?: number;
  showBadge?: boolean;
  className?: string;
}) {
  return (
    <div className="inline-flex flex-col items-center">
      <svg viewBox="0 0 120 84" className={className} fill="none">
        {active ? (
          <ellipse cx="60" cy="64" rx="48" ry="16" fill="#10B981" opacity="0.22" />
        ) : null}
        {ringing ? (
          <>
            <path
              d="M20 32 C12 22, 14 10, 24 6"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M100 32 C108 22, 106 10, 96 6"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        ) : null}

        <ellipse cx="60" cy="72" rx="40" ry="8.5" fill="#292524" />
        <rect x="22" y="65" width="76" height="7" rx="3.5" fill="#44403C" />

        <path
          d="M26 65 C26 35, 94 35, 94 65 Z"
          fill={active ? '#F59E0B' : '#A8A29E'}
          stroke={active ? '#78350F' : '#44403C'}
          strokeWidth="2.4"
        />
        <path
          d="M39 59 C41 44, 51 41, 56 41"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />

        <rect
          x="56"
          y={ringing ? '31' : '27'}
          width="8"
          height="8"
          rx="2"
          fill="#78350F"
        />
        <ellipse
          cx="60"
          cy={ringing ? '30' : '26'}
          rx="10"
          ry="4"
          fill={active ? '#FBBF24' : '#D6D3D1'}
          stroke="#44403C"
          strokeWidth="1.8"
        />
      </svg>

      {showBadge ? (
        <span
          className={`mt-1 rounded-lg px-2.5 py-0.5 font-ledger text-[16px] font-bold leading-tight whitespace-nowrap text-white shadow-sm ${
            active ? 'bg-[#065F46]' : 'bg-[#292524]'
          }`}
        >
          {value !== undefined ? `${label}=${value}` : label}
        </span>
      ) : null}
    </div>
  );
}

export function TobaccoItemSvg({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={className} fill="none">
      <ellipse cx="50" cy="56" rx="34" ry="8" fill="#1C1917" opacity="0.16" />
      <path
        d="M14 49 C26 22, 60 12, 88 15 C82 39, 63 54, 38 56 C25 57, 18 53, 14 49 Z"
        fill="#B47B38"
        stroke="#5C3A14"
        strokeWidth="2.4"
      />
      <path d="M16 48 Q52 33 84 17" stroke="#5C3A14" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M40 38 L48 25 M56 31 L64 21 M45 40 L58 45" stroke="#6E471B" strokeWidth="1.6" />
    </svg>
  );
}

export function PaperItemSvg({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={className} fill="none">
      <ellipse cx="50" cy="56" rx="32" ry="8" fill="#1C1917" opacity="0.15" />
      <g transform="rotate(-8 50 36)">
        <rect x="23" y="21" width="54" height="32" rx="3.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.8" />
        <rect x="20" y="17" width="54" height="32" rx="3.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        <line x1="26" y1="25" x2="68" y2="25" stroke="#CBD5E1" strokeWidth="1.8" />
        <line x1="26" y1="32" x2="63" y2="32" stroke="#CBD5E1" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

export function MatchItemSvg({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={className} fill="none">
      <ellipse cx="50" cy="56" rx="34" ry="7" fill="#1C1917" opacity="0.14" />
      <line x1="18" y1="45" x2="78" y2="23" stroke="#E5C58B" strokeWidth="7.5" strokeLinecap="round" />
      <line x1="18" y1="45" x2="78" y2="23" stroke="#B69052" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse
        cx="80"
        cy="22"
        rx="10"
        ry="6.5"
        transform="rotate(-19 80 22)"
        fill="#DC2626"
        stroke="#7F1D1D"
        strokeWidth="2"
      />
      <ellipse cx="78" cy="20" rx="3.4" ry="1.6" transform="rotate(-19 78 20)" fill="#FCA5A5" />
    </svg>
  );
}

export function WoodTableSurface({
  children,
  label,
}: {
  children?: ReactNode;
  label?: string;
}) {
  return (
    <div className="relative w-full rounded-2xl border-2 border-[#6B4423] bg-gradient-to-b from-[#A47144] via-[#8B5A2B] to-[#6E451F] px-6 py-4 shadow-[0_10px_24px_rgba(28,25,23,0.22)]">
      <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-[#C69363]/45" />
      <div className="pointer-events-none absolute inset-x-10 bottom-2.5 h-px bg-[#4A2C11]/45" />
      {label ? (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full border-2 border-[#6B4423] bg-[#FAF6F0] px-4 py-0.5 font-ledger text-[15px] font-bold tracking-wide whitespace-nowrap text-[#5C3A1B] shadow-sm">
          {label}
        </span>
      ) : null}
      {children}
    </div>
  );
}

export function BooleanBulbSvg({
  state,
  label,
  className = 'w-16 h-20',
}: {
  state: 'off' | 'on' | 'exploded';
  label: string;
  className?: string;
}) {
  const isOn = state === 'on';
  const isExploded = state === 'exploded';

  return (
    <div className="inline-flex flex-col items-center">
      <svg viewBox="0 0 110 100" className={className} fill="none">
        {isOn ? (
          <circle cx="55" cy="44" r="38" fill="#FBBF24" opacity="0.3" />
        ) : null}

        {isExploded ? (
          <g>
            <circle cx="45" cy="20" r="12" fill="#78716C" opacity="0.35" />
            <circle cx="66" cy="16" r="15" fill="#57534E" opacity="0.3" />
            <path
              d="M55 42 L20 14 M55 42 L90 12 M55 42 L14 48 M55 42 L96 46 M55 42 L28 70 M55 42 L84 68"
              stroke="#EF4444"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M55 42 L36 10 M55 42 L75 10 M55 42 L18 30 M55 42 L92 28"
              stroke="#F59E0B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {!isExploded ? (
          <g>
            <path
              d="M55 12 C34 12, 23 28, 27 47 C30 58, 40 66, 42 75 L68 75 C70 66, 80 58, 83 47 C87 28, 76 12, 55 12 Z"
              fill={isOn ? '#FEF08A' : '#E7E5E4'}
              stroke={isOn ? '#D97706' : '#78716C'}
              strokeWidth="2.8"
            />
            <path
              d="M47 74 L47 50 L51 44 L55 50 L59 44 L63 50 L63 74"
              stroke={isOn ? '#B45309' : '#78716C'}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M36 30 C37 22, 44 18, 50 18"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.78"
            />
          </g>
        ) : (
          <g>
            <path
              d="M42 75 L33 55 L43 61 L46 47 L55 59 L63 45 L67 60 L77 54 L68 75 Z"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth="2.2"
            />
            <path d="M48 74 L45 54 M62 74 L66 53" stroke="#DC2626" strokeWidth="2.2" />
          </g>
        )}

        <rect x="41" y="75" width="28" height="15" rx="3" fill="#78716C" stroke="#292524" strokeWidth="2" />
        <line x1="42" y1="80" x2="68" y2="80" stroke="#44403C" strokeWidth="1.8" />
        <line x1="42" y1="85" x2="68" y2="85" stroke="#44403C" strokeWidth="1.8" />
        <path d="M47 90 L63 90 L59 95 L51 95 Z" fill="#292524" />
      </svg>

      <span
        className={`mt-1 rounded-lg px-2.5 py-0.5 font-ledger text-[16px] font-bold leading-tight whitespace-nowrap text-white shadow-sm ${
          isExploded ? 'bg-[#BE123C]' : isOn ? 'bg-[#B45309]' : 'bg-[#292524]'
        }`}
      >
        {isExploded ? `${label}: TAŞTI!` : `${label}=${isOn ? 'T' : 'F'}`}
      </span>
    </div>
  );
}

export function GoldMutexLockSvg({
  locked,
  showBadge = true,
  className = 'w-16 h-20',
}: {
  locked: boolean;
  showBadge?: boolean;
  className?: string;
}) {
  return (
    <div className="inline-flex flex-col items-center">
      <svg viewBox="0 0 110 98" className={className} fill="none">
        <g
          style={{
            transform: locked ? 'translateY(0px)' : 'translate(8px, -11px) rotate(16deg)',
            transformOrigin: '74px 46px',
            transition: 'transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <path
            d="M36 50 L36 29 C36 13, 74 13, 74 29 L74 50"
            stroke={locked ? '#64748B' : '#10B981'}
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 48 L36 29 C36 16, 74 16, 74 29"
            stroke="#E2E8F0"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        <rect
          x="23"
          y="44"
          width="64"
          height="48"
          rx="10"
          fill="#F59E0B"
          stroke="#78350F"
          strokeWidth="2.6"
        />
        <rect
          x="27"
          y="48"
          width="20"
          height="40"
          rx="6"
          fill="#FDE68A"
          opacity="0.35"
        />
        <circle cx="55" cy="64" r="5.8" fill="#451A03" />
        <path d="M53 67 L51 79 L59 79 L57 67 Z" fill="#451A03" />
      </svg>

      {showBadge ? (
        <span
          className={`mt-1 rounded-lg px-2.5 py-0.5 font-ledger text-[16px] font-bold leading-tight whitespace-nowrap text-white shadow-sm ${
            locked ? 'bg-[#92400E]' : 'bg-[#065F46]'
          }`}
        >
          {locked ? 'mutex=0 (KİLİTLİ)' : 'mutex=1 (AÇIK)'}
        </span>
      ) : null}
    </div>
  );
}

export function SmokeRingsSvg({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} fill="none">
      <ellipse
        cx="32"
        cy="76"
        rx="12"
        ry="6.5"
        transform="rotate(-14 32 76)"
        stroke="#475569"
        strokeWidth="3.4"
        opacity="0.8"
      />
      <ellipse
        cx="58"
        cy="50"
        rx="18"
        ry="9.5"
        transform="rotate(-18 58 50)"
        stroke="#64748B"
        strokeWidth="3.6"
        opacity="0.65"
      />
      <ellipse
        cx="88"
        cy="22"
        rx="25"
        ry="12.5"
        transform="rotate(-20 88 22)"
        stroke="#94A3B8"
        strokeWidth="3.8"
        opacity="0.5"
      />
    </svg>
  );
}
