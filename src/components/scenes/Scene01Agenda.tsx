import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KibritReis,
  OsGarson,
  PusherB,
  TutunAbi,
} from '../characters';

interface Scene01AgendaProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 1 — Gündem / Yol Haritası Sol %55 Teatral Sahnesi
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
        if (!card) return;
        gsap.killTweensOf(card);
        const isActive = idx === stepIndex;

        if (isActive && isReplay) {
          gsap.fromTo(
            card,
            { opacity: 0.45, scale: 0.94, y: 8 },
            {
              opacity: 1,
              scale: 1.02,
              y: -4,
              duration: 0.48,
              ease: 'back.out(1.6)',
              overwrite: 'auto',
            },
          );
        } else {
          gsap.to(card, {
            opacity: isActive ? 1 : 0.42,
            scale: isActive ? 1.02 : 0.96,
            y: isActive ? -4 : 0,
            duration: 0.42,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      });
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#ECEAE4] to-[#DFDDD6] p-6"
    >
      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-5">
        <div
          data-agenda-stage="0"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-[#FAF9F5] p-5 shadow-sm transition-colors ${
            stepIndex === 0 ? 'border-accent-amber' : 'border-paper-border'
          }`}
        >
          <span className="w-fit rounded-lg bg-amber-100 px-3 py-1 font-ledger text-[15px] font-bold text-amber-950">
            BÖLÜM 01
          </span>
          <div className="flex flex-1 items-end justify-center gap-4 pt-2">
            <OsGarson className="h-[192px] w-auto" idleDelay={0.1} />
            <TutunAbi className="h-[178px] w-auto" idleDelay={0.4} />
          </div>
          <p className="text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            4 Thread, 3 Malzeme &amp; Cam Fanus
          </p>
        </div>

        <div
          data-agenda-stage="1"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-[#FAF9F5] p-5 shadow-sm transition-colors ${
            stepIndex === 1 ? 'border-accent-danger' : 'border-paper-border'
          }`}
        >
          <span className="w-fit rounded-lg bg-rose-100 px-3 py-1 font-ledger text-[15px] font-bold text-rose-950">
            BÖLÜM 02
          </span>
          <div className="relative flex flex-1 items-end justify-center gap-2 pt-2">
            <KibritReis className="h-[178px] w-auto" idleDelay={0.2} />
            <div className="mb-16 rounded-lg bg-[#BE123C] px-3 py-1.5 font-ledger text-[15px] font-bold text-white shadow">
              DEADLOCK #6
            </div>
            <TutunAbi className="h-[178px] w-auto" flipX idleDelay={0.6} />
          </div>
          <p className="text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            Çapraz Kapışma &amp; Kilitlenme Tuzağı
          </p>
        </div>

        <div
          data-agenda-stage="2"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-[#FAF9F5] p-5 shadow-sm transition-colors ${
            stepIndex === 2 ? 'border-accent-success' : 'border-paper-border'
          }`}
        >
          <span className="w-fit rounded-lg bg-emerald-100 px-3 py-1 font-ledger text-[15px] font-bold text-emerald-950">
            BÖLÜM 03
          </span>
          <div className="flex flex-1 items-end justify-center gap-3 pt-2">
            <HamamcanTek className="h-[196px] w-auto" idleDelay={0.3} />
            <div className="mb-16 flex flex-col items-center rounded-xl border-2 border-amber-400 bg-amber-50 px-3.5 py-2">
              <span className="font-ledger text-[16px] font-bold text-amber-950">MUTEX</span>
              <span className="font-ledger text-[13px] font-semibold text-amber-800">+ 3 Bayrak</span>
            </div>
            <PusherB className="h-[196px] w-auto" idleDelay={0.75} />
          </div>
          <p className="text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            Pusher Ara Katmanı &amp; Özel Ziller
          </p>
        </div>

        <div
          data-agenda-stage="3"
          className={`relative flex flex-col justify-between rounded-2xl border-2 bg-[#FAF9F5] p-5 shadow-sm transition-colors ${
            stepIndex === 3 ? 'border-accent-amber' : 'border-paper-border'
          }`}
        >
          <span className="w-fit rounded-lg bg-amber-100 px-3 py-1 font-ledger text-[15px] font-bold text-amber-950">
            BÖLÜM 04
          </span>
          <div className="flex flex-1 flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-3 rounded-2xl border-2 border-[#292524] bg-[#1C1917] px-5 py-4 text-white shadow-md">
              <div className="flex flex-col items-center rounded-lg bg-[#292524] px-4 py-2">
                <span className="font-ledger text-[14px] font-semibold text-stone-300">numT</span>
                <span className="font-ledger text-[34px] font-bold text-amber-400 leading-none mt-1">0</span>
              </div>
              <div className="flex flex-col items-center rounded-lg bg-[#292524] px-4 py-2">
                <span className="font-ledger text-[14px] font-semibold text-stone-300">numP</span>
                <span className="font-ledger text-[34px] font-bold text-emerald-400 leading-none mt-1">2→1</span>
              </div>
              <div className="flex flex-col items-center rounded-lg bg-[#292524] px-4 py-2">
                <span className="font-ledger text-[14px] font-semibold text-stone-300">numM</span>
                <span className="font-ledger text-[34px] font-bold text-sky-400 leading-none mt-1">1</span>
              </div>
            </div>
          </div>
          <p className="text-center text-[20px] font-extrabold text-paper-ink leading-snug">
            Mekanik Skor Tabelası (Scoreboard)
          </p>
        </div>
      </div>
    </div>
  );
}
