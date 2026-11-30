import { useEffect, useMemo, useState } from 'react';
import {
  createHighlighterCore,
  type HighlighterCore,
  type ThemedToken,
} from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import langPython from '@shikijs/langs/python';
import themeOneDarkPro from '@shikijs/themes/one-dark-pro';
import type { HighlightTone } from '../../data/slides';

let highlighterPromise: Promise<HighlighterCore> | null = null;

function getPythonHighlighter(): Promise<HighlighterCore> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighterCore({
      themes: [themeOneDarkPro],
      langs: [langPython],
      engine: createJavaScriptRegexEngine(),
    });
  }
  return highlighterPromise;
}

interface CodePanelProps {
  /** Kitaptan birebir kilitli Python kodu */
  code: string;
  bookRef?: string;
  /** 1-bazlı vurgulu satır numaraları; boşsa tüm satırlar pasif görünür */
  highlightLines: number[];
  /** Vurgu tonu: amber (#F59E0B) veya danger (#E11D48) */
  highlightTone?: HighlightTone;
  /** Mevcut adım / toplam adım bilgisi */
  stepIndex: number;
  totalSteps: number;
}

/**
 * Shiki tabanlı tam dikey yükseklikli Python kod editörü (#1E2430) — Seçenek 2 (Maksimum Projeksiyon Ölçeği).
 * - Üst pencere çubuğu kaldırılarak tüm dikey alan koda ayrıldı.
 * - Ligatürler kapalı (fontVariantLigatures: 'none'), parlama (halation) önleyici yumuşak kontrast.
 */
export function CodePanel({
  code,
  highlightLines,
  highlightTone = 'amber',
  stepIndex,
  totalSteps,
}: CodePanelProps) {
  const [tokenLines, setTokenLines] = useState<ThemedToken[][] | null>(null);

  useEffect(() => {
    let cancelled = false;
    getPythonHighlighter()
      .then((highlighter) => {
        if (cancelled) return;
        const result = highlighter.codeToTokens(code, {
          lang: 'python',
          theme: 'one-dark-pro',
        });
        setTokenLines(result.tokens);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [code]);

  const rawLines = useMemo(() => code.split('\n'), [code]);
  const activeSet = useMemo(() => new Set(highlightLines), [highlightLines]);
  const hasAnyHighlight = highlightLines.length > 0;

  // Seçenek 2 (Maksimum Projeksiyon) satır sayısına göre taşmasız en büyük punto ölçeği
  const lineCount = rawLines.length;
  const sizeClass =
    lineCount >= 18
      ? 'text-[22.5px] leading-[1.39]' // Slayt 4 (20 satır) & Slayt 7 (18 satır)
      : lineCount >= 13
        ? 'text-[25px] leading-[1.46]' // Slayt 5 (14 satır)
        : lineCount >= 10
          ? 'text-[26px] leading-[1.50]' // Slayt 9 (12 satır)
          : 'text-[26.5px] leading-[1.58]'; // Slayt 6 (5 satır) & Slayt 8 (2 satır)

  return (
    <div className="relative flex flex-1 min-h-0 flex-col bg-editor-bg text-slate-100">
      {/* Sağ üst köşede yer kaplamayan sade adım göstergesi */}
      <span className="pointer-events-none absolute right-4 top-3.5 z-20 rounded-lg bg-slate-800/90 px-3 py-1 font-ledger text-sm font-semibold text-slate-300 border border-slate-700/80">
        Adım {stepIndex + 1} / {totalSteps}
      </span>

      {/* Shiki Kod Satırları — Dikey Tam Kaplama */}
      <div className="flex-1 min-h-0 flex flex-col justify-center overflow-hidden py-3">
        <pre
          style={{ fontVariantLigatures: 'none' }}
          className={`m-0 w-full font-mono font-medium tracking-[-0.01em] ${sizeClass}`}
        >
          <code className="block w-full">
            {rawLines.map((rawLine, index) => {
              const lineNumber = index + 1;
              const isHighlighted = activeSet.has(lineNumber);
              const tokens = tokenLines?.[index];

              const rowToneClass = isHighlighted
                ? highlightTone === 'danger'
                  ? 'border-l-[5px] border-accent-danger bg-[#E11D48]/24 opacity-100 shadow-[inset_4px_0_14px_rgba(225,29,72,0.34)]'
                  : 'border-l-[5px] border-accent-amber bg-[#F59E0B]/[0.19] opacity-100 shadow-[inset_4px_0_14px_rgba(245,158,11,0.28)]'
                : hasAnyHighlight
                  ? 'border-l-[5px] border-transparent opacity-[0.42]'
                  : 'border-l-[5px] border-transparent opacity-[0.42]';

              return (
                <div
                  key={lineNumber}
                  className={`flex items-baseline px-5 py-[1px] transition-all duration-300 ease-out ${rowToneClass}`}
                >
                  <span
                    className={`mr-4 inline-block w-7 shrink-0 select-none text-right text-[16px] tabular-nums ${
                      isHighlighted
                        ? highlightTone === 'danger'
                          ? 'text-rose-300 font-bold'
                          : 'text-amber-300 font-bold'
                        : 'text-slate-500 font-medium'
                    }`}
                  >
                    {lineNumber}
                  </span>

                  <span className="whitespace-pre flex-1">
                    {tokens && tokens.length > 0 ? (
                      tokens.map((token, tokenIdx) => (
                        <span
                          key={`${lineNumber}-${tokenIdx}`}
                          style={{
                            color: token.color,
                            fontStyle:
                              token.fontStyle && (token.fontStyle & 1) === 1
                                ? 'italic'
                                : undefined,
                            fontWeight: isHighlighted
                              ? 600
                              : token.fontStyle && (token.fontStyle & 2) === 2
                                ? 600
                                : 500,
                          }}
                        >
                          {token.content}
                        </span>
                      ))
                    ) : rawLine.length > 0 ? (
                      <span className="text-slate-200">{rawLine}</span>
                    ) : (
                      ' '
                    )}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
