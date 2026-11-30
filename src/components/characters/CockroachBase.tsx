import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';
import { isFeatureEnabled } from '../../config/features';

export type CharacterLookAt = 'center' | 'left' | 'right' | 'up' | 'down' | 'darting';
export type CharacterMood =
  | 'idle'
  | 'sleeping'
  | 'alert'
  | 'excited'
  | 'panicked'
  | 'smoking'
  | 'bow';
export type CharacterGesture = 'none' | 'reach' | 'serve' | 'point' | 'celebrate';
export type CharacterPersonality =
  | 'kibrit'
  | 'tutun'
  | 'kagit'
  | 'garson'
  | 'hamamcan'
  | 'pusher-b'
  | 'pusher-c';

export interface CockroachCharacterProps {
  /** Karakter genişliği veya Tailwind sınıfı */
  className?: string;
  style?: CSSProperties;
  /** True olduğunda tüm animasyonlar anında durur (Slayt 5 Deadlock #6 için) */
  frozen?: boolean;
  /** Aynı sahnedeki karakterlerin senkronize robot gibi görünmemesi için gecikme (sn) */
  idleDelay?: number;
  /** Yön çevirme (ör. sola bakan karakterler için true) */
  flipX?: boolean;
  /** Ekrana göre göz bebeklerinin bakış yönü */
  lookAt?: CharacterLookAt;
  /** Karakterin sahne anındaki ruh hali / duruşu */
  mood?: CharacterMood;
  /** Kol jesti */
  gesture?: CharacterGesture;
  /** Özellik #5: Her karakterin kendine özgü imza hareketi */
  personality?: CharacterPersonality;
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
 * - Göz kırpma YALNIZCA `opacity` ile yapılır (transform/scaleY kullanılmaz → sıfır kayma).
 * - Kişilik animasyonları (Özellik #5) `idle` ve `mood` katmanlarıyla ÇAKIŞMAYAN parçalarda
 *   ve mutlak `svgOrigin` koordinatlarıyla çalışır.
 * - Dış `<svg>` üzerindeki `flipX` transformuna GSAP asla dokunmaz.
 */
export function CockroachBase({
  className = 'w-full h-full',
  style,
  frozen = false,
  idleDelay = 0,
  flipX = false,
  lookAt = 'center',
  mood = 'idle',
  gesture = 'none',
  personality,
  viewBox = '0 0 220 300',
  ariaLabel,
  children,
}: CockroachBaseProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const idleTlRef = useRef<gsap.core.Timeline | null>(null);
  const blinkTlRef = useRef<gsap.core.Timeline | null>(null);
  const moodTlRef = useRef<gsap.core.Timeline | null>(null);
  const personalityTlRef = useRef<gsap.core.Timeline | null>(null);
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  // 1) Temel nefes alma (torso, wings, head, antennae) ve sıfır kaymalı opacity göz kırpma
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const torso = svg.querySelector('[data-part="torso"]');
      const head = svg.querySelector('[data-part="head"]');
      const antennaL = svg.querySelector('[data-part="antenna-left"]');
      const antennaR = svg.querySelector('[data-part="antenna-right"]');
      const wings = svg.querySelector('[data-part="wings"]');
      const eyelids = svg.querySelector('[data-part="eyelids"]');

      const breathDuration = personality === 'tutun' ? 2.4 : 1.85;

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
            y: -1.6,
            transformOrigin: '50% 88%',
            duration: breathDuration,
            ease: 'sine.inOut',
          },
          0,
        );
      }

      if (wings) {
        tl.to(
          wings,
          {
            scaleX: 1.016,
            y: -1.1,
            transformOrigin: '50% 70%',
            duration: breathDuration,
            ease: 'sine.inOut',
          },
          0,
        );
      }

      if (head) {
        tl.to(
          head,
          {
            y: personality === 'tutun' ? 2.2 : -1.8,
            rotation: personality === 'garson' ? 0.6 : 1.3,
            transformOrigin: '50% 85%',
            duration: personality === 'tutun' ? 2.7 : 2.2,
            ease: 'sine.inOut',
          },
          0.1,
        );
      }

      if (antennaL) {
        tl.to(
          antennaL,
          {
            rotation: personality === 'pusher-c' ? -11 : -7.5,
            transformOrigin: '85% 95%',
            duration: personality === 'pusher-c' ? 0.95 : 1.45,
            ease: 'sine.inOut',
          },
          0,
        );
      }

      if (antennaR) {
        tl.to(
          antennaR,
          {
            rotation: personality === 'pusher-c' ? 11 : 8,
            transformOrigin: '15% 95%',
            duration: personality === 'pusher-c' ? 1.05 : 1.65,
            ease: 'sine.inOut',
          },
          0.25,
        );
      }

      idleTlRef.current = tl;

      // Sıfır kaymalı göz kırpma: Yalnızca opacity 0 <-> 1 (asla scaleY veya transform yok)
      if (eyelids) {
        gsap.set(eyelids, { opacity: 0 });
        const blinkRepeatDelay =
          personality === 'kagit' ? 2.1 : 3.2 + ((idleDelay * 1.7) % 1.8);
        const blink = gsap.timeline({
          repeat: -1,
          repeatDelay: blinkRepeatDelay,
          delay: 1.1 + idleDelay,
        });
        blink
          .to(eyelids, { opacity: 1, duration: 0.06, ease: 'none' })
          .to(eyelids, { opacity: 1, duration: 0.05, ease: 'none' })
          .to(eyelids, { opacity: 0, duration: 0.08, ease: 'none' });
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
  }, [idleDelay, personality]);

  // 2) Özellik #5: İzole, mutlak `svgOrigin` tabanlı imza kişilik animasyonları
  // (head/torso/rig/eyelids'e DOKUNMAZ — sıfır çakışma!)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !personality || !isFeatureEnabled(5)) return;

    const ctx = gsap.context(() => {
      const prop = svg.querySelector('[data-part="prop"]');
      const matchSpark = svg.querySelector('[data-part="match-spark"]');
      const glassesGlint = svg.querySelector('[data-part="glasses-glint"]');
      const badgeGlint = svg.querySelector('[data-part="badge-glint"]');
      const pocketGlint = svg.querySelector('[data-part="pocket-glint"]');
      const shoeRight = svg.querySelector('[data-part="shoe-right"]');

      const ptl = gsap.timeline({ repeat: -1, delay: idleDelay * 0.5 });

      if (personality === 'kibrit') {
        // Kibrit Reis: kibrit çöpünü tam tutuş parmağından (135, 185) havalı sallar + ucunda kıvılcım pırıltısı
        if (prop) {
          ptl
            .to(prop, {
              rotation: -14,
              svgOrigin: '135 185',
              duration: 0.45,
              ease: 'sine.inOut',
            })
            .to(prop, {
              rotation: 9,
              svgOrigin: '135 185',
              duration: 0.5,
              ease: 'sine.inOut',
            })
            .to(prop, {
              rotation: 0,
              svgOrigin: '135 185',
              duration: 0.45,
              ease: 'sine.inOut',
            })
            .to({}, { duration: 0.6 });
        }
        if (matchSpark) {
          ptl.fromTo(
            matchSpark,
            { opacity: 0 },
            { opacity: 1, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' },
            0.35,
          );
        }
      } else if (personality === 'tutun') {
        // Tütün Abi: kuru tütün yaprağını sol el ekseninden (87, 190) ağır ağır kaldırıp indirir
        if (prop) {
          ptl
            .to(prop, {
              rotation: -7,
              svgOrigin: '87 190',
              duration: 1.4,
              ease: 'sine.inOut',
            })
            .to(prop, {
              rotation: 4,
              svgOrigin: '87 190',
              duration: 1.5,
              ease: 'sine.inOut',
            })
            .to(prop, {
              rotation: 0,
              svgOrigin: '87 190',
              duration: 1.1,
              ease: 'sine.inOut',
            });
        }
      } else if (personality === 'kagit') {
        // Kağıt Kardeş: sarma kağıdı destesini elinde tedirgin titretir + gözlük camı parlar
        if (prop) {
          ptl
            .to(prop, {
              rotation: 2.4,
              svgOrigin: '110 176',
              duration: 0.11,
              yoyo: true,
              repeat: 5,
              ease: 'sine.inOut',
            })
            .to(prop, { rotation: 0, svgOrigin: '110 176', duration: 0.1 })
            .to({}, { duration: 1.4 });
        }
        if (glassesGlint) {
          ptl.fromTo(
            glassesGlint,
            { opacity: 0.35 },
            { opacity: 1, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut' },
            0.9,
          );
        }
      } else if (personality === 'garson') {
        // OS Garson: altın yaka rozetinde düzenli parlama
        if (badgeGlint) {
          ptl
            .fromTo(
              badgeGlint,
              { opacity: 0 },
              { opacity: 1, duration: 0.28, yoyo: true, repeat: 1, ease: 'sine.inOut' },
              0.6,
            )
            .to({}, { duration: 2.2 });
        }
      } else if (personality === 'hamamcan') {
        // Hamamcan Tek: kırmızı rugan sağ ayakkabıyı topuk ekseninden (125, 280) ritmik yere vurur
        if (shoeRight) {
          ptl
            .to(shoeRight, {
              rotation: -11,
              svgOrigin: '125 280',
              duration: 0.22,
              yoyo: true,
              repeat: 5,
              ease: 'power1.inOut',
            })
            .to(shoeRight, { rotation: 0, svgOrigin: '125 280', duration: 0.15 })
            .to({}, { duration: 1.0 });
        }
      } else if (personality === 'pusher-b') {
        // Pusher B: beyaz cep mendilinde parlama + zarif yavaş ayak ritmi
        if (pocketGlint) {
          ptl
            .fromTo(
              pocketGlint,
              { opacity: 0 },
              { opacity: 1, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' },
              0.4,
            )
            .to({}, { duration: 2.0 });
        }
        if (shoeRight) {
          ptl.to(
            shoeRight,
            {
              rotation: -6,
              svgOrigin: '125 280',
              duration: 0.35,
              yoyo: true,
              repeat: 1,
              ease: 'sine.inOut',
            },
            1.1,
          );
        }
      } else if (personality === 'pusher-c') {
        // Pusher C: sabırsız, hızlı ayak ucu vuruşu
        if (shoeRight) {
          ptl
            .to(shoeRight, {
              rotation: -12,
              svgOrigin: '125 280',
              duration: 0.16,
              yoyo: true,
              repeat: 7,
              ease: 'power1.inOut',
            })
            .to(shoeRight, { rotation: 0, svgOrigin: '125 280', duration: 0.12 })
            .to({}, { duration: 0.65 });
        }
      }

      personalityTlRef.current = ptl;

      if (frozen || mood === 'sleeping') {
        ptl.pause();
      }
    }, svgRef);

    return () => {
      personalityTlRef.current = null;
      ctx.revert();
    };
  }, [personality, idleDelay]);

  // 3) Bakış yönü (pupils), Ruh hali (rig/eyelids) ve Kol Jesti (arm-left/arm-right)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const rig = svg.querySelector('[data-part="rig"]');
      const pupils = svg.querySelector('[data-part="pupils"]');
      const eyelids = svg.querySelector('[data-part="eyelids"]');
      const armL = svg.querySelector('[data-part="arm-left"]');
      const armR = svg.querySelector('[data-part="arm-right"]');

      gsap.killTweensOf([rig, pupils, armL, armR]);
      moodTlRef.current?.kill();
      moodTlRef.current = null;

      const dirSign = flipX ? -1 : 1;

      if (pupils) {
        if (lookAt === 'darting') {
          gsap.fromTo(
            pupils,
            { x: -3.0 * dirSign, y: -0.3 },
            {
              x: 3.0 * dirSign,
              y: -0.3,
              duration: 0.35,
              repeat: -1,
              yoyo: true,
              ease: 'power1.inOut',
            },
          );
        } else {
          const targetX =
            lookAt === 'left'
              ? -3.0 * dirSign
              : lookAt === 'right'
                ? 3.0 * dirSign
                : 0;
          const targetY = lookAt === 'up' ? -2.2 : lookAt === 'down' ? 2.0 : 0;
          gsap.to(pupils, {
            x: targetX,
            y: targetY,
            duration: 0.3,
            ease: 'back.out(1.6)',
          });
        }
      }

      if (armL && armR) {
        const leftRot =
          gesture === 'celebrate'
            ? 10
            : gesture === 'reach'
              ? 5
              : gesture === 'serve'
                ? 4
                : 0;
        const rightRot =
          gesture === 'celebrate' || gesture === 'point'
            ? -10
            : gesture === 'reach' || gesture === 'serve'
              ? -5
              : 0;
        const armY = gesture === 'none' ? 0 : -3;

        gsap.to(armL, {
          rotation: leftRot,
          y: armY,
          transformOrigin: '80% 15%',
          duration: 0.35,
          ease: 'power2.out',
        });
        gsap.to(armR, {
          rotation: rightRot,
          y: armY,
          transformOrigin: '20% 15%',
          duration: 0.35,
          ease: 'power2.out',
        });
      }

      const moodTl = gsap.timeline();
      if (mood === 'sleeping') {
        blinkTlRef.current?.pause();
        personalityTlRef.current?.pause();
        if (eyelids) {
          gsap.to(eyelids, { opacity: 1, duration: 0.25 });
        }
        if (rig) {
          gsap.to(rig, { x: 0, y: 2, rotation: 0, duration: 0.35 });
        }
        idleTlRef.current?.timeScale(0.65);
      } else {
        if (eyelids) {
          gsap.to(eyelids, { opacity: 0, duration: 0.14 });
        }
        if (!frozen) {
          blinkTlRef.current?.play();
          personalityTlRef.current?.play();
        }

        if (mood === 'excited' && rig) {
          idleTlRef.current?.timeScale(1.45);
          moodTl.to(rig, {
            y: -5,
            duration: 0.32,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        } else if (mood === 'panicked' && rig) {
          idleTlRef.current?.timeScale(1.9);
          moodTl.to(rig, {
            x: 2,
            rotation: 1.2,
            svgOrigin: '110 260',
            duration: 0.08,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        } else if (mood === 'smoking' && rig) {
          idleTlRef.current?.timeScale(0.9);
          moodTl.to(rig, { x: 0, y: -2, rotation: -1.8, svgOrigin: '110 260', duration: 0.4 });
        } else if (mood === 'bow' && rig) {
          idleTlRef.current?.timeScale(0.85);
          moodTl.to(rig, { x: 0, y: 5, rotation: 3, svgOrigin: '110 260', duration: 0.42 });
        } else {
          idleTlRef.current?.timeScale(mood === 'alert' ? 1.25 : 1);
          if (rig) gsap.to(rig, { x: 0, y: 0, rotation: 0, duration: 0.25 });
        }
      }

      moodTlRef.current = moodTl;

      if (frozen) {
        moodTl.pause();
        personalityTlRef.current?.pause();
      }
    }, svgRef);

    return () => {
      moodTlRef.current?.kill();
      moodTlRef.current = null;
      ctx.revert();
    };
  }, [lookAt, mood, gesture, flipX, frozen]);

  // Frozen durumu canlı değiştiğinde (Slayt 5 Deadlock #6) anında durdur / devam ettir
  useEffect(() => {
    if (frozen) {
      idleTlRef.current?.pause();
      blinkTlRef.current?.pause();
      moodTlRef.current?.pause();
      personalityTlRef.current?.pause();
    } else {
      idleTlRef.current?.play();
      if (mood !== 'sleeping') {
        blinkTlRef.current?.play();
        personalityTlRef.current?.play();
      }
      moodTlRef.current?.play();
    }
  }, [frozen, mood]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={className}
      style={{
        ...style,
        transform: flipX ? 'scaleX(-1)' : style?.transform,
        filter: frozen ? 'saturate(0.76) brightness(0.95)' : style?.filter,
        transition: 'filter 0.45s ease',
      }}
      role="img"
      aria-label={ariaLabel}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g data-part="rig">{children({ uid })}</g>
    </svg>
  );
}
