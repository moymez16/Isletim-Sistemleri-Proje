# İşletim Sistemleri Projesi — 4.5 Cigarette Smokers Problem

*The Little Book of Semaphores* (Allen B. Downey, Bölüm 4.5, Sayfa 102–113) temel alınarak hazırlanmış, **Spectacle + React + TypeScript + Tailwind CSS + GSAP + Framer Motion + Shiki + Web Audio API** tabanlı interaktif sunum uygulaması.

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173/` adresini açın.

## Sunum Klavye Kısayolları

| Tuş | İşlev |
| :--- | :--- |
| **`Sağ Ok`** / **`Space`** | Sonraki adım / slayt (+ ses efekti) |
| **`Sol Ok`** | Önceki adım / slayt (birebir geri sarma) |
| **`R`** | Mevcut adımın GSAP animasyonunu ve ses efektini tekrar oynatır |
| **`M`** | Web Audio API ses efektlerini açar / kapatır |
| **`F`** | Tam ekran (`Fullscreen`) açar / kapatır |

## Konuşmacı Düzenleme
Slayt-konuşmacı eşleşmesi `src/config/speakers.ts` dosyasından tek yerden güncellenebilir.
