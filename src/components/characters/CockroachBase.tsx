import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';

export interface CockroachCharacterProps {
  /** Karakter genişliği veya Tailwind sınıfı */
  className?: string;
  style?: CSSProperties;
  /** True olduğunda idle animasyonu anında durur (Slayt 5 Deadlock #6 için) */
  frozen?: boolean;
  /** Aynı sahnedeki karakterlerin senkronize robot gibi görünmemesi için gecikme (sn) */
  idleDelay?: number;
  /** Yön çevirme (ör. sola bakan karakterler için true) */
  flipX?: boolean;
}

interface CockroachBaseProps extends CockroachCharacterProps {
  /** SVG viewBox (varsayılan 0 0 220 300) */
  viewBox?: string;
  /** Erişilebilir karakter etiketi */
  ariaLabel: string;
  /** SVG iç katmanları (data-part öznitelikleriyle GSAP'a bağlanır) */
  children: (ids: { uid: string }) => ReactNode;
}

/**
 * 7 hamam böceği karakterinin ortak 2.5B vektör kukla temel bileşeni.
 * GSAP idleTimeline ile sürekli yumuşak nefes alma, anten kıpırdatma,
 * kafa salınımı, kol mikro-hareketi ve doğal göz kırpma sağlar.
 * `frozen={true}` verildiğinde tüm idle animasyonları anında durur.
 */
export function CockroachBase({
  className = 'w-full h-full',
  style,
  frozen = false,
  idleDelay = 0,
  flipX = false,
  viewBox = '0 0 220 300',
  ariaLabel,
  children,
}: CockroachBaseProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const idleTlRef = useRef<gsap.core.Timeline | null>(null);
  const blinkTlRef = useRef<gsap.core.Timeline | null>(null);
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const torso = svg.querySelector('[data-part="torso"]');
      const head = svg.querySelector('[data-part="head"]');
      const antennaL = svg.querySelector('[data-part="antenna-left"]');
      const antennaR = svg.querySelector('[data-part="antenna-right"]');
      const armL = svg.querySelector('[data-part="arm-left"]');
      const armR = svg.querySelector('[data-part="arm-right"]');
      const wings = svg.querySelector('[data-part="wings"]');
      const eyelids = svg.querySelector('[data-part="eyelids"]');

      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        delay: idleDelay,
      });

      if (torso) {
        tl.to(
          torso,
          {
            scaleY: 1.022,
            y: -1.8,
            transformOrigin: '50% 88%',
            duration: 1.9,
            ease: 'sine.inOut',
          },
          0,
        );
      }

      if (wings) {
        tl.to(
          wings,
          {
            scaleX: 1.018,
            y: -1.2,
            transformOrigin: '50% 70%',
            duration: 1.9,
            ease: 'sine.inOut',
          },
          0,
        );
      }

      if (head) {
        tl.to(
          head,
          {
            y: -2.2,
            rotation: 1.4,
            transformOrigin: '50% 85%',
            duration: 2.3,
            ease: 'sine.inOut',
          },
          0.1,
        );
      }

      if (antennaL) {
        tl.to(
          antennaL,
          {
            rotation: -7.5,
            transformOrigin: '85% 95%',
            duration: 1.45,
            ease: 'sine.inOut',
          },
          0,
        );
      }

      if (antennaR) {
        tl.to(
          antennaR,
          {
            rotation: 8.5,
            transformOrigin: '15% 95%',
            duration: 1.7,
            ease: 'sine.inOut',
          },
          0.25,
        );
      }

      if (armL) {
        tl.to(
          armL,
          {
            rotation: -2.4,
            transformOrigin: '80% 15%',
            duration: 2.1,
            ease: 'sine.inOut',
          },
          0.15,
        );
      }

      if (armR) {
        tl.to(
          armR,
          {
            rotation: 2.4,
            transformOrigin: '20% 15%',
            duration: 2.1,
            ease: 'sine.inOut',
          },
          0.3,
        );
      }

      idleTlRef.current = tl;

      // Doğal göz kırpma katmanı (her ~3.6 - 4.8 sn'de hızlı tek kırpma)
      if (eyelids) {
        gsap.set(eyelids, { scaleY: 0, transformOrigin: '50% 0%' });
        const blinkDuration = 3.4 + ((idleDelay * 1.7) % 1.8);
        const blink = gsap.timeline({
          repeat: -1,
          repeatDelay: blinkDuration,
          delay: 1.2 + idleDelay,
        });
        blink
          .to(eyelids, { scaleY: 1, duration: 0.08, ease: 'power2.in' })
          .to(eyelids, { scaleY: 0, duration: 0.11, ease: 'power2.out' });
        blinkTlRef.current = blink;
      }

      if (frozen) {
        tl.pause();
        blinkTlRef.current?.pause();
      }
    }, svgRef);

    return () => {
      idleTlRef.current = null;
      blinkTlRef.current = null;
      ctx.revert();
    };
  }, [idleDelay]);

  // Frozen durumu canlı değiştiğinde (Slayt 5 Deadlock #6) anında durdur / devam ettir
  useEffect(() => {
    if (frozen) {
      idleTlRef.current?.pause();
      blinkTlRef.current?.pause();
    } else {
      idleTlRef.current?.play();
      blinkTlRef.current?.play();
    }
  }, [frozen]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={className}
      style={{
        ...style,
        transform: flipX ? 'scaleX(-1)' : style?.transform,
      }}
      role="img"
      aria-label={ariaLabel}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children({ uid })}
    </svg>
  );
}
