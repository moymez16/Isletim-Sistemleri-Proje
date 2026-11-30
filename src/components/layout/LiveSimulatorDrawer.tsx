import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KagitKardes, KibritReis, TutunAbi } from '../characters';
import {
  BrassBellSvg,
  MatchItemSvg,
  PaperItemSvg,
  SmokeRingsSvg,
  TobaccoItemSvg,
} from '../scenes/StageProps';
import { isFeatureEnabled } from '../../config/features';
import { soundEngine } from '../../engine/soundEngine';
import { usePresentationStep } from '../../engine/usePresentationStep';

type SimMode = 'classic' | 'generalized';
type AgentChoice = 'A' | 'B' | 'C';
type SingleItem = 'tobacco' | 'paper' | 'match';
type SmokerId = 'tobacco' | 'paper' | 'match' | null;

interface SimState {
  agentSem: 0 | 1;
  numTobacco: number;
  numPaper: number;
  numMatch: number;
  activeSmoker: SmokerId;
  smokeCounts: { tobacco: number; paper: number; match: number };
  logs: string[];
}

const INITIAL_STATE: SimState = {
  agentSem: 1,
  numTobacco: 0,
  numPaper: 0,
  numMatch: 0,
  activeSmoker: null,
  smokeCounts: { tobacco: 0, paper: 0, match: 0 },
  logs: ['Sistem hazır: agentSem = 1, masa boş (0-0-0).'],
};

function tryMatchFromTable(t: number, p: number, m: number): {
  t: number;
  p: number;
  m: number;
  woken: SmokerId;
} {
  if (p > 0 && m > 0) return { t, p: p - 1, m: m - 1, woken: 'tobacco' };
  if (t > 0 && m > 0) return { t: t - 1, p, m: m - 1, woken: 'paper' };
  if (t > 0 && p > 0) return { t: t - 1, p: p - 1, m, woken: 'match' };
  return { t, p, m, woken: null };
}

function getSmokerName(id: SmokerId): string {
  if (id === 'tobacco') return 'Tütün Abi';
  if (id === 'paper') return 'Kağıt Kardeş';
  if (id === 'match') return 'Kibrit Reis';
  return '';
}

function playWakeSounds() {
  if (isFeatureEnabled(7)) {
    soundEngine.ding();
    window.setTimeout(() => soundEngine.matchStrike(), 130);
    window.setTimeout(() => soundEngine.smokePuff(), 300);
  } else {
    soundEngine.ding();
  }
}

/**
 * Özellik #2 — Canlı İnteraktif Simülatör Çekmecesi ('S' tuşu / buton)
 * - Klasik Mod: agentSem=0 iken yeni ajan bekler; içici bitince agentSem=1 açılır.
 * - Generalized Mod: İçici tüttürürken bile ajanlar durmadan servis yapabilir;
 *   malzemeler numTobacco/numPaper/numMatch sayaçlarında birikir ve sırayla tüketilir.
 */
export function LiveSimulatorDrawer() {
  const { isSimulatorOpen, setSimulatorOpen, setSlideMapOpen } =
    usePresentationStep();
  const [mode, setMode] = useState<SimMode>('generalized');
  const [sim, setSim] = useState<SimState>(INITIAL_STATE);

  // Aktif içici 1.5 sn sonra sigarasını bitirir; Generalized modda biriken stok varsa sıradakini uyandırır
  useEffect(() => {
    if (!sim.activeSmoker) return;
    const timer = window.setTimeout(() => {
      if (mode === 'classic') {
        soundEngine.ding();
        setSim((prev) => {
          if (!prev.activeSmoker) return prev;
          return {
            ...prev,
            agentSem: 1,
            activeSmoker: null,
            logs: [
              `${getSmokerName(prev.activeSmoker)} bitirdi → agentSem.signal() (zil açıldı!)`,
              ...prev.logs,
            ].slice(0, 4),
          };
        });
      } else {
        // Generalized mod: biriken sayaçlardan sıradaki eşleşme varsa anında tüket
        const nextMatch = tryMatchFromTable(
          sim.numTobacco,
          sim.numPaper,
          sim.numMatch,
        );
        if (nextMatch.woken) {
          playWakeSounds();
          setSim((prev) => {
            const matched = tryMatchFromTable(
              prev.numTobacco,
              prev.numPaper,
              prev.numMatch,
            );
            if (!matched.woken) {
              return { ...prev, activeSmoker: null };
            }
            const nextCounts = { ...prev.smokeCounts };
            nextCounts[matched.woken] += 1;
            return {
              ...prev,
              numTobacco: matched.t,
              numPaper: matched.p,
              numMatch: matched.m,
              activeSmoker: matched.woken,
              smokeCounts: nextCounts,
              logs: [
                `Biriken stoktan → ${getSmokerName(matched.woken)} uyandı! [T:${matched.t} P:${matched.p} M:${matched.m}]`,
                ...prev.logs,
              ].slice(0, 4),
            };
          });
        } else {
          setSim((prev) => ({
            ...prev,
            activeSmoker: null,
            logs: [
              `${getSmokerName(prev.activeSmoker)} bitirdi. Masa durumu: [T:${prev.numTobacco} P:${prev.numPaper} M:${prev.numMatch}]`,
              ...prev.logs,
            ].slice(0, 4),
          }));
        }
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [mode, sim.activeSmoker, sim.numTobacco, sim.numPaper, sim.numMatch]);

  const resetSim = (nextMode: SimMode = mode) => {
    soundEngine.flip();
    setMode(nextMode);
    setSim({
      ...INITIAL_STATE,
      logs: [
        nextMode === 'classic'
          ? 'Klasik Mod (agentSem=1): Ajan, aktif içici bitene kadar bekler.'
          : 'Generalized Mod (Scoreboard): İçici meşgulken bile peş peşe servis yapıp birikimi görün!',
      ],
    });
  };

  const triggerAgent = (agent: AgentChoice) => {
    if (mode === 'classic' && sim.agentSem === 0) {
      if (isFeatureEnabled(7)) {
        soundEngine.errorBuzz();
      } else {
        soundEngine.lock();
      }
      setSim((prev) => ({
        ...prev,
        logs: [
          `Agent ${agent} bekledi: agentSem = 0 (zil kilitli!).`,
          ...prev.logs,
        ].slice(0, 4),
      }));
      return;
    }

    const adds =
      agent === 'A'
        ? { t: 1, p: 1, m: 0, text: 'Tütün + Kağıt' }
        : agent === 'B'
          ? { t: 0, p: 1, m: 1, text: 'Kağıt + Kibrit' }
          : { t: 1, p: 0, m: 1, text: 'Tütün + Kibrit' };

    if (isFeatureEnabled(7)) {
      soundEngine.woodDrop(2);
    }

    // Generalized modda zaten biri tüttürüyorsa yeni gelen malzemeler masada BİRİKİR!
    if (mode === 'generalized' && sim.activeSmoker !== null) {
      if (isFeatureEnabled(7)) {
        window.setTimeout(() => soundEngine.splitFlap(), 120);
      } else {
        soundEngine.flip();
      }
      setSim((prev) => {
        const t = prev.numTobacco + adds.t;
        const p = prev.numPaper + adds.p;
        const m = prev.numMatch + adds.m;
        return {
          ...prev,
          numTobacco: t,
          numPaper: p,
          numMatch: m,
          logs: [
            `Agent ${agent} (${adds.text}) birikti! Skor: [T:${t} P:${p} M:${m}]`,
            ...prev.logs,
          ].slice(0, 4),
        };
      });
      return;
    }

    // Kimse aktif değilse anında eşleştir
    const previewMatch = tryMatchFromTable(
      sim.numTobacco + adds.t,
      sim.numPaper + adds.p,
      sim.numMatch + adds.m,
    );
    if (previewMatch.woken) {
      window.setTimeout(() => playWakeSounds(), 120);
    }

    setSim((prev) => {
      const matched = tryMatchFromTable(
        prev.numTobacco + adds.t,
        prev.numPaper + adds.p,
        prev.numMatch + adds.m,
      );
      const nextCounts = { ...prev.smokeCounts };
      if (matched.woken) {
        nextCounts[matched.woken] += 1;
      }
      return {
        agentSem: mode === 'classic' ? 0 : 1,
        numTobacco: matched.t,
        numPaper: matched.p,
        numMatch: matched.m,
        activeSmoker: matched.woken,
        smokeCounts: nextCounts,
        logs: [
          `Agent ${agent} (${adds.text}) → ${getSmokerName(matched.woken)} uyandı! [T:${matched.t} P:${matched.p} M:${matched.m}]`,
          ...prev.logs,
        ].slice(0, 4),
      };
    });
  };

  const triggerSingleItem = (item: SingleItem) => {
    if (mode === 'classic' && sim.agentSem === 0) {
      if (isFeatureEnabled(7)) soundEngine.errorBuzz();
      return;
    }
    if (isFeatureEnabled(7)) soundEngine.woodDrop(1);

    const addT = item === 'tobacco' ? 1 : 0;
    const addP = item === 'paper' ? 1 : 0;
    const addM = item === 'match' ? 1 : 0;
    const label = item === 'tobacco' ? 'Tütün' : item === 'paper' ? 'Kağıt' : 'Kibrit';

    if (sim.activeSmoker !== null) {
      setSim((prev) => {
        const t = prev.numTobacco + addT;
        const p = prev.numPaper + addP;
        const m = prev.numMatch + addM;
        return {
          ...prev,
          numTobacco: t,
          numPaper: p,
          numMatch: m,
          logs: [`+1 ${label} eklendi (birikti) [T:${t} P:${p} M:${m}]`, ...prev.logs].slice(0, 4),
        };
      });
      return;
    }

    const preview = tryMatchFromTable(
      sim.numTobacco + addT,
      sim.numPaper + addP,
      sim.numMatch + addM,
    );
    if (preview.woken) {
      window.setTimeout(() => playWakeSounds(), 100);
    } else if (isFeatureEnabled(7)) {
      window.setTimeout(() => soundEngine.splitFlap(), 100);
    }

    setSim((prev) => {
      const matched = tryMatchFromTable(
        prev.numTobacco + addT,
        prev.numPaper + addP,
        prev.numMatch + addM,
      );
      const nextCounts = { ...prev.smokeCounts };
      if (matched.woken) nextCounts[matched.woken] += 1;
      return {
        ...prev,
        agentSem: mode === 'classic' && matched.woken ? 0 : prev.agentSem,
        numTobacco: matched.t,
        numPaper: matched.p,
        numMatch: matched.m,
        activeSmoker: matched.woken,
        smokeCounts: nextCounts,
        logs: [
          matched.woken
            ? `+1 ${label} seti tamamladı → ${getSmokerName(matched.woken)} uyandı!`
            : `+1 ${label} masaya bırakıldı [T:${matched.t} P:${matched.p} M:${matched.m}]`,
          ...prev.logs,
        ].slice(0, 4),
      };
    });
  };

  const triggerRandom = () => {
    const choices: AgentChoice[] = ['A', 'B', 'C'];
    triggerAgent(choices[Math.floor(Math.random() * choices.length)]);
  };

  return (
    <>
      {/* Sağ Alt Hızlı Açma Hapı */}
      <button
        type="button"
        onClick={() => {
          const next = !isSimulatorOpen;
          setSimulatorOpen(next);
          if (next) setSlideMapOpen(false);
        }}
        className={`pointer-events-auto absolute bottom-3.5 z-40 flex items-center gap-2 rounded-full border border-paper-border bg-[#FAF9F5]/95 px-3.5 py-2 font-ledger text-[14px] font-bold text-paper-ink shadow-sm hover:border-amber-500 hover:bg-amber-50 transition-colors cursor-pointer ${
          isFeatureEnabled(4) ? 'right-[220px]' : 'right-7'
        }`}
        title="Canlı Simülatörü Aç/Kapat (S)"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Simülatör (S)</span>
      </button>

      <AnimatePresence>
        {isSimulatorOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute inset-0 z-[70] flex items-center justify-center bg-stone-950/55 backdrop-blur-sm p-6"
            onClick={() => setSimulatorOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: 'spring', stiffness: 340, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-[1060px] flex-col gap-3.5 rounded-3xl border-2 border-[#C6BFA8] bg-[#F4F2ED] p-6 text-paper-ink shadow-2xl"
            >
              {/* Üst Başlık ve Mod Anahtarı */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper-border pb-3">
                <div>
                  <h2 className="text-[24px] font-extrabold tracking-tight text-paper-ink">
                    Canlı Cigarette Smokers Simülatörü
                  </h2>
                  <p className="font-ledger text-[14px] font-semibold text-paper-muted">
                    {mode === 'generalized'
                      ? 'Generalized Mod: İçici tüttürürken bile peş peşe basıp sayaç birikmesini izleyin!'
                      : 'Klasik Mod: agentSem=0 iken yeni ajan kapıda bekler.'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => resetSim('classic')}
                    className={`rounded-xl px-3.5 py-1.5 font-ledger text-[14px] font-bold transition-colors cursor-pointer ${
                      mode === 'classic'
                        ? 'bg-[#1C1917] text-amber-400 shadow'
                        : 'bg-paper-stage text-paper-muted hover:text-paper-ink'
                    }`}
                  >
                    Klasik (agentSem)
                  </button>
                  <button
                    type="button"
                    onClick={() => resetSim('generalized')}
                    className={`rounded-xl px-3.5 py-1.5 font-ledger text-[14px] font-bold transition-colors cursor-pointer ${
                      mode === 'generalized'
                        ? 'bg-emerald-800 text-white shadow'
                        : 'bg-paper-stage text-paper-muted hover:text-paper-ink'
                    }`}
                  >
                    Generalized (Scoreboard)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimulatorOpen(false)}
                    className="ml-2 rounded-xl border border-paper-border bg-white px-3 py-1.5 font-ledger text-[14px] font-bold hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
                  >
                    Kapat (Esc)
                  </button>
                </div>
              </div>

              {/* Ajan Tetikleme Butonları + Skor Tabelası */}
              <div className="grid grid-cols-12 items-center gap-4">
                <div className="col-span-6 flex flex-col gap-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => triggerAgent('A')}
                      className="flex items-center gap-2 rounded-xl border-2 border-amber-500 bg-amber-50 px-3 py-1.5 font-ledger text-[13.5px] font-bold text-amber-950 hover:bg-amber-100 active:scale-95 transition cursor-pointer"
                    >
                      <TobaccoItemSvg className="h-5 w-7" />
                      <PaperItemSvg className="h-5 w-7 -ml-3" />
                      <span>Agent A (T+K)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerAgent('B')}
                      className="flex items-center gap-2 rounded-xl border-2 border-sky-500 bg-sky-50 px-3 py-1.5 font-ledger text-[13.5px] font-bold text-sky-950 hover:bg-sky-100 active:scale-95 transition cursor-pointer"
                    >
                      <PaperItemSvg className="h-5 w-7" />
                      <MatchItemSvg className="h-5 w-7 -ml-3" />
                      <span>Agent B (K+M)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerAgent('C')}
                      className="flex items-center gap-2 rounded-xl border-2 border-rose-500 bg-rose-50 px-3 py-1.5 font-ledger text-[13.5px] font-bold text-rose-950 hover:bg-rose-100 active:scale-95 transition cursor-pointer"
                    >
                      <TobaccoItemSvg className="h-5 w-7" />
                      <MatchItemSvg className="h-5 w-7 -ml-3" />
                      <span>Agent C (T+M)</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => triggerSingleItem('tobacco')}
                      className="rounded-lg border border-amber-400 bg-white px-2.5 py-1 font-ledger text-[12.5px] font-bold text-amber-900 hover:bg-amber-50 cursor-pointer"
                    >
                      +1 Tütün
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerSingleItem('paper')}
                      className="rounded-lg border border-slate-400 bg-white px-2.5 py-1 font-ledger text-[12.5px] font-bold text-slate-900 hover:bg-slate-50 cursor-pointer"
                    >
                      +1 Kağıt
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerSingleItem('match')}
                      className="rounded-lg border border-rose-400 bg-white px-2.5 py-1 font-ledger text-[12.5px] font-bold text-rose-900 hover:bg-rose-50 cursor-pointer"
                    >
                      +1 Kibrit
                    </button>
                    <button
                      type="button"
                      onClick={triggerRandom}
                      className="ml-auto rounded-xl bg-[#1C1917] px-3.5 py-1.5 font-ledger text-[13.5px] font-bold text-white hover:bg-stone-800 active:scale-95 transition cursor-pointer"
                    >
                      🎲 Rastgele
                    </button>
                    <button
                      type="button"
                      onClick={() => resetSim(mode)}
                      className="rounded-xl border border-paper-border bg-white px-3 py-1.5 font-ledger text-[13.5px] font-bold text-paper-muted hover:text-paper-ink cursor-pointer"
                    >
                      Sıfırla
                    </button>
                  </div>
                </div>

                {/* Canlı Scoreboard + Zil */}
                <div className="col-span-6 flex items-center justify-between gap-3 rounded-2xl border-2 border-[#292524] bg-[#1C1917] px-4 py-3 text-white">
                  <div className="flex items-center gap-3">
                    {[
                      { label: 'numTobacco', val: sim.numTobacco, color: 'text-amber-400' },
                      { label: 'numPaper', val: sim.numPaper, color: 'text-emerald-400' },
                      { label: 'numMatch', val: sim.numMatch, color: 'text-sky-400' },
                    ].map((c) => (
                      <div
                        key={c.label}
                        className="flex flex-col items-center rounded-xl bg-[#292524] px-3.5 py-1.5"
                      >
                        <span className="font-ledger text-[12px] font-semibold text-stone-300">
                          {c.label}
                        </span>
                        <span className={`font-ledger text-[30px] font-bold leading-none mt-1 ${c.color}`}>
                          {c.val}
                        </span>
                      </div>
                    ))}
                  </div>
                  <BrassBellSvg
                    active={sim.agentSem === 1}
                    ringing={sim.activeSmoker !== null}
                    label="agentSem"
                    value={sim.agentSem}
                    className="h-14 w-16"
                  />
                </div>
              </div>

              {/* 3 Smoker Karakter Sahnesi */}
              <div className="grid grid-cols-3 gap-4 pt-1">
                {(
                  [
                    {
                      id: 'tobacco' as const,
                      name: 'Tütün Abi',
                      needs: 'Kağıt + Kibrit',
                      count: sim.smokeCounts.tobacco,
                      render: (active: boolean) => (
                        <TutunAbi
                          className="h-[152px] w-auto"
                          mood={active ? 'smoking' : 'sleeping'}
                          lookAt={active ? 'center' : 'down'}
                          gesture={active ? 'celebrate' : 'none'}
                        />
                      ),
                    },
                    {
                      id: 'paper' as const,
                      name: 'Kağıt Kardeş',
                      needs: 'Tütün + Kibrit',
                      count: sim.smokeCounts.paper,
                      render: (active: boolean) => (
                        <KagitKardes
                          className="h-[150px] w-auto"
                          mood={active ? 'smoking' : 'sleeping'}
                          lookAt={active ? 'center' : 'down'}
                          gesture={active ? 'celebrate' : 'none'}
                        />
                      ),
                    },
                    {
                      id: 'match' as const,
                      name: 'Kibrit Reis',
                      needs: 'Tütün + Kağıt',
                      count: sim.smokeCounts.match,
                      render: (active: boolean) => (
                        <KibritReis
                          className="h-[148px] w-auto"
                          mood={active ? 'smoking' : 'sleeping'}
                          lookAt={active ? 'center' : 'down'}
                          gesture={active ? 'celebrate' : 'none'}
                        />
                      ),
                    },
                  ] as const
                ).map((s) => {
                  const isActive = sim.activeSmoker === s.id;
                  return (
                    <div
                      key={s.id}
                      className={`relative flex flex-col items-center rounded-2xl border-2 px-4 py-3 transition-all duration-300 ${
                        isActive
                          ? 'border-emerald-500 bg-emerald-50 shadow-lg scale-[1.02]'
                          : 'border-paper-border bg-[#FAF9F5]/85 opacity-80'
                      }`}
                    >
                      {isActive ? (
                        <div className="pointer-events-none absolute -top-12 right-4">
                          <SmokeRingsSvg active className="h-20 w-24" />
                        </div>
                      ) : null}

                      <div className="flex w-full items-center justify-between text-[13px] font-ledger font-bold">
                        <span className="text-paper-muted">İhtiyaç: {s.needs}</span>
                        <span className="rounded-full bg-stone-800 px-2.5 py-0.5 text-white">
                          İçilen: {s.count}
                        </span>
                      </div>

                      {s.render(isActive)}

                      <p className="mt-1 text-[18px] font-extrabold text-paper-ink">
                        {s.name}
                      </p>
                      <span
                        className={`font-ledger text-[13px] font-bold ${
                          isActive ? 'text-emerald-700' : 'text-paper-muted'
                        }`}
                      >
                        {isActive ? '★ Uyandı & Tüttürüyor!' : 'Uyuyor (Sem=0)'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Canlı Olay Günlüğü */}
              <div className="rounded-2xl border border-paper-border bg-[#1E2430] px-4 py-2.5 text-slate-200 font-ledger text-[13.5px]">
                {sim.logs.map((entry, idx) => (
                  <p
                    key={`${idx}-${entry}`}
                    className={idx === 0 ? 'font-bold text-amber-300' : 'opacity-65'}
                  >
                    {idx === 0 ? '▶ ' : '• '}
                    {entry}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
