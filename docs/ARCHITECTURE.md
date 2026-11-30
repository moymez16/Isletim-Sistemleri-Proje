# Mimari Tasarım — Spectacle + GSAP + Framer Motion

## 1. Klasör Yapısı
```text
cigarette-smokers-presentation/
├── .agent/
│   └── rules/
│       └── project-rules.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── SLIDES_DATA.md
│   └── PHASES.md
├── public/
│   └── assets/
│       └── reference/          # Kullanıcının yükleyeceği 7 hamam böceği referans görseli
│           ├── tutun-abi.png
│           ├── kagit-kardes.png
│           ├── kibrit-reis.png
│           ├── os-garson.png
│           ├── hamamcan-tek.png
│           ├── pusher-b.png
│           └── pusher-c.png
├── src/
│   ├── config/
│   │   └── speakers.ts         # Kolayca değiştirilebilir konuşmacı-slayt eşleşmesi
│   ├── data/
│   │   └── slides.ts           # 11 slaytın tüm adımları, kitap kodları ve semafor durumları
│   ├── engine/
│   │   ├── usePresentationStep.ts  # İleri / birebir geri sarma / R ile tekrar oynatma motoru
│   │   └── soundEngine.ts          # Web Audio API hafif SFX sentezleyici (M ile aç/kapa)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SplitSlideLayout.tsx # %55 Sol Sahne / %45 Sağ Kod veya Kart yerleşimi
│   │   │   ├── SemaphoreTopBar.tsx  # Üst-orta canlı semafor çubuğu (Sadece Slayt 4–9)
│   │   │   └── SpeakerBadge.tsx     # En sol altta sade konuşmacı adı
│   │   ├── code/
│   │   │   ├── CodePanel.tsx        # Shiki tabanlı kod editörü + satır vurgulama
│   │   │   └── PresenterHint.tsx    # Kod altındaki kısa, öz sunucu ipucu kutusu
│   │   ├── characters/              # 7 parçalı 2.5B vektör SVG hamam böceği bileşeni
│   │   │   ├── CockroachBase.tsx    # Ortak idle animasyonu (nefes alma, anten kıpırdatma)
│   │   │   ├── TutunAbi.tsx
│   │   │   ├── KagitKardes.tsx
│   │   │   ├── KibritReis.tsx
│   │   │   ├── OsGarson.tsx
│   │   │   ├── HamamcanTek.tsx
│   │   │   ├── PusherB.tsx
│   │   │   └── PusherC.tsx
│   │   └── scenes/                  # Her slaytın GSAP timeline kontrollü sahnesi
│   │       ├── Scene00Cover.tsx
│   │       ├── Scene01Agenda.tsx
│   │       ├── Scene02Analogy.tsx
│   │       ├── Scene03Versions.tsx
│   │       ├── Scene04Agents.tsx
│   │       ├── Scene05Deadlock.tsx
│   │       ├── Scene06PushersIntro.tsx
│   │       ├── Scene07PusherSolution.tsx
│   │       ├── Scene08GeneralizedChaos.tsx
│   │       ├── Scene09Scoreboard.tsx
│   │       └── Scene10Conclusion.tsx
│   ├── App.tsx                      # Spectacle <Deck> kök bileşeni
│   └── main.tsx
└── package.json
```

## 2. Spectacle Entegrasyonu ve Slayt Akışı
- Uygulama kökü `FormidableLabs/spectacle` içindeki `<Deck>` bileşeniyle sarılır.
- Spectacle'ın yerleşik kontrol okları, ilerleme çubuğu ve overview menüsü devre dışı bırakılır (`template={() => null}` veya özel `<GlobalOverlay />` kullanılır).
- Her slayt kendi içindeki alt adımları (`stepIndex`: `0, 1, 2...`) yöneten deterministik bir state machine'e bağlıdır.

## 3. Klavye Kontrol ve Birebir Geri Sarma Motoru
| Tuş | Davranış |
| :--- | :--- |
| `ArrowRight` / `Space` | Mevcut slaytta bir sonraki adıma geçer; slaytın son adımındaysa sonraki slayta geçer. |
| `ArrowLeft` | Mevcut slaytta bir önceki adıma döner (**GSAP timeline ve semafor değerleri birebir geri sarılır**); adım `0` ise önceki slaytın son adımına döner. |
| `R` / `r` | Mevcut adımın GSAP animasyonunu (`timeline.restart()`) sınıfa tekrar göstermek için baştan oynatır. |
| `F` / `f` | Tarayıcı tam ekran (`Fullscreen API`) aç/kapa. |
| `M` / `m` | Web Audio API ses efektlerini (SFX) aç/kapa (varsayılan: açık). |

- **GSAP + Idle Kuralı:** Her sahnede iki ayrı GSAP katmanı çalışır:
  1. `idleTimeline` (`repeat: -1, yoyo: true`): Karakterlerin hafif nefes alması, anten sallaması ve göz kırpması sürekli çalışır; tuşa basılmasını beklerken sahne asla donuk görünmez (Slayt 5 Deadlock donma adımı hariç — o adımda `idleTimeline.pause()` yapılır!).
  2. `stepTimeline`: Her `stepIndex` değişiminde ilgili hedef duruma yumuşakça (`0.6s - 1.1s`) ilerler veya geri sarar.

## 4. Kolay Değiştirilebilir Konuşmacı Yapılandırması (`src/config/speakers.ts`)
Konuşmacı isimleri ve hangi slaytları kimin sunacağı tek bir merkezi dosyadan yönetilir:
```ts
export type SpeakerName = 'Mahmut' | 'Mehmet Can' | 'Semih' | 'Mahmut • Mehmet Can • Semih';

export const SLIDE_SPEAKERS: Record<number, SpeakerName> = {
  0: 'Mahmut • Mehmet Can • Semih', // Kapak
  1: 'Mahmut',                      // Gündem
  2: 'Mahmut',                      // 4 Thread & OS Analojisi
  3: 'Mahmut',                      // 3 Versiyon
  4: 'Mehmet Can',                  // Agent A, B, C
  5: 'Mehmet Can',                  // Doğal Çözüm & Deadlock #6
  6: 'Mehmet Can',                  // Parnas'ın Fikri: Pushers
  7: 'Semih',                       // Pusher A + Mutex + Boolean
  8: 'Semih',                       // Generalized Smokers Kaos
  9: 'Semih',                       // Scoreboard Deseni
  10: 'Mahmut • Mehmet Can • Semih' // Kapanış
};
```

## 5. Web Audio API Ses Efektleri (`src/engine/soundEngine.ts`)
Harici ses dosyası olmadan şu 5 hafif efekt sentezlenir:
- `ding()`: Pirinç otel zili (Agent servisi, Smoker uyandırma).
- `lock()`: Metalik kilit tıkı (Mutex kilidi kapanma/açılma).
- `deadlock()`: Kısa dramatik düşük frekanslı donma tonu (Slayt 5 Adım 2).
- `pop()`: Ampul kısa devre patlaması (Slayt 8 Kaos).
- `flip()`: Mekanik skor tablosu kart çevirme tıkı (Slayt 9 Scoreboard).