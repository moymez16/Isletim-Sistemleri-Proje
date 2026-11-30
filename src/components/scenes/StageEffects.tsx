import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

/**
 * Eğrisel enerji/sinyal akışı yayı:
 * Düz barlar yerine başlangıç ve bitiş noktaları arasında kavisli SVG yolu boyunca
 * parlak ışık çekirdeği ve darbe halkası gönderir.
 */
export function SignalArcSvg({
  active,
  pathD = 'M 30 16 Q 110 8 150 96',
  viewBox = '0 0 180 120',
  color = '#10B981',
  glowColor = '#34D399',
  dashed = false,
  className = 'w-44 h-28',
}: {
  active: boolean;
  pathD?: string;
  viewBox?: string;
  color?: string;
  glowColor?: string;
  dashed?: boolean;
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const path = svg.querySelector<SVGPathElement>('[data-arc-path]');
      const pulse = svg.querySelector<SVGCircleElement>('[data-arc-pulse]');
      const endRing = svg.querySelector<SVGCircleElement>('[data-arc-ring]');
      if (!path) return;

      const length = path.getTotalLength();
      gsap.killTweensOf([path, pulse, endRing]);

      if (!active) {
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 });
        if (pulse) gsap.set(pulse, { opacity: 0, scale: 0.4 });
        if (endRing) gsap.set(endRing, { opacity: 0, scale: 0.5 });
        return;
      }

      gsap.set(path, {
        strokeDasharray: dashed ? '8 6' : length,
        strokeDashoffset: dashed ? 0 : length,
        opacity: 1,
      });

      const tl = gsap.timeline();
      if (!dashed) {
        tl.to(path, {
          strokeDashoffset: 0,
          duration: 0.52,
          ease: 'power2.out',
        });
      } else {
        tl.fromTo(
          path,
          { opacity: 0, strokeDashoffset: 48 },
          { opacity: 1, strokeDashoffset: 0, duration: 0.9, repeat: -1, ease: 'none' },
        );
      }

      if (pulse) {
        const endPt = path.getPointAtLength(length);
        gsap.set(pulse, { attr: { cx: endPt.x, cy: endPt.y, r: 5.5 } });
        tl.fromTo(
          pulse,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: 'power2.out' },
          dashed ? 0.1 : 0.42,
        ).to(pulse, {
          opacity: 0.72,
          attr: { r: 6.8 },
          duration: 0.75,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (endRing) {
        const endPt = path.getPointAtLength(length);
        gsap.set(endRing, { attr: { cx: endPt.x, cy: endPt.y, r: 6 } });
        tl.fromTo(
          endRing,
          { opacity: 0.85, attr: { r: 6 } },
          { opacity: 0, attr: { r: 17 }, duration: 0.95, repeat: -1, ease: 'power2.out' },
          dashed ? 0.1 : 0.45,
        );
      }
    }, svgRef);

    return () => ctx.revert();
  }, [active, pathD, dashed]);

  return (
    <svg ref={svgRef} viewBox={viewBox} className={`pointer-events-none overflow-visible ${className}`} fill="none">
      <defs>
        <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        data-arc-path
        d={pathD}
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        filter={`url(#${uid}-glow)`}
      />
      <circle data-arc-ring cx="0" cy="0" r="10" stroke={glowColor} strokeWidth="2.5" opacity="0" />
      <circle data-arc-pulse cx="0" cy="0" r="6" fill={glowColor} opacity="0" filter={`url(#${uid}-glow)`} />
    </svg>
  );
}

/**
 * Uyuyan karakterler üzerinde yavaşça süzülüp kaybolan Zzz baloncukları.
 */
export function SleepZzzBubbles({ active, className = '' }: { active: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-zzz]');
      gsap.killTweensOf(items);
      if (!active) {
        gsap.set(items, { opacity: 0, y: 8 });
        return;
      }

      items.forEach((item, idx) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 10, x: 0, scale: 0.72 },
          {
            opacity: 0.9,
            y: -18 - idx * 8,
            x: 6 + idx * 4,
            scale: 1 + idx * 0.12,
            duration: 1.9,
            delay: idx * 0.55,
            repeat: -1,
            ease: 'sine.out',
            keyframes: [
              { opacity: 0.9, y: -6 - idx * 4, duration: 0.6 },
              { opacity: 0, y: -22 - idx * 8, duration: 1.3 },
            ],
          },
        );
      });
    }, ref);

    return () => ctx.revert();
  }, [active]);

  if (!active) return null;

  return (
    <div ref={ref} className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <span data-zzz className="absolute right-1 top-1 font-ledger text-[13px] font-extrabold text-slate-600">
        z
      </span>
      <span data-zzz className="absolute -right-1 -top-2 font-ledger text-[16px] font-extrabold text-slate-700">
        Z
      </span>
      <span data-zzz className="absolute -right-3 -top-5 font-ledger text-[19px] font-extrabold text-slate-800">
        Z
      </span>
    </div>
  );
}

/**
 * Slayt 5 Deadlock #6 için dört köşeden içeri yayılan buzlanma çerçevesi,
 * soğuk atmosfer vinyeti ve iki kilitlenmiş aktör arasında gerilim hattı.
 */
export function DeadlockFrostOverlay({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const veil = el.querySelector('[data-frost-veil]');
      const corners = el.querySelectorAll('[data-frost-corner]');
      const tensionLine = el.querySelector('[data-tension-line]');

      gsap.killTweensOf([veil, corners, tensionLine]);

      if (active) {
        gsap.to(veil, { opacity: 1, duration: 0.55, ease: 'power2.out' });
        gsap.fromTo(
          corners,
          { opacity: 0, scale: 0.72 },
          { opacity: 0.92, scale: 1, duration: 0.65, stagger: 0.06, ease: 'power2.out' },
        );
        if (tensionLine) {
          gsap.fromTo(
            tensionLine,
            { opacity: 0, scaleX: 0.2 },
            { opacity: 0.9, scaleX: 1, duration: 0.45, delay: 0.15, ease: 'back.out(1.6)' },
          );
        }
      } else {
        gsap.to([veil, corners, tensionLine], { opacity: 0, duration: 0.28, ease: 'power2.in' });
      }
    }, ref);

    return () => ctx.revert();
  }, [active]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <div
        data-frost-veil
        style={{ opacity: 0 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(15,23,42,0.12)_20%,rgba(12,74,110,0.44)_82%,rgba(15,23,42,0.62)_100%)] ring-4 ring-inset ring-[#BE123C]/85"
      />

      {/* 4 Köşe Buz Kristal Çizgileri */}
      {[
        'top-0 left-0',
        'top-0 right-0 -scale-x-100',
        'bottom-0 left-0 -scale-y-100',
        'bottom-0 right-0 -scale-x-100 -scale-y-100',
      ].map((pos, idx) => (
        <svg
          key={idx}
          data-frost-corner
          style={{ opacity: 0 }}
          viewBox="0 0 140 140"
          className={`absolute h-32 w-32 ${pos}`}
          fill="none"
        >
          <path
            d="M0 0 L92 0 C66 20, 42 42, 20 72 C10 88, 4 106, 0 120 Z"
            fill="rgba(224,242,254,0.28)"
          />
          <path
            d="M6 6 L68 24 M6 6 L34 52 M6 6 L18 78 M32 14 L52 6 M18 34 L48 36"
            stroke="#BAE6FD"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      ))}

      {/* Alt aktörler arası gerilim kilidi çizgisi */}
      <div
        data-tension-line
        style={{ opacity: 0 }}
        className="absolute inset-x-28 bottom-32 flex items-center justify-center"
      >
        <div className="h-[3px] flex-1 bg-gradient-to-r from-transparent via-[#E11D48] to-transparent opacity-80" />
        <span className="mx-2 rounded-full border border-rose-300 bg-[#9F1239] px-3 py-0.5 font-ledger text-[13px] font-bold text-white shadow">
          ⇄ ÇAPRAZ KİLİT
        </span>
        <div className="h-[3px] flex-1 bg-gradient-to-r from-transparent via-[#E11D48] to-transparent opacity-80" />
      </div>
    </div>
  );
}

/**
 * Slayt 8 Kısa Devre Patlama & Kıvılcım Katmanı:
 * Anlık elektrik flaşı, etrafa saçılan kıvılcım/cam kırığı ve yükselen duman.
 */
export function SparkBurstOverlay({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const flash = el.querySelector('[data-burst-flash]');
      const sparks = el.querySelectorAll('[data-burst-spark]');
      const smoke = el.querySelectorAll('[data-burst-smoke]');

      gsap.killTweensOf([flash, sparks, smoke]);

      if (!active) {
        gsap.set([flash, sparks, smoke], { opacity: 0 });
        return;
      }

      gsap.fromTo(
        flash,
        { opacity: 0.95, scale: 0.6 },
        { opacity: 0, scale: 1.5, duration: 0.45, ease: 'power2.out' },
      );

      sparks.forEach((spark, i) => {
        const angle = (i / sparks.length) * Math.PI * 2;
        const dist = 36 + (i % 3) * 18;
        gsap.fromTo(
          spark,
          { x: 0, y: 0, opacity: 1, scale: 1.2 },
          {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist,
            opacity: 0,
            scale: 0.3,
            duration: 0.55 + (i % 2) * 0.15,
            repeat: -1,
            repeatDelay: 0.9,
            ease: 'power3.out',
          },
        );
      });

      smoke.forEach((puff, i) => {
        gsap.fromTo(
          puff,
          { y: 4, x: (i - 1) * 14, opacity: 0.55, scale: 0.6 },
          {
            y: -44 - i * 10,
            x: (i - 1) * 24,
            opacity: 0,
            scale: 1.6,
            duration: 1.8,
            delay: i * 0.35,
            repeat: -1,
            ease: 'sine.out',
          },
        );
      });
    }, ref);

    return () => ctx.revert();
  }, [active]);

  if (!active) return null;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible">
      <div
        data-burst-flash
        className="h-28 w-28 rounded-full bg-amber-300/75 blur-xl"
      />
      {Array.from({ length: 10 }).map((_, idx) => (
        <span
          key={`spark-${idx}`}
          data-burst-spark
          className={`absolute h-2 w-2 rounded-full ${
            idx % 2 === 0 ? 'bg-amber-400 shadow-[0_0_8px_#F59E0B]' : 'bg-rose-500 shadow-[0_0_8px_#E11D48]'
          }`}
        />
      ))}
      {[0, 1, 2].map((idx) => (
        <span
          key={`smoke-${idx}`}
          data-burst-smoke
          className="absolute h-9 w-9 rounded-full bg-stone-500/45 blur-md"
        />
      ))}
    </div>
  );
}

/**
 * Slayt 10 Final Selamlaması için kesişen tiyatro spot ışıkları ve altın konfeti.
 */
export function CurtainCallOverlay({ celebrate }: { celebrate: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const spotL = el.querySelector('[data-spot-left]');
      const spotR = el.querySelector('[data-spot-right]');
      const confetti = el.querySelectorAll('[data-confetti]');

      gsap.to(spotL, {
        rotation: 5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '25% 0%',
      });
      gsap.to(spotR, {
        rotation: -5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: '75% 0%',
      });

      gsap.killTweensOf(confetti);
      if (celebrate) {
        confetti.forEach((piece, idx) => {
          gsap.fromTo(
            piece,
            { y: -25, x: 0, opacity: 0, rotation: 0 },
            {
              y: 380 + (idx % 4) * 60,
              x: (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 8),
              rotation: (idx % 2 === 0 ? 1 : -1) * 260,
              opacity: 0.9,
              duration: 2.8 + (idx % 4) * 0.55,
              delay: (idx % 6) * 0.16,
              repeat: -1,
              ease: 'sine.inOut',
            },
          );
        });
      } else {
        gsap.set(confetti, { opacity: 0 });
      }
    }, ref);

    return () => ctx.revert();
  }, [celebrate]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div
        data-spot-left
        className="absolute -top-10 left-[12%] h-[460px] w-56 bg-gradient-to-b from-amber-300/20 via-amber-200/8 to-transparent blur-xl"
      />
      <div
        data-spot-right
        className="absolute -top-10 right-[12%] h-[460px] w-56 bg-gradient-to-b from-emerald-300/18 via-amber-200/8 to-transparent blur-xl"
      />

      {Array.from({ length: 16 }).map((_, idx) => (
        <span
          key={idx}
          data-confetti
          style={{
            left: `${8 + ((idx * 17) % 84)}%`,
            top: '0%',
            opacity: 0,
            backgroundColor:
              idx % 3 === 0 ? '#F59E0B' : idx % 3 === 1 ? '#10B981' : '#F43F5E',
          }}
          className="absolute h-2.5 w-2 rounded-sm shadow-sm"
        />
      ))}
    </div>
  );
}
