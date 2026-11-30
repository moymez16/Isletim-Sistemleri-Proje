import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KibritReis,
  OsGarson,
  PusherB,
  TutunAbi,
} from '../characters';
import { GoldMutexLockSvg } from './StageProps';

interface Scene01AgendaProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 1 — Gündem / Yol Haritası Sol %55 Tiyatro Diorama Sahnesi
 * Her kadran kendi mini ortamına ve aktif adımda tepki veren karakterlere sahiptir.
 */
export function Scene01Agenda({ stepIndex, replayKey = 0 }: Scene01AgendaProps) {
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
      [0, 1, 2, 3].forEach((idx) => {
        const card = root.querySelector(`[data-agenda-stage="${idx}"]`);
        const spotlight = root.querySelector(`[data-agenda-spot="${idx}"]`);
        if (!card) return;
        gsap.killTweensOf([card, spotlight]);
        const isActive = idx === stepIndex;

        if (isActive && isReplay) {
          gsap.fromTo(
            card,
            { opacity: 0.45, scale: 0.93, y: 12 },
            {
              opacity: 1,
              scale: 1.025,
              y: -5,
              duration: 0.5,
              ease: 'back.out(1.7)',
              overwrite: 'auto',
            },
          );
        } else {
          gsap.to(card, {
            opacity: isActive ? 1 : 0.4,
            scale: isActive ? 1.025 : 0.955,
            y: isActive ? -5 : 0,
            duration: 0.44,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        if (spotlight) {
          gsap.to(spotlight, {
            opacity: isActive ? 1 : 0,
            duration: 0.35,
            overwrite: 'auto',
          });
        }
      });
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#EDEAE2] via-[#E4DFD4] to-[#D6CFC0] p-6 overflow-hidden"
    >
      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-5">
        {/* Kadran 1: Problem & Analoji */}
        <div
          data-agenda-stage="0"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-gradient-to-b from-[#FAF8F2] to-[#EFEAE0] p-5 overflow-hidden transition-shadow duration-300 ${
            stepIndex === 0 ? 'border-accent-amber shadow-[0_12px_28px_rgba(245,158,11,0.18)]' : 'border-paper-border shadow-sm'
          }`}
        >
          <div
            data-agenda-spot="0"
            className="pointer-events-none absolute inset-x-4 -top-4 h-40 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.22)_0%,transparent_72%)]"
          />
          <span className="relative z-10 w-fit rounded-lg bg-amber-100 px-3 py-1 font-ledger text-[15px] font-bold text-amber-950">
            BÖLÜM 01
          </span>
          <div className="relative z-10 flex flex-1 items-end justify-center gap-4 pt-2">
            <OsGarson
              className="h-[192px] w-auto"
              idleDelay={0.1}
              lookAt={stepIndex === 0 ? 'right' : 'center'}
              mood={stepIndex === 0 ? 'alert' : 'idle'}
              gesture={stepIndex === 0 ? 'serve' : 'none'}
            />
            <TutunAbi
              className="h-[178px] w-auto"
              idleDelay={0.4}
              lookAt={stepIndex === 0 ? 'left' : 'center'}
              mood={stepIndex === 0 ? 'excited' : 'idle'}
            />
          </div>
          <p className="relative z-10 text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            4 Thread, 3 Malzeme &amp; Cam Fanus
          </p>
        </div>

        {/* Kadran 2: Deadlock #6 */}
        <div
          data-agenda-stage="1"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-gradient-to-b from-[#FAF8F2] to-[#F3E6E8] p-5 overflow-hidden transition-shadow duration-300 ${
            stepIndex === 1 ? 'border-accent-danger shadow-[0_12px_28px_rgba(225,29,72,0.2)]' : 'border-paper-border shadow-sm'
          }`}
        >
          <div
            data-agenda-spot="1"
            className="pointer-events-none absolute inset-x-4 -top-4 h-40 bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.2)_0%,transparent_72%)]"
          />
          <span className="relative z-10 w-fit rounded-lg bg-rose-100 px-3 py-1 font-ledger text-[15px] font-bold text-rose-950">
            BÖLÜM 02
          </span>
          <div className="relative z-10 flex flex-1 items-end justify-center gap-2 pt-2">
            <KibritReis
              className="h-[178px] w-auto"
              idleDelay={0.2}
              lookAt="right"
              mood={stepIndex === 1 ? 'panicked' : 'idle'}
              gesture={stepIndex === 1 ? 'reach' : 'none'}
            />
            <div
              className={`mb-16 rounded-lg bg-[#BE123C] px-3 py-1.5 font-ledger text-[15px] font-bold text-white shadow ${
                stepIndex === 1 ? 'animate-pulse ring-2 ring-rose-300' : ''
              }`}
            >
              DEADLOCK #6
            </div>
            <TutunAbi
              className="h-[178px] w-auto"
              flipX
              idleDelay={0.6}
              lookAt="left"
              mood={stepIndex === 1 ? 'panicked' : 'idle'}
              gesture={stepIndex === 1 ? 'reach' : 'none'}
            />
          </div>
          <p className="relative z-10 text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            Çapraz Kapışma &amp; Kilitlenme Tuzağı
          </p>
        </div>

        {/* Kadran 3: Pushers & Mutex */}
        <div
          data-agenda-stage="2"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-gradient-to-b from-[#FAF8F2] to-[#E5EFEA] p-5 overflow-hidden transition-shadow duration-300 ${
            stepIndex === 2 ? 'border-accent-success shadow-[0_12px_28px_rgba(16,185,129,0.2)]' : 'border-paper-border shadow-sm'
          }`}
        >
          <div
            data-agenda-spot="2"
            className="pointer-events-none absolute inset-x-4 -top-4 h-40 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.2)_0%,transparent_72%)]"
          />
          <span className="relative z-10 w-fit rounded-lg bg-emerald-100 px-3 py-1 font-ledger text-[15px] font-bold text-emerald-950">
            BÖLÜM 03
          </span>
          <div className="relative z-10 flex flex-1 items-end justify-center gap-3 pt-2">
            <HamamcanTek
              className="h-[196px] w-auto"
              idleDelay={0.3}
              lookAt="right"
              mood={stepIndex === 2 ? 'excited' : 'idle'}
              gesture={stepIndex === 2 ? 'point' : 'none'}
            />
            <div className="mb-12 flex flex-col items-center">
              <GoldMutexLockSvg locked={stepIndex !== 2} showBadge={false} className="h-14 w-14" />
              <span className="mt-1 rounded-lg border border-amber-400 bg-amber-50 px-2.5 py-0.5 font-ledger text-[13px] font-bold text-amber-950">
                MUTEX + 3 Bayrak
              </span>
            </div>
            <PusherB
              className="h-[196px] w-auto"
              idleDelay={0.75}
              lookAt="left"
              mood={stepIndex === 2 ? 'alert' : 'idle'}
            />
          </div>
          <p className="relative z-10 text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            Pusher Ara Katmanı &amp; Özel Ziller
          </p>
        </div>

        {/* Kadran 4: Scoreboard */}
        <div
          data-agenda-stage="3"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-gradient-to-b from-[#FAF8F2] to-[#ECE7DC] p-5 overflow-hidden transition-shadow duration-300 ${
            stepIndex === 3 ? 'border-accent-amber shadow-[0_12px_28px_rgba(245,158,11,0.18)]' : 'border-paper-border shadow-sm'
          }`}
        >
          <div
            data-agenda-spot="3"
            className="pointer-events-none absolute inset-x-4 -top-4 h-40 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.22)_0%,transparent_72%)]"
          />
          <span className="relative z-10 w-fit rounded-lg bg-amber-100 px-3 py-1 font-ledger text-[15px] font-bold text-amber-950">
            BÖLÜM 04
          </span>
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-3 rounded-2xl border-2 border-[#292524] bg-[#1C1917] px-5 py-4 text-white shadow-md">
              <div className="flex flex-col items-center rounded-lg bg-[#292524] px-4 py-2">
                <span className="font-ledger text-[14px] font-semibold text-stone-300">numT</span>
                <span className="font-ledger text-[34px] font-bold text-amber-400 leading-none mt-1">0</span>
              </div>
              <div className="flex flex-col items-center rounded-lg bg-[#292524] px-4 py-2 border border-emerald-500/50">
                <span className="font-ledger text-[14px] font-semibold text-stone-300">numP</span>
                <span className="font-ledger text-[34px] font-bold text-emerald-400 leading-none mt-1">2→1</span>
              </div>
              <div className="flex flex-col items-center rounded-lg bg-[#292524] px-4 py-2">
                <span className="font-ledger text-[14px] font-semibold text-stone-300">numM</span>
                <span className="font-ledger text-[34px] font-bold text-sky-400 leading-none mt-1">1</span>
              </div>
            </div>
          </div>
          <p className="relative z-10 text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            Mekanik Skor Tabelası (Scoreboard)
          </p>
        </div>
      </div>
    </div>
  );
}
