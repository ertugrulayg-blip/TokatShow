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
`https://ertugrulayg-blip.github.io/TokatShow/balon.html`. İzleyiciler sohbete **1** yazıp YARDIM, **2** yazıp SABOTAJ ekibine girer. Ekibe girdikten sonra her mesaj, beğeni, takip ve hediye kendi tarafına güç verir.
Kaptan Rıza'nın balonu tarladan başlar. Yerdeyken sağa sola dolaşır. Yardımcılar yükselttikçe katmanları geçer: köy, bulutlar, uçak irtifası, stratosfer, yörünge, Ay, Mars, Jüpiter, Satürn, bulutsu, kara delik (yanından geçer), galaksiler arası, kuasarlar, kozmik ağ ve sonsuzluk. Tavan yoktur. Sabotajcılar balonu yere indirmeye çalışır. Kimse dokunmazsa balon yavaşça kendiliğinden iner.
Kazanma ve kaybetme yoktur. Her yeni bölgeye ulaşınca kutlama yapılır, en iyi yardımcı gösterilir. Yüksekten yere indirilince "YERE İNDİRDİLER!" yazar. En yüksek irtifa rekor olarak saklanır.
Yazılar TikTok'un üst başlığı ve alttaki yorumlarla çakışmasın diye ekranın ortasında durur. Test modunda kapalı bölgeler kırmızıyla gösterilir.
Sabotaj bölgeye göre değişir: alçakta kuşlar, uzayda göktaşları, derin uzayda UFO'lar. Hediye ne kadar büyükse balonu o kadar uzun iter, hız sınırı aşılmaz: 1 jeton ≈ 7 birim, 10 ≈ 18, 100 ≈ 63, 1000 ≈ 250, 5000 ≈ 640 birim (Ay–Mars arası 70 birim). Karşı takımın hediyesi aynı anda gelirse birbirini götürür. Özel adlar: 100+ jeton Süper Brülör, Roket Motoru / Fırtına, Meteor Yağmuru, UFO Filosu; 1000+ jeton Jet Motoru, Işık Hızı / Kasırga, Meteor Fırtınası, Uzaylı İstilası.
Ayarlar: `?guc=0.6&azami=30&yercekimi=3&kamera=sag|sol|yok&test=1&irtifa=500`. `guc` her etkinin gücü, `azami` en yüksek hız; balon çok yavaşsa ikisini büyüt, gezegenler hızlı geçiyorsa küçült. `yercekimi=0` verirsen balon havada asılı kalır. Test için `T` paneli açar ve kapatır.
