import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { KagitKardes, KibritReis, OsGarson, TutunAbi } from '../characters';

interface Scene03VersionsProps {
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 3 — Problemin 3 Versiyonu
 */
export function Scene03Versions({ stepIndex, replayKey = 0 }: Scene03VersionsProps) {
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
      const dome = root.querySelector('[data-bell-jar]');
      const v0 = root.querySelector('[data-ver-overlay="0"]');
      const v1 = root.querySelector('[data-ver-overlay="1"]');
      const v2 = root.querySelector('[data-ver-overlay="2"]');
      gsap.killTweensOf([dome, v0, v1, v2]);

      const activeOverlay = stepIndex === 0 ? v0 : stepIndex === 1 ? v1 : v2;
      if (isReplay && activeOverlay) {
        gsap.set(activeOverlay, { opacity: 0, y: -14 });
        if (dome) gsap.set(dome, { scale: 0.94 });
      }

      gsap.to(v0, { opacity: stepIndex === 0 ? 1 : 0, y: stepIndex === 0 ? 0 : -10, duration: 0.35, overwrite: 'auto' });
      gsap.to(v1, { opacity: stepIndex === 1 ? 1 : 0, y: stepIndex === 1 ? 0 : -10, duration: 0.35, overwrite: 'auto' });
      gsap.to(v2, { opacity: stepIndex === 2 ? 1 : 0, y: stepIndex === 2 ? 0 : -10, duration: 0.4, overwrite: 'auto' });

      if (dome) {
        gsap.to(dome, {
          opacity: stepIndex === 1 ? 0.4 : 1,
          scale: stepIndex === 2 ? 1.03 : 1,
          duration: 0.45,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
        });
      }
    });
  }, [stepIndex, replayKey]);

  const domeBorderColor =
    stepIndex === 0
      ? '#BE123C'
      : stepIndex === 1
        ? '#78716C'
        : '#059669';

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#ECE9E1] via-[#E4E0D7] to-[#D8D3C8] px-6 py-7 overflow-hidden"
    >
      <div className="relative h-20 w-full flex items-center justify-center">
        <div
          data-ver-overlay="0"
          className="absolute inset-x-0 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="rounded-xl border-2 border-[#BE123C] bg-rose-50 px-4 py-2 font-ledger text-[17px] font-bold text-[#9F1239] shadow-sm">
            ✕ Agent Değiştirilemez
          </span>
          <span className="rounded-xl border-2 border-[#BE123C] bg-rose-50 px-4 py-2 font-ledger text-[17px] font-bold text-[#9F1239] shadow-sm">
            ✕ if Koşulu Yasak
          </span>
          <span className="rounded-xl border-2 border-[#BE123C] bg-rose-50 px-4 py-2 font-ledger text-[17px] font-bold text-[#9F1239] shadow-sm">
            ✕ Semafor Dizisi Yasak
          </span>
        </div>

        <div
          data-ver-overlay="1"
          style={{ opacity: 0 }}
          className="absolute inset-x-0 flex items-center justify-center px-3"
        >
          <div className="rounded-2xl border-2 border-[#B45309] bg-amber-50 px-5 py-3 text-center shadow-sm">
            <p className="font-ledger text-[18px] font-bold text-[#78350F] leading-snug">
              ⚠ Agent doğrudan &quot;Kibritçi kalksın!&quot; derse → OS her uygulamayı tek tek tanımak zorunda kalır!
            </p>
          </div>
        </div>

        <div
          data-ver-overlay="2"
          style={{ opacity: 0 }}
          className="absolute inset-x-0 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="rounded-xl border-2 border-[#1C1917] bg-[#1C1917] px-4 py-2 font-ledger text-[17px] font-bold text-[#FAF9F5] shadow-sm">
            🔒 Agent Dokunulmaz
          </span>
          <span className="rounded-xl border-2 border-[#059669] bg-emerald-50 px-4 py-2 font-ledger text-[17px] font-bold text-emerald-950 shadow-sm">
            ✓ Pusher Serbest
          </span>
          <span className="rounded-xl border-2 border-[#059669] bg-emerald-50 px-4 py-2 font-ledger text-[17px] font-bold text-emerald-950 shadow-sm">
            ✓ Mutex &amp; Sayaç Serbest
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 items-end justify-between px-2 pb-2">
        <div className="flex flex-col items-center">
          <TutunAbi className="h-[234px] w-auto" idleDelay={0.1} />
          <span className="mt-1.5 rounded-xl bg-[#FAF9F5] px-4 py-1 text-[19px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
            Tütün Abi
          </span>
        </div>

        <div className="relative flex flex-col items-center mx-2">
          <div
            data-bell-jar
            className="relative flex flex-col items-center justify-end px-9 pt-8 pb-3"
          >
            <svg
              viewBox="0 0 240 300"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <circle
                cx="120"
                cy="18"
                r="11"
                fill="rgba(255,255,255,0.7)"
                stroke={domeBorderColor}
                strokeWidth="3.5"
              />
              <path
                d="M24 278 L24 116 C24 48, 216 48, 216 116 L216 278 Z"
                fill="rgba(240, 249, 255, 0.38)"
                stroke={domeBorderColor}
                strokeWidth="4"
                strokeDasharray={stepIndex === 1 ? '9 6' : undefined}
              />
              <path
                d="M46 254 L46 120 C46 80, 82 64, 98 62"
                stroke="#FFFFFF"
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <rect
                x="12"
                y="276"
                width="216"
                height="16"
                rx="6"
                fill="#44403C"
                stroke="#1C1917"
                strokeWidth="2"
              />
            </svg>

            <div className="relative z-10 pt-5 pb-3">
              <OsGarson className="h-[272px] w-auto" idleDelay={0.3} />
            </div>
          </div>

          <span className="mt-2 rounded-full bg-[#1C1917] px-5 py-1.5 font-ledger text-[16px] font-bold tracking-wide uppercase text-[#FAF9F5] shadow">
            OS / Agent Kodu — Dokunulmaz
          </span>

          {stepIndex === 1 ? (
            <div className="pointer-events-none absolute -right-24 top-1/2 z-20 rounded-xl bg-amber-500 px-3.5 py-1.5 font-ledger text-[16px] font-bold text-stone-950 shadow">
              Doğrudan Çağrı →
            </div>
          ) : null}
        </div>

        <div className="flex items-end gap-2">
          <div className="flex flex-col items-center">
            <KagitKardes className="h-[218px] w-auto" flipX idleDelay={0.5} />
            <span className="mt-1.5 rounded-xl bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
              Kağıt Kardeş
            </span>
          </div>
          <div className="flex flex-col items-center">
            <KibritReis className="h-[216px] w-auto" flipX idleDelay={0.85} />
            <span className="mt-1.5 rounded-xl bg-[#FAF9F5] px-3.5 py-1 text-[18px] font-extrabold text-paper-ink border border-paper-border shadow-sm">
              Kibrit Reis
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
