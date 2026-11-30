import { CockroachBase, type CockroachCharacterProps } from './CockroachBase';

export interface OsGarsonProps extends CockroachCharacterProps {
  /** Slayt 4 ve 8'de 3 özdeş A/B/C kopyasını ayırt etmek için isteğe bağlı yaka etiketi */
  agentTag?: 'A' | 'B' | 'C';
}

/**
 * OS Garson (Agent A, B, C)
 * Referans: public/assets/reference/os-garson.jpg
 * Uzun, dimdik maun-kahve duruş, ciddi ifade, siyah smokin, papyon, beyaz gömlek ve pirinç yaka rozeti.
 */
export function OsGarson({ agentTag, ...props }: OsGarsonProps) {
  return (
    <CockroachBase
      ariaLabel={agentTag ? `OS Garson — Agent ${agentTag}` : 'OS Garson — Agent'}
      personality="garson"
      {...props}
    >
      {({ uid }) => (
        <>
          <defs>
            <radialGradient id={`${uid}-head`} cx="45%" cy="34%" r="65%">
              <stop offset="0%" stopColor="#8C532E" />
              <stop offset="55%" stopColor="#5E3217" />
              <stop offset="100%" stopColor="#35190A" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#69381A" />
              <stop offset="100%" stopColor="#2B1307" />
            </linearGradient>
            <linearGradient id={`${uid}-tux`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2B2D33" />
              <stop offset="55%" stopColor="#18191D" />
              <stop offset="100%" stopColor="#0C0D10" />
            </linearGradient>
            <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#926C15" />
            </linearGradient>
          </defs>

          {/* Zemin gölgesi */}
          <ellipse cx="110" cy="281" rx="48" ry="9" fill="#1C1917" opacity="0.16" />

          {/* Arka Kanat Kabuğu */}
          <g data-part="wings">
            <path
              d="M68 92 C52 126, 54 198, 72 234 C86 246, 134 246, 148 234 C166 198, 168 126, 152 92 Z"
              fill={`url(#${uid}-wing)`}
              stroke="#241006"
              strokeWidth="1.8"
            />
            <path
              d="M81 212 C85 236, 100 245, 110 246 C120 245, 135 236, 139 212 Z"
              fill="#532B13"
              stroke="#241006"
              strokeWidth="1.5"
            />
            <path d="M86 222 Q110 228 134 222" stroke="#2D1508" strokeWidth="1.5" />
            <path d="M91 233 Q110 238 129 233" stroke="#2D1508" strokeWidth="1.5" />
          </g>

          {/* Uzun Dimdik Bacaklar */}
          <g data-part="legs" strokeLinecap="round">
            <path d="M88 214 L82 246 L84 276" stroke="#5A3016" strokeWidth="7.2" fill="none" />
            <path d="M88 214 L82 246 L84 276" stroke="#89522C" strokeWidth="2" fill="none" opacity="0.55" />
            <path d="M84 276 L70 280 M84 276 L83 282 M84 276 L92 280" stroke="#2E1608" strokeWidth="2.4" />
            <path d="M82 254 L77 256 M83 264 L78 266" stroke="#2E1608" strokeWidth="1.2" />

            <path d="M132 214 L138 246 L136 276" stroke="#5A3016" strokeWidth="7.2" fill="none" />
            <path d="M132 214 L138 246 L136 276" stroke="#89522C" strokeWidth="2" fill="none" opacity="0.55" />
            <path d="M136 276 L150 280 M136 276 L137 282 M136 276 L128 280" stroke="#2E1608" strokeWidth="2.4" />
            <path d="M138 254 L143 256 M137 264 L142 266" stroke="#2E1608" strokeWidth="1.2" />
          </g>

          {/* Gövde + Siyah Smokin + Papyon + Pirinç Rozet */}
          <g data-part="torso">
            {/* Ana Smokin Ceketi */}
            <path
              d="M72 114 C64 134, 64 186, 70 212 C86 216, 134 216, 150 212 C156 186, 156 134, 148 114 Z"
              fill={`url(#${uid}-tux)`}
              stroke="#09090B"
              strokeWidth="2"
            />

            {/* Beyaz Gömlek V-Yaka */}
            <path
              d="M84 114 L110 174 L136 114 Z"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            {/* Gömlek siyah düğmeleri */}
            <circle cx="110" cy="144" r="2" fill="#18181B" />
            <circle cx="110" cy="156" r="2" fill="#18181B" />

            {/* Saten Smokin Yakaları */}
            <path
              d="M75 113 L110 174 L92 162 L72 132 Z"
              fill="#1E2026"
              stroke="#3F424D"
              strokeWidth="1.2"
            />
            <path
              d="M145 113 L110 174 L128 162 L148 132 Z"
              fill="#1E2026"
              stroke="#3F424D"
              strokeWidth="1.2"
            />

            {/* Siyah Papyon */}
            <g transform="translate(110 128)">
              <path d="M0 0 L-16 -7 L-16 7 Z" fill="#18181B" stroke="#3F3F46" strokeWidth="1.2" />
              <path d="M0 0 L16 -7 L16 7 Z" fill="#18181B" stroke="#3F3F46" strokeWidth="1.2" />
              <rect x="-3.5" y="-4" width="7" height="8" rx="2" fill="#27272A" stroke="#52525B" strokeWidth="1" />
            </g>

            {/* Pirinç/Altın Yaka Rozeti (Omega/OS Rozeti) */}
            <circle
              cx="132"
              cy="144"
              r="6"
              fill={`url(#${uid}-gold)`}
              stroke="#713F12"
              strokeWidth="1.2"
            />
            {agentTag ? (
              <text
                x="132"
                y="147.2"
                textAnchor="middle"
                fontSize="8"
                fontWeight="800"
                fill="#1C1917"
                fontFamily="IBM Plex Mono, monospace"
              >
                {agentTag}
              </text>
            ) : (
              <circle cx="132" cy="144" r="2.2" fill="#713F12" />
            )}
            <g data-part="badge-glint" opacity="0">
              <path
                d="M132 135 L133.4 142.6 L141 144 L133.4 145.4 L132 153 L130.6 145.4 L123 144 L130.6 142.6 Z"
                fill="#FEF9C3"
              />
            </g>

            {/* Beyaz Cep Mendili */}
            <path d="M126 164 L137 156 L142 164 Z" fill="#F8FAFC" />

            {/* Ön Kavuşturulmuş Garson Kolları */}
            <g data-part="arm-left">
              <path
                d="M70 122 C52 142, 54 176, 84 188 L95 178 C74 168, 72 148, 80 134 Z"
                fill={`url(#${uid}-tux)`}
                stroke="#09090B"
                strokeWidth="1.8"
              />
              {/* Beyaz manşet */}
              <path d="M84 180 L94 174 L98 183 L88 189 Z" fill="#F8FAFC" />
            </g>
            <g data-part="arm-right">
              <path
                d="M150 122 C168 142, 166 176, 136 188 L125 178 C146 168, 148 148, 140 134 Z"
                fill={`url(#${uid}-tux)`}
                stroke="#09090B"
                strokeWidth="1.8"
              />
              {/* Beyaz manşet */}
              <path d="M136 180 L126 174 L122 183 L132 189 Z" fill="#F8FAFC" />
            </g>

            {/* Önde kavuşmuş eller */}
            <ellipse cx="105" cy="184" rx="12" ry="8" fill="#5D3117" stroke="#241006" strokeWidth="1.5" />
            <ellipse cx="115" cy="185" rx="12" ry="8" fill="#6E3B1D" stroke="#241006" strokeWidth="1.5" />
          </g>

          {/* Kafa + Ciddi Garson İfadesi + Uzun Geriye Kıvrık Antenler */}
          <g data-part="head">
            <g data-part="antenna-left">
              <path
                d="M95 62 C82 32, 74 36, 70 72"
                stroke="#5A2F15"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g data-part="antenna-right">
              <path
                d="M125 62 C138 32, 146 36, 150 72"
                stroke="#5A2F15"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Pronotum */}
            <path
              d="M70 94 C76 58, 144 58, 150 94 C140 110, 80 110, 70 94 Z"
              fill="#5A2F15"
              stroke="#241006"
              strokeWidth="1.8"
            />

            {/* Ana Kafa */}
            <ellipse
              cx="110"
              cy="91"
              rx="36"
              ry="32"
              fill={`url(#${uid}-head)`}
              stroke="#241006"
              strokeWidth="1.8"
            />

            {/* Ciddi Yarı Kapalı Gözler */}
            <ellipse cx="92" cy="87" rx="14" ry="12.5" fill="#F1EFEA" stroke="#241006" strokeWidth="1.6" />
            <ellipse cx="128" cy="87" rx="14" ry="12.5" fill="#F1EFEA" stroke="#241006" strokeWidth="1.6" />
            <g data-part="pupils">
              <circle cx="93" cy="89" r="5.6" fill="#1F1108" />
              <circle cx="91" cy="87" r="2" fill="#FFFFFF" />
              <circle cx="127" cy="89" r="5.6" fill="#1F1108" />
              <circle cx="125" cy="87" r="2" fill="#FFFFFF" />
            </g>
            <path d="M77 85 C83 73, 102 73, 107 85 C98 83, 85 83, 77 85 Z" fill="#6E3C1D" stroke="#241006" strokeWidth="1.5" />
            <path d="M113 85 C118 73, 137 73, 143 85 C135 83, 122 83, 113 85 Z" fill="#6E3C1D" stroke="#241006" strokeWidth="1.5" />

            {/* Göz kırpma */}
            <g data-part="eyelids">
              <ellipse cx="92" cy="87" rx="14.5" ry="13" fill="#5E3217" />
              <ellipse cx="128" cy="87" rx="14.5" ry="13" fill="#5E3217" />
            </g>

            {/* Ciddi Ağız + Duyargalar */}
            <path d="M96 109 Q110 103 124 109" stroke="#241006" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M98 112 L94 126 M122 112 L126 126" stroke="#532A12" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </>
      )}
    </CockroachBase>
  );
}
