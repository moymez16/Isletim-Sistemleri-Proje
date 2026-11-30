import { CockroachBase, type CockroachCharacterProps } from './CockroachBase';

/**
 * Tütün Abi (Tobacco Smoker)
 * Referans: public/assets/reference/tutun-abi.jpg
 * Kambur duruş, yorgun ağır göz kapakları, eski koyu kahve deri ceket, elinde kuru tütün yaprağı.
 */
export function TutunAbi(props: CockroachCharacterProps) {
  return (
    <CockroachBase ariaLabel="Tütün Abi — Tobacco Smoker" personality="tutun" {...props}>
      {({ uid }) => (
        <>
          <defs>
            <radialGradient id={`${uid}-head`} cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#9C6438" />
              <stop offset="55%" stopColor="#6E4020" />
              <stop offset="100%" stopColor="#42230E" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7A4824" />
              <stop offset="55%" stopColor="#4E2A12" />
              <stop offset="100%" stopColor="#2E1608" />
            </linearGradient>
            <linearGradient id={`${uid}-leather`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#47382E" />
              <stop offset="50%" stopColor="#2D231D" />
              <stop offset="100%" stopColor="#191310" />
            </linearGradient>
            <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C89852" />
              <stop offset="50%" stopColor="#9A6A30" />
              <stop offset="100%" stopColor="#634018" />
            </linearGradient>
          </defs>

          {/* Zemin gölgesi */}
          <ellipse cx="110" cy="279" rx="54" ry="10" fill="#1C1917" opacity="0.16" />

          {/* Arka Kanat Kabuğu (Elytra) */}
          <g data-part="wings">
            <path
              d="M66 95 C44 128, 43 195, 65 232 C82 246, 138 246, 155 232 C177 195, 176 128, 154 95 C140 80, 80 80, 66 95 Z"
              fill={`url(#${uid}-wing)`}
              stroke="#2A1408"
              strokeWidth="2"
            />
            {/* Kanat parlama şeridi */}
            <path
              d="M60 125 C54 152, 55 190, 66 218"
              stroke="#A46B3C"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45"
            />
            {/* Alt karın ucu */}
            <path
              d="M78 214 C82 240, 100 248, 110 249 C120 248, 138 240, 142 214 Z"
              fill="#5A3318"
              stroke="#2C1609"
              strokeWidth="1.5"
            />
            <path d="M84 224 Q110 231 136 224" stroke="#3B1F0E" strokeWidth="1.5" />
            <path d="M89 235 Q110 241 131 235" stroke="#3B1F0E" strokeWidth="1.5" />
          </g>

          {/* Bacaklar (Dikenli hamam böceği bacakları) */}
          <g data-part="legs" stroke="#2D170A" strokeWidth="1.5" strokeLinecap="round">
            {/* Sol bacak */}
            <path d="M84 218 L70 244 L76 274" stroke="#5E3519" strokeWidth="8.5" fill="none" />
            <path d="M84 218 L70 244 L76 274" stroke="#8A542C" strokeWidth="2.5" fill="none" opacity="0.6" />
            <path d="M76 274 L62 278 M76 274 L75 280 M76 274 L84 278" stroke="#3D200E" strokeWidth="2.8" />
            {/* Dikenler sol */}
            <path d="M71 251 L65 253 M72 259 L67 262 M74 266 L69 269" stroke="#3B1E0D" strokeWidth="1.4" />

            {/* Sağ bacak */}
            <path d="M136 218 L150 244 L144 274" stroke="#5E3519" strokeWidth="8.5" fill="none" />
            <path d="M136 218 L150 244 L144 274" stroke="#8A542C" strokeWidth="2.5" fill="none" opacity="0.6" />
            <path d="M144 274 L158 278 M144 274 L145 280 M144 274 L136 278" stroke="#3D200E" strokeWidth="2.8" />
            {/* Dikenler sağ */}
            <path d="M149 251 L155 253 M148 259 L153 262 M146 266 L151 269" stroke="#3B1E0D" strokeWidth="1.4" />
          </g>

          {/* Gövde + Deri Ceket */}
          <g data-part="torso">
            {/* Açık göğüs kabuk segmentleri */}
            <path
              d="M90 124 L130 124 L126 216 L94 216 Z"
              fill="#6C3F1F"
              stroke="#3B1F0D"
              strokeWidth="1.5"
            />
            <path d="M93 152 Q110 158 127 152" stroke="#3B1F0D" strokeWidth="2" />
            <path d="M94 176 Q110 182 126 176" stroke="#3B1F0D" strokeWidth="2" />
            <path d="M95 198 Q110 204 125 198" stroke="#3B1F0D" strokeWidth="2" />
            <line x1="110" y1="128" x2="110" y2="212" stroke="#3B1F0D" strokeWidth="1.6" opacity="0.7" />

            {/* Koyu Kahve Deri Ceket Sol & Sağ Kanat */}
            <path
              d="M72 115 C60 122, 58 170, 64 212 C74 218, 92 218, 98 214 L96 130 Z"
              fill={`url(#${uid}-leather)`}
              stroke="#140F0C"
              strokeWidth="2"
            />
            <path
              d="M148 115 C160 122, 162 170, 156 212 C146 218, 128 218, 122 214 L124 130 Z"
              fill={`url(#${uid}-leather)`}
              stroke="#140F0C"
              strokeWidth="2"
            />
            {/* Deri ceket yaka kıvrımları */}
            <path
              d="M73 114 L96 132 L85 154 L67 136 Z"
              fill="#3B2E26"
              stroke="#18120F"
              strokeWidth="1.6"
            />
            <path
              d="M147 114 L124 132 L135 154 L153 136 Z"
              fill="#3B2E26"
              stroke="#18120F"
              strokeWidth="1.6"
            />
            {/* Fermuar & cep dikişi */}
            <line x1="96" y1="138" x2="96" y2="210" stroke="#786A5F" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="124" y1="138" x2="124" y2="210" stroke="#786A5F" strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M132 174 L148 172" stroke="#6E5F54" strokeWidth="1.8" strokeLinecap="round" />

            {/* Sol Kol */}
            <g data-part="arm-left">
              <path
                d="M66 126 C46 146, 46 176, 70 189 L84 180 C68 170, 66 150, 76 138 Z"
                fill={`url(#${uid}-leather)`}
                stroke="#140F0C"
                strokeWidth="2"
              />
              {/* El */}
              <ellipse cx="83" cy="186" rx="10" ry="7.5" fill="#6E3F1E" stroke="#2D1608" strokeWidth="1.6" />
            </g>

            {/* Sağ Kol */}
            <g data-part="arm-right">
              <path
                d="M154 126 C174 146, 174 176, 148 189 L136 180 C152 170, 154 150, 144 138 Z"
                fill={`url(#${uid}-leather)`}
                stroke="#140F0C"
                strokeWidth="2"
              />
              {/* El */}
              <ellipse cx="137" cy="184" rx="10" ry="7.5" fill="#6E3F1E" stroke="#2D1608" strokeWidth="1.6" />
            </g>

            {/* Aksesuar: Kuru Tütün Yaprağı */}
            <g data-part="prop">
              <path
                d="M74 198 C92 176, 128 164, 162 154 C158 174, 144 192, 122 199 C104 205, 84 206, 74 198 Z"
                fill={`url(#${uid}-leaf)`}
                stroke="#4A2E10"
                strokeWidth="1.8"
              />
              {/* Yaprak ana damarı ve kıvrımları */}
              <path d="M76 197 Q118 180 158 157" stroke="#5A3916" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M104 186 L114 172 M122 178 L134 166 M108 189 L122 194" stroke="#6E481D" strokeWidth="1.2" opacity="0.75" />
              {/* Parmakların yaprağı tutması */}
              <ellipse cx="87" cy="190" rx="5.5" ry="4" fill="#7D4924" stroke="#2E170A" strokeWidth="1.2" />
              <ellipse cx="133" cy="180" rx="5.5" ry="4" fill="#7D4924" stroke="#2E170A" strokeWidth="1.2" />
            </g>
          </g>

          {/* Kafa + Antenler + Yorgun Gözler */}
          <g data-part="head">
            {/* Sol Anten */}
            <g data-part="antenna-left">
              <path
                d="M93 66 C74 36, 44 42, 26 68"
                stroke="#6D3D1D"
                strokeWidth="3.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M93 66 C74 36, 44 42, 26 68"
                stroke="#A0673B"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
              />
            </g>

            {/* Sağ Anten */}
            <g data-part="antenna-right">
              <path
                d="M127 66 C146 36, 176 42, 194 68"
                stroke="#6D3D1D"
                strokeWidth="3.6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M127 66 C146 36, 176 42, 194 68"
                stroke="#A0673B"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
              />
            </g>

            {/* Pronotum (Kafa arkası kambur kalkanı) */}
            <path
              d="M66 98 C72 62, 148 62, 154 98 C144 114, 76 114, 66 98 Z"
              fill="#5D3316"
              stroke="#2C1508"
              strokeWidth="2"
            />

            {/* Ana Kafa */}
            <ellipse
              cx="110"
              cy="98"
              rx="39"
              ry="34"
              fill={`url(#${uid}-head)`}
              stroke="#2F1809"
              strokeWidth="2"
            />
            {/* Benekler */}
            <circle cx="98" cy="75" r="1.5" fill="#3B1E0D" opacity="0.55" />
            <circle cx="114" cy="72" r="1.8" fill="#3B1E0D" opacity="0.5" />
            <circle cx="123" cy="77" r="1.3" fill="#3B1E0D" opacity="0.55" />

            {/* Sol Göz (Yorgun ağır göz kapağı) */}
            <ellipse cx="91" cy="94" rx="15" ry="13.5" fill="#ECEAE2" stroke="#2D1609" strokeWidth="1.8" />
            <g data-part="pupils">
              <circle cx="92" cy="96" r="6" fill="#2A1A10" />
              <circle cx="90" cy="94" r="2" fill="#FFFFFF" />
              <circle cx="128" cy="96" r="6" fill="#2A1A10" />
              <circle cx="126" cy="94" r="2" fill="#FFFFFF" />
            </g>
            {/* Yorgun üst kapak */}
            <path
              d="M75 93 C80 79, 102 79, 107 93 C98 90, 84 90, 75 93 Z"
              fill="#7A4824"
              stroke="#2D1609"
              strokeWidth="1.6"
            />

            {/* Sağ Göz (Yorgun ağır göz kapağı) */}
            <ellipse cx="129" cy="94" rx="15" ry="13.5" fill="#ECEAE2" stroke="#2D1609" strokeWidth="1.8" />
            {/* Yorgun üst kapak */}
            <path
              d="M113 93 C118 79, 140 79, 145 93 C136 90, 122 90, 113 93 Z"
              fill="#7A4824"
              stroke="#2D1609"
              strokeWidth="1.6"
            />

            {/* Göz kırpma katmanı */}
            <g data-part="eyelids">
              <ellipse cx="91" cy="94" rx="15.5" ry="14" fill="#6E4020" />
              <ellipse cx="129" cy="94" rx="15.5" ry="14" fill="#6E4020" />
            </g>

            {/* Ağız (Yorgun aşağı kıvrık) ve Duyarga bıyıkları */}
            <path
              d="M95 117 Q110 109 125 117"
              stroke="#2F1709"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path d="M97 121 L93 135 M123 121 L127 135" stroke="#5A3317" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </>
      )}
    </CockroachBase>
  );
}
