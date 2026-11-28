# Nexora Studio

Next.js + TypeScript ile statik yazılım hizmetleri sitesi.

## Yerel geliştirme
Node.js 22 kurun. Terminalde proje klasörünü açın:

```sh
npm install
npm run dev
```

http://localhost:3000 adresini açın. `npm run format` kodu biçimlendirir, `npm run lint` denetler, `npm run build` statik çıktı oluşturur.

## GitHub Pages
Yeni public repository oluşturun. Bu klasörün içeriğini (gizli .github klasörü dahil) main dalına yükleyin. Settings > Pages > Source > GitHub Actions seçin. Actions sekmesinden Deploy GitHub Pages iş akışını çalıştırın. Yayın adresi başarılı çalışmanın sonunda görünür.

## Düzenleme
- lib/content.ts: marka, metinler, diller ve hizmetler
- app/page.tsx: sayfa düzeni, menü, tema
- app/globals.css: genel tasarım
- components/Sections.tsx: hizmetler, konsept projeler, süreç
- components/Scene.tsx: Three.js görseli
- components/QuoteBuilder.tsx: teklif oluşturucu

Projeler örnek konseptlerdir, gerçek müşteri referansı değildir. Teklif aracı yalnızca metin kopyalar; sunucuya veri göndermez. Gerçek iletişim kanalı eklenmemiştir. Dil ve tema seçimi sayfa yenilendiğinde sıfırlanır. İngilizce içerik aynı URL üzerinde istemci tarafında değiştirilir.

## v2 changes
- `lib/content.ts`: brand and bilingual core text. Replace the temporary brand with your chosen public display name.
- `lib/details.ts`: expanded service, concept and process copy.
- `components/InteractiveCard.tsx`: pointer-driven card lighting and tilt, with reduced-motion support.
- `components/Visual.tsx`: original CSS interface illustrations; not client screenshots.
- `components/Sections.tsx`: expanded services, projects, process and about sections.
- No new dependencies. Existing npm audit findings must still be reviewed before publication.
