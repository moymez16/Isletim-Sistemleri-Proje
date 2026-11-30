import { useEffect, useId, useRef, type ReactNode } from 'react';
import gsap from 'gsap';

/**
 * Ortak 2.5B Fiziksel Sahne Nesneleri:
 * Zil çalma titreşimi ve ses dalgaları, ampul parlama/kısa devre kıvılcımı,
 * metalik Mutex kilit geri tepmesi ve canlı hacimsel duman halkaları içerir.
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
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const dome = svg.querySelector('[data-bell-dome]');
      const plunger = svg.querySelector('[data-bell-plunger]');
      const waves = svg.querySelectorAll('[data-bell-wave]');
      const halo = svg.querySelector('[data-bell-halo]');

      gsap.killTweensOf([dome, plunger, waves, halo]);

      if (ringing) {
        gsap.fromTo(
          plunger,
          { y: 0 },
          { y: 5, duration: 0.1, yoyo: true, repeat: 3, ease: 'power2.inOut' },
        );
        gsap.fromTo(
          dome,
          { rotation: 0, scaleY: 1, transformOrigin: '50% 88%' },
          {
            rotation: 4,
            scaleY: 0.96,
            duration: 0.07,
            yoyo: true,
            repeat: 5,
            ease: 'sine.inOut',
            onComplete: () => {
              gsap.to(dome, { rotation: 0, scaleY: 1, duration: 0.18 });
            },
          },
        );
        waves.forEach((wave, idx) => {
          gsap.fromTo(
            wave,
            { opacity: 0.95, scale: 0.7, transformOrigin: '50% 60%' },
            {
              opacity: 0,
              scale: 1.5,
              duration: 0.85,
              delay: idx * 0.22,
              repeat: -1,
              ease: 'power2.out',
            },
          );
        });
      } else {
        gsap.set(waves, { opacity: 0, scale: 0.8 });
        gsap.set(dome, { rotation: 0, scaleY: 1 });
        gsap.set(plunger, { y: 0 });
      }

      if (halo) {
        if (active) {
          gsap.to(halo, {
            opacity: 0.34,
            scale: 1.08,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: 'center',
          });
        } else {
          gsap.set(halo, { opacity: 0 });
        }
      }
    }, svgRef);

    return () => ctx.revert();
  }, [active, ringing]);

  return (
    <div className="inline-flex flex-col items-center">
      <svg ref={svgRef} viewBox="0 0 120 84" className={`${className} overflow-visible`} fill="none">
        <ellipse
          data-bell-halo
          cx="60"
          cy="64"
          rx="48"
          ry="16"
          fill="#10B981"
          opacity={active ? 0.24 : 0}
        />

        {/* Dışa Yayılan Ses Dalgaları */}
        <g data-bell-wave opacity="0">
          <path d="M18 34 C9 23, 12 9, 24 4" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M102 34 C111 23, 108 9, 96 4" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g data-bell-wave opacity="0">
          <path d="M10 38 C0 22, 4 3, 21 -2" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M110 38 C120 22, 116 3, 99 -2" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        <ellipse cx="60" cy="72" rx="40" ry="8.5" fill="#292524" />
        <rect x="22" y="65" width="76" height="7" rx="3.5" fill="#44403C" />

        <g data-bell-dome>
          <path
            d="M26 65 C26 35, 94 35, 94 65 Z"
            fill={active ? '#F59E0B' : '#A8A29E'}
            stroke={active ? '#78350F' : '#44403C'}
            strokeWidth="2.4"
          />
          <path
            d="M39 59 C41 44, 51 41, 56 41"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.78"
          />
        </g>

        <g data-bell-plunger>
          <rect x="56" y="27" width="8" height="8" rx="2" fill="#78350F" />
          <ellipse
            cx="60"
            cy="26"
            rx="10"
            ry="4"
            fill={active ? '#FBBF24' : '#D6D3D1'}
            stroke="#44403C"
            strokeWidth="1.8"
          />
        </g>
      </svg>

      {showBadge ? (
        <span
          className={`mt-1 rounded-lg px-2.5 py-0.5 font-ledger text-[16px] font-bold leading-tight whitespace-nowrap text-white shadow-sm transition-colors duration-300 ${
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
    <div className="relative w-full rounded-2xl border-2 border-[#6B4423] bg-gradient-to-b from-[#A47144] via-[#8B5A2B] to-[#6E451F] px-6 py-4 shadow-[0_12px_28px_rgba(28,25,23,0.26)]">
      <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-[#C69363]/55" />
      <div className="pointer-events-none absolute inset-x-10 bottom-2.5 h-px bg-[#4A2C11]/45" />
      {/* Ahşap damar yansımaları */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,237,213,0.16),transparent_65%)]" />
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
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const glow = svg.querySelector('[data-bulb-glow]');
      const sparks = svg.querySelectorAll('[data-bulb-spark]');
      const smoke = svg.querySelectorAll('[data-bulb-smoke]');
      gsap.killTweensOf([glow, sparks, smoke]);

      if (isOn && glow) {
        gsap.fromTo(
          glow,
          { opacity: 0.25, scale: 0.92, transformOrigin: 'center' },
          { opacity: 0.52, scale: 1.12, duration: 1.3, repeat: -1, yoyo: true, ease: 'sine.inOut' },
        );
      }

      if (isExploded) {
        sparks.forEach((s, idx) => {
          gsap.fromTo(
            s,
            { opacity: 0.95, scale: 0.85, transformOrigin: '55px 42px' },
            {
              opacity: 0.15,
              scale: 1.18,
              duration: 0.16 + idx * 0.08,
              repeat: -1,
              yoyo: true,
              ease: 'rough',
            },
          );
        });
        smoke.forEach((sm, idx) => {
          gsap.fromTo(
            sm,
            { y: 6, opacity: 0.48, scale: 0.75, transformOrigin: 'center' },
            {
              y: -18 - idx * 8,
              opacity: 0,
              scale: 1.5,
              duration: 1.4,
              delay: idx * 0.45,
              repeat: -1,
              ease: 'sine.out',
            },
          );
        });
      }
    }, svgRef);

    return () => ctx.revert();
  }, [isOn, isExploded]);

  return (
    <div className="inline-flex flex-col items-center">
      <svg ref={svgRef} viewBox="0 0 110 100" className={`${className} overflow-visible`} fill="none">
        <defs>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {isOn ? (
          <circle data-bulb-glow cx="55" cy="44" r="46" fill={`url(#${uid}-glow)`} />
        ) : null}

        {isExploded ? (
          <g>
            <circle data-bulb-smoke cx="45" cy="20" r="11" fill="#78716C" opacity="0.4" />
            <circle data-bulb-smoke cx="66" cy="16" r="14" fill="#57534E" opacity="0.35" />
            <path
              data-bulb-spark
              d="M55 42 L20 14 M55 42 L90 12 M55 42 L14 48 M55 42 L96 46 M55 42 L28 70 M55 42 L84 68"
              stroke="#EF4444"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              data-bulb-spark
              d="M55 42 L36 10 M55 42 L75 10 M55 42 L18 30 M55 42 L92 28"
              stroke="#FBBF24"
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
        className={`mt-1 rounded-lg px-2.5 py-0.5 font-ledger text-[16px] font-bold leading-tight whitespace-nowrap text-white shadow-sm transition-colors duration-300 ${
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
  const svgRef = useRef<SVGSVGElement | null>(null);
  const firstMountRef = useRef(true);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    if (firstMountRef.current) {
      firstMountRef.current = false;
      return;
    }

    const ctx = gsap.context(() => {
      const body = svg.querySelector('[data-lock-body]');
      const shock = svg.querySelector('[data-lock-shock]');
      gsap.killTweensOf([body, shock]);

      if (body) {
        gsap.fromTo(
          body,
          { y: locked ? 4 : -4, scale: locked ? 0.95 : 1.06, transformOrigin: 'center' },
          { y: 0, scale: 1, duration: 0.36, ease: 'back.out(2.2)' },
        );
      }
      if (shock) {
        gsap.fromTo(
          shock,
          { opacity: 0.85, scale: 0.65, transformOrigin: 'center' },
          { opacity: 0, scale: 1.55, duration: 0.45, ease: 'power2.out' },
        );
      }
    }, svgRef);

    return () => ctx.revert();
  }, [locked]);

  return (
    <div className="inline-flex flex-col items-center">
      <svg ref={svgRef} viewBox="0 0 110 98" className={`${className} overflow-visible`} fill="none">
        <circle
          data-lock-shock
          cx="55"
          cy="66"
          r="34"
          stroke={locked ? '#F59E0B' : '#10B981'}
          strokeWidth="3"
          opacity="0"
        />

        <g
          style={{
            transform: locked ? 'translateY(0px)' : 'translate(8px, -11px) rotate(16deg)',
            transformOrigin: '74px 46px',
            transition: 'transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)',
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

        <g data-lock-body>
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
          <rect x="27" y="48" width="20" height="40" rx="6" fill="#FDE68A" opacity="0.38" />
          <circle cx="55" cy="64" r="5.8" fill="#451A03" />
          <path d="M53 67 L51 79 L59 79 L57 67 Z" fill="#451A03" />
        </g>
      </svg>

      {showBadge ? (
        <span
          className={`mt-1 rounded-lg px-2.5 py-0.5 font-ledger text-[16px] font-bold leading-tight whitespace-nowrap text-white shadow-sm transition-colors duration-300 ${
            locked ? 'bg-[#92400E]' : 'bg-[#065F46]'
          }`}
        >
          {locked ? 'mutex=0 (KİLİTLİ)' : 'mutex=1 (AÇIK)'}
        </span>
      ) : null}
    </div>
  );
}

/**
 * Canlı hacimsel duman halkaları:
 * Sürekli yukarı doğru süzülen, genişleyen, sallanan ve incelerek kaybolan 4 duman halkası.
 */
export function SmokeRingsSvg({
  active = true,
  className = 'w-32 h-28',
}: {
  active?: boolean;
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const rings = svg.querySelectorAll('[data-smoke-ring]');
      gsap.killTweensOf(rings);

      if (!active) {
        gsap.set(rings, { opacity: 0 });
        return;
      }

      rings.forEach((ring, idx) => {
        gsap.fromTo(
          ring,
          {
            y: 22,
            x: -6,
            scale: 0.45,
            opacity: 0,
            rotation: -8,
            transformOrigin: 'center',
          },
          {
            y: -34 - idx * 8,
            x: 12 + idx * 4,
            scale: 1.35 + idx * 0.14,
            rotation: -24,
            duration: 2.6,
            delay: idx * 0.62,
            repeat: -1,
            ease: 'sine.out',
            keyframes: [
              { opacity: 0.85, duration: 0.45 },
              { opacity: 0.55, duration: 1.1 },
              { opacity: 0, duration: 1.05 },
            ],
          },
        );
      });
    }, svgRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <svg ref={svgRef} viewBox="0 0 130 110" className={`${className} overflow-visible`} fill="none">
      <defs>
        <filter id={`${uid}-smoke-blur`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>
      </defs>

      {[0, 1, 2, 3].map((idx) => (
        <ellipse
          key={idx}
          data-smoke-ring
          cx="52"
          cy="72"
          rx="20"
          ry="9.5"
          stroke={idx % 2 === 0 ? '#475569' : '#64748B'}
          strokeWidth="3.8"
          filter={`url(#${uid}-smoke-blur)`}
          opacity="0"
        />
      ))}
    </svg>
  );
}
