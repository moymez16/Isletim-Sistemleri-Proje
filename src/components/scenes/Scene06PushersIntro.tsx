import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KagitKardes,
  KibritReis,
  PusherB,
  PusherC,
  TutunAbi,
} from '../characters';
import { ControlRoomBackdrop } from './StageEnvironments';
import { SleepZzzBubbles } from './StageEffects';
import { BooleanBulbSvg, BrassBellSvg } from './StageProps';

interface Scene06PushersIntroProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 6 — Parnas'ın Fikri: Pushers
 * İki katlı kontrol odası ortamında üstte 3 Pusher koordinatörü ve 3 bayrak lambası,
 * altta kendi localarında uyuyan 3 içici ve özel uyandırma zilleri yer alır.
 */
export function Scene06PushersIntro({
  stepIndex,
  replayKey = 0,
}: Scene06PushersIntroProps) {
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
      const hamamcan = root.querySelector('[data-pusher="A"]');
      const pusherBC = root.querySelectorAll('[data-pusher="BC"]');
      const bulbRack = root.querySelector('[data-bulb-rack]');
      const bellsRow = root.querySelector('[data-private-bells]');
      gsap.killTweensOf([hamamcan, pusherBC, bulbRack, bellsRow]);

      if (stepIndex === 0) {
        if (isReplay) {
          gsap.set(hamamcan, { opacity: 0, y: 34, scale: 0.92 });
        }
        gsap.to(hamamcan, {
          opacity: 1,
          scale: 1.07,
          y: 12,
          duration: 0.52,
          ease: 'back.out(1.6)',
          overwrite: 'auto',
        });
        gsap.to(pusherBC, { opacity: 0, y: 24, scale: 0.88, duration: 0.3, overwrite: 'auto' });
        gsap.to(bulbRack, { opacity: 0, y: -18, scale: 0.94, duration: 0.3, overwrite: 'auto' });
        gsap.to(bellsRow, { opacity: 0, y: 24, duration: 0.3, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) {
          gsap.set(pusherBC, { opacity: 0, y: 26, scale: 0.88 });
          gsap.set(bulbRack, { opacity: 0, y: -22, scale: 0.92 });
        }
        gsap.to(hamamcan, { opacity: 1, scale: 1, y: 0, duration: 0.4, overwrite: 'auto' });
        gsap.to(pusherBC, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.52,
          stagger: 0.1,
          ease: 'back.out(1.6)',
          overwrite: 'auto',
        });
        gsap.to(bulbRack, { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: 'back.out(1.4)', overwrite: 'auto' });
        gsap.to(bellsRow, { opacity: 0, y: 24, duration: 0.3, overwrite: 'auto' });
      } else {
        if (isReplay) {
          gsap.set(bellsRow, { opacity: 0, y: 26 });
        }
        gsap.to(hamamcan, { opacity: 1, scale: 1, y: 0, duration: 0.35, overwrite: 'auto' });
        gsap.to(pusherBC, { opacity: 1, y: 0, scale: 1, duration: 0.35, overwrite: 'auto' });
        gsap.to(bulbRack, { opacity: 1, y: 0, scale: 1, duration: 0.35, overwrite: 'auto' });
        gsap.to(bellsRow, { opacity: 1, y: 0, duration: 0.52, ease: 'back.out(1.5)', overwrite: 'auto' });
      }
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
    >
      <ControlRoomBackdrop />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-3 shadow-sm max-w-[300px]">
          <p className="font-ledger text-[15px] font-bold uppercase tracking-wide text-emerald-800">
            ✓ Parnas&apos;ın Ara Katmanı
          </p>
          <p className="mt-1 text-[18px] font-extrabold text-paper-ink leading-snug">
            Agent koduna tek satır dokunulmadı!
          </p>
        </div>

        <div
          data-bulb-rack
          style={{ opacity: 0 }}
          className="flex items-center gap-3 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-2.5 shadow-sm"
        >
          <BooleanBulbSvg state="off" label="isTobacco" className="h-18 w-16" />
          <BooleanBulbSvg state="off" label="isPaper" className="h-18 w-16" />
          <BooleanBulbSvg state="off" label="isMatch" className="h-18 w-16" />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-3 items-end gap-3 my-auto">
        <div data-pusher="BC" style={{ opacity: 0 }} className="flex flex-col items-center">
          <PusherB
            className="h-[246px] w-auto"
            idleDelay={0.35}
            lookAt={stepIndex >= 2 ? 'down' : 'right'}
            mood="alert"
          />
          <div className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-3 py-1.5 text-center shadow-sm">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">Pusher B</p>
            <p className="font-ledger text-[15px] font-semibold text-[#57534E]">Kağıt Gözcüsü</p>
          </div>
        </div>

        <div data-pusher="A" className="flex flex-col items-center">
          <span className="mb-1.5 rounded-full bg-amber-500/25 border-2 border-amber-500 px-4 py-0.5 font-ledger text-[15px] font-bold text-amber-950">
            PUSHER A
          </span>
          <HamamcanTek
            className="h-[256px] w-auto"
            idleDelay={0.0}
            lookAt={stepIndex === 1 ? 'up' : stepIndex >= 2 ? 'down' : 'center'}
            mood={stepIndex === 0 ? 'excited' : 'alert'}
            gesture={stepIndex === 1 ? 'point' : 'none'}
          />
          <div className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-3 py-1.5 text-center shadow-sm">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">Hamamcan Tek</p>
            <p className="font-ledger text-[15px] font-semibold text-[#57534E]">Tütün Gözcüsü</p>
          </div>
        </div>

        <div data-pusher="BC" style={{ opacity: 0 }} className="flex flex-col items-center">
          <PusherC
            className="h-[246px] w-auto"
            idleDelay={0.7}
            lookAt={stepIndex >= 2 ? 'down' : 'left'}
            mood="alert"
          />
          <div className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-3 py-1.5 text-center shadow-sm">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">Pusher C</p>
            <p className="font-ledger text-[15px] font-semibold text-[#57534E]">Kibrit Gözcüsü</p>
          </div>
        </div>
      </div>

      <div
        data-private-bells
        style={{ opacity: 0 }}
        className="relative z-10 grid grid-cols-3 gap-3 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-3 shadow-sm"
      >
        <div className="relative flex items-center justify-center gap-2.5">
          <SleepZzzBubbles active={stepIndex >= 2} className="left-12 top-0" />
          <TutunAbi className="h-24 w-auto" idleDelay={0.2} mood="sleeping" lookAt="down" />
          <BrassBellSvg active={false} label="tobaccoSem" value={0} className="h-12 w-16" />
        </div>
        <div className="relative flex items-center justify-center gap-2.5 border-x border-paper-border/80">
          <SleepZzzBubbles active={stepIndex >= 2} className="left-12 top-0" />
          <KagitKardes className="h-24 w-auto" idleDelay={0.5} mood="sleeping" lookAt="down" />
          <BrassBellSvg active={false} label="paperSem" value={0} className="h-12 w-16" />
        </div>
        <div className="relative flex items-center justify-center gap-2.5">
          <SleepZzzBubbles active={stepIndex >= 2} className="left-12 top-0" />
          <KibritReis className="h-24 w-auto" idleDelay={0.85} mood="sleeping" lookAt="down" />
          <BrassBellSvg active={false} label="matchSem" value={0} className="h-12 w-16" />
        </div>
      </div>
    </div>
  );
}
