import { CockroachBase, type CockroachCharacterProps } from './CockroachBase';

export interface PusherPalette {
  ariaLabel: string;
  blazerLight: string;
  blazerMid: string;
  blazerDark: string;
  blazerStroke: string;
  lapelFill: string;
  buttonFill: string;
  shoeLight: string;
  shoeDark: string;
  shoeStroke: string;
  shoeHighlight: string;
  hasPocketSquare?: boolean;
  tweedTexture?: boolean;
}

interface PusherSharedProps extends CockroachCharacterProps {
  palette: PusherPalette;
}

/**
 * 3 Pusher koordinatör hamam böceğinin (Hamamcan Tek, Pusher B, Pusher C)
 * ortak uzun bacaklı, iri beyaz gözlü, karizmatik gülümsemeli, blazer ceketli
 * ve rugan ayakkabılı 2.5B vektör SVG ailesi.
 */
export function PusherShared({ palette, ...props }: PusherSharedProps) {
  return (
    <CockroachBase ariaLabel={palette.ariaLabel} {...props}>
      {({ uid }) => (
        <>
          <defs>
            <radialGradient id={`${uid}-head`} cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#A97445" />
              <stop offset="55%" stopColor="#7A4C26" />
              <stop offset="100%" stopColor="#4A2A11" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6D3E1E" />
              <stop offset="100%" stopColor="#2A1408" />
            </linearGradient>
            <linearGradient id={`${uid}-blazer`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.blazerLight} />
              <stop offset="55%" stopColor={palette.blazerMid} />
              <stop offset="100%" stopColor={palette.blazerDark} />
            </linearGradient>
            <linearGradient id={`${uid}-shoe`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.shoeLight} />
              <stop offset="100%" stopColor={palette.shoeDark} />
            </linearGradient>
          </defs>

          {/* Zemin gölgesi */}
          <ellipse cx="110" cy="285" rx="46" ry="8.5" fill="#1C1917" opacity="0.16" />

          {/* Arka Parlak Kanat Kabuğu */}
          <g data-part="wings">
            <path
              d="M78 82 C62 114, 62 174, 78 206 C92 218, 128 218, 142 206 C158 174, 158 114, 142 82 Z"
              fill={`url(#${uid}-wing)`}
              stroke="#241107"
              strokeWidth="1.8"
            />
            <path
              d="M89 196 C93 214, 102 220, 110 221 C118 220, 127 214, 131 196 Z"
              fill="#62381A"
              stroke="#291408"
              strokeWidth="1.4"
            />
          </g>

          {/* Uzun İnce Bacaklar + Parlak Rugan Ayakkabılar */}
          <g data-part="legs">
            {/* Sol uzun bacak */}
            <path
              d="M91 206 L91 271"
              stroke="#734521"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <path
              d="M89 208 L89 268"
              stroke="#A36C3E"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.6"
            />
            {/* Diz eklemi */}
            <ellipse cx="91" cy="240" rx="5.5" ry="3.5" fill="#5D3518" />

            {/* Sağ uzun bacak */}
            <path
              d="M129 206 L129 271"
              stroke="#734521"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <path
              d="M127 208 L127 268"
              stroke="#A36C3E"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.6"
            />
            <ellipse cx="129" cy="240" rx="5.5" ry="3.5" fill="#5D3518" />

            {/* Sol Parlak Rugan Ayakkabı */}
            <path
              d="M84 267 L98 267 C100 274, 100 282, 95 284 L74 284 C68 284, 68 276, 76 273 Z"
              fill={`url(#${uid}-shoe)`}
              stroke={palette.shoeStroke}
              strokeWidth="1.6"
            />
            <path
              d="M77 276 Q84 274 91 276"
              stroke={palette.shoeHighlight}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* Sağ Parlak Rugan Ayakkabı */}
            <g data-part="shoe-right">
              <path
                d="M122 267 L136 267 L144 273 C152 276, 152 284, 146 284 L125 284 C120 282, 120 274, 122 267 Z"
                fill={`url(#${uid}-shoe)`}
                stroke={palette.shoeStroke}
                strokeWidth="1.6"
              />
              <path
                d="M129 276 Q136 274 143 276"
                stroke={palette.shoeHighlight}
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </g>
          </g>

          {/* Gövde + Blazer Ceket + Beyaz Manşetli Kollar */}
          <g data-part="torso">
            {/* Sol Blazer Kol */}
            <g data-part="arm-left">
              <path
                d="M78 104 L52 162 L63 168 L84 122 Z"
                fill={`url(#${uid}-blazer)`}
                stroke={palette.blazerStroke}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Beyaz gömlek manşeti */}
              <path d="M51 160 L62 166 L59 172 L48 166 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
              {/* İnce hamam böceği eli */}
              <path d="M53 169 L48 184 M53 169 L54 186 M53 169 L44 179" stroke="#5A3317" strokeWidth="2.8" strokeLinecap="round" />
            </g>

            {/* Sağ Blazer Kol */}
            <g data-part="arm-right">
              <path
                d="M142 104 L168 162 L157 168 L136 122 Z"
                fill={`url(#${uid}-blazer)`}
                stroke={palette.blazerStroke}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Beyaz gömlek manşeti */}
              <path d="M169 160 L158 166 L161 172 L172 166 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
              {/* İnce hamam böceği eli */}
              <path d="M167 169 L172 184 M167 169 L166 186 M167 169 L176 179" stroke="#5A3317" strokeWidth="2.8" strokeLinecap="round" />
            </g>

            {/* Blazer Gövdesi */}
            <path
              d="M78 102 C74 134, 72 174, 74 202 C92 207, 128 207, 146 202 C148 174, 146 134, 142 102 Z"
              fill={`url(#${uid}-blazer)`}
              stroke={palette.blazerStroke}
              strokeWidth="1.8"
            />

            {/* Tüvit doku çizgileri (Hamamcan Tek ve Pusher C için) */}
            {palette.tweedTexture ? (
              <path
                d="M84 138 L84 196 M96 146 L96 198 M124 146 L124 198 M136 138 L136 196"
                stroke="#FFFFFF"
                strokeWidth="1"
                strokeDasharray="2 4"
                opacity="0.22"
              />
            ) : null}

            {/* Açık V-Yaka içinde böcek göğüs plakası */}
            <path
              d="M93 98 L110 144 L127 98 Z"
              fill="#6C3F1E"
              stroke="#3B1F0D"
              strokeWidth="1.3"
            />
            <path d="M98 114 Q110 120 122 114 M102 127 Q110 132 118 127" stroke="#3B1F0D" strokeWidth="1.4" />

            {/* Blazer Yakaları (Notched Lapels) */}
            <path
              d="M86 100 L110 146 L94 138 L82 114 Z"
              fill={palette.lapelFill}
              stroke={palette.blazerStroke}
              strokeWidth="1.3"
            />
            <path
              d="M134 100 L110 146 L126 138 L138 114 Z"
              fill={palette.lapelFill}
              stroke={palette.blazerStroke}
              strokeWidth="1.3"
            />

            {/* Ceket ön çizgisi, düğmeler & cep kapakları */}
            <line x1="110" y1="146" x2="110" y2="203" stroke={palette.blazerStroke} strokeWidth="1.4" />
            <circle cx="105" cy="154" r="2.8" fill={palette.buttonFill} stroke={palette.blazerStroke} strokeWidth="1" />
            <circle cx="105" cy="171" r="2.8" fill={palette.buttonFill} stroke={palette.blazerStroke} strokeWidth="1" />
            <rect x="81" y="170" width="16" height="5" rx="1.5" fill={palette.lapelFill} stroke={palette.blazerStroke} strokeWidth="1.1" />
            <rect x="123" y="170" width="16" height="5" rx="1.5" fill={palette.lapelFill} stroke={palette.blazerStroke} strokeWidth="1.1" />

            {/* Beyaz Cep Mendili (Pusher B) */}
            {palette.hasPocketSquare ? (
              <g>
                <path d="M123 136 L132 127 L137 136 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.9" />
                <path
                  data-part="pocket-glint"
                  d="M132 122 L133 128 L139 129 L133 130 L132 136 L131 130 L125 129 L131 128 Z"
                  fill="#E0F2FE"
                  opacity="0"
                />
              </g>
            ) : null}
          </g>

          {/* Kafa + İri Parlak Beyaz Gözler + Gülümseme + Uzun V Antenler */}
          <g data-part="head">
            {/* Uzun V-Şekilli Antenler */}
            <g data-part="antenna-left">
              <path
                d="M101 58 L70 14"
                stroke="#7A4C26"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g data-part="antenna-right">
              <path
                d="M119 58 L150 14"
                stroke="#7A4C26"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Kafa */}
            <ellipse
              cx="110"
              cy="80"
              rx="25"
              ry="26"
              fill={`url(#${uid}-head)`}
              stroke="#3B1F0D"
              strokeWidth="1.8"
            />

            {/* İri Parlak Beyaz Dışa Çıkık Gözler (Pusher ailesi imzası) */}
            <circle cx="92" cy="74" r="13.5" fill="#FFFFFF" stroke="#3B1F0D" strokeWidth="1.6" />
            <circle cx="128" cy="74" r="13.5" fill="#FFFFFF" stroke="#3B1F0D" strokeWidth="1.6" />
            <g data-part="pupils">
              <circle cx="94" cy="74" r="6.2" fill="#1C120B" />
              <circle cx="91.5" cy="71" r="2.4" fill="#FFFFFF" />
              <circle cx="126" cy="74" r="6.2" fill="#1C120B" />
              <circle cx="123.5" cy="71" r="2.4" fill="#FFFFFF" />
            </g>

            {/* Göz kırpma */}
            <g data-part="eyelids">
              <circle cx="92" cy="74" r="14" fill="#7A4C26" />
              <circle cx="128" cy="74" r="14" fill="#7A4C26" />
            </g>

            {/* Karizmatik Dişli Gülümseme */}
            <path
              d="M97 92 Q110 100 123 92 Q110 96 97 92 Z"
              fill="#F8FAFC"
              stroke="#3B1F0D"
              strokeWidth="1.5"
            />
            {/* Duyarga bıyıkları */}
            <path d="M97 94 L92 108 M123 94 L128 108" stroke="#6E4220" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </>
      )}
    </CockroachBase>
  );
}
