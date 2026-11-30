import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KibritReis,
  PusherB,
  PusherC,
} from '../characters';
import { isFeatureEnabled } from '../../config/features';
import { SpeechBubble } from './StageBubbles';
import { ScoreboardRoomBackdrop } from './StageEnvironments';
import { SignalArcSvg, SleepZzzBubbles } from './StageEffects';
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
  replayKey: number;
}

/**
 * Gerçek 3D Split-Flap (Havalimanı Mekanik Panosu) Kartı:
 * Değer değiştiğinde eski rakamın üst yarısı 3D eksende 0° → -90° katlanır,
 * ardından yeni rakamın alt yarısı 90° → 0° yaylanarak yerine oturur.
 */
function MechanicalFlapCard({
  label,
  sublabel,
  value,
  highlight = 'none',
  cardAttr,
  replayKey,
}: FlapCardProps) {
  const [displayState, setDisplayState] = useState({ current: value, prev: value });
  const topFlipRef = useRef<HTMLDivElement | null>(null);
  const bottomFlipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDisplayState((prev) => ({
      prev: prev.current !== value ? prev.current : value,
      current: value,
    }));
  }, [value]);

  useEffect(() => {
    const topEl = topFlipRef.current;
    const botEl = bottomFlipRef.current;
    if (!topEl || !botEl) return;

    const shouldFlip = displayState.prev !== displayState.current || replayKey > 0;
    if (!shouldFlip) return;

    const ctx = gsap.context(() => {
      gsap.killTweensOf([topEl, botEl]);
      gsap.set(topEl, { rotateX: 0, opacity: 1 });
      gsap.set(botEl, { rotateX: 90, opacity: 1 });

      const tl = gsap.timeline();
      tl.to(topEl, {
        rotateX: -90,
        duration: 0.2,
        ease: 'power2.in',
      })
        .set(topEl, { opacity: 0 })
        .to(botEl, {
          rotateX: 0,
          duration: 0.26,
          ease: 'back.out(1.7)',
        });
    });

    return () => ctx.revert();
  }, [displayState.current, displayState.prev, replayKey]);

  const borderClass =
    highlight === 'decrement'
      ? 'border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.38)]'
      : highlight === 'increment'
        ? 'border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.38)]'
        : 'border-stone-500';

  const valueColorClass =
    highlight === 'decrement'
      ? 'text-emerald-400'
      : highlight === 'increment'
        ? 'text-amber-400'
        : 'text-[#FAF9F5]';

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
        className={`flap-perspective relative flex h-36 w-full max-w-[172px] items-center justify-center rounded-2xl border-2 bg-[#292524] overflow-hidden ${borderClass} transition-colors duration-300`}
      >
        {/* Statik Arka Plan Rakam (Yeni Değer) */}
        <span className={`font-ledger text-[74px] font-bold leading-none tabular-nums ${valueColorClass}`}>
          {displayState.current}
        </span>

        {/* Üst Katlanan Yaprak (Eski değer üst yarısı) */}
        <div
          ref={topFlipRef}
          style={{ transformOrigin: '50% 100%', opacity: 0 }}
          className="flap-preserve-3d pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#2E2927] flex items-end justify-center border-b border-[#141210]"
        >
          <span className={`translate-y-1/2 font-ledger text-[74px] font-bold leading-none tabular-nums ${valueColorClass}`}>
            {displayState.prev}
          </span>
        </div>

        {/* Alt Açılan Yaprak (Yeni değer alt yarısı) */}
        <div
          ref={bottomFlipRef}
          style={{ transformOrigin: '50% 0%', opacity: 0 }}
          className="flap-preserve-3d pointer-events-none absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#24201E] flex items-start justify-center border-t border-[#141210]"
        >
          <span className={`-translate-y-1/2 font-ledger text-[74px] font-bold leading-none tabular-nums ${valueColorClass}`}>
            {displayState.current}
          </span>
        </div>

        {/* Menteşe ve Orta Yarık */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#141210] z-20" />
        <span className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-sm bg-stone-400 z-20" />
        <span className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-1.5 -translate-y-1/2 rounded-sm bg-stone-400 z-20" />
      </div>

      <span className={`mt-2.5 text-center text-[20px] leading-tight ${sublabelColor}`}>
        {sublabel}
      </span>
    </div>
  );
}

/**
 * Slayt 9 — Generalized Pusher A & Scoreboard Deseni (Oda Modeli + 3D Split-Flap)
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
      const hamamcan = root.querySelector('[data-scoreboard-actor]');
      const kibritBox = root.querySelector('[data-scoreboard-kibrit]');
      gsap.killTweensOf([hamamcan, kibritBox]);

      if (stepIndex === 0) {
        if (isReplay) gsap.set(hamamcan, { x: isFeatureEnabled(1) ? -58 : -24 });
        gsap.to(hamamcan, {
          x: isFeatureEnabled(1) ? -28 : 0,
          y: 0,
          duration: 0.48,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(kibritBox, { scale: 1, y: 0, duration: 0.35, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) gsap.set(hamamcan, { x: isFeatureEnabled(1) ? -28 : 0 });
        gsap.to(hamamcan, {
          x: isFeatureEnabled(1) ? 14 : 18,
          y: -4,
          duration: 0.48,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
        });
        gsap.to(kibritBox, { scale: 1.03, y: -4, duration: 0.4, ease: 'back.out(1.6)', overwrite: 'auto' });
      } else {
        if (isReplay) gsap.set(hamamcan, { x: 10 });
        gsap.to(hamamcan, {
          x: isFeatureEnabled(1) ? 46 : 34,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(kibritBox, { scale: 1, y: 0, duration: 0.35, overwrite: 'auto' });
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
      className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
    >
      <ScoreboardRoomBackdrop />

      <div className="relative z-10 w-full rounded-3xl border-2 border-[#292524] bg-[#1C1917] px-7 py-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-stone-700 pb-3">
          <span className="font-ledger text-[18px] font-bold uppercase tracking-wider text-amber-400">
            ■ ODA SKOR TABELASI (SCOREBOARD)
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
            replayKey={replayKey}
          />
          <MechanicalFlapCard
            cardAttr="paper"
            label="numPaper"
            sublabel={stepIndex === 1 ? '2 → 1 (1 kağıt kaldı!)' : 'Bekleyen Kağıt'}
            value={numPaper}
            highlight={stepIndex === 1 ? 'decrement' : 'none'}
            replayKey={replayKey}
          />
          <MechanicalFlapCard
            cardAttr="match"
            label="numMatch"
            sublabel="Bekleyen Kibrit"
            value={numMatch}
            highlight="none"
            replayKey={replayKey}
          />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-12 items-end gap-3.5 pt-2">
        <div className="col-span-5 flex flex-col items-center rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3 mb-2 w-full justify-center">
            <GoldMutexLockSvg locked={isMutexLocked} showBadge={false} className="h-14 w-12 shrink-0" />
            <div>
              <p className="text-[19px] font-extrabold text-paper-ink leading-tight">
                Mutex Oda Kapısı
              </p>
              <p className="text-[16px] font-semibold text-[#44403C] leading-snug">
                {isMutexLocked
                  ? 'Pusher B ve C koridorda sırada'
                  : 'Oda kapısı açıldı (mutex=1)'}
              </p>
            </div>
          </div>

          <div className="flex items-end justify-center gap-2">
            <PusherC className="h-[168px] w-auto" idleDelay={0.6} lookAt="right" mood="idle" />
            <PusherB className="h-[174px] w-auto" idleDelay={0.3} lookAt="right" mood="alert" />
          </div>
        </div>

        <div
          data-scoreboard-actor
          className="relative col-span-3 flex flex-col items-center"
        >
          {isFeatureEnabled(1) ? (
            <SpeechBubble
              visible
              text={
                stepIndex === 0
                  ? 'Kapıdan girdim, 0-2-1!'
                  : stepIndex === 1
                    ? 'Kağıt 2→1, Kibritçiyi uyandır!'
                    : 'Eşleşme yok, +1 bırakıp çık!'
              }
              tone={stepIndex === 1 ? 'success' : 'amber'}
              tail="bottom"
              className="mb-1"
            />
          ) : null}
          <HamamcanTek
            className="h-[234px] w-auto"
            idleDelay={0.05}
            lookAt={stepIndex === 1 ? 'right' : 'up'}
            mood={stepIndex === 1 ? 'excited' : 'alert'}
            gesture={stepIndex === 1 ? 'point' : 'none'}
          />
          <span className="mt-1.5 rounded-xl border-2 border-paper-border bg-[#FAF9F5] px-4 py-1 text-[21px] font-extrabold text-paper-ink shadow-sm whitespace-nowrap">
            Pusher A
          </span>

          {/* Pusher A'dan Kibrit Reis ziline sinyal yayı */}
          <div className="pointer-events-none absolute -right-12 top-10 z-20">
            <SignalArcSvg
              active={isMatchSignaled}
              pathD="M 4 36 Q 48 -6 88 30"
              viewBox="0 0 96 60"
              color="#10B981"
              glowColor="#34D399"
              className="h-16 w-24"
            />
          </div>
        </div>

        <div
          data-scoreboard-kibrit
          className={`relative col-span-4 flex flex-col items-center rounded-2xl border-2 px-3.5 py-3 transition-colors duration-300 ${
            isMatchSignaled
              ? 'border-emerald-500 bg-emerald-50/95 shadow-[0_8px_24px_rgba(16,185,129,0.24)]'
              : 'border-paper-border bg-[#FAF9F5]/95'
          }`}
        >
          <SleepZzzBubbles active={!isMatchSignaled} className="right-6 top-2" />
          <div className="flex items-end gap-2">
            <BrassBellSvg
              active={isMatchSignaled}
              ringing={isMatchSignaled}
              label="matchSem"
              value={isMatchSignaled ? 1 : 0}
              className="h-14 w-16"
            />
            <KibritReis
              className="h-[184px] w-auto"
              flipX
              idleDelay={0.45}
              lookAt={isMatchSignaled ? 'left' : 'down'}
              mood={isMatchSignaled ? 'excited' : 'sleeping'}
              gesture={isMatchSignaled ? 'celebrate' : 'none'}
            />
          </div>
          <span className="mt-2 text-center text-[19px] font-extrabold text-paper-ink leading-snug">
            {stepIndex === 1
              ? '✓ Kibrit Reis Uyandı!'
              : stepIndex === 2
                ? 'Kimse Uyandırılmadı'
                : 'Kibrit Reis Odada Uyuyor'}
          </span>
        </div>
      </div>
    </div>
  );
}
