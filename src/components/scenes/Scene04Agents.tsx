import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { OsGarson } from '../characters';
import { isFeatureEnabled } from '../../config/features';
import { SpeechBubble } from './StageBubbles';
import { ServiceCounterBackdrop } from './StageEnvironments';
import { SignalArcSvg } from './StageEffects';
import {
  BrassBellSvg,
  MatchItemSvg,
  PaperItemSvg,
  TobaccoItemSvg,
  WoodTableSurface,
} from './StageProps';

interface Scene04AgentsProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 4 — Agent A, B, C ve 4 Semafor
 * Servis istasyonu kemerleri altında Agent A öne çıkıp servis ziline basar,
 * kavisli sinyal yayıyla Tütün ve Kağıdı masa yuvalarına bırakır; B ve C sırada bekler.
 */
export function Scene04Agents({ stepIndex, replayKey = 0 }: Scene04AgentsProps) {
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
      const agentA = root.querySelector('[data-agent="A"]');
      const agentB = root.querySelector('[data-agent="B"]');
      const agentC = root.querySelector('[data-agent="C"]');
      const waitBadges = root.querySelectorAll('[data-wait-badge]');
      const activeBadgeA = root.querySelector('[data-active-badge-a]');
      const tobaccoProp = root.querySelector('[data-slot-item="tobacco"]');
      const paperProp = root.querySelector('[data-slot-item="paper"]');

      gsap.killTweensOf([agentA, agentB, agentC, waitBadges, activeBadgeA, tobaccoProp, paperProp]);

      if (stepIndex === 0) {
        if (isReplay) {
          gsap.set([agentA, agentB, agentC], { y: -14, opacity: 0.45 });
        }
        gsap.to([agentA, agentB, agentC], {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.48,
          stagger: 0.05,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(waitBadges, { opacity: 0, y: 6, duration: 0.25, overwrite: 'auto' });
        gsap.to(activeBadgeA, { opacity: 0, scale: 0.85, duration: 0.25, overwrite: 'auto' });
        gsap.to([tobaccoProp, paperProp], { opacity: 0, y: -48, scale: 0.65, duration: 0.35, ease: 'power2.inOut', overwrite: 'auto' });
      } else {
        if (isReplay) {
          gsap.set(agentA, { y: 0, scale: 1 });
          gsap.set(activeBadgeA, { opacity: 0, scale: 0.8 });
        }
        gsap.to(agentA, { y: 10, scale: 1.06, opacity: 1, duration: 0.52, ease: 'back.out(1.6)', overwrite: 'auto' });
        gsap.to([agentB, agentC], { y: -6, scale: 0.94, opacity: 0.48, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(waitBadges, { opacity: 1, y: 0, duration: 0.38, delay: 0.14, overwrite: 'auto' });
        gsap.to(activeBadgeA, { opacity: 1, scale: 1, duration: 0.38, ease: 'back.out(1.7)', overwrite: 'auto' });
        gsap.fromTo(
          tobaccoProp,
          { opacity: 0, x: -35, y: -72, scale: 0.6, rotation: -12 },
          { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.6, delay: 0.12, ease: 'bounce.out', overwrite: 'auto' },
        );
        gsap.fromTo(
          paperProp,
          { opacity: 0, x: -75, y: -72, scale: 0.6, rotation: 12 },
          { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, duration: 0.6, delay: 0.24, ease: 'bounce.out', overwrite: 'auto' },
        );
      }
    });
  }, [stepIndex, replayKey]);

  const isAgentAServing = stepIndex >= 1;

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
    >
      <ServiceCounterBackdrop />

      <div className="relative z-10 grid grid-cols-3 items-end gap-4 pt-1">
        <div data-agent="A" className="relative flex flex-col items-center">
          {isFeatureEnabled(1) ? (
            <SpeechBubble
              visible={isAgentAServing}
              text="Tütün + Kağıt masada!"
              tone="success"
              tail="bottom"
              className="mb-1"
            />
          ) : null}
          <span
            data-active-badge-a
            style={{ opacity: 0 }}
            className="mb-1.5 rounded-xl bg-[#065F46] px-3.5 py-1 font-ledger text-[15px] font-bold text-white shadow-md"
          >
            SERVİS YAPIYOR • wait()
          </span>
          <OsGarson
            agentTag="A"
            className="h-[244px] w-auto"
            idleDelay={0.0}
            lookAt="down"
            mood={isAgentAServing ? 'excited' : 'alert'}
            gesture={isAgentAServing ? 'serve' : 'none'}
          />
          <div className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 text-center shadow-sm">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">Agent A</p>
            <p className="font-ledger text-[14px] font-semibold text-[#57534E]">Tütün + Kağıt</p>
          </div>
        </div>

        <div data-agent="B" className="relative flex flex-col items-center">
          {isFeatureEnabled(1) ? (
            <SpeechBubble
              visible={isAgentAServing}
              text="Zil kapalı, bekliyorum..."
              tone="neutral"
              tail="bottom"
              className="mb-1"
            />
          ) : null}
          <span
            data-wait-badge
            style={{ opacity: 0 }}
            className="mb-1.5 rounded-xl bg-[#44403C] px-3.5 py-1 font-ledger text-[15px] font-bold text-[#FAF9F5]"
          >
            ZİLİ BEKLİYOR
          </span>
          <OsGarson
            agentTag="B"
            className="h-[244px] w-auto"
            idleDelay={0.35}
            lookAt="left"
            mood="idle"
          />
          <div className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 text-center shadow-sm">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">Agent B</p>
            <p className="font-ledger text-[14px] font-semibold text-[#57534E]">Kağıt + Kibrit</p>
          </div>
        </div>

        <div data-agent="C" className="relative flex flex-col items-center">
          <span
            data-wait-badge
            style={{ opacity: 0 }}
            className="mb-1.5 rounded-xl bg-[#44403C] px-3.5 py-1 font-ledger text-[15px] font-bold text-[#FAF9F5]"
          >
            ZİLİ BEKLİYOR
          </span>
          <OsGarson
            agentTag="C"
            className="h-[244px] w-auto"
            idleDelay={0.7}
            lookAt="left"
            mood="idle"
          />
          <div className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-3.5 py-1.5 text-center shadow-sm">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">Agent C</p>
            <p className="font-ledger text-[14px] font-semibold text-[#57534E]">Tütün + Kibrit</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 my-1 flex items-center justify-center gap-4">
        <div className="h-px flex-1 bg-[#C7C1B5]" />
        <div className="relative flex items-center gap-4 rounded-2xl border border-[#C7C1B5] bg-[#FAF9F5]/95 px-6 py-3 shadow-sm">
          <BrassBellSvg
            active={!isAgentAServing}
            ringing={isAgentAServing}
            label="agentSem"
            value={isAgentAServing ? 0 : 1}
            className="h-16 w-24"
          />
          <div className="max-w-[340px]">
            <p className="text-[19px] font-extrabold text-paper-ink leading-snug">
              {isAgentAServing
                ? 'Zil Kilitlendi (agentSem = 0)'
                : 'Zil Açık — Yeşil (agentSem = 1)'}
            </p>
            <p className="mt-1 text-[16px] font-medium text-[#44403C] leading-snug">
              {isAgentAServing
                ? 'Agent A zili kapattı; içici işi bitene kadar B ve C bekler.'
                : 'Başlangıçta 1 olduğu için 3 garsondan yalnızca biri servis yapabilir.'}
            </p>
          </div>

          <div className="pointer-events-none absolute -bottom-10 left-12">
            <SignalArcSvg
              active={isAgentAServing}
              pathD="M 20 0 Q 20 26 8 46"
              viewBox="0 0 60 55"
              color="#10B981"
              glowColor="#34D399"
              className="h-14 w-16"
            />
          </div>
        </div>
        <div className="h-px flex-1 bg-[#C7C1B5]" />
      </div>

      <div className="relative z-10">
        <WoodTableSurface label="Paylaşılan Masa — Malzeme Semafor Yuvaları">
          <div className="grid grid-cols-3 gap-4 pt-3 pb-1">
            <div
              className={`relative flex h-32 flex-col items-center justify-center rounded-xl border-2 transition-colors duration-300 ${
                isAgentAServing
                  ? 'border-emerald-400 bg-[#FAF6F0] shadow-[0_0_16px_rgba(16,185,129,0.22)]'
                  : 'border-dashed border-[#C69363]/80 bg-[#5C3A1B]/40'
              }`}
            >
              <div data-slot-item="tobacco" style={{ opacity: 0 }} className="flex flex-col items-center">
                <TobaccoItemSvg className="h-16 w-22" />
                <span className="mt-1 font-ledger text-[17px] font-bold text-emerald-800">
                  tobacco = 1
                </span>
              </div>
              {!isAgentAServing ? (
                <span className="font-ledger text-[18px] font-bold text-[#FAF6F0]">
                  tobacco = 0 (Boş)
                </span>
              ) : null}
            </div>

            <div
              className={`relative flex h-32 flex-col items-center justify-center rounded-xl border-2 transition-colors duration-300 ${
                isAgentAServing
                  ? 'border-emerald-400 bg-[#FAF6F0] shadow-[0_0_16px_rgba(16,185,129,0.22)]'
                  : 'border-dashed border-[#C69363]/80 bg-[#5C3A1B]/40'
              }`}
            >
              <div data-slot-item="paper" style={{ opacity: 0 }} className="flex flex-col items-center">
                <PaperItemSvg className="h-16 w-22" />
                <span className="mt-1 font-ledger text-[17px] font-bold text-emerald-800">
                  paper = 1
                </span>
              </div>
              {!isAgentAServing ? (
                <span className="font-ledger text-[18px] font-bold text-[#FAF6F0]">
                  paper = 0 (Boş)
                </span>
              ) : null}
            </div>

            <div className="relative flex h-32 flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#C69363]/80 bg-[#5C3A1B]/40">
              <div className="opacity-25">
                <MatchItemSvg className="h-12 w-18" />
              </div>
              <span className="mt-1 font-ledger text-[18px] font-bold text-[#FAF6F0]">
                match = 0 (Boş)
              </span>
            </div>
          </div>
        </WoodTableSurface>
      </div>
    </div>
  );
}
