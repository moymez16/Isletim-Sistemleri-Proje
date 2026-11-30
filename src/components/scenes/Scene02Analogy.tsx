import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { KagitKardes, KibritReis, OsGarson, TutunAbi } from '../characters';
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
      const tableItems = root.querySelector('[data-table-sample]');
      gsap.killTweensOf([osBadges, ruleBanner, tableItems]);

      if (stepIndex === 0) {
        gsap.to(osBadges, { opacity: 0, y: -8, scale: 0.92, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(ruleBanner, { opacity: 0, y: 12, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
        if (isReplay) {
          gsap.fromTo(
            tableItems,
            { opacity: 0, scale: 0.86, y: -14 },
            { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)', overwrite: 'auto' },
          );
        } else {
          gsap.to(tableItems, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.4)', overwrite: 'auto' });
        }
      } else {
        if (isReplay) {
          gsap.set(osBadges, { opacity: 0, y: -10, scale: 0.88 });
          gsap.set(ruleBanner, { opacity: 0, y: 14 });
        }
        gsap.to(osBadges, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: 'back.out(1.5)',
          overwrite: 'auto',
        });
        gsap.to(ruleBanner, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          delay: 0.1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(tableItems, { opacity: 0.92, scale: 0.98, duration: 0.35, overwrite: 'auto' });
      }
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#EDEAE3] via-[#E5E2DA] to-[#DAD5CA] px-6 py-5 overflow-hidden"
    >
      <div className="relative flex items-center justify-between gap-4 px-2">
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
          <OsGarson className="h-[222px] w-auto" idleDelay={0.15} />
        </div>

        <div className="flex flex-col items-center">
          <BrassBellSvg active label="Servis Zili" className="h-20 w-24" />
          <span className="mt-1.5 font-ledger text-[15px] font-semibold text-[#57534E]">
            2 malzeme bırakır
          </span>
        </div>
      </div>

      <div className="my-1 px-2">
        <WoodTableSurface label="Paylaşılan Masa — Her Turda 2 Malzeme">
          <div data-table-sample className="flex items-center justify-center gap-5 py-2">
            <div className="flex items-center gap-2.5 rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-sm">
              <TobaccoItemSvg className="h-12 w-16" />
              <span className="font-ledger text-[18px] font-bold text-[#5C3A1B]">Tütün</span>
            </div>
            <span className="font-ledger text-2xl font-extrabold text-[#FAF6F0]">+</span>
            <div className="flex items-center gap-2.5 rounded-xl bg-[#FAF6F0] px-4 py-2 shadow-sm">
              <PaperItemSvg className="h-12 w-16" />
              <span className="font-ledger text-[18px] font-bold text-[#1E293B]">Kağıt</span>
            </div>
            <span className="rounded-xl bg-[#3E240E]/75 px-4 py-2 font-ledger text-[16px] font-bold text-[#FAF6F0]">
              → Kibrit kimdeyse o sarmalı!
            </span>
          </div>
        </WoodTableSurface>
      </div>

      <div
        data-os-rule
        style={{ opacity: 0 }}
        className="mx-auto z-20 rounded-xl border-2 border-[#B45309] bg-[#FEF3C7] px-5 py-2 text-center shadow-md"
      >
        <p className="font-ledger text-[17px] font-bold text-[#78350F]">
          OS KURALI: Devam edemeyecek uygulamayı asla boş yere uyandırma!
        </p>
      </div>

      <div className="grid grid-cols-3 items-end gap-3 pt-1">
        <div className="flex flex-col items-center">
          <span
            data-os-badge
            style={{ opacity: 0 }}
            className="mb-1 rounded-lg bg-emerald-800 px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-sm"
          >
            UYGULAMA 1
          </span>
          <TutunAbi className="h-[208px] w-auto" idleDelay={0.0} />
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
            className="mb-1 rounded-lg bg-emerald-800 px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-sm"
          >
            UYGULAMA 2
          </span>
          <KagitKardes className="h-[202px] w-auto" idleDelay={0.4} />
          <div className="mt-1 flex items-center gap-2 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 shadow-sm">
            <PaperItemSvg className="h-6 w-8" />
            <span className="text-[18px] font-extrabold text-paper-ink">
              Kağıt Kardeş • ∞ Kağıt
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <span
            data-os-badge
            style={{ opacity: 0 }}
            className="mb-1 rounded-lg bg-emerald-800 px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-sm"
          >
            UYGULAMA 3
          </span>
          <KibritReis className="h-[200px] w-auto" idleDelay={0.8} />
          <div className="mt-1 flex items-center gap-2 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 shadow-sm">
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
