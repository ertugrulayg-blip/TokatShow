# Tokat Şov

TikTok LIVE için etkileşimli yayın katmanı: izleyiciler takip, paylaşım, beğeni ve hediyeyle karaktere tokat atar; K.O. olunca sohbetten anketle yeni karakter seçilir.

## Kullanım
1. [TikFinity](https://tikfinity.zerody.one/) uygulamasını açıp TikTok hesabını bağla.
2. TikTok LIVE Studio / OBS'e tarayıcı (Link) kaynağı ekle, 1080×1920:
   `https://ertugrulayg-blip.github.io/TokatShow/`
3. Sol altta "● TikFinity bağlı" görünmeli.

## Ayarlar (adres sonuna)
`?hp=100&tavan=25&takip=20&paylas=10&begeni=50&secim=oto|anket&anket=30&bg=stage|green|transparent&test=1`

**Telefon kumandası:** yayın linkine `&kumanda=GIZLIKOD` ekle, telefonda `kumanda.html?kod=GIZLIKOD` aç (komutlar ntfy.sh üzerinden gider; kodu kimseyle paylaşma). Karakter değiştir/sıraya al/çıkar, can, efekt sesleri, yazılanı sesli okutma.

Test: `T` paneli açar; F takip, S paylaş, 1–4 hediye, L beğeni, P anket.

## Video modu (takipçi videosu)
`https://ertugrulayg-blip.github.io/TokatShow/?video=1` — karakter seç, takipçi adlarını yapıştır, Başlat. Her takipçi sırayla tokat atar, sonunda K.O. ve "1000 takipçide canlı: sen vur" kartı; video sesli MP4 olarak iner.

## Sesler
`ses/` klasöründeki karakter sesleri ve efektler ElevenLabs ile `tools/ses-uret.js` üzerinden üretildi.

## Balon Savaşı (yardım mı sabotaj mı?)
`https://ertugrulayg-blip.github.io/TokatShow/balon.html`. İzleyiciler sohbete **1** yazıp YARDIM, **2** yazıp SABOTAJ ekibine girer. Ekibe girdikten sonra her mesaj, beğeni, takip ve hediye kendi tarafına güç verir. Yardımcılar balonu zirveye (1000 m) çıkarmaya, sabotajcılar samanlığa düşürmeye çalışır. Süre bitince balon yarının üstündeyse YARDIM kazanır. Takım seçmeden beğeni ya da hediye atan, kalabalığı az olan ekibe girer.
Hediyeler: 10+ jeton kum torbası / kuş sürüsü, 100+ Süper Brülör / Fırtına, 1000+ Jet Motoru / Kasırga. Köşeye sıkışan ekibin gücü 1,5 katına çıkar.
Ayarlar: `?sure=180&lobi=12&ozet=9&guc=1&bg=gok|green|transparent&kamera=sag|sol|yok&test=1`. Az izleyicide `guc=2` ile turlar hızlanır. Test için `T` paneli açar, `N` yeni tur başlatır.
