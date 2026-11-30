import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { KagitKardes, KibritReis, OsGarson, TutunAbi } from '../characters';
import { isFeatureEnabled } from '../../config/features';
import { SpeechBubble } from './StageBubbles';
import { VintageLoungeBackdrop } from './StageEnvironments';
import { DeadlockFrostOverlay, SleepZzzBubbles } from './StageEffects';
import {
  BrassBellSvg,
  PaperItemSvg,
  TobaccoItemSvg,
  WoodTableSurface,
} from './StageProps';

interface Scene05DeadlockProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 5 — Doğal Çözüm & DEADLOCK #6
 * Vintage lokalde Adım 1'de iki aktör uzanıp masadan çapraz malzeme kapar;
 * Adım 2'de kamera sarsıntısı, köşelerden yayılan buzlanma çerçevesi,
 * gerilim hattı ve anında duran kuklalar sahneyi dondurur.
 */
export function Scene05Deadlock({ stepIndex, replayKey = 0 }: Scene05DeadlockProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const prevReplayRef = useRef(replayKey);
  const isDeadlocked = stepIndex === 2;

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
      const stageShake = root.querySelector('[data-stage-shake]');
      const kibritActor = root.querySelector('[data-actor="kibrit"]');
      const tutunActor = root.querySelector('[data-actor="tutun"]');
      const tobaccoItem = root.querySelector('[data-snatch="tobacco"]');
      const paperItem = root.querySelector('[data-snatch="paper"]');
      const blockedTags = root.querySelectorAll('[data-blocked-tag]');
      const emptyLabel = root.querySelector('[data-empty-table]');

      gsap.killTweensOf([
        stageShake,
        kibritActor,
        tutunActor,
        tobaccoItem,
        paperItem,
        blockedTags,
        emptyLabel,
      ]);

      if (stepIndex === 0) {
        if (isReplay) {
          gsap.set([tobaccoItem, paperItem], { scale: 0.72, opacity: 0.3 });
        }
        gsap.set(stageShake, { x: 0, y: 0 });
        gsap.to(kibritActor, { x: 0, y: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(tutunActor, { x: 0, y: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(tobaccoItem, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)', overwrite: 'auto' });
        gsap.to(paperItem, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)', overwrite: 'auto' });
        gsap.to(emptyLabel, { opacity: 0, scale: 0.92, duration: 0.25, overwrite: 'auto' });
        gsap.to(blockedTags, { opacity: 0, scale: 0.85, y: 8, duration: 0.25, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) {
          gsap.set([kibritActor, tutunActor], { x: 0, y: 0 });
          gsap.set([tobaccoItem, paperItem], { x: 0, y: 0, scale: 1, rotation: 0 });
          gsap.set(emptyLabel, { opacity: 0 });
        }
        gsap.set(stageShake, { x: 0, y: 0 });
        gsap.to(kibritActor, { x: 24, y: -6, duration: 0.48, ease: 'back.out(1.6)', overwrite: 'auto' });
        gsap.to(tutunActor, { x: -24, y: -6, duration: 0.48, ease: 'back.out(1.6)', overwrite: 'auto' });
        gsap.to(tobaccoItem, { x: -165, y: 86, scale: 0.94, rotation: -8, opacity: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
        gsap.to(paperItem, { x: 165, y: 86, scale: 0.94, rotation: 8, opacity: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
        gsap.to(emptyLabel, { opacity: 1, scale: 1, duration: 0.35, delay: 0.18, overwrite: 'auto' });
        gsap.to(blockedTags, { opacity: 0, scale: 0.85, y: 8, duration: 0.25, overwrite: 'auto' });
      } else {
        if (isReplay) {
          gsap.set(blockedTags, { opacity: 0, scale: 0.72, y: 14 });
        }
        gsap.fromTo(
          stageShake,
          { x: -6 },
          { x: 6, duration: 0.055, yoyo: true, repeat: 5, ease: 'sine.inOut', onComplete: () => { gsap.set(stageShake, { x: 0 }); } },
        );
        gsap.to(kibritActor, { x: 24, y: -6, duration: 0.25, overwrite: 'auto' });
        gsap.to(tutunActor, { x: -24, y: -6, duration: 0.25, overwrite: 'auto' });
        gsap.to(tobaccoItem, { x: -165, y: 86, scale: 0.94, rotation: -8, opacity: 1, duration: 0.25, overwrite: 'auto' });
        gsap.to(paperItem, { x: 165, y: 86, scale: 0.94, rotation: 8, opacity: 1, duration: 0.25, overwrite: 'auto' });
        gsap.to(emptyLabel, { opacity: 1, scale: 1, duration: 0.2, overwrite: 'auto' });
        gsap.to(blockedTags, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.07,
          ease: 'back.out(1.9)',
          overwrite: 'auto',
        });
      }
    });
  }, [stepIndex, replayKey]);

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#E5E0D5] overflow-hidden"
    >
      <VintageLoungeBackdrop frozen={isDeadlocked} />
      <DeadlockFrostOverlay active={isDeadlocked} />

      <div data-stage-shake className="relative z-30 flex h-full w-full flex-col justify-between px-6 py-5">
        <div className="flex items-center justify-between gap-3 px-2">
          <div className="relative flex items-center gap-3.5 rounded-2xl border border-paper-border bg-[#FAF9F5]/95 px-4 py-2.5 shadow-sm">
            <OsGarson
              className="h-[154px] w-auto"
              frozen={isDeadlocked}
              idleDelay={0.2}
              lookAt="down"
              mood={isDeadlocked ? 'panicked' : 'idle'}
            />
            <div className="flex flex-col items-start">
              <BrassBellSvg
                active={false}
                label="agentSem"
                value={0}
                className="h-14 w-20"
              />
              <span
                data-blocked-tag
                style={{ opacity: 0 }}
                className="mt-1.5 rounded-lg bg-[#BE123C] px-3 py-1 font-ledger text-[15px] font-bold text-white shadow"
              >
                BLOCKED • agentSem.wait()
              </span>
            </div>
          </div>

          <div className="relative flex items-center gap-3 rounded-2xl border border-paper-border bg-[#FAF9F5]/90 px-4 py-2.5 shadow-sm">
            <div className="text-right">
              <p className="text-[18px] font-extrabold text-paper-ink">Kağıt Kardeş</p>
              <p className="font-ledger text-[15px] font-semibold text-[#57534E]">tobacco.wait()</p>
              <span
                data-blocked-tag
                style={{ opacity: 0 }}
                className="mt-1.5 inline-block rounded-lg bg-slate-800 px-3 py-0.5 font-ledger text-[14px] font-bold text-white"
              >
                UYUYOR
              </span>
            </div>
            <div className="relative">
              <SleepZzzBubbles active={stepIndex >= 1} className="right-2 top-0" />
              <KagitKardes
                className="h-[148px] w-auto"
                flipX
                frozen={isDeadlocked}
                idleDelay={0.5}
                mood="sleeping"
                lookAt="down"
              />
            </div>
          </div>
        </div>

        <div className="relative my-1 px-4">
          <WoodTableSurface label="Paylaşılan Masa">
            <div className="relative flex h-28 items-center justify-around">
              <div
                data-empty-table
                style={{ opacity: 0 }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span
                  className={`rounded-xl px-5 py-2 font-ledger text-[17px] font-bold uppercase tracking-wide shadow ${
                    isDeadlocked
                      ? 'bg-[#BE123C] text-white ring-2 ring-rose-300'
                      : 'bg-[#292524]/95 text-[#FAF9F5]'
                  }`}
                >
                  {isDeadlocked
                    ? '✕ DEADLOCK #6 — KİMSE İLERLEYEMEZ!'
                    : 'Masa Boşaldı! İkisi de 1 Malzeme Kaptı'}
                </span>
              </div>

              <div
                data-snatch="tobacco"
                className="relative z-30 flex flex-col items-center rounded-xl border-2 border-[#C69363] bg-[#FAF6F0] px-4 py-2 shadow-md"
              >
                <TobaccoItemSvg className="h-12 w-18" />
                <span className="font-ledger text-[16px] font-bold text-[#5C3A1B]">
                  Tütün
                </span>
              </div>

              <div
                data-snatch="paper"
                className="relative z-30 flex flex-col items-center rounded-xl border-2 border-[#CBD5E1] bg-[#FAF6F0] px-4 py-2 shadow-md"
              >
                <PaperItemSvg className="h-12 w-18" />
                <span className="font-ledger text-[16px] font-bold text-[#1E293B]">
                  Kağıt
                </span>
              </div>
            </div>
          </WoodTableSurface>
        </div>

        <div className="flex items-end justify-between px-4">
          <div data-actor="kibrit" className="relative flex flex-col items-center">
            {isFeatureEnabled(1) ? (
              <SpeechBubble
                visible={stepIndex >= 1}
                text={isDeadlocked ? 'Kağıt yok, kilitlendim!' : 'Tütünü aldım, kağıda koş!'}
                tone={isDeadlocked ? 'danger' : 'amber'}
                tail="bottom"
                className="mb-1"
              />
            ) : null}
            <div
              data-blocked-tag
              style={{ opacity: 0 }}
              className="mb-1.5 rounded-xl border-2 border-white bg-[#BE123C] px-4 py-1.5 font-ledger text-[17px] font-bold text-white shadow-lg"
            >
              BLOCKED • paper.wait()
            </div>
            <KibritReis
              className="h-[222px] w-auto"
              frozen={isDeadlocked}
              idleDelay={0.1}
              lookAt={stepIndex === 0 ? 'up' : 'right'}
              mood={stepIndex === 0 ? 'alert' : 'panicked'}
              gesture={stepIndex >= 1 ? 'reach' : 'none'}
            />
            <div className="mt-1 rounded-xl border border-paper-border bg-[#FAF9F5] px-4 py-1.5 text-center shadow-sm">
              <p className="text-[19px] font-extrabold text-paper-ink leading-tight">
                Kibrit Reis
              </p>
              <p className="font-ledger text-[15px] font-semibold text-[#44403C]">
                {stepIndex === 0
                  ? 'Hedef: Tütün + Kağıt'
                  : 'Tütünü aldı → Kağıt bekliyor!'}
              </p>
            </div>
          </div>

          <div data-actor="tutun" className="relative flex flex-col items-center">
            {isFeatureEnabled(1) ? (
              <SpeechBubble
                visible={stepIndex >= 1}
                text={isDeadlocked ? 'Kibrit yok, kilitlendim!' : 'Kağıdı aldım, kibrite koş!'}
                tone={isDeadlocked ? 'danger' : 'amber'}
                tail="bottom"
                className="mb-1"
              />
            ) : null}
            <div
              data-blocked-tag
              style={{ opacity: 0 }}
              className="mb-1.5 rounded-xl border-2 border-white bg-[#BE123C] px-4 py-1.5 font-ledger text-[17px] font-bold text-white shadow-lg"
            >
              BLOCKED • match.wait()
            </div>
            <TutunAbi
              className="h-[226px] w-auto"
              flipX
              frozen={isDeadlocked}
              idleDelay={0.65}
              lookAt={stepIndex === 0 ? 'up' : 'left'}
              mood={stepIndex === 0 ? 'alert' : 'panicked'}
              gesture={stepIndex >= 1 ? 'reach' : 'none'}
            />
            <div className="mt-1 rounded-xl border border-paper-border bg-[#FAF9F5] px-4 py-1.5 text-center shadow-sm">
              <p className="text-[19px] font-extrabold text-paper-ink leading-tight">
                Tütün Abi
              </p>
              <p className="font-ledger text-[15px] font-semibold text-[#44403C]">
                {stepIndex === 0
                  ? 'Hedef: Kağıt + Kibrit'
                  : 'Kağıdı aldı → Kibrit bekliyor!'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
