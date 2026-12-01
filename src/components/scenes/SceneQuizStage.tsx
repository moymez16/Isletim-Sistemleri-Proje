import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KibritReis,
  OsGarson,
  PusherB,
} from '../characters';
import { SpeechBubble } from './StageBubbles';
import { SignalArcSvg, SleepZzzBubbles } from './StageEffects';
import {
  ControlRoomBackdrop,
  GlassMuseumBackdrop,
  VintageLoungeBackdrop,
} from './StageEnvironments';
import {
  BooleanBulbSvg,
  BrassBellSvg,
  GoldMutexLockSvg,
  SmokeRingsSvg,
} from './StageProps';

interface SceneQuizStageProps {
  questionNumber: 1 | 2 | 3;
  stepIndex: number;
  replayKey?: number;
}

/**
 * Slayt 11, 12, 13 — "Sıra Sizde!" İnteraktif Öğrenci Soruları Mini-Tiyatro Sahnesi
 * Adım 0: Soru anı (karakterler merakla sınıfa sorar).
 * Adım 1: Cevap tiyatrosu (karakterler cevabı sahnede canlı canlandırır).
 */
export function SceneQuizStage({
  questionNumber,
  stepIndex,
  replayKey = 0,
}: SceneQuizStageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const isRevealed = stepIndex >= 1;

  useEffect(() => {
    ctxRef.current = gsap.context(() => {}, rootRef);
    return () => ctxRef.current?.revert();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ctxRef.current) return;

    ctxRef.current.add(() => {
      const revealEls = root.querySelectorAll('[data-quiz-reveal]');
      const brokenRule = root.querySelector('[data-broken-rule]');
      const clashL = root.querySelector('[data-clash-left]');
      const clashR = root.querySelector('[data-clash-right]');
      const heroWinner = root.querySelector('[data-quiz-hero]');

      gsap.killTweensOf([revealEls, brokenRule, clashL, clashR, heroWinner]);

      if (isRevealed) {
        gsap.fromTo(
          revealEls,
          { opacity: 0, y: 12, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: 'back.out(1.6)',
            overwrite: 'auto',
          },
        );
        if (brokenRule) {
          gsap.to(brokenRule, {
            rotation: -14,
            y: 18,
            opacity: 0.38,
            duration: 0.5,
            ease: 'back.in(1.4)',
            overwrite: 'auto',
          });
        }
        if (clashL && clashR) {
          gsap.to(clashL, { x: 26, duration: 0.45, ease: 'back.out(1.8)', overwrite: 'auto' });
          gsap.to(clashR, { x: -26, duration: 0.45, ease: 'back.out(1.8)', overwrite: 'auto' });
        }
        if (heroWinner) {
          gsap.to(heroWinner, { y: -8, scale: 1.05, duration: 0.45, ease: 'back.out(1.6)', overwrite: 'auto' });
        }
      } else {
        gsap.to(revealEls, { opacity: 0, y: 10, scale: 0.92, duration: 0.22, overwrite: 'auto' });
        if (brokenRule) {
          gsap.to(brokenRule, { rotation: 0, y: 0, opacity: 1, duration: 0.3, overwrite: 'auto' });
        }
        if (clashL && clashR) {
          gsap.to([clashL, clashR], { x: 0, duration: 0.35, overwrite: 'auto' });
        }
        if (heroWinner) {
          gsap.to(heroWinner, { y: 0, scale: 1, duration: 0.3, overwrite: 'auto' });
        }
      }
    });
  }, [isRevealed, questionNumber, replayKey]);

  // =========================================================================
  // SORU 1: agentSem.signal() neden smoke()'tan önce? (Paralel Çalışma Tiyatrosu)
  // =========================================================================
  if (questionNumber === 1) {
    return (
      <div
        ref={rootRef}
        className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
      >
        <VintageLoungeBackdrop />

        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-[#1C1917] px-4 py-1.5 font-ledger text-[15px] font-bold uppercase tracking-wider text-amber-400 shadow">
            ★ SIRA SİZDE! • SORU 1 / 3
          </span>
          <span className="rounded-xl border border-paper-border bg-[#FAF9F5]/95 px-3.5 py-1 font-ledger text-[14px] font-bold text-paper-muted">
            {isRevealed ? '✓ Paralel Çalışma Kanıtı' : '🤔 Sınıf Tartışması'}
          </span>
        </div>

        {/* Akış Şeması (Adım 1'de parlar) */}
        <div
          data-quiz-reveal
          style={{ opacity: 0 }}
          className="relative z-10 mx-auto flex items-center gap-2.5 rounded-2xl border-2 border-emerald-500 bg-emerald-50/95 px-5 py-2.5 shadow-md"
        >
          <span className="rounded-lg bg-stone-800 px-3 py-1 font-ledger text-[15px] font-bold text-white">
            1. makeCigarette()
          </span>
          <span className="font-ledger text-xl font-extrabold text-emerald-700">→</span>
          <span className="rounded-lg bg-emerald-700 px-3 py-1 font-ledger text-[15px] font-bold text-white">
            2. agentSem.signal()
          </span>
          <span className="font-ledger text-xl font-extrabold text-emerald-700">∥</span>
          <span className="rounded-lg bg-amber-600 px-3 py-1 font-ledger text-[15px] font-bold text-white">
            3. smoke() (Aynı Anda!)
          </span>
        </div>

        {/* Tiyatro: Kibrit Reis zili çalar + duman üfler, OS Garson aynı anda yeni tura geçer */}
        <div className="relative z-10 flex flex-1 items-end justify-between px-4 pb-3">
          <div className="relative flex flex-col items-center">
            <SpeechBubble
              visible
              text={
                isRevealed
                  ? 'Zile bastım, şimdi keyifle tüttürüyorum!'
                  : 'Önce tüttürsem mi, yoksa zili mi çalsam?'
              }
              tone={isRevealed ? 'success' : 'amber'}
              tail="bottom"
              className="mb-2"
            />
            {isRevealed ? (
              <div className="pointer-events-none absolute -top-12 right-0 z-30">
                <SmokeRingsSvg active className="h-24 w-28" />
              </div>
            ) : null}
            <KibritReis
              className="h-[246px] w-auto"
              idleDelay={0.1}
              lookAt={isRevealed ? 'right' : 'center'}
              mood={isRevealed ? 'smoking' : 'alert'}
              gesture={isRevealed ? 'celebrate' : 'none'}
            />
            <span className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-4 py-1 text-[19px] font-extrabold text-paper-ink shadow-sm">
              Kibrit Reis
            </span>
          </div>

          <div className="relative flex flex-col items-center mb-14">
            <SignalArcSvg
              active={isRevealed}
              pathD="M 6 32 Q 70 -8 134 32"
              viewBox="0 0 140 50"
              color="#10B981"
              glowColor="#34D399"
              className="mb-1 h-14 w-36"
            />
            <BrassBellSvg
              active={isRevealed}
              ringing={isRevealed}
              label="agentSem"
              value={isRevealed ? 1 : 0}
              className="h-18 w-24"
            />
          </div>

          <div data-quiz-hero className="relative flex flex-col items-center">
            <SpeechBubble
              visible
              text={
                isRevealed
                  ? 'Zil çaldı! Sen içerken yeni turu açtım!'
                  : 'Masa boş mu? Bekliyorum...'
              }
              tone={isRevealed ? 'success' : 'neutral'}
              tail="bottom"
              className="mb-2"
            />
            <OsGarson
              className="h-[258px] w-auto"
              idleDelay={0.35}
              lookAt="left"
              mood={isRevealed ? 'excited' : 'idle'}
              gesture={isRevealed ? 'serve' : 'none'}
            />
            <span className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-4 py-1 text-[19px] font-extrabold text-paper-ink shadow-sm">
              OS Garson (Agent)
            </span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SORU 2: Pusher'da mutex olmazsa ne olur? (Race Condition & Lost Wakeup)
  // =========================================================================
  if (questionNumber === 2) {
    return (
      <div
        ref={rootRef}
        className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
      >
        <ControlRoomBackdrop />

        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-[#1C1917] px-4 py-1.5 font-ledger text-[15px] font-bold uppercase tracking-wider text-amber-400 shadow">
            ★ SIRA SİZDE! • SORU 2 / 3
          </span>
          <span className="rounded-xl border border-paper-border bg-[#FAF9F5]/95 px-3.5 py-1 font-ledger text-[14px] font-bold text-paper-muted">
            {isRevealed ? '✕ Race Condition & Kayıp Uyanış!' : '🤔 Mutex Olmasaydı?'}
          </span>
        </div>

        {/* Üstte Kilit ve 2 Ampul (Adım 1'de kilit yok, İKİSİ BİRDEN True yanıyor!) */}
        <div className="relative z-10 flex items-center justify-center gap-5">
          <div
            className={`flex items-center gap-2.5 rounded-2xl border-2 px-4 py-2 transition-all ${
              isRevealed
                ? 'border-rose-500 bg-rose-50/95 opacity-60'
                : 'border-amber-400 bg-[#FAF9F5]/95'
            }`}
          >
            <GoldMutexLockSvg locked={false} showBadge={false} className="h-14 w-12" />
            <span className="font-ledger text-[15px] font-bold text-rose-900">
              {isRevealed ? '✕ MUTEX YOK!' : 'Mutex Kalkarsa?'}
            </span>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-2 shadow-sm">
            <BooleanBulbSvg
              state={isRevealed ? 'on' : 'off'}
              label="isTobacco"
              className="h-16 w-14"
            />
            <BooleanBulbSvg
              state={isRevealed ? 'on' : 'off'}
              label="isPaper"
              className="h-16 w-14"
            />
          </div>
        </div>

        {/* İki Pusher Aynı Anda Dalıp Çarpışır */}
        <div className="relative z-10 flex items-end justify-around px-6">
          <div data-clash-left className="flex flex-col items-center">
            <SpeechBubble
              visible
              text={isRevealed ? 'isPaper=F gördüm → isTobacco=T!' : 'Aynı anda girersek?'}
              tone={isRevealed ? 'danger' : 'amber'}
              tail="bottom"
              className="mb-1"
            />
            <HamamcanTek
              className="h-[195px] w-auto"
              idleDelay={0.1}
              lookAt={isRevealed ? 'darting' : 'right'}
              mood={isRevealed ? 'panicked' : 'alert'}
              gesture={isRevealed ? 'reach' : 'none'}
            />
            <span className="mt-1 rounded-lg border border-paper-border bg-[#FAF9F5] px-3 py-0.5 text-[16px] font-extrabold">
              Pusher A
            </span>
          </div>

          <div data-clash-right className="flex flex-col items-center">
            <SpeechBubble
              visible
              text={isRevealed ? 'isTobacco=F gördüm → isPaper=T!' : 'Sıra beklemezsek?'}
              tone={isRevealed ? 'danger' : 'amber'}
              tail="bottom"
              className="mb-1"
            />
            <PusherB
              className="h-[195px] w-auto"
              idleDelay={0.4}
              lookAt={isRevealed ? 'darting' : 'left'}
              mood={isRevealed ? 'panicked' : 'alert'}
              gesture={isRevealed ? 'reach' : 'none'}
            />
            <span className="mt-1 rounded-lg border border-paper-border bg-[#FAF9F5] px-3 py-0.5 text-[16px] font-extrabold">
              Pusher B
            </span>
          </div>
        </div>

        {/* Alt Kat: 2 Malzeme Var Ama Kibrit Reis HÂLÂ Uyuyor! */}
        <div className="relative z-10 mx-auto flex items-center gap-4 rounded-2xl border-2 border-paper-border bg-[#FAF9F5]/95 px-5 py-2 shadow-sm">
          <div className="relative">
            <SleepZzzBubbles active className="right-0 top-0" />
            <KibritReis className="h-[124px] w-auto" idleDelay={0.2} mood="sleeping" lookAt="down" />
          </div>
          <div>
            <p className="text-[18px] font-extrabold text-paper-ink">
              Kibrit Reis • Hâlâ Uyuyor! (matchSem = 0)
            </p>
            <p
              data-quiz-reveal
              style={{ opacity: 0 }}
              className="mt-0.5 rounded-lg bg-[#BE123C] px-3 py-1 font-ledger text-[14.5px] font-bold text-white"
            >
              ✕ KAYIP UYANIŞ: 2 malzeme masada ama kimse zili çalmadı!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SORU 3: Patil (1971) "Çözülemez" Demişti — Biz Nasıl Çözdük?
  // =========================================================================
  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#EAE6DD] px-6 py-5 overflow-hidden"
    >
      <GlassMuseumBackdrop />

      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full bg-[#1C1917] px-4 py-1.5 font-ledger text-[15px] font-bold uppercase tracking-wider text-amber-400 shadow">
          ★ SIRA SİZDE! • SORU 3 / 3
        </span>
        <span className="rounded-xl border border-paper-border bg-[#FAF9F5]/95 px-3.5 py-1 font-ledger text-[14px] font-bold text-paper-muted">
          {isRevealed ? '✓ Yapay Kısıt Kaldırıldı!' : '🤔 Patil vs Parnas'}
        </span>
      </div>

      {/* Üst Kısıt Mühürleri */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
        <span className="rounded-xl border-2 border-emerald-600 bg-emerald-50 px-4 py-2 font-ledger text-[16px] font-bold text-emerald-950 shadow-sm">
          🔒 1. Kısıt: Agent Dokunulmaz {isRevealed ? '(Korundu ✓)' : ''}
        </span>
        <span
          data-broken-rule
          className={`rounded-xl border-2 border-[#BE123C] bg-rose-50 px-4 py-2 font-ledger text-[16px] font-bold text-[#9F1239] shadow-sm ${
            isRevealed ? 'line-through' : ''
          }`}
        >
          ✕ 2. Kısıt: if &amp; Dizi Yasağı {isRevealed ? '(Yapaydı!)' : ''}
        </span>
      </div>

      {/* Tiyatro: Cam Fanus içinde OS Garson + Zaferle öne çıkan Hamamcan Tek */}
      <div className="relative z-10 flex flex-1 items-end justify-around px-6 pb-3">
        <div className="relative flex flex-col items-center">
          <div className="relative rounded-t-full border-4 border-emerald-600/80 bg-sky-100/35 px-7 pt-6 pb-2 shadow-inner">
            <OsGarson
              className="h-[236px] w-auto"
              idleDelay={0.2}
              lookAt="right"
              mood="idle"
            />
          </div>
          <span className="mt-1.5 rounded-full bg-[#1C1917] px-4 py-1 font-ledger text-[15px] font-bold text-white">
            OS Garson • Dokunulmaz
          </span>
        </div>

        <div data-quiz-hero className="relative flex flex-col items-center">
          <SpeechBubble
            visible
            text={
              isRevealed
                ? 'if + Mutex + Pusher (veya Bitwise) ile çözdük!'
                : 'Patil imkansız demişti, sizce nasıl aştık?'
            }
            tone={isRevealed ? 'success' : 'amber'}
            tail="bottom"
            className="mb-2"
          />
          <HamamcanTek
            className="h-[256px] w-auto"
            idleDelay={0.05}
            lookAt="center"
            mood={isRevealed ? 'excited' : 'alert'}
            gesture={isRevealed ? 'celebrate' : 'point'}
          />
          <span className="mt-1.5 rounded-xl border border-paper-border bg-[#FAF9F5] px-4 py-1 text-[18px] font-extrabold text-paper-ink shadow-sm">
            Hamamcan Tek (Parnas Çözümü)
          </span>
        </div>
      </div>
    </div>
  );
}
