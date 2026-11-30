import { CockroachBase, type CockroachCharacterProps } from './CockroachBase';

/**
 * Kibrit Reis (Matches Smoker)
 * Referans: public/assets/reference/kibrit-reis.jpg
 * Koyu espresso-kahve, özgüvenli sırıtış, eğik siyah örgü bere,
 * zeytin yeşili bomber ceket, elinde kırmızı uçlu kibrit çöpü.
 */
export function KibritReis(props: CockroachCharacterProps) {
  return (
    <CockroachBase ariaLabel="Kibrit Reis — Matches Smoker" personality="kibrit" {...props}>
      {({ uid }) => (
        <>
          <defs>
            <radialGradient id={`${uid}-head`} cx="45%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#7C4A2C" />
              <stop offset="55%" stopColor="#4F2914" />
              <stop offset="100%" stopColor="#2A1207" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5D3219" />
              <stop offset="100%" stopColor="#261106" />
            </linearGradient>
            <linearGradient id={`${uid}-bomber`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667048" />
              <stop offset="55%" stopColor="#4A5232" />
              <stop offset="100%" stopColor="#2F351E" />
            </linearGradient>
            <linearGradient id={`${uid}-beanie`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38383E" />
              <stop offset="100%" stopColor="#141418" />
            </linearGradient>
          </defs>

          {/* Zemin gölgesi */}
          <ellipse cx="110" cy="279" rx="50" ry="9.5" fill="#1C1917" opacity="0.16" />

          {/* Arka Kanat Kabuğu */}
          <g data-part="wings">
            <path
              d="M68 112 C48 142, 48 202, 68 234 C84 246, 136 246, 152 234 C172 202, 172 142, 152 112 Z"
              fill={`url(#${uid}-wing)`}
              stroke="#1E0D05"
              strokeWidth="2"
            />
            <path
              d="M78 214 C82 238, 100 247, 110 248 C120 247, 138 238, 142 214 Z"
              fill="#462411"
              stroke="#1F0D05"
              strokeWidth="1.5"
            />
            <path d="M84 224 Q110 230 136 224" stroke="#281207" strokeWidth="1.5" />
            <path d="M90 235 Q110 241 130 235" stroke="#281207" strokeWidth="1.5" />
          </g>

          {/* Bacaklar */}
          <g data-part="legs" strokeLinecap="round">
            <path d="M85 220 L73 246 L79 274" stroke="#4D2814" strokeWidth="8" fill="none" />
            <path d="M79 274 L65 278 M79 274 L78 280 M79 274 L88 278" stroke="#2B1408" strokeWidth="2.6" />
            <path d="M74 254 L69 256 M76 263 L71 266" stroke="#2B1408" strokeWidth="1.3" />

            <path d="M135 220 L147 246 L141 274" stroke="#4D2814" strokeWidth="8" fill="none" />
            <path d="M141 274 L155 278 M141 274 L142 280 M141 274 L132 278" stroke="#2B1408" strokeWidth="2.6" />
            <path d="M146 254 L151 256 M144 263 L149 266" stroke="#2B1408" strokeWidth="1.3" />
          </g>

          {/* Gövde + Zeytin Yeşili Bomber Ceket */}
          <g data-part="torso">
            {/* Ortadaki koyu kahve göğüs plakaları */}
            <path d="M91 136 L129 136 L126 216 L94 216 Z" fill="#5A3119" stroke="#2A1308" strokeWidth="1.5" />
            <path d="M93 158 Q110 165 127 158" stroke="#2B1408" strokeWidth="2" />
            <path d="M94 180 Q110 187 126 180" stroke="#2B1408" strokeWidth="2" />
            <path d="M95 200 Q110 206 125 200" stroke="#2B1408" strokeWidth="2" />
            <line x1="110" y1="140" x2="110" y2="212" stroke="#2B1408" strokeWidth="1.6" opacity="0.7" />

            {/* Zeytin Yeşili Bomber Ceket Sol & Sağ */}
            <path
              d="M72 130 C59 138, 58 182, 66 212 C76 217, 90 217, 97 214 L96 138 Z"
              fill={`url(#${uid}-bomber)`}
              stroke="#242917"
              strokeWidth="2"
            />
            <path
              d="M148 130 C161 138, 162 182, 154 212 C144 217, 130 217, 123 214 L124 138 Z"
              fill={`url(#${uid}-bomber)`}
              stroke="#242917"
              strokeWidth="2"
            />
            {/* Metal fermuar */}
            <line x1="96" y1="140" x2="96" y2="210" stroke="#A8A29E" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="124" y1="140" x2="124" y2="210" stroke="#A8A29E" strokeWidth="2" strokeDasharray="3 2" />
            {/* Alt ribana şerit */}
            <path d="M66 206 L96 209 M124 209 L154 206" stroke="#2A301B" strokeWidth="4" strokeLinecap="round" />

            {/* Sol Bomber Kol */}
            <g data-part="arm-left">
              <path
                d="M68 138 C50 152, 48 176, 68 184 L82 174 C69 167, 68 154, 78 146 Z"
                fill={`url(#${uid}-bomber)`}
                stroke="#242917"
                strokeWidth="2"
              />
              {/* Alt hamam böceği eli */}
              <path d="M63 182 L44 196 M63 182 L50 202" stroke="#4D2814" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="75" cy="178" rx="8.5" ry="6.5" fill="#5A311A" stroke="#241006" strokeWidth="1.5" />
            </g>

            {/* Sağ Bomber Kol */}
            <g data-part="arm-right">
              <path
                d="M152 138 C170 152, 170 178, 146 188 L134 178 C150 170, 150 154, 142 146 Z"
                fill={`url(#${uid}-bomber)`}
                stroke="#242917"
                strokeWidth="2"
              />
              <path d="M156 184 L173 197" stroke="#4D2814" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="138" cy="183" rx="8.5" ry="6.5" fill="#5A311A" stroke="#241006" strokeWidth="1.5" />
            </g>

            {/* Aksesuar: Kırmızı Uçlu Kibrit Çöpü */}
            <g data-part="prop">
              <line
                x1="60"
                y1="154"
                x2="148"
                y2="191"
                stroke="#E8CA94"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <line
                x1="60"
                y1="154"
                x2="148"
                y2="191"
                stroke="#B89458"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Kırmızı kükürt başı */}
              <ellipse
                cx="59"
                cy="153.5"
                rx="9"
                ry="6"
                transform="rotate(22 59 153.5)"
                fill="#DC2626"
                stroke="#7F1D1D"
                strokeWidth="1.5"
              />
              <ellipse
                cx="57"
                cy="151.5"
                rx="3.2"
                ry="1.6"
                transform="rotate(22 57 151.5)"
                fill="#FCA5A5"
                opacity="0.85"
              />
              {/* Kibrit ucu sıcak pırıltı (Özellik #5) */}
              <g data-part="match-spark" opacity="0">
                <circle cx="53" cy="147" r="6" fill="#FDE047" opacity="0.55" />
                <path
                  d="M53 138 L54.6 145.4 L62 147 L54.6 148.6 L53 156 L51.4 148.6 L44 147 L51.4 145.4 Z"
                  fill="#FEF08A"
                />
              </g>
              {/* Tutuş parmakları */}
              <ellipse cx="135" cy="185" rx="6" ry="4.5" fill="#5A311A" stroke="#241006" strokeWidth="1.3" />
            </g>
          </g>

          {/* Kafa + Eğik Siyah Bere + Özgüvenli Sırıtış */}
          <g data-part="head">
            {/* Kırık/Eğik Antenler (bereden çıkan) */}
            <g data-part="antenna-left">
              <path
                d="M90 66 L74 44 L44 64"
                stroke="#5A3119"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
            <g data-part="antenna-right">
              <path
                d="M126 64 L138 38 L174 56"
                stroke="#5A3119"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>

            {/* Ana Kafa */}
            <ellipse
              cx="110"
              cy="108"
              rx="38"
              ry="33"
              fill={`url(#${uid}-head)`}
              stroke="#241006"
              strokeWidth="2"
            />

            {/* Eğik Siyah Örgü Bere */}
            <g transform="rotate(-6 110 80)">
              <path
                d="M73 86 C75 56, 145 56, 147 86 Z"
                fill={`url(#${uid}-beanie)`}
                stroke="#09090B"
                strokeWidth="1.8"
              />
              {/* Bere kıvrık manşeti */}
              <path
                d="M70 84 Q110 76 150 84 L148 96 Q110 88 72 96 Z"
                fill="#222227"
                stroke="#09090B"
                strokeWidth="1.8"
              />
              {/* Örgü dikey çizgileri */}
              <path
                d="M84 82 L84 93 M97 80 L97 91 M110 79 L110 90 M123 80 L123 91 M136 82 L136 93"
                stroke="#3F3F46"
                strokeWidth="1.4"
              />
            </g>

            {/* Özgüvenli Yarı Kapalı Gözler */}
            <ellipse cx="91" cy="107" rx="14.5" ry="12" fill="#F1EFEA" stroke="#241006" strokeWidth="1.8" />
            <ellipse cx="129" cy="107" rx="14.5" ry="12" fill="#F1EFEA" stroke="#241006" strokeWidth="1.8" />
            <g data-part="pupils">
              <circle cx="94" cy="108" r="5.8" fill="#1E1008" />
              <circle cx="92" cy="106" r="2" fill="#FFFFFF" />
              <circle cx="126" cy="108" r="5.8" fill="#1E1008" />
              <circle cx="124" cy="106" r="2" fill="#FFFFFF" />
            </g>
            <path d="M76 104 C82 93, 102 93, 106 105 C98 103, 84 103, 76 104 Z" fill="#5D331A" stroke="#241006" strokeWidth="1.5" />
            <path d="M114 105 C118 93, 138 93, 144 104 C136 103, 122 103, 114 105 Z" fill="#5D331A" stroke="#241006" strokeWidth="1.5" />

            {/* Göz kırpma katmanı */}
            <g data-part="eyelids">
              <ellipse cx="91" cy="107" rx="15" ry="12.5" fill="#4F2914" />
              <ellipse cx="129" cy="107" rx="15" ry="12.5" fill="#4F2914" />
            </g>

            {/* Özgüvenli Sırıtış */}
            <path
              d="M95 124 Q110 135 126 123"
              stroke="#241006"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path d="M98 130 L95 139 M122 130 L125 139" stroke="#4F2914" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </>
      )}
    </CockroachBase>
  );
}
