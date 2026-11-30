# Proje Kuralları — 4.5 Cigarette Smokers Problem İnteraktif Sunumu

Bu dosya, Antigravity ajanının tüm geliştirme süreci boyunca **istisnasız** uymak zorunda olduğu çekirdek kuralları tanımlar.

## 1. Teknoloji Yığını (Kilitli)
- **Sunum Çerçevesi:** `spectacle` (`FormidableLabs/spectacle` — npm üzerinden kurulur).
- **Çekirdek:** `Vite` + `React 18+` + `TypeScript` (strict mode).
- **Stil:** `Tailwind CSS`.
- **Animasyon Motoru:** `gsap` (`greensock/GSAP`) + `framer-motion` (`motiondivision/motion`).
- **Kod Vurgulama:** `shiki` (Python sözdizimi renklendirmesi + satır bazlı highlight/dimming).
- **Ses Efektleri:** Harici `.mp3`/`.wav` dosyası YASAKTIR. Tüm hafif efektler tarayıcı içi **Web Audio API** ile sentezlenir.

## 2. Kesin "Asla Yapma" Kuralları
1. **KİTAP KODU KİLİDİ (EN KRİTİK KURAL):** Kod gösterilen slaytlarda (Slayt 4–9) *The Little Book of Semaphores* (Allen B. Downey, Bölüm 4.5, Sayfa 102–113) kitabında yer alan birebir kod blokları haricinde **ASLA** uydurma, ekleme, `while True:` sarmalama, `def ...():` ekleme veya C/Java çevirisi kod gösterilmeyecektir. Tüm kodlar yalnızca `docs/SLIDES_DATA.md` içindeki kilitli bloklardan alınır.
2. **VİDEO DOSYASI YOKTUR:** Projede `.mp4`, `.webm` veya `<video>` etiketi kullanılmayacaktır. Sol %55 alan tamamen parçalı 2.5B vektör `<svg>` + GSAP + Framer Motion ile canlandırılır.
3. **SLAYT MENÜSÜ YOKTUR:** Spectacle'ın yerleşik genel bakış (overview) menüsü, slayt listesi veya alt kontrol okları kapatılacaktır.
4. **SUNUCU NOTLARI PANELİ YOKTUR:** Presenter View, ikinci pencere veya `N` tuşuyla açılan not çekmecesi eklenmeyecektir.
5. **ÜST SEMAFOR ÇUBUĞU KISITI:** Üst-ortadaki canlı semafor/değişken çubuğu **yalnızca Slayt 4–9** (kod anlatılan slaytlar) arasında görünür. Kapak, Gündem, Slayt 2, Slayt 3 ve Slayt 10'da kesinlikle gizlidir.
6. **ANATOMİ & KARAKTER KİLİDİ:** Tüm 7 karakter hamam böceğidir (karınca, güve, ateş böceği veya uğur böceği çizmek yasaktır). Kostüm ve aksesuarlar `docs/DESIGN_SYSTEM.md` ile %100 uyumlu olur.

## 3. 6 Fazlı Geliştirme ve Zorunlu Kontrol Kapısı
- Proje `docs/PHASES.md` dosyasında tanımlanan **6 ayrı alt fazda** geliştirilir.
- Antigravity her fazı tamamladığında **otomatik olarak bir sonraki faza GEÇEMEZ**.
- Her faz sonunda:
  1. `npm run dev` ile uygulamanın hatasız derlendiği doğrulanır.
  2. Kullanıcıya tarayıcıda (`http://localhost:5173`) neleri test edip görebileceğini özetleyen kısa bir **Faz Kontrol Raporu** sunulur.
  3. Kullanıcının **"Onaylıyorum, Faz X'e geç"** onayı beklenir.

## 4. Referans Görsel Kuralı
- Kullanıcı, 7 hamam böceği karakterinin referans görsellerini `public/assets/reference/` klasörüne kendisi yükleyecektir.
- Faz 3'te SVG karakter bileşenleri oluşturulurken bu klasördeki görseller renk, oran, yüz ifadesi ve kostüm açısından birebir referans alınır; ancak çalışma zamanında ekrana statik resim basılmaz, parçalı animasyonlu React `<svg>` bileşenleri render edilir.