# Tasarım Sistemi — Sıcak Kağıt & Koyu Editör

## 1. Renk Paleti (Sınıf Projeksiyonu İçin Hafif Kontrastlı)
| Rol | Hex Kodu | Kullanım Alanı |
| :--- | :--- | :--- |
| **Genel Zemin** | `#F4F2ED` | Ana sunum arka planı (parlamayı önleyen sıcak kırık beyaz) |
| **Sol Sahne Zemini** | `#E7E5E0` | %55 animasyon sahnesi çerçevesi ve zemin tonu |
| **Sağ Kod Editörü** | `#1E2430` | %45 kod paneli arka planı (yüksek okunabilirlikli koyu arduvaz) |
| **Aktif Kod Vurgusu** | `#F59E0B` | Vurgulanan kod satırının sol kenar çizgisi + `rgba(245, 158, 11, 0.16)` arka planı |
| **Pasif Kod Satırları** | `opacity: 0.42` | Aktif olmayan satırların yumuşakça geriye çekilmesi |
| **Deadlock / Hata** | `#E11D48` | `DEADLOCK #6!` alarm rozeti, `BLOCKED` etiketleri ve taşma uyarısı |
| **Başarı / Sinyal** | `#10B981` | Aktif sinyal okları (`signal()`), açık zil ve başarılı uyanış |
| **Ana Metin (Açık Zemin)** | `#1C1917` | Başlıklar, gündem maddeleri, konuşmacı adı |
| **İpucu Kutusu Zemini** | `#283040` | Kod editörü altındaki kısa sunucu ipucu kartı |

## 2. Ekran Yerleşimi (%55 / %45 Kilitli)
- **Genel Oran:** `16:9` tam ekran ölçekleme.
- **Sol Panel (`w-[55%]`):** Tam dolu (`object-cover` hissiyatıyla kenardan kenara sahne), yuvarlatılmış modern köşeler (`rounded-2xl`), taşma gizli (`overflow-hidden`).
- **Sağ Panel (`w-[45%]`):**
  - Slayt 4–9: Üstte tam fonksiyon bloğunu gösteren koyu `CodePanel`, altta 1–2 satırlık kısa `PresenterHint` kutusu.
  - Slayt 2–3: Temiz kavram kartları (OS Analojisi ve 3 Versiyon kartları).
  - Slayt 0 (Kapak), Slayt 1 (Gündem) ve Slayt 10 (Kapanış): Özel tam genişlik veya dengeli görsel+metin düzeni.
- **Üst Orta Semafor Çubuğu (`SemaphoreTopBar`):** Sayfanın üst-ortasında yüzen hap (pill) bar. **Yalnızca Slayt 4–9'da görünür.** Değer değiştiğinde Framer Motion ile kısa vurgu (pulse) animasyonu yapar.
- **Sol Alt Konuşmacı Rozeti (`SpeakerBadge`):** Ekranın en sol alt köşesinde, küçük, sade ve dikkat dağıtmayan tek satırlık isim rozeti (ör. `Mahmut`).

## 3. Tipografi (Arka Sıradan Okunabilirlik)
- **Başlıklar:** `Plus Jakarta Sans` veya `Inter` (Bold, min `28px–44px`).
- **Kod Bloğu:** `JetBrains Mono` (min `18px–20px`, satır yüksekliği `1.65`).
- **Semafor Rozetleri:** `JetBrains Mono` (SemiBold, `15px–16px`).

## 4. 7 Hamam Böcekli Kostüm Kadrosu (Parçalı 2.5B Vektör SVG)
Her karakter `CockroachBase` üzerinde ayrı `<g>` katmanlarından (gövde, kanat kabuğu, kafa, gözler, sağ/sol anten, sağ/sol kol, kostüm, aksesuar) oluşur:

1. **Tütün Abi (Tobacco Smoker):** Kambur duruşlu kahverengi hamam böceği, yorgun ağır göz kapakları, eski koyu kahve **deri ceket**, elinde **kuru tütün yaprağı**.
2. **Kağıt Kardeş (Paper Smoker):** İnce, karamel-kahve hamam böceği, iri tedirgin gözler, yuvarlak tel **gözlük**, beyaz gömlek üstü **krem örgü süveter**, elinde **beyaz sarma kağıdı destesi**.
3. **Kibrit Reis (Matches Smoker):** Koyu espresso-kahve, özgüvenli sırıtışlı hamam böceği, eğik **siyah örgü bere**, açık **zeytin yeşili bomber ceket**, elinde **kırmızı uçlu kibrit çöpü**.
4. **OS Garson (Agent A, B, C):** Uzun, dimdik maun-kahve hamam böceği, ciddi ifade, **siyah smokin + papyon + beyaz gömlek + pirinç yaka rozeti**. (Slayt 4 ve 8'de 3 adet özdeş A/B/C kopyası olarak sahnede yer alır.)
5. **Hamamcan Tek (Pusher A — Tütün Gözcüsü):** Uzun bacaklı, iri parlak beyaz gözlü, karizmatik hamam böceği, **pembe tüvit blazer ceket** (beyaz manşetli) + **parlak kırmızı rugan ayakkabı**.
6. **Pusher B (Kağıt Gözcüsü):** Aynı aileden titiz koordinatör hamam böceği, **kobalt mavisi blazer ceket** (beyaz mendilli) + **parlak beyaz rugan ayakkabı**.
7. **Pusher C (Kibrit Gözcüsü):** Aynı aileden dik omuzlu koordinatör hamam böceği, **hardal sarısı tüvit blazer ceket** + **parlak siyah rugan ayakkabı**.