import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KagitKardes,
  KibritReis,
  OsGarson,
  PusherB,
  PusherC,
  TutunAbi,
} from '../characters';
import { BrassBellSvg, GoldMutexLockSvg } from './StageProps';

interface Scene10ConclusionProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 10 — Kapanış & 7 Hamam Böcekli Tiyatro Final Selamlaması (Kesintisiz GSAP + R Tekrar Oynatma)
 */
export function Scene10Conclusion({
  stepIndex,
  replayKey = 0,
}: Scene10ConclusionProps) {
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
      const upperCast = root.querySelectorAll('[data-cast-tier="upper"]');
      const lowerCast = root.querySelectorAll('[data-cast-tier="lower"]');
      const allCast = root.querySelectorAll('[data-finale-char]');
      const banner = root.querySelector('[data-curtain-banner]');

      gsap.killTweensOf([upperCast, lowerCast, allCast, banner]);

      if (stepIndex === 0) {
        if (isReplay) gsap.set(upperCast, { y: 10, scale: 0.96 });
        gsap.to(upperCast, { opacity: 1, scale: 1.04, y: -4, duration: 0.45, ease: 'back.out(1.4)', overwrite: 'auto' });
        gsap.to(lowerCast, { opacity: 0.72, scale: 0.96, y: 0, duration: 0.45, overwrite: 'auto' });
        gsap.to(allCast, { rotation: 0, duration: 0.35, overwrite: 'auto' });
        gsap.to(banner, { opacity: 0, y: -10, duration: 0.25, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) gsap.set(lowerCast, { y: 10, scale: 0.96 });
        gsap.to(upperCast, { opacity: 0.78, scale: 0.97, y: 0, duration: 0.45, overwrite: 'auto' });
        gsap.to(lowerCast, { opacity: 1, scale: 1.04, y: -4, duration: 0.45, ease: 'back.out(1.4)', overwrite: 'auto' });
        gsap.to(allCast, { rotation: 0, duration: 0.35, overwrite: 'auto' });
        gsap.to(banner, { opacity: 0, y: -10, duration: 0.25, overwrite: 'auto' });
      } else {
        if (isReplay) gsap.set(banner, { opacity: 0, y: -12 });
        gsap.to([upperCast, lowerCast], {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.35,
          overwrite: 'auto',
        });
        gsap.fromTo(
          allCast,
          { y: 0, rotation: 0 },
          {
            y: 10,
            rotation: (i) => (i % 2 === 0 ? 4.5 : -4.5),
            duration: 0.32,
            yoyo: true,
            repeat: 1,
            stagger: 0.05,
            ease: 'power2.inOut',
            overwrite: 'auto',
          },
        );
        gsap.to(banner, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'back.out(1.6)',
          overwrite: 'auto',
        });
      }
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#F2EFE8] via-[#E6E2D8] to-[#D7D1C3] px-6 py-5 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-12 left-1/4 h-48 w-48 rounded-full bg-amber-400/15 blur-2xl" />
      <div className="pointer-events-none absolute -top-12 right-1/4 h-48 w-48 rounded-full bg-emerald-400/15 blur-2xl" />

      <div className="relative z-10 flex items-center justify-between rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-5 py-2.5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <BrassBellSvg active showBadge={false} className="h-11 w-14" />
          <span className="text-[18px] font-extrabold text-paper-ink">Dokunulmaz Agent</span>
        </div>
        <div className="flex items-center gap-2.5 border-x border-paper-border px-4">
          <GoldMutexLockSvg locked={false} showBadge={false} className="h-11 w-11" />
          <span className="text-[18px] font-extrabold text-paper-ink">Pusher + Mutex</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-[#1C1917] px-4 py-2 text-white">
          <span className="font-ledger text-[16px] font-bold text-amber-400">SCOREBOARD:</span>
          <span className="font-ledger text-[18px] font-bold">0 | 1 | 1</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-4 items-end gap-2 pt-2">
        <div data-cast-tier="upper" data-finale-char className="flex flex-col items-center">
          <OsGarson className="h-[196px] w-auto" idleDelay={0.1} />
          <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3 py-1 text-[17px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
            OS Garson
          </span>
        </div>
        <div data-cast-tier="upper" data-finale-char className="flex flex-col items-center">
          <HamamcanTek className="h-[206px] w-auto" idleDelay={0.35} />
          <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3 py-1 text-[17px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
            Hamamcan Tek
          </span>
        </div>
        <div data-cast-tier="upper" data-finale-char className="flex flex-col items-center">
          <PusherB className="h-[206px] w-auto" idleDelay={0.6} />
          <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3 py-1 text-[17px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
            Pusher B
          </span>
        </div>
        <div data-cast-tier="upper" data-finale-char className="flex flex-col items-center">
          <PusherC className="h-[206px] w-auto" idleDelay={0.85} />
          <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3 py-1 text-[17px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
            Pusher C
          </span>
        </div>
      </div>

      <div className="relative z-20 rounded-2xl border-t-4 border-[#6B4423] bg-gradient-to-b from-[#DFDBD0]/85 to-[#CFC9BA]/95 px-6 pt-3 pb-3.5 shadow-inner">
        <div
          data-curtain-banner
          style={{ opacity: 0 }}
          className="mx-auto mb-2 w-fit rounded-full bg-[#1C1917] px-5 py-1.5 font-ledger text-[16px] font-bold tracking-wide uppercase text-amber-400 shadow"
        >
          ★ Deadlock Yok • Kayıp Kaynak Yok • Sıfır Boşa Uyanış ★
        </div>

        <div className="grid grid-cols-3 items-end gap-4">
          <div data-cast-tier="lower" data-finale-char className="flex flex-col items-center">
            <TutunAbi className="h-[184px] w-auto" idleDelay={0.0} />
            <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
              Tütün Abi
            </span>
          </div>
          <div data-cast-tier="lower" data-finale-char className="flex flex-col items-center">
            <KagitKardes className="h-[180px] w-auto" idleDelay={0.45} />
            <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
              Kağıt Kardeş
            </span>
          </div>
          <div data-cast-tier="lower" data-finale-char className="flex flex-col items-center">
            <KibritReis className="h-[178px] w-auto" idleDelay={0.9} />
            <span className="mt-1 rounded-lg bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
              Kibrit Reis
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
