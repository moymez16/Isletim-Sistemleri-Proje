import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KagitKardes,
  KibritReis,
  TutunAbi,
} from '../characters';
import { isFeatureEnabled } from '../../config/features';
import { soundEngine } from '../../engine/soundEngine';
import { BitwiseDecoderWidget, type BitwiseState } from './BitwiseDecoderWidget';
import { ControlRoomBackdrop } from './StageEnvironments';
import { SignalArcSvg, SleepZzzBubbles } from './StageEffects';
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

type WokenSmoker = 'tobacco' | 'paper' | 'match' | null;

const DEFAULT_COMBO_BITS: BitwiseState = {
  match: false,
  paper: true,
  tobacco: true,
};

function getWokenFromBits(bits: BitwiseState): WokenSmoker {
  const idx = (bits.match ? 4 : 0) + (bits.paper ? 2 : 0) + (bits.tobacco ? 1 : 0);
  if (idx === 6) return 'tobacco'; // Kağıt + Kibrit -> Tütün Abi
  if (idx === 5) return 'paper';   // Tütün + Kibrit -> Kağıt Kardeş
  if (idx === 3) return 'match';   // Tütün + Kağıt  -> Kibrit Reis
  return null;
}

/**
 * Slayt 7 (08/11) — Pusher A + Mutex + Boolean Çözümü
 * Adım 0: İlk gelen dalı (else: isTobacco = True) — kimse uyanmaz.
 * Adım 1: İkinci gelen + Mutex kilidi — isPaper = True görülür.
 * Adım 2: isPaper = False, kavisli sinyal yayı ile matchSem zili çalar, Kibrit Reis uyanır.
 * Adım 3: Smoker 4 satır + Özellik #6 ile Bitwise kombinasyonuna göre uyanan/uyuyan içici canlı değişir.
 */
export function Scene07PusherSolution({
  stepIndex,
  replayKey = 0,
}: Scene07PusherSolutionProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const prevReplayRef = useRef(replayKey);
  const [comboBits, setComboBits] = useState<BitwiseState>(DEFAULT_COMBO_BITS);

  useEffect(() => {
    setComboBits(DEFAULT_COMBO_BITS);
  }, [stepIndex, replayKey]);

  useEffect(() => {
    ctxRef.current = gsap.context(() => {}, rootRef);
    return () => ctxRef.current?.revert();
  }, []);

  const useLiveCombo = stepIndex === 3 && isFeatureEnabled(6);
  const wokenSmoker: WokenSmoker = useLiveCombo
    ? getWokenFromBits(comboBits)
    : stepIndex === 3
      ? 'match'
      : null;

  const handleToggleBit = (key: keyof BitwiseState) => {
    setComboBits((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      const nextWoken = getWokenFromBits(next);
      const nextIdx =
        (next.match ? 4 : 0) + (next.paper ? 2 : 0) + (next.tobacco ? 1 : 0);

      if (isFeatureEnabled(7)) {
        soundEngine.switchClick();
        if (nextIdx === 7) {
          window.setTimeout(() => soundEngine.errorBuzz(), 50);
        } else if (nextWoken) {
          window.setTimeout(() => soundEngine.ding(), 60);
          window.setTimeout(() => soundEngine.matchStrike(), 170);
          window.setTimeout(() => soundEngine.smokePuff(), 340);
        }
      } else if (nextWoken) {
        soundEngine.ding();
      } else {
        soundEngine.flip();
      }
      return next;
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ctxRef.current) return;
    const isReplay = prevReplayRef.current !== replayKey;
    prevReplayRef.current = replayKey;

    ctxRef.current.add(() => {
      const hamamcan = root.querySelector('[data-hamamcan]');
      const bitwiseNote = root.querySelector('[data-bitwise-note]');

      gsap.killTweensOf([hamamcan, bitwiseNote]);

      if (stepIndex === 0) {
        if (isReplay) gsap.set(hamamcan, { x: -24, opacity: 0.4 });
        gsap.to(hamamcan, { x: -12, opacity: 1, scale: 1.02, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(bitwiseNote, { opacity: 0, y: 8, duration: 0.25, overwrite: 'auto' });
      } else if (stepIndex === 1) {
        if (isReplay) gsap.set(hamamcan, { x: -18, opacity: 0.55 });
        gsap.to(hamamcan, { x: 0, opacity: 1, scale: 1.03, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(bitwiseNote, { opacity: 0, y: 8, duration: 0.25, overwrite: 'auto' });
      } else if (stepIndex === 2) {
        if (isReplay) gsap.set(hamamcan, { x: 0 });
        gsap.to(hamamcan, { x: 22, opacity: 1, scale: 1.04, duration: 0.45, ease: 'back.out(1.5)', overwrite: 'auto' });
        gsap.to(bitwiseNote, { opacity: 0, y: 8, duration: 0.25, overwrite: 'auto' });
      } else {
        if (isReplay) {
          gsap.set(bitwiseNote, { opacity: 0, y: 12 });
        }
        gsap.to(hamamcan, { x: 0, opacity: 1, scale: 0.98, duration: 0.4, overwrite: 'auto' });
        gsap.to(bitwiseNote, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          delay: 0.14,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
        });
      }
    });
  }, [stepIndex, replayKey]);

  const isMutexLocked = stepIndex === 1;
  const isAllThreeInvalid =
    useLiveCombo && comboBits.tobacco && comboBits.paper && comboBits.match;

  const tobaccoBulbState: 'off' | 'on' | 'exploded' = useLiveCombo
    ? isAllThreeInvalid
      ? 'exploded'
      : comboBits.tobacco
        ? 'on'
        : 'off'
    : stepIndex === 0
      ? 'on'
      : 'off';

  const paperBulbState: 'off' | 'on' | 'exploded' = useLiveCombo
    ? isAllThreeInvalid
      ? 'exploded'
      : comboBits.paper
        ? 'on'
        : 'off'
    : stepIndex === 1
      ? 'on'
      : 'off';

  const matchBulbState: 'off' | 'on' | 'exploded' = useLiveCombo
    ? isAllThreeInvalid
      ? 'exploded'
      : comboBits.match
        ? 'on'
        : 'off'
    : 'off';

  const isMatchBellStep2 = stepIndex === 2;

  const activeBoothIndex =
    wokenSmoker === 'tobacco'
      ? 0
      : wokenSmoker === 'paper'
        ? 1
        : wokenSmoker === 'match' || isMatchBellStep2
          ? 2
          : undefined;

  const isTobaccoAwake = wokenSmoker === 'tobacco';
  const isPaperAwake = wokenSmoker === 'paper';
  const isMatchAwake = wokenSmoker === 'match';

  return (
    <div
      ref={rootRef}
      className="relative flex h-full w-full flex-col justify-between bg-[#ECE8DF] px-6 py-5 overflow-hidden"
    >
      <ControlRoomBackdrop activeBoothIndex={activeBoothIndex} />

      {/* Üst Kat: Mutex + 3 Boolean Ampul */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-3 shadow-sm">
          <GoldMutexLockSvg locked={isMutexLocked} className="h-18 w-16" />
          <div className="max-w-[175px]">
            <p className="text-[19px] font-extrabold text-paper-ink leading-tight">
              {isMutexLocked
                ? 'Mutex Kilitli'
                : stepIndex === 0
                  ? 'Kontrol & Çıkış'
                  : 'Kilit Açıldı'}
            </p>
            <p className="mt-1 text-[15px] font-medium text-[#44403C] leading-snug">
              {isMutexLocked
                ? 'Bayraklara tek Pusher bakar.'
                : stepIndex === 0
                  ? 'Kimse uyandırılmadı.'
                  : 'mutex.signal() çağrıldı.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#C6BFA8] bg-[#FAF9F5]/95 px-4 py-2.5 shadow-sm">
          <BooleanBulbSvg state={tobaccoBulbState} label="isTobacco" className="h-18 w-15" />
          <BooleanBulbSvg state={paperBulbState} label="isPaper" className="h-18 w-15" />
          <BooleanBulbSvg state={matchBulbState} label="isMatch" className="h-18 w-15" />
        </div>
      </div>

      {/* Orta Kat: Hamamcan Tek + Açıklama Kartı */}
      <div className="relative z-10 my-1 flex items-center justify-center px-3">
        <div data-hamamcan className="flex items-center gap-5">
          <HamamcanTek
            className="h-[214px] w-auto"
            idleDelay={0.1}
            lookAt={
              wokenSmoker === 'tobacco'
                ? 'left'
                : wokenSmoker === 'match' || isMatchBellStep2
                  ? 'right'
                  : stepIndex <= 1
                    ? 'up'
                    : 'down'
            }
            mood={stepIndex === 2 || wokenSmoker ? 'excited' : 'alert'}
            gesture={stepIndex === 0 || stepIndex === 2 || wokenSmoker ? 'point' : 'none'}
          />
          <div className="rounded-2xl border border-paper-border bg-[#FAF9F5]/95 px-5 py-3.5 shadow-sm max-w-[395px]">
            <div className="flex items-center gap-2.5 mb-1">
              <TobaccoItemSvg className="h-8 w-11" />
              <span className="font-ledger text-[16px] font-bold text-amber-900">
                {useLiveCombo ? 'Canlı Kombinasyon Testi' : 'Pusher A (Tütün Geldi!)'}
              </span>
            </div>
            <p className="text-[17.5px] font-bold text-paper-ink leading-snug">
              {stepIndex === 0
                ? 'İlk gelen benim: isPaper ve isMatch False → isTobacco = True bırakıp çıkar!'
                : stepIndex === 1
                  ? 'İkinci senaryo: Mutex kilidini kapattı ve isPaper = True gördü!'
                  : stepIndex === 2
                    ? 'isPaper = False yaptı ve doğrudan Kibritçi ziline (matchSem) bastı!'
                    : wokenSmoker === 'tobacco'
                      ? 'Kağıt + Kibrit (idx=6) → Yalnızca Tütün Abi uyandı; diğer 2 içici uyuyor!'
                      : wokenSmoker === 'paper'
                        ? 'Tütün + Kibrit (idx=5) → Yalnızca Kağıt Kardeş uyandı; diğer 2 içici uyuyor!'
                        : wokenSmoker === 'match'
                          ? 'Tütün + Kağıt (idx=3) → Yalnızca Kibrit Reis uyandı; sarıp agentSem=1 yaptı!'
                          : isAllThreeInvalid
                            ? '3 malzeme aynı anda True olamaz (Ajan 2 malzeme koyar)!'
                            : 'Tek veya boş malzeme: Tam set olmadığı için 3 içici de uyuyor.'}
            </p>
          </div>
        </div>

        {/* Pusher A'dan Kibrit Reis ziline kavisli enerji akışı (Adım 2) */}
        <div className="pointer-events-none absolute right-20 -bottom-10 z-20">
          <SignalArcSvg
            active={isMatchBellStep2}
            pathD="M 10 8 Q 75 26 95 78"
            viewBox="0 0 120 90"
            color="#10B981"
            glowColor="#34D399"
            className="h-24 w-32"
          />
        </div>
      </div>

      {/* Bitwise Kod Çözücü (Adım 3'te görünür; tıklanınca sahneyi canlı değiştirir) */}
      <div
        data-bitwise-note
        style={{ opacity: 0 }}
        className="relative z-20 mx-auto my-0.5"
      >
        {isFeatureEnabled(3) ? (
          stepIndex === 3 ? (
            <BitwiseDecoderWidget
              bits={isFeatureEnabled(6) ? comboBits : undefined}
              onToggle={isFeatureEnabled(6) ? handleToggleBit : undefined}
            />
          ) : null
        ) : (
          <div className="rounded-xl border border-amber-400/70 bg-amber-50/95 px-4 py-1.5 shadow-sm">
            <p className="font-ledger text-[14px] font-bold text-amber-950">
              💡 Parnas Notu (s. 109): 3 boolean’ı bitwise tam sayıya paketleyip semafor dizisine indeks yaparak if’siz de çözebilir; ama okuması zordur.
            </p>
          </div>
        )}
      </div>

      {/* Alt Kat: 3 İçici Locası (Kombinasyona göre uyanan duman üfler, diğer ikisi uyur) */}
      <div className="relative z-10 grid grid-cols-3 items-end gap-3 pt-1">
        {/* LOCA 0: Tütün Abi */}
        <div
          className={`relative flex flex-col items-center rounded-2xl border-2 px-3 py-2.5 transition-all duration-300 ${
            isTobaccoAwake
              ? 'border-emerald-500 bg-emerald-50/95 shadow-[0_8px_24px_rgba(16,185,129,0.24)] -translate-y-1'
              : 'border-paper-border bg-[#FAF9F5]/80 opacity-68'
          }`}
        >
          <SleepZzzBubbles active={!isTobaccoAwake} className="left-8 top-1" />
          {isTobaccoAwake ? (
            <>
              <div className="pointer-events-none absolute -top-16 right-2 z-30">
                <SmokeRingsSvg active className="h-20 w-24" />
              </div>
              <div className="mb-1 rounded-full bg-[#065F46] px-2.5 py-0.5 font-ledger text-[13px] font-bold text-white shadow">
                ✓ agentSem.signal() → 1
              </div>
            </>
          ) : null}

          <div className="flex items-end gap-1.5">
            <TutunAbi
              className="h-[140px] w-auto"
              idleDelay={0.3}
              mood={isTobaccoAwake ? 'smoking' : 'sleeping'}
              lookAt={isTobaccoAwake ? 'center' : 'down'}
              gesture={isTobaccoAwake ? 'celebrate' : 'none'}
            />
            <BrassBellSvg
              active={isTobaccoAwake}
              ringing={isTobaccoAwake}
              label="tobaccoSem"
              value={isTobaccoAwake ? 1 : 0}
              className="h-12 w-14"
            />
          </div>
          <span
            className={`mt-1 text-center text-[15.5px] ${
              isTobaccoAwake ? 'font-extrabold text-emerald-950' : 'font-bold text-[#44403C]'
            }`}
          >
            {isTobaccoAwake ? 'Tütün Abi Sardı & Tüttürüyor!' : 'Tütün Abi • Uyuyor'}
          </span>
        </div>

        {/* LOCA 1: Kağıt Kardeş */}
        <div
          className={`relative flex flex-col items-center rounded-2xl border-2 px-3 py-2.5 transition-all duration-300 ${
            isPaperAwake
              ? 'border-emerald-500 bg-emerald-50/95 shadow-[0_8px_24px_rgba(16,185,129,0.24)] -translate-y-1'
              : 'border-paper-border bg-[#FAF9F5]/80 opacity-68'
          }`}
        >
          <SleepZzzBubbles active={!isPaperAwake} className="left-8 top-1" />
          {isPaperAwake ? (
            <>
              <div className="pointer-events-none absolute -top-16 right-2 z-30">
                <SmokeRingsSvg active className="h-20 w-24" />
              </div>
              <div className="mb-1 rounded-full bg-[#065F46] px-2.5 py-0.5 font-ledger text-[13px] font-bold text-white shadow">
                ✓ agentSem.signal() → 1
              </div>
            </>
          ) : null}

          <div className="flex items-end gap-1.5">
            <KagitKardes
              className="h-[140px] w-auto"
              idleDelay={0.6}
              mood={isPaperAwake ? 'smoking' : 'sleeping'}
              lookAt={isPaperAwake ? 'center' : 'down'}
              gesture={isPaperAwake ? 'celebrate' : 'none'}
            />
            <BrassBellSvg
              active={isPaperAwake}
              ringing={isPaperAwake}
              label="paperSem"
              value={isPaperAwake ? 1 : 0}
              className="h-12 w-14"
            />
          </div>
          <span
            className={`mt-1 text-center text-[15.5px] ${
              isPaperAwake ? 'font-extrabold text-emerald-950' : 'font-bold text-[#44403C]'
            }`}
          >
            {isPaperAwake ? 'Kağıt Kardeş Sardı & Tüttürüyor!' : 'Kağıt Kardeş • Uyuyor'}
          </span>
        </div>

        {/* LOCA 2: Kibrit Reis */}
        <div
          className={`relative flex flex-col items-center rounded-2xl border-2 px-3 py-2.5 transition-all duration-300 ${
            isMatchAwake || isMatchBellStep2
              ? 'border-emerald-500 bg-emerald-50/95 shadow-[0_8px_24px_rgba(16,185,129,0.24)] -translate-y-1'
              : 'border-paper-border bg-[#FAF9F5]/80 opacity-68'
          }`}
        >
          <SleepZzzBubbles active={!isMatchAwake && !isMatchBellStep2} className="left-8 top-1" />
          {isMatchAwake ? (
            <>
              <div className="pointer-events-none absolute -top-16 right-2 z-30">
                <SmokeRingsSvg active className="h-20 w-24" />
              </div>
              <div className="mb-1 rounded-full bg-[#065F46] px-2.5 py-0.5 font-ledger text-[13px] font-bold text-white shadow">
                ✓ agentSem.signal() → 1
              </div>
            </>
          ) : null}

          <div className="flex items-end gap-1.5">
            <KibritReis
              className="h-[144px] w-auto"
              idleDelay={0.15}
              lookAt={isMatchBellStep2 ? 'up' : isMatchAwake ? 'center' : 'down'}
              mood={
                isMatchAwake
                  ? 'smoking'
                  : isMatchBellStep2
                    ? 'excited'
                    : 'sleeping'
              }
              gesture={isMatchAwake ? 'celebrate' : 'none'}
            />
            <BrassBellSvg
              active={isMatchBellStep2 || isMatchAwake}
              ringing={isMatchBellStep2 || isMatchAwake}
              label="matchSem"
              value={isMatchBellStep2 || isMatchAwake ? 1 : 0}
              className="h-12 w-14"
            />
          </div>
          <span
            className={`mt-1 text-center text-[15.5px] ${
              isMatchAwake || isMatchBellStep2
                ? 'font-extrabold text-emerald-950'
                : 'font-bold text-[#44403C]'
            }`}
          >
            {isMatchAwake
              ? 'Kibrit Reis Sardı & Tüttürüyor!'
              : isMatchBellStep2
                ? 'matchSem=1 → Uyanıyor!'
                : 'Kibrit Reis • Uyuyor'}
          </span>
        </div>
      </div>
    </div>
  );
}
