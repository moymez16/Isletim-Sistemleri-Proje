import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';

/**
 * Her slaytın sahne arkasında atmosfer ve mekan derinliği kuran ortam bileşenleri.
 * Tamamı pointer-events-none arka katmanlardır; öndeki karakter/metin kontrastını korur.
 */

function AmbientDustMotes({ color = '#FDE68A', count = 10 }: { color?: string; count?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const motes = el.querySelectorAll('[data-dust-mote]');
      motes.forEach((mote, idx) => {
        gsap.to(mote, {
          y: -18 - (idx % 4) * 8,
          x: (idx % 2 === 0 ? 1 : -1) * (8 + (idx % 3) * 6),
          opacity: 0.55,
          duration: 3.2 + (idx % 5) * 0.7,
          repeat: -1,
          yoyo: true,
          delay: idx * 0.25,
          ease: 'sine.inOut',
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [count]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, idx) => (
        <span
          key={idx}
          data-dust-mote
          style={{
            left: `${8 + ((idx * 19) % 84)}%`,
            top: `${12 + ((idx * 23) % 72)}%`,
            width: idx % 3 === 0 ? 5 : 3.5,
            height: idx % 3 === 0 ? 5 : 3.5,
            backgroundColor: color,
            opacity: 0.16,
          }}
          className="absolute rounded-full blur-[0.5px]"
        />
      ))}
    </div>
  );
}

/**
 * Tiyatro Sahnesi (Slayt 0 Kapak & Slayt 10 Kapanış):
 * Yanlarda kıvrımlı kadife perde kenarları, tepede sahne ışık kirişi, altta ahşap sahne döşemesi.
 */
export function TheaterStageBackdrop({ variant = 'cover' }: { variant?: 'cover' | 'finale' }) {
  const uid = useId().replace(/:/g, '');
  const isFinale = variant === 'finale';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 900 720" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={`${uid}-wall`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isFinale ? '#F3EFE6' : '#F4F1EA'} />
            <stop offset="68%" stopColor="#E6E1D6" />
            <stop offset="100%" stopColor="#D4CBB9" />
          </linearGradient>
          <radialGradient id={`${uid}-spot`} cx="50%" cy="18%" r="65%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity={isFinale ? '0.22' : '0.14'} />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-curtain-l`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D1D2B" />
            <stop offset="60%" stopColor="#882334" />
            <stop offset="100%" stopColor="#4C121D" />
          </linearGradient>
          <linearGradient id={`${uid}-floor`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B8926A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7C5633" stopOpacity="0.42" />
          </linearGradient>
        </defs>

        <rect width="900" height="720" fill={`url(#${uid}-wall)`} />
        <rect width="900" height="720" fill={`url(#${uid}-spot)`} />

        {/* Üst sahne ışık kirişi ve lamba yuvaları */}
        <rect x="0" y="0" width="900" height="16" fill="#292524" opacity="0.88" />
        {[180, 360, 540, 720].map((cx) => (
          <g key={cx}>
            <rect x={cx - 12} y="14" width="24" height="10" rx="3" fill="#44403C" />
            <ellipse cx={cx} cy="25" rx="8" ry="3" fill="#FDE68A" opacity="0.85" />
          </g>
        ))}

        {/* Sol ve Sağ Kadife Perde Kıvrımları */}
        <path
          d="M0 16 L66 16 C56 170, 52 380, 44 720 L0 720 Z"
          fill={`url(#${uid}-curtain-l)`}
          opacity="0.92"
        />
        <path d="M22 16 C18 220, 26 460, 16 720" stroke="#4C121D" strokeWidth="4" opacity="0.5" fill="none" />
        <path
          d="M900 16 L834 16 C844 170, 848 380, 856 720 L900 720 Z"
          fill={`url(#${uid}-curtain-l)`}
          opacity="0.92"
        />
        <path d="M878 16 C882 220, 874 460, 884 720" stroke="#4C121D" strokeWidth="4" opacity="0.5" fill="none" />

        {/* Alt ahşap sahne zemini */}
        <polygon points="0,610 900,610 900,720 0,720" fill={`url(#${uid}-floor)`} />
        <line x1="0" y1="610" x2="900" y2="610" stroke="#8B5A2B" strokeWidth="2.5" opacity="0.45" />
        {[120, 260, 420, 580, 740].map((x) => (
          <line key={x} x1={x} y1="610" x2={x - 30} y2="720" stroke="#6B4423" strokeWidth="1.2" opacity="0.22" />
        ))}
      </svg>
      <AmbientDustMotes color="#F59E0B" count={12} />
    </div>
  );
}

/**
 * Vintage Lokal & Ahşap Oda (Slayt 2 Analoji & Slayt 5 Deadlock):
 * Sıcak sarkıt lamba, duvar lambri panelleri ve kavanoz rafı; Deadlock modunda soğuk gece ışığına döner.
 */
export function VintageLoungeBackdrop({ frozen = false }: { frozen?: boolean }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 900 720" preserveAspectRatio="none" className="h-full w-full transition-all duration-700">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={frozen ? '#DCE4EC' : '#EFECE4'} />
            <stop offset="55%" stopColor={frozen ? '#CBD6E2' : '#E5E0D5'} />
            <stop offset="100%" stopColor={frozen ? '#B9C6D6' : '#D5CCB9'} />
          </linearGradient>
          <radialGradient id={`${uid}-lamp`} cx="50%" cy="10%" r="60%">
            <stop offset="0%" stopColor={frozen ? '#38BDF8' : '#FBBF24'} stopOpacity={frozen ? '0.14' : '0.26'} />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="900" height="720" fill={`url(#${uid}-bg)`} />

        {/* Arka duvar lambri ve çerçeve çizgileri */}
        <rect x="0" y="450" width="900" height="270" fill={frozen ? '#A7B6C7' : '#C8BBA5'} opacity="0.35" />
        <line x1="0" y1="450" x2="900" y2="450" stroke={frozen ? '#64748B' : '#9E8B70'} strokeWidth="3" opacity="0.4" />
        {[90, 270, 450, 630, 810].map((x) => (
          <rect
            key={x}
            x={x - 55}
            y="475"
            width="110"
            height="135"
            rx="6"
            fill="none"
            stroke={frozen ? '#64748B' : '#9E8B70'}
            strokeWidth="1.8"
            opacity="0.28"
          />
        ))}

        {/* Tavan Sarkıt Lambası ve Işık Konisi */}
        <line x1="450" y1="0" x2="450" y2="48" stroke="#292524" strokeWidth="3" />
        <path d="M402 74 C402 48, 498 48, 498 74 Z" fill="#3F3A36" stroke="#1C1917" strokeWidth="2" />
        <ellipse cx="450" cy="74" rx="34" ry="6" fill={frozen ? '#BAE6FD' : '#FEF08A'} opacity="0.85" />
        <polygon points="416,74 484,74 710,540 190,540" fill={`url(#${uid}-lamp)`} />

        {/* Arka Duvar Rafı */}
        <rect x="60" y="185" width="160" height="9" rx="4" fill="#8B5A2B" opacity="0.38" />
        <rect x="680" y="185" width="160" height="9" rx="4" fill="#8B5A2B" opacity="0.38" />
        {/* Raf üzerindeki stilize kavanoz siluetleri */}
        <rect x="85" y="148" width="28" height="37" rx="6" fill="#A47144" opacity="0.28" />
        <rect x="124" y="156" width="24" height="29" rx="5" fill="#78716C" opacity="0.24" />
        <rect x="710" y="152" width="26" height="33" rx="5" fill="#B45309" opacity="0.25" />
        <rect x="748" y="145" width="30" height="40" rx="6" fill="#78716C" opacity="0.24" />
      </svg>
      <AmbientDustMotes color={frozen ? '#BAE6FD' : '#F59E0B'} count={8} />
    </div>
  );
}

/**
 * Müze / Vitrin Ortamı (Slayt 3 - 3 Versiyon):
 * Kemerli arka duvar, vitrin kaidesi ve üst spot ışığı.
 */
export function GlassMuseumBackdrop() {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 900 720" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ECEAE2" />
            <stop offset="100%" stopColor="#D7D1C4" />
          </linearGradient>
          <radialGradient id={`${uid}-cone`} cx="50%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#E0F2FE" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="900" height="720" fill={`url(#${uid}-bg)`} />

        {/* Kemerli Müze Nişleri */}
        <path d="M180 620 L180 240 C180 95, 720 95, 720 240 L720 620" fill="#FAF8F3" opacity="0.38" stroke="#C6BFA8" strokeWidth="3" />
        <path d="M240 620 L240 265 C240 145, 660 145, 660 265 L660 620" fill="none" stroke="#C6BFA8" strokeWidth="1.5" opacity="0.45" />

        {/* Ortadaki Fanus Işık Konisi */}
        <polygon points="390,0 510,0 640,620 260,620" fill={`url(#${uid}-cone)`} />

        {/* Mermer / Ahşap Zemin */}
        <rect x="0" y="610" width="900" height="110" fill="#C4BCB0" opacity="0.42" />
        <line x1="0" y1="610" x2="900" y2="610" stroke="#9A9184" strokeWidth="2" opacity="0.5" />
      </svg>
      <AmbientDustMotes color="#FFFFFF" count={9} />
    </div>
  );
}

/**
 * Servis İstasyonu & Mutfak Geçidi (Slayt 4 Agent A/B/C & Slayt 8 Kaos):
 * 3 servis kemeri, üst servis lambaları ve kaos modunda kırmızı alarm ambiyansı.
 */
export function ServiceCounterBackdrop({ chaos = false }: { chaos?: boolean }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 900 720" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={chaos ? '#F4E2E4' : '#EFECE4'} />
            <stop offset="65%" stopColor={chaos ? '#EAD9D4' : '#E3DFD4'} />
            <stop offset="100%" stopColor={chaos ? '#DDD0C8' : '#D4CEBF'} />
          </linearGradient>
        </defs>

        <rect width="900" height="720" fill={`url(#${uid}-bg)`} />

        {/* 3 Servis Geçidi Kemerleri */}
        {[170, 450, 730].map((cx) => (
          <g key={cx}>
            <path
              d={`M${cx - 105} 340 L${cx - 105} 125 C${cx - 105} 55, ${cx + 105} 55, ${cx + 105} 125 L${cx + 105} 340 Z`}
              fill={chaos ? '#FBF5F5' : '#FAF8F3'}
              opacity="0.45"
              stroke={chaos ? '#FDA4AF' : '#CFC8B8'}
              strokeWidth="2.5"
            />
            {/* Servis lambası */}
            <line x1={cx} y1="0" x2={cx} y2="34" stroke="#44403C" strokeWidth="2.5" />
            <path
              d={`M${cx - 24} 50 C${cx - 24} 34, ${cx + 24} 34, ${cx + 24} 50 Z`}
              fill={chaos ? '#9F1239' : '#44403C'}
            />
            <ellipse
              cx={cx}
              cy="50"
              rx="18"
              ry="4"
              fill={chaos ? '#FDA4AF' : '#FDE68A'}
              opacity="0.8"
            />
          </g>
        ))}

        {/* Mutfak Fayans Yatay Şeridi */}
        <line x1="0" y1="340" x2="900" y2="340" stroke="#B7AF9E" strokeWidth="2.5" opacity="0.5" />
        <rect x="0" y="340" width="900" height="380" fill="#CFC8B8" opacity="0.22" />
      </svg>
    </div>
  );
}

/**
 * Kontrol Odası & İki Katlı Sinyal Mimarisi (Slayt 6 Pushers & Slayt 7 Pusher Çözümü):
 * Üstte elektrik/sinyal hatları, altta 3 ayrı içici locası (uyuyan loş, aktif sıcak).
 */
export function ControlRoomBackdrop({ activeBoothIndex }: { activeBoothIndex?: number }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 900 720" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EFECE3" />
            <stop offset="60%" stopColor="#E4DFD4" />
            <stop offset="100%" stopColor="#D6CFC0" />
          </linearGradient>
        </defs>

        <rect width="900" height="720" fill={`url(#${uid}-bg)`} />

        {/* Teknik şema ızgara çizgileri (çok hafif mühendislik atmosferi) */}
        {[150, 300, 450, 600, 750].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="480" stroke="#B8B09C" strokeWidth="1" opacity="0.22" strokeDasharray="6 6" />
        ))}
        <line x1="0" y1="210" x2="900" y2="210" stroke="#B8B09C" strokeWidth="1" opacity="0.25" strokeDasharray="6 6" />

        {/* Üst elektrik tesisatı bakır boruları */}
        <path d="M90 125 L340 125 L340 165" stroke="#B47B38" strokeWidth="3.5" opacity="0.28" fill="none" />
        <path d="M810 125 L560 125 L560 165" stroke="#B47B38" strokeWidth="3.5" opacity="0.28" fill="none" />
        <circle cx="340" cy="125" r="5" fill="#B47B38" opacity="0.35" />
        <circle cx="560" cy="125" r="5" fill="#B47B38" opacity="0.35" />

        {/* Alt Kat 3 İçici Locası Bölmeleri */}
        <rect x="0" y="490" width="900" height="230" fill="#C9C1B0" opacity="0.32" />
        <line x1="0" y1="490" x2="900" y2="490" stroke="#9C927E" strokeWidth="3" opacity="0.45" />

        {[0, 1, 2].map((idx) => {
          const xStart = idx * 300 + 20;
          const isLit = activeBoothIndex === idx;
          return (
            <g key={idx}>
              <rect
                x={xStart}
                y="505"
                width="260"
                height="200"
                rx="16"
                fill={isLit ? '#FEF3C7' : '#D6CFC0'}
                opacity={isLit ? '0.45' : '0.28'}
              />
              {/* Loca üst lambası */}
              <rect x={xStart + 100} y="496" width="60" height="8" rx="4" fill={isLit ? '#10B981' : '#78716C'} opacity={isLit ? '0.85' : '0.4'} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Oda & Mutex Kapısı Ortamı (Slayt 9 Scoreboard — Sayfa 113):
 * Solda Mutex kapısı ve bekleme koridoru, ortada tabela duvarı, sağda dinlenme locası.
 */
export function ScoreboardRoomBackdrop() {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 900 720" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ECE9E0" />
            <stop offset="100%" stopColor="#D6CFC1" />
          </linearGradient>
        </defs>

        <rect width="900" height="720" fill={`url(#${uid}-bg)`} />

        {/* Oda Duvar Bölmeleri */}
        <rect x="24" y="320" width="320" height="370" rx="18" fill="#E1DBD0" opacity="0.55" stroke="#B8B09E" strokeWidth="2.5" />
        <rect x="358" y="320" width="518" height="370" rx="18" fill="#FAF8F2" opacity="0.42" stroke="#B8B09E" strokeWidth="2.5" />

        {/* Pirinç Mutex Kapı Çerçevesi (Koridor ile Oda Arası) */}
        <rect x="336" y="365" width="24" height="295" rx="6" fill="#926C15" opacity="0.38" />
        <circle cx="348" cy="495" r="7" fill="#F59E0B" opacity="0.55" />

        {/* Oda tabelası askı zincirleri */}
        <line x1="210" y1="0" x2="210" y2="36" stroke="#44403C" strokeWidth="5" opacity="0.5" />
        <line x1="690" y1="0" x2="690" y2="36" stroke="#44403C" strokeWidth="5" opacity="0.5" />
      </svg>
    </div>
  );
}
