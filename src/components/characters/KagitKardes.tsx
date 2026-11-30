import { CockroachBase, type CockroachCharacterProps } from './CockroachBase';

/**
 * Kağıt Kardeş (Paper Smoker)
 * Referans: public/assets/reference/kagit-kardes.jpg
 * İnce karamel-kahve gövde, iri tedirgin gözler, yuvarlak tel gözlük,
 * beyaz gömlek üstü krem örgü süveter, elinde beyaz sarma kağıdı destesi.
 */
export function KagitKardes(props: CockroachCharacterProps) {
  return (
    <CockroachBase ariaLabel="Kağıt Kardeş — Paper Smoker" personality="kagit" {...props}>
      {({ uid }) => (
        <>
          <defs>
            <radialGradient id={`${uid}-head`} cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#DEB070" />
              <stop offset="55%" stopColor="#B88142" />
              <stop offset="100%" stopColor="#7C4E1F" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C99856" />
              <stop offset="55%" stopColor="#9D6C30" />
              <stop offset="100%" stopColor="#694218" />
            </linearGradient>
            <linearGradient id={`${uid}-vest`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EAE0CC" />
              <stop offset="100%" stopColor="#C7B79B" />
            </linearGradient>
          </defs>

          {/* Zemin gölgesi */}
          <ellipse cx="110" cy="279" rx="46" ry="9" fill="#1C1917" opacity="0.14" />

          {/* Arka Kanat Kabuğu */}
          <g data-part="wings">
            <path
              d="M72 98 C55 126, 56 196, 74 232 C88 244, 132 244, 146 232 C164 196, 165 126, 148 98 C134 86, 86 86, 72 98 Z"
              fill={`url(#${uid}-wing)`}
              stroke="#5A3714"
              strokeWidth="1.8"
            />
            <path
              d="M68 128 C63 156, 65 190, 74 218"
              stroke="#E7C284"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.5"
            />
            {/* Alt karın */}
            <path
              d="M84 214 C88 238, 102 245, 110 246 C118 245, 132 238, 136 214 Z"
              fill="#9B6A31"
              stroke="#5A3614"
              strokeWidth="1.5"
            />
            <path d="M89 224 Q110 230 131 224" stroke="#6E441A" strokeWidth="1.4" />
            <path d="M93 234 Q110 239 127 234" stroke="#6E441A" strokeWidth="1.4" />
          </g>

          {/* İnce Karamel Bacaklar */}
          <g data-part="legs" strokeLinecap="round">
            <path d="M88 216 L76 244 L82 274" stroke="#B68040" strokeWidth="7" fill="none" />
            <path d="M88 216 L76 244 L82 274" stroke="#DFB474" strokeWidth="2" fill="none" opacity="0.65" />
            <path d="M82 274 L69 278 M82 274 L81 280 M82 274 L90 278" stroke="#6E441B" strokeWidth="2.4" />
            <path d="M77 253 L72 255 M79 262 L74 264" stroke="#6E441B" strokeWidth="1.2" />

            <path d="M132 216 L144 244 L138 274" stroke="#B68040" strokeWidth="7" fill="none" />
            <path d="M132 216 L144 244 L138 274" stroke="#DFB474" strokeWidth="2" fill="none" opacity="0.65" />
            <path d="M138 274 L151 278 M138 274 L139 280 M138 274 L130 278" stroke="#6E441B" strokeWidth="2.4" />
            <path d="M143 253 L148 255 M141 262 L146 264" stroke="#6E441B" strokeWidth="1.2" />
          </g>

          {/* Gövde + Beyaz Gömlek + Krem Örgü Süveter */}
          <g data-part="torso">
            {/* Sol kısa kollu beyaz gömlek kolu */}
            <g data-part="arm-left">
              <path
                d="M72 134 C56 144, 52 164, 62 174 L78 168 L80 144 Z"
                fill="#F5F5F2"
                stroke="#A8A29E"
                strokeWidth="1.6"
              />
              <path d="M62 172 L86 177" stroke="#BA8444" strokeWidth="6.5" strokeLinecap="round" />
              <ellipse cx="89" cy="177" rx="6.5" ry="5" fill="#C48E4D" stroke="#6E451B" strokeWidth="1.3" />
            </g>

            {/* Sağ kısa kollu beyaz gömlek kolu */}
            <g data-part="arm-right">
              <path
                d="M148 134 C164 144, 168 164, 158 174 L142 168 L140 144 Z"
                fill="#F5F5F2"
                stroke="#A8A29E"
                strokeWidth="1.6"
              />
              <path d="M158 172 L134 177" stroke="#BA8444" strokeWidth="6.5" strokeLinecap="round" />
              <ellipse cx="131" cy="177" rx="6.5" ry="5" fill="#C48E4D" stroke="#6E451B" strokeWidth="1.3" />
            </g>

            {/* Krem Örgü Süveter */}
            <path
              d="M76 126 C70 148, 70 190, 77 210 C92 217, 128 217, 143 210 C150 190, 150 148, 144 126 Z"
              fill={`url(#${uid}-vest)`}
              stroke="#9C8B70"
              strokeWidth="1.8"
            />
            {/* Örgü dikey dokusu */}
            <path
              d="M86 140 L86 206 M96 148 L96 208 M106 154 L106 209 M114 154 L114 209 M124 148 L124 208 M134 140 L134 206"
              stroke="#B6A486"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              opacity="0.7"
            />
            {/* Alt lastik şeridi */}
            <path d="M77 201 Q110 208 143 201" stroke="#A69476" strokeWidth="2.5" />

            {/* Beyaz Gömlek V-Yakası */}
            <path
              d="M84 122 L110 154 L136 122 Z"
              fill="#FAF9F6"
              stroke="#BDB7AC"
              strokeWidth="1.5"
            />
            <path d="M84 122 L101 138 L110 132 L119 138 L136 122" stroke="#D6D3CD" strokeWidth="1.6" fill="#FFFFFF" />

            {/* Aksesuar: Beyaz Sarma Kağıdı Destesi */}
            <g data-part="prop">
              {/* Katman gölgesi */}
              <rect x="93" y="156" width="34" height="44" rx="3" fill="#CBD5E1" />
              <rect x="91" y="153" width="34" height="44" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
              {/* Kağıt yaprak çizgileri */}
              <line x1="93" y1="158" x2="123" y2="158" stroke="#CBD5E1" strokeWidth="1.2" />
              <line x1="93" y1="162" x2="123" y2="162" stroke="#E2E8F0" strokeWidth="1" />
              {/* Kağıdı tutan parmaklar */}
              <ellipse cx="90" cy="176" rx="5.5" ry="4" fill="#C48E4D" stroke="#6E451B" strokeWidth="1.2" />
              <ellipse cx="130" cy="176" rx="5.5" ry="4" fill="#C48E4D" stroke="#6E451B" strokeWidth="1.2" />
            </g>
          </g>

          {/* Kafa + Tel Gözlük + Tedirgin İri Gözler */}
          <g data-part="head">
            {/* Sol Anten */}
            <g data-part="antenna-left">
              <path
                d="M97 72 C88 46, 68 34, 46 38"
                stroke="#A57034"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            {/* Sağ Anten */}
            <g data-part="antenna-right">
              <path
                d="M123 72 C132 46, 152 34, 174 38"
                stroke="#A57034"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Pronotum */}
            <path
              d="M72 104 C78 68, 142 68, 148 104 C138 118, 82 118, 72 104 Z"
              fill="#C79450"
              stroke="#6B4318"
              strokeWidth="1.8"
            />

            {/* Ana Kafa */}
            <ellipse
              cx="110"
              cy="101"
              rx="34"
              ry="31"
              fill={`url(#${uid}-head)`}
              stroke="#6B4318"
              strokeWidth="1.8"
            />
            <circle cx="104" cy="79" r="1.4" fill="#6E4318" opacity="0.5" />
            <circle cx="116" cy="77" r="1.6" fill="#6E4318" opacity="0.45" />

            {/* İri Tedirgin Gözler */}
            <circle cx="92" cy="96" r="14.5" fill="#FFFFFF" stroke="#5A3714" strokeWidth="1.5" />
            <circle cx="128" cy="96" r="14.5" fill="#FFFFFF" stroke="#5A3714" strokeWidth="1.5" />
            <g data-part="pupils">
              <circle cx="94" cy="97" r="7.2" fill="#23170F" />
              <circle cx="91" cy="93.5" r="2.6" fill="#FFFFFF" />
              <circle cx="126" cy="97" r="7.2" fill="#23170F" />
              <circle cx="123" cy="93.5" r="2.6" fill="#FFFFFF" />
            </g>

            {/* Göz kırpma katmanı */}
            <g data-part="eyelids">
              <circle cx="92" cy="96" r="15" fill="#B88142" />
              <circle cx="128" cy="96" r="15" fill="#B88142" />
            </g>

            {/* Yuvarlak Tel Gözlük */}
            <g stroke="#94A3B8" strokeWidth="2.4" fill="rgba(255,255,255,0.12)">
              <circle cx="92" cy="96" r="16.5" />
              <circle cx="128" cy="96" r="16.5" />
              <path d="M108.5 96 Q110 92 111.5 96" fill="none" />
              <line x1="72" y1="95" x2="75.5" y2="95" />
              <line x1="144.5" y1="95" x2="148" y2="95" />
              {/* Cam parlaması */}
              <g data-part="glasses-glint">
                <path d="M84 86 L92 84" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.85" />
                <path d="M120 86 L128 84" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.85" />
              </g>
            </g>

            {/* Tedirgin Ağız + Duyargalar */}
            <path d="M98 119 Q110 114 122 119" stroke="#5A3514" strokeWidth="2" strokeLinecap="round" />
            <path d="M100 122 L97 134 M120 122 L123 134" stroke="#9B6830" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </>
      )}
    </CockroachBase>
  );
}
