import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  OsGarson,
  PusherB,
  PusherC,
} from '../characters';
import { ServiceCounterBackdrop } from './StageEnvironments';
import { SparkBurstOverlay } from './StageEffects';
import {
  BooleanBulbSvg,
  MatchItemSvg,
  PaperItemSvg,
  TobaccoItemSvg,
  WoodTableSurface,
} from './StageProps';

interface Scene08GeneralizedChaosProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 8 — Generalized Smokers Problem & Hint
 * Kontrolden çıkmış servis istasyonunda durmadan yığılan malzemeler,
 * Adım 1'de kısa devre kıvılcım patlaması + kamera sarsıntısı + panikleyen Pusher ekibi,
 * Adım 2'de ağır mekanik sayaç panelinin inişi.
 */
export function Scene08GeneralizedChaos({
  stepIndex,
  replayKey = 0,
}: Scene08GeneralizedChaosProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const prevReplayRef = useRef(replayKey);

  useEffect(() => {
    ctxRef.current = gsap.context(() => {}, rootRef);
    return () => ctxRef.current?.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ctxRef.current) return;
    const isReplay = prevReplayRef.current !== replayKey;
    prevReplayRef.current = replayKey;

    ctxRef.current.add(() => {
      const stageShake = root.querySelector('[data-chaos-shake]');
      const bulbPanel = root.querySelector('[data-chaos-bulbs]');
      const counterPanel = root.querySelector('[data-counter-replacement]');
      const pushers = root.querySelectorAll('[data-chaos-pusher]');
      const lostWarning = root.querySelector('[data-lost-items]');
      const tablePile = root.querySelector('[data-table-pile]');

      gsap.killTweensOf([stageShake, bulbPanel, counterPanel, pushers, lostWarning, tablePile]);

      if (stepIndex === 0) {
        gsap.set(stageShake, { x: 0, y: 0 });
        if (isReplay) {
          gsap.fromTo(
            tablePile,
            { scale: 0.86, y: -16 },
            { scale: 1, y: 0, duration: 0.5, ease: 'bounce.out', overwrite: 'auto' },
          );
        }
        gsap.to(bulbPanel, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.35, overwrite: 'auto' });
        gsap.to(counterPanel, { opacity: 0, y: -24, scale: 0.9, duration: 0.3, overwrite: 'auto' });
        gsap.to(pushers, { y: 0, rotation: 0, duration: 0.35, overwrite: 'auto' });
        gsap.to(lostWarning, { opacity: 0, scale: 0.9, duration: 0.25, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) {
          gsap.set(lostWarning, { opacity: 0, scale: 0.82 });
          gsap.set(pushers, { y: 0, rotation: 0 });
        }
        gsap.fromTo(
          stageShake,
          { x: -7, y: 2 },
          {
            x: 7,
            y: -2,
            duration: 0.055,
            yoyo: true,
            repeat: 6,
            ease: 'sine.inOut',
            onComplete: () => {
              gsap.set(stageShake, { x: 0, y: 0 });
            },
          },
        );
        gsap.fromTo(
          bulbPanel,
          { x: -10, scale: 0.94 },
          {
            x: 0,
            opacity: 1,
            y: 0,
            scale: 1.04,
            duration: 0.5,
            ease: 'elastic.out(1.2, 0.28)',
            overwrite: 'auto',
          },
        );
        gsap.to(counterPanel, { opacity: 0, y: -24, scale: 0.9, duration: 0.25, overwrite: 'auto' });
        gsap.to(pushers, {
          y: -10,
          rotation: (i) => (i === 0 ? -5 : i === 1 ? 4 : -4),
          duration: 0.38,
          ease: 'back.out(2)',
          overwrite: 'auto',
        });
        gsap.to(lostWarning, {
          opacity: 1,
          scale: 1,
          duration: 0.38,
          ease: 'back.out(1.7)',
          overwrite: 'auto',
        });
      } else {
        gsap.set(stageShake, { x: 0, y: 0 });
        if (isReplay) {
          gsap.set(counterPanel, { opacity: 0, y: -30, scale: 0.86 });
        }
        gsap.to(bulbPanel, { opacity: 0, y: 16, scale: 0.88, duration: 0.3, overwrite: 'auto' });
        gsap.to(counterPanel, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.54,
          ease: 'back.out(1.6)',
          overwrite: 'auto',
        });
        gsap.to(pushers, { y: 0, rotation: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(lostWarning, { opacity: 0, scale: 0.9, duration: 0.25, overwrite: 'auto' });
      }
    });
  }, [stepIndex, replayKey]);

  const bulbState: 'on' | 'exploded' = stepIndex === 1 ? 'exploded' : 'on';
  const isChaos = stepIndex === 1;

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] overflow-hidden"
    >
      <ServiceCounterBackdrop chaos={isChaos} />

      <div data-chaos-shake className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col items-center rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-2.5 shadow-sm">
            <span className="mb-1.5 rounded-lg bg-amber-100 px-3 py-0.5 font-ledger text-[14px] font-bold text-amber-950">
              Durmadan Servis!
            </span>
            <div className="flex items-end -space-x-3">
              <OsGarson agentTag="A" className="h-[132px] w-auto" idleDelay={0.0} lookAt="down" mood="alert" gesture="serve" />
              <OsGarson agentTag="B" className="h-[132px] w-auto" idleDelay={0.25} lookAt="down" mood="alert" gesture="serve" />
              <OsGarson agentTag="C" className="h-[132px] w-auto" idleDelay={0.5} lookAt="down" mood="alert" gesture="serve" />
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center min-h-[146px]">
            <div
              data-chaos-bulbs
              className={`relative flex items-center gap-3 rounded-2xl border-2 px-4 py-2.5 shadow-sm ${
                isChaos
                  ? 'border-[#BE123C] bg-rose-50/95 shadow-[0_0_24px_rgba(225,29,72,0.28)]'
                  : 'border-[#C6BFA8] bg-[#FAF9F5]/95'
              }`}
            >
              <SparkBurstOverlay active={isChaos} />
              <BooleanBulbSvg state={bulbState} label="isTobacco" className="h-18 w-15" />
              <BooleanBulbSvg state={bulbState} label="isPaper" className="h-18 w-15" />
              <BooleanBulbSvg state={bulbState} label="isMatch" className="h-18 w-15" />
            </div>

            <div
              data-counter-replacement
              style={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-[#1C1917] px-5 py-4 text-white shadow-[0_12px_28px_rgba(16,185,129,0.22)]">
                {[
                  { name: 'numTobacco', val: 0 },
                  { name: 'numPaper', val: 0 },
                  { name: 'numMatch', val: 0 },
                ].map((cnt) => (
                  <div
                    key={cnt.name}
                    className="flex flex-col items-center rounded-xl border border-stone-700 bg-[#292524] px-4 py-2.5"
                  >
                    <span className="font-ledger text-[15px] font-bold text-emerald-400">
                      {cnt.name}
                    </span>
                    <span className="mt-1 font-ledger text-[38px] font-bold leading-none text-white">
                      {cnt.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative my-1 px-2">
          <WoodTableSurface label="Masada Biriken Malzemeler (3 Tütün • 2 Kağıt • 2 Kibrit)">
            <div data-table-pile className="flex items-center justify-around py-2">
              <div className="flex items-center rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-sm">
                <div className="flex -space-x-5">
                  <TobaccoItemSvg className="h-12 w-16" />
                  <TobaccoItemSvg className="h-12 w-16 opacity-85" />
                  <TobaccoItemSvg className="h-12 w-16 opacity-75" />
                </div>
                <span className="ml-3 rounded-lg bg-amber-900 px-2.5 py-1 font-ledger text-[18px] font-bold text-white">
                  ×3
                </span>
              </div>

              <div className="flex items-center rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-sm">
                <div className="flex -space-x-5">
                  <PaperItemSvg className="h-12 w-16" />
                  <PaperItemSvg className="h-12 w-16 opacity-80" />
                </div>
                <span className="ml-3 rounded-lg bg-slate-800 px-2.5 py-1 font-ledger text-[18px] font-bold text-white">
                  ×2
                </span>
              </div>

              <div className="flex items-center rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-sm">
                <div className="flex -space-x-5">
                  <MatchItemSvg className="h-12 w-16" />
                  <MatchItemSvg className="h-12 w-16 opacity-80" />
                </div>
                <span className="ml-3 rounded-lg bg-rose-800 px-2.5 py-1 font-ledger text-[18px] font-bold text-white">
                  ×2
                </span>
              </div>
            </div>
          </WoodTableSurface>

          <div
            data-lost-items
            style={{ opacity: 0 }}
            className="mx-auto mt-2.5 w-fit rounded-xl bg-[#BE123C] px-5 py-2 text-center shadow-md ring-2 ring-rose-300"
          >
            <span className="font-ledger text-[17px] font-bold text-white">
              ⚡ OVERFLOW: Boolean sadece True tutar — kalan 2 tütün kayboldu!
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 items-end gap-3 px-2">
          <div data-chaos-pusher className="flex flex-col items-center">
            <HamamcanTek
              className="h-[192px] w-auto"
              idleDelay={0.1}
              lookAt={isChaos ? 'darting' : 'up'}
              mood={isChaos ? 'panicked' : stepIndex === 2 ? 'excited' : 'idle'}
              gesture={isChaos ? 'reach' : 'none'}
            />
            <span className="mt-1 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink shadow-sm">
              {isChaos ? 'Sayamıyorum!' : 'Hamamcan Tek'}
            </span>
          </div>
          <div data-chaos-pusher className="flex flex-col items-center">
            <PusherB
              className="h-[192px] w-auto"
              idleDelay={0.4}
              lookAt={isChaos ? 'darting' : 'up'}
              mood={isChaos ? 'panicked' : stepIndex === 2 ? 'excited' : 'idle'}
              gesture={isChaos ? 'reach' : 'none'}
            />
            <span className="mt-1 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink shadow-sm">
              {isChaos ? 'Ampul Patladı!' : 'Pusher B'}
            </span>
          </div>
          <div data-chaos-pusher className="flex flex-col items-center">
            <PusherC
              className="h-[192px] w-auto"
              idleDelay={0.7}
              lookAt={isChaos ? 'darting' : 'up'}
              mood={isChaos ? 'panicked' : stepIndex === 2 ? 'excited' : 'idle'}
              gesture={stepIndex === 2 ? 'celebrate' : 'none'}
            />
            <span className="mt-1 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink shadow-sm">
              {stepIndex === 2 ? '✓ Sayaçla Çözüldü!' : 'Pusher C'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
