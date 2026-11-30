import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { KagitKardes, KibritReis, OsGarson, TutunAbi } from '../characters';
import { VintageLoungeBackdrop } from './StageEnvironments';
import { SignalArcSvg } from './StageEffects';
import {
  BrassBellSvg,
  MatchItemSvg,
  PaperItemSvg,
  TobaccoItemSvg,
  WoodTableSurface,
} from './StageProps';

interface Scene02AnalogyProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 2 — 4 Thread, 3 Malzeme & OS Analojisi
 * Vintage lokal ortamında Agent masaya parabolik yayla malzeme bırakır;
 * 3 içici masaya bakarak kendi sırasını takip eder.
 */
export function Scene02Analogy({ stepIndex, replayKey = 0 }: Scene02AnalogyProps) {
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
      const osBadges = root.querySelectorAll('[data-os-badge]');
      const ruleBanner = root.querySelector('[data-os-rule]');
      const dropItems = root.querySelectorAll('[data-table-drop]');
      const kibritActor = root.querySelector('[data-analogy-kibrit]');
      gsap.killTweensOf([osBadges, ruleBanner, dropItems, kibritActor]);

      if (stepIndex === 0) {
        gsap.to(osBadges, { opacity: 0, y: -10, scale: 0.9, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(ruleBanner, { opacity: 0, y: 14, scale: 0.96, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(kibritActor, { y: 0, scale: 1, duration: 0.35, overwrite: 'auto' });

        if (isReplay) {
          gsap.set(dropItems, { opacity: 0, y: -56, scale: 0.72, rotation: -8 });
        }
        gsap.fromTo(
          dropItems,
          { opacity: 0, y: -48, scale: 0.75, rotation: -6 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: 'bounce.out',
            overwrite: 'auto',
          },
        );
      } else {
        if (isReplay) {
          gsap.set(osBadges, { opacity: 0, y: -12, scale: 0.88 });
          gsap.set(ruleBanner, { opacity: 0, y: 16, scale: 0.95 });
        }
        gsap.to(dropItems, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.3, overwrite: 'auto' });
        gsap.to(osBadges, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          stagger: 0.07,
          ease: 'back.out(1.7)',
          overwrite: 'auto',
        });
        gsap.to(ruleBanner, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          delay: 0.12,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
        });
        gsap.to(kibritActor, { y: -8, scale: 1.03, duration: 0.45, ease: 'back.out(1.6)', overwrite: 'auto' });
      }
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
    >
      <VintageLoungeBackdrop />

      <div className="relative z-10 flex items-center justify-between gap-4 px-2">
        <div className="flex flex-col gap-2 rounded-2xl border border-[#C6BFA8] bg-[#FAF8F3]/95 px-4 py-3.5 shadow-sm">
          <span className="font-ledger text-[15px] font-bold uppercase tracking-wide text-[#57534E]">
            Agent Sonsuz Kaynak Kasası
          </span>
          <div className="flex items-center gap-2.5 font-ledger text-[16px] font-bold">
            <span className="rounded-lg bg-amber-100 px-3 py-1 text-amber-950">∞ Tütün</span>
            <span className="rounded-lg bg-stone-200 px-3 py-1 text-stone-900">∞ Kağıt</span>
            <span className="rounded-lg bg-rose-100 px-3 py-1 text-rose-950">∞ Kibrit</span>
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <div
            data-os-badge
            style={{ opacity: 0 }}
            className="mb-1 rounded-xl bg-[#1C1917] px-4 py-1 font-ledger text-[16px] font-bold text-[#FAF9F5] shadow-md whitespace-nowrap"
          >
            AGENT = İŞLETİM SİSTEMİ
          </div>
          <OsGarson
            className="h-[222px] w-auto"
            idleDelay={0.15}
            lookAt="down"
            mood={stepIndex === 1 ? 'alert' : 'idle'}
            gesture="serve"
          />
        </div>

        <div className="flex flex-col items-center">
          <BrassBellSvg
            active
            ringing={stepIndex === 0}
            label="Servis Zili"
            className="h-20 w-24"
          />
          <span className="mt-1.5 font-ledger text-[15px] font-semibold text-[#57534E]">
            2 malzeme bırakır
          </span>
        </div>
      </div>

      <div className="relative z-10 my-1 px-2">
        <WoodTableSurface label="Paylaşılan Masa — Her Turda 2 Malzeme">
          <div className="flex items-center justify-center gap-5 py-2">
            <div data-table-drop className="flex items-center gap-2.5 rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-md">
              <TobaccoItemSvg className="h-12 w-16" />
              <span className="font-ledger text-[18px] font-bold text-[#5C3A1B]">Tütün</span>
            </div>
            <span data-table-drop className="font-ledger text-2xl font-extrabold text-[#FAF6F0]">
              +
            </span>
            <div data-table-drop className="flex items-center gap-2.5 rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-md">
              <PaperItemSvg className="h-12 w-16" />
              <span className="font-ledger text-[18px] font-bold text-[#1E293B]">Kağıt</span>
            </div>
            <span data-table-drop className="rounded-xl bg-[#3E240E]/85 px-4 py-2 font-ledger text-[16px] font-bold text-[#FAF6F0] shadow">
              → Kibrit kimdeyse o sarmalı!
            </span>
          </div>
        </WoodTableSurface>

        {/* Masadan Kibrit Reis'e doğru doğru eşleşme ışını */}
        <div className="pointer-events-none absolute -bottom-10 right-24 z-20">
          <SignalArcSvg
            active={stepIndex === 1}
            pathD="M 20 6 Q 75 28 115 62"
            viewBox="0 0 140 75"
            color="#10B981"
            glowColor="#34D399"
            className="h-20 w-32"
          />
        </div>
      </div>

      <div
        data-os-rule
        style={{ opacity: 0 }}
        className="relative mx-auto z-20 rounded-xl border-2 border-[#B45309] bg-[#FEF3C7]/95 px-5 py-2 text-center shadow-md"
      >
        <p className="font-ledger text-[17px] font-bold text-[#78350F]">
          OS KURALI: İlerleyebilecek olanı uyandır — devam edemeyeceği asla boş yere uyandırma!
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-3 items-end gap-3 pt-1">
        <div className="flex flex-col items-center">
          <span
            data-os-badge
            style={{ opacity: 0 }}
            className="mb-1 rounded-lg bg-stone-700 px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-sm"
          >
            UYGULAMA 1 • BEKLE
          </span>
          <TutunAbi
            className="h-[208px] w-auto"
            idleDelay={0.0}
            lookAt="up"
            mood="idle"
          />
          <div className="mt-1 flex items-center gap-2 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 shadow-sm">
            <TobaccoItemSvg className="h-6 w-8" />
            <span className="text-[18px] font-extrabold text-paper-ink">
              Tütün Abi • ∞ Tütün
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <span
            data-os-badge
            style={{ opacity: 0 }}
            className="mb-1 rounded-lg bg-stone-700 px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-sm"
          >
            UYGULAMA 2 • BEKLE
          </span>
          <KagitKardes
            className="h-[202px] w-auto"
            idleDelay={0.4}
            lookAt="up"
            mood="idle"
          />
          <div className="mt-1 flex items-center gap-2 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 shadow-sm">
            <PaperItemSvg className="h-6 w-8" />
            <span className="text-[18px] font-extrabold text-paper-ink">
              Kağıt Kardeş • ∞ Kağıt
            </span>
          </div>
        </div>

        <div data-analogy-kibrit className="flex flex-col items-center">
          <span
            data-os-badge
            style={{ opacity: 0 }}
            className="mb-1 rounded-lg bg-emerald-800 px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-sm"
          >
            UYGULAMA 3 • UYANDIR!
          </span>
          <KibritReis
            className="h-[200px] w-auto"
            idleDelay={0.8}
            lookAt="up"
            mood={stepIndex === 1 ? 'excited' : 'alert'}
            gesture={stepIndex === 1 ? 'reach' : 'none'}
          />
          <div
            className={`mt-1 flex items-center gap-2 rounded-xl border px-3.5 py-1.5 shadow-sm transition-colors duration-300 ${
              stepIndex === 1
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-paper-border bg-[#FAF9F5]'
            }`}
          >
            <MatchItemSvg className="h-6 w-8" />
            <span className="text-[18px] font-extrabold text-paper-ink">
              Kibrit Reis • ∞ Kibrit
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
