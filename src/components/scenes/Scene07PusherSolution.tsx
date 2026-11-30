import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KagitKardes,
  KibritReis,
  TutunAbi,
} from '../characters';
import {
  BooleanBulbSvg,
  BrassBellSvg,
  GoldMutexLockSvg,
  SmokeRingsSvg,
  TobaccoItemSvg,
} from './StageProps';

interface Scene07PusherSolutionProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 7 — Pusher A + Mutex + Boolean Çözümü (Kesintisiz GSAP + R Tekrar Oynatma)
 */
export function Scene07PusherSolution({
  stepIndex,
  replayKey = 0,
}: Scene07PusherSolutionProps) {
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
      const hamamcan = root.querySelector('[data-hamamcan]');
      const signalBeam = root.querySelector('[data-signal-beam]');
      const kibritBox = root.querySelector('[data-kibrit-box]');
      const smokeGroup = root.querySelector('[data-smoke-rings]');
      const agentReturnBadge = root.querySelector('[data-agent-return]');

      gsap.killTweensOf([hamamcan, signalBeam, kibritBox, smokeGroup, agentReturnBadge]);

      if (stepIndex === 0) {
        if (isReplay) {
          gsap.set(hamamcan, { x: -24, opacity: 0.5 });
        }
        gsap.to(hamamcan, { x: 0, opacity: 1, scale: 1.03, duration: 0.42, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(signalBeam, { opacity: 0, scaleY: 0.3, duration: 0.25, overwrite: 'auto' });
        gsap.to(kibritBox, { scale: 1, y: 0, duration: 0.35, overwrite: 'auto' });
        gsap.to(smokeGroup, { opacity: 0, y: 12, scale: 0.7, duration: 0.25, overwrite: 'auto' });
        gsap.to(agentReturnBadge, { opacity: 0, y: 8, duration: 0.25, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) {
          gsap.set(hamamcan, { x: 0 });
        }
        gsap.to(hamamcan, { x: 18, opacity: 1, scale: 1.04, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.fromTo(
          signalBeam,
          { opacity: 0, scaleY: 0.2, transformOrigin: '50% 0%' },
          { opacity: 1, scaleY: 1, duration: 0.45, ease: 'power2.out', overwrite: 'auto' },
        );
        gsap.to(kibritBox, { scale: 1.03, y: -4, duration: 0.35, overwrite: 'auto' });
        gsap.to(smokeGroup, { opacity: 0, y: 12, scale: 0.7, duration: 0.25, overwrite: 'auto' });
        gsap.to(agentReturnBadge, { opacity: 0, y: 8, duration: 0.25, overwrite: 'auto' });
      } else {
        if (isReplay) {
          gsap.set(kibritBox, { scale: 0.96, y: 4 });
          gsap.set(agentReturnBadge, { opacity: 0, y: 10 });
        }
        gsap.to(hamamcan, { x: 0, opacity: 1, scale: 0.98, duration: 0.4, overwrite: 'auto' });
        gsap.to(signalBeam, { opacity: 0.25, duration: 0.3, overwrite: 'auto' });
        gsap.to(kibritBox, {
          scale: 1.04,
          y: -6,
          duration: 0.45,
          ease: 'back.out(1.6)',
          overwrite: 'auto',
        });
        gsap.fromTo(
          smokeGroup,
          { opacity: 0, y: 18, scale: 0.72 },
          {
            opacity: 1,
            y: -6,
            scale: 1.05,
            duration: 0.7,
            ease: 'power2.out',
            overwrite: 'auto',
          },
        );
        gsap.to(agentReturnBadge, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          delay: 0.12,
          ease: 'back.out(1.5)',
          overwrite: 'auto',
        });
      }
    });
  }, [stepIndex, replayKey]);

  const isMutexLocked = stepIndex === 0;
  const isPaperLit = stepIndex === 0;
  const isMatchBellActive = stepIndex === 1;
  const isKibritSmoking = stepIndex === 2;

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#EFECE4] via-[#E5E1D7] to-[#D8D2C5] px-6 py-5 overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-3 shadow-sm">
          <GoldMutexLockSvg locked={isMutexLocked} className="h-18 w-16" />
          <div className="max-w-[165px]">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">
              {isMutexLocked ? 'Mutex Kilitli' : 'Kilit Açıldı'}
            </p>
            <p className="mt-1 text-[15px] font-medium text-[#44403C] leading-snug">
              {isMutexLocked
                ? 'Bayraklara tek Pusher bakar.'
                : 'mutex.signal() çağrıldı.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-2.5 shadow-sm">
          <BooleanBulbSvg state="off" label="isTobacco" className="h-18 w-15" />
          <BooleanBulbSvg
            state={isPaperLit ? 'on' : 'off'}
            label="isPaper"
            className="h-18 w-15"
          />
          <BooleanBulbSvg state="off" label="isMatch" className="h-18 w-15" />
        </div>
      </div>

      <div className="relative my-1 flex items-center justify-center px-3">
        <div data-hamamcan className="flex items-center gap-5">
          <HamamcanTek className="h-[228px] w-auto" idleDelay={0.1} />
          <div className="rounded-2xl border border-paper-border bg-[#FAF9F5]/95 px-5 py-4 shadow-sm max-w-[360px]">
            <div className="flex items-center gap-2.5 mb-1.5">
              <TobaccoItemSvg className="h-9 w-12" />
              <span className="font-ledger text-[17px] font-bold text-amber-900">
                Pusher A (Tütün Geldi!)
              </span>
            </div>
            <p className="text-[18px] font-bold text-paper-ink leading-snug">
              {stepIndex === 0
                ? 'Tütünü aldı, Mutex kilidini kapattı ve isPaper=True gördü!'
                : stepIndex === 1
                  ? 'isPaper=False yaptı ve doğrudan Kibritçi ziline (matchSem) bastı!'
                  : 'Yalnızca Kibrit Reis uyandı; diğer iki içici hiç yorulmadı!'}
            </p>
          </div>
        </div>

        <div
          data-signal-beam
          style={{ opacity: 0 }}
          className="pointer-events-none absolute right-24 bottom-0 h-20 w-2 rounded-full bg-emerald-500 shadow-[0_0_14px_#10B981]"
        />
      </div>

      <div className="grid grid-cols-3 items-end gap-3 pt-1">
        <div className="flex flex-col items-center rounded-2xl border border-paper-border bg-[#FAF9F5]/75 px-3 py-2.5 opacity-60">
          <div className="flex items-end gap-1.5">
            <TutunAbi className="h-[144px] w-auto" idleDelay={0.3} />
            <BrassBellSvg active={false} label="tobaccoSem" value={0} className="h-12 w-14" />
          </div>
          <span className="mt-1.5 text-[16px] font-bold text-[#44403C]">
            Tütün Abi • Uyuyor
          </span>
        </div>

        <div className="flex flex-col items-center rounded-2xl border border-paper-border bg-[#FAF9F5]/75 px-3 py-2.5 opacity-60">
          <div className="flex items-end gap-1.5">
            <KagitKardes className="h-[144px] w-auto" idleDelay={0.6} />
            <BrassBellSvg active={false} label="paperSem" value={0} className="h-12 w-14" />
          </div>
          <span className="mt-1.5 text-[16px] font-bold text-[#44403C]">
            Kağıt Kardeş • Uyuyor
          </span>
        </div>

        <div
          data-kibrit-box
          className={`relative flex flex-col items-center rounded-2xl border-2 px-3 py-2.5 transition-colors duration-300 ${
            stepIndex >= 1
              ? 'border-emerald-500 bg-emerald-50/95 shadow-md'
              : 'border-paper-border bg-[#FAF9F5]/95'
          }`}
        >
          <div
            data-smoke-rings
            style={{ opacity: 0 }}
            className="pointer-events-none absolute -top-18 right-3 z-30"
          >
            <SmokeRingsSvg className="h-22 w-26" />
          </div>

          <div
            data-agent-return
            style={{ opacity: 0 }}
            className="mb-1 rounded-full bg-[#065F46] px-3 py-0.5 font-ledger text-[14px] font-bold text-white shadow"
          >
            ✓ agentSem.signal() → 1
          </div>

          <div className="flex items-end gap-1.5">
            <KibritReis className="h-[152px] w-auto" idleDelay={0.15} />
            <BrassBellSvg
              active={isMatchBellActive || isKibritSmoking}
              ringing={isMatchBellActive}
              label="matchSem"
              value={isMatchBellActive ? 1 : 0}
              className="h-12 w-15"
            />
          </div>
          <span className="mt-1.5 text-center text-[17px] font-extrabold text-emerald-950">
            {isKibritSmoking
              ? 'Kibrit Reis Sardı & Tüttürüyor!'
              : isMatchBellActive
                ? 'matchSem=1 → Uyanıyor!'
                : 'Kibrit Reis Hazır Bekliyor'}
          </span>
        </div>
      </div>
    </div>
  );
}
