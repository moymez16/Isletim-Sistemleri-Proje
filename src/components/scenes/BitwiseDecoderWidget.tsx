import { useState } from 'react';
import { motion } from 'framer-motion';

export interface BitwiseState {
  match: boolean;
  paper: boolean;
  tobacco: boolean;
}

/**
 * Özellik #3 (+ Özellik #6 kontrollü state desteği) — Parnas Bitwise Kod Çözücü (Slayt 7, Sayfa 109)
 * 3 boolean bayrağı bit düzeyinde tek tam sayıya paketler (if koşulu kullanmadan):
 * index = (isMatch << 2) | (isPaper << 1) | (isTobacco << 0)
 */
const OUTCOMES: Record<number, { target: string; color: string }> = {
  0: { target: 'Masa Boş — Kimse Uyanmaz', color: 'text-stone-300' },
  1: { target: 'Tek Tütün (001) — Beklemede', color: 'text-amber-300' },
  2: { target: 'Tek Kağıt (010) — Beklemede', color: 'text-amber-300' },
  3: { target: 'Tütün+Kağıt → smokerSem[3] (Kibrit Reis!)', color: 'text-emerald-400' },
  4: { target: 'Tek Kibrit (100) — Beklemede', color: 'text-amber-300' },
  5: { target: 'Tütün+Kibrit → smokerSem[5] (Kağıt Kardeş!)', color: 'text-emerald-400' },
  6: { target: 'Kağıt+Kibrit → smokerSem[6] (Tütün Abi!)', color: 'text-emerald-400' },
  7: { target: 'Tümü Dolu (111) — Geçersiz Durum', color: 'text-rose-400' },
};

export function BitwiseDecoderWidget({
  bits: controlledBits,
  onToggle,
}: {
  bits?: BitwiseState;
  onToggle?: (key: keyof BitwiseState) => void;
}) {
  const [internalBits, setInternalBits] = useState<BitwiseState>({
    match: false,
    paper: true,
    tobacco: true,
  });

  const bits = controlledBits ?? internalBits;

  const handleToggle = (key: keyof BitwiseState) => {
    if (onToggle) {
      onToggle(key);
    } else {
      setInternalBits((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  const indexVal =
    (bits.match ? 4 : 0) + (bits.paper ? 2 : 0) + (bits.tobacco ? 1 : 0);
  const outcome = OUTCOMES[indexVal];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="pointer-events-auto relative z-30 mx-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-amber-500/70 bg-[#1C1917]/95 px-3.5 py-2 text-white shadow-lg"
    >
      <span className="font-ledger text-[13px] font-bold uppercase tracking-wider text-amber-400">
        Parnas Bitwise (s.109):
      </span>

      {(
        [
          { key: 'match', label: 'isMatch', weight: 4, active: bits.match },
          { key: 'paper', label: 'isPaper', weight: 2, active: bits.paper },
          { key: 'tobacco', label: 'isTobacco', weight: 1, active: bits.tobacco },
        ] as const
      ).map((b) => (
        <button
          key={b.key}
          type="button"
          onClick={() => handleToggle(b.key)}
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-ledger text-[13px] font-bold transition-all cursor-pointer ${
            b.active
              ? 'border-amber-400 bg-amber-500/25 text-amber-200'
              : 'border-stone-600 bg-stone-800 text-stone-400 hover:border-stone-500'
          }`}
          title="Bit değerini değiştirip sahneyi test etmek için tıklayın"
        >
          <span>{b.label}</span>
          <span className="rounded bg-black/40 px-1.5 py-0.2 text-[12px]">
            {b.active ? '1' : '0'}×{b.weight}
          </span>
        </button>
      ))}

      <span className="font-ledger text-[15px] font-bold text-stone-300">=</span>

      <span className="rounded-lg bg-stone-800 border border-stone-600 px-2.5 py-1 font-ledger text-[14px] font-bold text-white">
        idx: {indexVal}
      </span>

      <span className={`font-ledger text-[13.5px] font-bold ${outcome.color}`}>
        {outcome.target}
      </span>
    </motion.div>
  );
}
