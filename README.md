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
`https://ertugrulayg-blip.github.io/TokatShow/balon.html`. İzleyiciler sohbete **1** yazıp YARDIM, **2** yazıp SABOTAJ ekibine girer. Ekibe girdikten sonra her mesaj, beğeni, takip ve hediye kendi tarafına güç verir. Balonda Kaptan Rıza var. Yardımcılar onu samanlıktan evrenin derinliklerine kadar uçurmaya çalışır: köy, bulutlar, uçak irtifası, stratosfer, uzay istasyonu, Ay, Mars, Jüpiter, Satürn, bulutsu ve en sonda kara delik. Sabotajcılar ise balonu samanlığa düşürmeye çalışır. Kamera balonu takip eder.
Tur stratosferden başlar. Süre bitince balon YARI çizgisinin üstündeyse YARDIM kazanır. Takım seçmeden beğeni ya da hediye atan, kalabalığı az olan ekibe girer.
Sabotaj bölgeye göre değişir: alçakta kuşlar, uzayda göktaşları, derin uzayda UFO'lar. Uzaya çıkınca kaptan kask takar, sepetteki roketler çalışır.
Hediyeler: 10+ jeton kum torbası / sürü saldırısı, 100+ Süper Brülör, Roket Motoru / Fırtına, Meteor Yağmuru, UFO Filosu, 1000+ Jet Motoru, Işık Hızı / Kasırga, Meteor Fırtınası, Uzaylı İstilası. Köşeye sıkışan ekibin gücü 1,5 katına çıkar.
Görseller (gezegenler, bulutlar, manzara) yayın açılırken tarayıcıda kodla üretilir, ayrı resim dosyası yoktur.
Ayarlar: `?sure=180&lobi=12&ozet=9&guc=1&kamera=sag|sol|yok&test=1`. Az izleyicide `guc=2` ile turlar hızlanır. Test için `T` paneli açar, `N` yeni tur başlatır. `&irtifa=900` ile istediğin irtifadan başlatıp sahneyi görebilirsin.
