import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KibritReis,
  PusherB,
  PusherC,
} from '../characters';
import { BrassBellSvg, GoldMutexLockSvg } from './StageProps';

interface Scene09ScoreboardProps {
  stepIndex: number;
  replayKey?: number;
}

interface FlapCardProps {
  label: string;
  sublabel: string;
  value: number;
  highlight?: 'none' | 'decrement' | 'increment';
  cardAttr: string;
}

function MechanicalFlapCard({
  label,
  sublabel,
  value,
  highlight = 'none',
  cardAttr,
}: FlapCardProps) {
  const borderClass =
    highlight === 'decrement'
      ? 'border-emerald-400 shadow-[0_0_22px_rgba(16,185,129,0.34)]'
      : highlight === 'increment'
        ? 'border-amber-400 shadow-[0_0_22px_rgba(245,158,11,0.34)]'
        : 'border-stone-500';

  const sublabelColor =
    highlight === 'decrement'
      ? 'text-emerald-300 font-bold'
      : highlight === 'increment'
        ? 'text-amber-300 font-bold'
        : 'text-[#F5F5F4] font-semibold';

  return (
    <div className="flex flex-col items-center">
      <span className="mb-2 font-ledger text-[21px] font-bold tracking-tight text-white">
        {label}
      </span>

      <div
        data-flap-card={cardAttr}
        className={`relative flex h-36 w-full max-w-[172px] items-center justify-center rounded-2xl border-2 bg-[#292524] ${borderClass} transition-colors duration-300`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#141210] z-20" />
        <span className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-sm bg-stone-400 z-20" />
        <span className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-sm bg-stone-400 z-20" />

        <span
          className={`font-ledger text-[74px] font-bold leading-none tabular-nums ${
            highlight === 'decrement'
              ? 'text-emerald-400'
              : highlight === 'increment'
                ? 'text-amber-400'
                : 'text-[#FAF9F5]'
          }`}
        >
          {value}
        </span>
      </div>

      <span className={`mt-2.5 text-center text-[20px] leading-tight ${sublabelColor}`}>
        {sublabel}
      </span>
    </div>
  );
}

/**
 * Slayt 9 — Generalized Pusher A & Scoreboard Deseni (Kesintisiz GSAP + R Tekrar Oynatma)
 */
export function Scene09Scoreboard({
  stepIndex,
  replayKey = 0,
}: Scene09ScoreboardProps) {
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
      const paperFlap = root.querySelector('[data-flap-card="paper"]');
      const tobaccoFlap = root.querySelector('[data-flap-card="tobacco"]');
      const allFlaps = root.querySelectorAll('[data-flap-card]');
      const hamamcan = root.querySelector('[data-scoreboard-actor]');

      gsap.killTweensOf([allFlaps, hamamcan]);

      if (stepIndex === 0) {
        if (isReplay) {
          gsap.fromTo(
            allFlaps,
            { scaleY: 0.7 },
            { scaleY: 1, duration: 0.35, stagger: 0.05, ease: 'back.out(1.8)', overwrite: 'auto' },
          );
          gsap.set(hamamcan, { x: -20 });
        } else {
          gsap.set(allFlaps, { scaleY: 1 });
        }
        gsap.to(hamamcan, { x: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      } else if (stepIndex === 1) {
        gsap.fromTo(
          paperFlap,
          { scaleY: 0.22 },
          { scaleY: 1, duration: 0.38, ease: 'back.out(2)', overwrite: 'auto' },
        );
        if (isReplay) gsap.set(hamamcan, { x: 0 });
        gsap.to(hamamcan, { x: 14, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      } else {
        gsap.fromTo(
          tobaccoFlap,
          { scaleY: 0.22 },
          { scaleY: 1, duration: 0.38, ease: 'back.out(2)', overwrite: 'auto' },
        );
        if (isReplay) gsap.set(hamamcan, { x: 10 });
        gsap.to(hamamcan, { x: 28, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
      }
    });
  }, [stepIndex, replayKey]);

  const numTobacco = stepIndex === 2 ? 1 : 0;
  const numPaper = stepIndex === 0 ? 2 : 1;
  const numMatch = 1;
  const isMutexLocked = stepIndex === 0;
  const isMatchSignaled = stepIndex === 1;

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#EFECE4] via-[#E5E1D7] to-[#D8D2C5] px-6 py-5 overflow-hidden"
    >
      <div className="w-full rounded-3xl border-2 border-[#292524] bg-[#1C1917] px-7 py-5 shadow-lg">
        <div className="mb-4 flex items-center justify-between border-b border-stone-700 pb-3">
          <span className="font-ledger text-[18px] font-bold uppercase tracking-wider text-amber-400">
            ■ DURUM TABELASI (SCOREBOARD)
          </span>
          <span className="rounded-lg bg-stone-800 px-3.5 py-1 font-ledger text-[16px] font-bold text-white border border-stone-600">
            {stepIndex === 0
              ? 'Durum: 0 - 2 - 1'
              : stepIndex === 1
                ? 'numPaper -= 1 → Kalan 1 Korundu!'
                : 'else: numTobacco += 1'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <MechanicalFlapCard
            cardAttr="tobacco"
            label="numTobacco"
            sublabel={stepIndex === 2 ? '0 → 1 (+1 eklendi)' : 'Bekleyen Tütün'}
            value={numTobacco}
            highlight={stepIndex === 2 ? 'increment' : 'none'}
          />
          <MechanicalFlapCard
            cardAttr="paper"
            label="numPaper"
            sublabel={stepIndex === 1 ? '2 → 1 (1 kağıt kaldı!)' : 'Bekleyen Kağıt'}
            value={numPaper}
            highlight={stepIndex === 1 ? 'decrement' : 'none'}
          />
          <MechanicalFlapCard
            cardAttr="match"
            label="numMatch"
            sublabel="Bekleyen Kibrit"
            value={numMatch}
            highlight="none"
          />
        </div>
      </div>

      <div className="grid grid-cols-12 items-end gap-3.5 pt-2">
        <div className="col-span-5 flex flex-col items-center rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3 mb-2 w-full justify-center">
            <GoldMutexLockSvg locked={isMutexLocked} showBadge={false} className="h-14 w-12 shrink-0" />
            <div>
              <p className="text-[19px] font-extrabold text-paper-ink leading-tight">
                Mutex Kapısı
              </p>
              <p className="text-[16px] font-semibold text-[#44403C] leading-snug">
                {isMutexLocked
                  ? 'Pusher B ve C tek sırada'
                  : 'Kilit açıldı (mutex=1)'}
              </p>
            </div>
          </div>

          <div className="flex items-end justify-center gap-2">
            <PusherC className="h-[168px] w-auto" idleDelay={0.6} />
            <PusherB className="h-[174px] w-auto" idleDelay={0.3} />
          </div>
        </div>

        <div
          data-scoreboard-actor
          className="col-span-3 flex flex-col items-center"
        >
          <HamamcanTek className="h-[234px] w-auto" idleDelay={0.05} />
          <span className="mt-1.5 rounded-xl border-2 border-paper-border bg-[#FAF9F5] px-4 py-1 text-[21px] font-extrabold text-paper-ink shadow-sm whitespace-nowrap">
            Pusher A
          </span>
        </div>

        <div
          className={`col-span-4 flex flex-col items-center rounded-2xl border-2 px-3.5 py-3 transition-colors duration-300 ${
            isMatchSignaled
              ? 'border-emerald-500 bg-emerald-50/95 shadow-md'
              : 'border-paper-border bg-[#FAF9F5]/95'
          }`}
        >
          <div className="flex items-end gap-2">
            <BrassBellSvg
              active={isMatchSignaled}
              ringing={isMatchSignaled}
              label="matchSem"
              value={isMatchSignaled ? 1 : 0}
              className="h-14 w-16"
            />
            <KibritReis className="h-[184px] w-auto" flipX idleDelay={0.45} />
          </div>
          <span className="mt-2 text-center text-[19px] font-extrabold text-paper-ink leading-snug">
            {stepIndex === 1
              ? '✓ Kibrit Reis Uyandı!'
              : stepIndex === 2
                ? 'Kimse Uyandırılmadı'
                : 'Kibrit Reis Hazır Bekliyor'}
          </span>
        </div>
      </div>
    </div>
  );
}
