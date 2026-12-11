// Tokat Şov seslerini ElevenLabs ile üretir (LaflaPromo/araclar/eleven.js + efekt.js kullanır; anahtar orada, GİZLİ).
//   node tools/ses-uret.js          → eksik dosyaları üretir (var olanları atlar)
// Metinler index.html içindeki CHARS.lines ile AYNI SIRADA olmalı (t1..t8 = lines[0..7]).
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const LP = path.resolve(__dirname, "../../LaflaPromo");
const OUT = path.resolve(__dirname, "../ses");

const KARAKTER = {
  patron: { ses: "emre", tag: "[arrogant, smug, condescending]",
    lines: ["Bu ay prim yok, haberin olsun!", "Mesai bitmedi, nereye gidiyorsun?", "Pazar günü de geliyorsun, tamam mı?", "Zam mı? Ha ha ha! Zam ne ya?",
      "Bu tokatları maaşından keserim!", "Bana mı vurdun sen? Kovuldun!", "Şirket zor durumda, anlayış bekliyorum!", "Yıllık izin mi? Ha ha ha."],
    ah: ["[pained] Ay! Ay ay ay!", "[shocked] Oha! Ne yapıyorsun?", "[pained] Ahh! Benim yüzüm!"],
    ko: "[groaning, weak] Tamam tamam... zam yapacağım... yeter..." },
  evsahibi: { ses: "hasan", tag: "[smug, whiny]",
    lines: ["Kiraya yüzde yüz zam yaptım evladım!", "Depozito yandı, hiç sorma!", "Oğlum evleniyor, çıkacaksın!", "Duvara çivi çakmak yasak!",
      "Kombi bozuksa sen yaptırırsın!", "Aidat da senden, su da senden!", "Ben bu evi sana ucuza veriyorum aslında!", "Kirayı dolar kuruyla güncelledim!"],
    ah: ["[pained] Ay belim! Ay!", "[shocked] Vay terbiyesiz!", "[pained] Ahh! Gözlüğüm!"],
    ko: "[groaning, weak] Tamam evladım... kira... aynı kalsın..." },
  spam: { ses: "mert", tag: "[fast, overly cheerful, annoying]",
    lines: ["Merhabalar efendim, size özel bir kampanyamız var!", "Sadece bir dakikanızı alacağım efendim!", "Hattınız kapanacak, acil işlem yapmanız lazım!", "Size özel kredi limiti tanımladık efendim!",
      "Görüşmemiz kayıt altına alınmaktadır!", "Efendim kapatmayın, kapatmayın!", "Tebrikler, çekilişi kazandınız efendim!", "Annenizin kızlık soyadı neydi efendim?"],
    ah: ["[pained] Ay! Efendim!", "[shocked] Oha! Kayıttayız efendim!", "[pained] Ahh! Kulaklığım!"],
    ko: "[groaning, weak] Efendim... sizi... bir daha... aramayacağım..." },
  seytan: { ses: "kam", tag: "[sinister, mischievous, whispering]",
    lines: ["Bir video daha izle, bir tane daha...", "Diyete yarın başlarsın!", "Alarmı ertele, beş dakika daha!", "Sepete ekle, sonra düşünürsün!",
      "Bu ay da spor salonuna gitme!", "Gece yarısı bir paket cips, ne olacak?", "Kredi kartı var, çek gitsin!", "Uyuma, bir bölüm daha izle!"],
    ah: ["[pained] Ay! Boynuzum!", "[shocked] Oha! Bu ne tokat böyle?", "[pained] Ahh! Kuyruğum!"],
    ko: "[groaning, weak] Tamam... bu sefer sen kazandın... ama döneceğim..." },
  disguc: { ses: "N2lVS1w4EtoT3dr4eOWO", tag: "[conspiratorial, smug, foreign accent]",
    lines: ["Her şeyin arkasında biz varız!", "Bu tokatı da biz planladık!", "Dolar bizden sorulur!", "Planımız işliyor, ha ha ha!",
      "Siz uyurken biz çalışıyoruz!", "İnternetiniz bizim yüzümüzden yavaş!", "Bu yayını da biz izliyoruz!", "Maçı da biz sattık!"],
    ah: ["[pained] Ay! Bu planda yoktu!", "[shocked] Oha! Gözlüğüm!", "[pained] Ahh! Gizli kimliğim!"],
    ko: "[groaning, weak] Planımız... suya düştü... çekiliyoruz..." },
  kantinci: { ses: "seyfullah", tag: "[cheeky, stingy, fast-talking street vendor]",
    lines: ["Kaşarlı tost istedin, kaşarın resmini koydum!", "Sucuklu tost mu? Sucuk geçen hafta bitti!", "Ayrana biraz su kattım, sağlıklı olsun diye!", "Çayı dördüncü kez demledim, rengi aynı!",
      "Hamburgerin köftesi yok, ekmeği bol koydum!", "Bozuk yok, üstünü sakız vereyim!", "Simit dünden ama dünkü daha çıtır!", "Karışık tost: biraz ekmek, biraz da ekmek!"],
    ah: ["[pained] Ay! Tostum yandı!", "[shocked] Oha! Tezgâha vurma!", "[pained] Ahh! Önlüğüm!"],
    ko: "[groaning, weak] Tamam tamam... kaşarı bol koyacağım..." },
  kanka: { ses: "film", tag: "[lazy, casual, chill, unbothered]",
    lines: ["Tamam kanka, beş dakikaya oradayım!", "Çıktım çıktım, yoldayım kanka!", "Kanka bir duş alıp geliyorum, beş dakika!", "Ya trafik var kanka, az kaldı!",
      "Kapıdayım kanka... kendi kapımda ama!", "Kanka şarjım bitiyor, ben seni ararım!", "Otobüs kaçtı ya, bir sonrakine binerim!", "Sen çayı söyle, ben geldim sayılır!"],
    ah: ["[shocked] Ay! Kanka ne yapıyorsun?", "[annoyed] Oha! Geliyorum dedim ya!", "[pained] Ahh! Saçım bozuldu!"],
    ko: "[groaning, weak] Tamam kanka... bir dahakine erken çıkarım..." },
  taksici: { ses: "seyfullah", tag: "[gruff, talkative taxi driver]",
    lines: ["Kısa yoldan götürüyorum, merak etme!","Taksimetre arızalı abi, pazarlık yapalım!","Klima bozuk, camı açayım!","O tarafa gitmem abi, trafik var!","Kartla ödeme yok, nakit olacak!","Bu yolu en iyi ben bilirim, otobanı dolaşalım!","Bozuk yok, üstü kalsın artık!","Ben bu işi otuz yıldır yapıyorum abi!"],
    ah: ["[pained] Ay! Direksiyon!","[shocked] Oha! Arabada vurulmaz!","[pained] Ahh! Bıyığım!"],
    ko: "[groaning, weak] Tamam abi... taksimetreyi açıyorum..." },
  spoilerci: { ses: "film", tag: "[excited, gossipy, can't keep a secret]",
    lines: ["Sonunda katil uşak çıkıyor!","O karakter ikinci sezonda ölüyor!","Maçın sonucunu söyleyeyim mi? Üç bir!","Filmin sonunda hepsi rüyaymış!","Daha izlemedin mi? Ben söyleyeyim!","Final bölümünde ağladım, sen de ağlarsın!","Kitabı okudum, dizide sonu farklı!","Spoiler vermiyorum ama, ölüyor!"],
    ah: ["[pained] Ay! Söylemeyecektim!","[shocked] Oha! Spoiler bu da!","[pained] Ahh! Burnum!"],
    ko: "[groaning, weak] Tamam... bir daha... sonunu söylemeyeceğim..." },
  matkapci: { ses: "emre", tag: "[cheerful, oblivious, loud]",
    lines: ["Pazar sabahı yedi, matkap zamanı!","Sadece bir delik açacağım, bir saat sürer!","Duvarı yıkıyorum, salon genişleyecek!","Gece yarısı mobilya sürüklemek en güzeli!","Tadilat üç ay sürecek komşu!","Çekiç sesine alışırsın zamanla!","Bir delik daha, bir delik daha!","Öğle uykusu mu? Ben de matkap!"],
    ah: ["[pained] Ay! Matkabım!","[shocked] Oha! Duvara vur, bana değil!","[pained] Ahh! Kulağım!"],
    ko: "[groaning, weak] Tamam komşu... tadilat bitti..." },
  sporcu: { ses: "kam", tag: "[macho, pumped up, loud gym bro]",
    lines: ["Abi bak, bu kol bir yılın emeği!","Aynanın önünden çekil, set yapıyorum!","Bacak günü mü? Ben bacak çalıştırmam!","Protein tozunu kahvaltıya da katıyorum!","Selfie çekmeden set saymaz!","Bu ağırlığı kaldırırım ama bugün dinlenme günü!","Pazu ölçüm kırk iki, sorarsan!","Ben ısınırken senin antrenman biter!"],
    ah: ["[pained] Ay! Pazum!","[shocked] Oha! Kası bozdun!","[pained] Ahh! Proteinim döküldü!"],
    ko: "[groaning, weak] Tamam... bugün bacak günü olsun..." },
  uzman: { ses: "hasan", tag: "[pompous, know-it-all, lecturing]",
    lines: ["Ben olsam o golü kafayla atardım!","Bu konuda en iyisini ben bilirim!","Ekonomiyi düzeltmek kolay, bana sorsalar!","Hocayı değiştireceksin, bu kadar basit!","Doktor değilim ama bir şey söyleyeyim!","Ben demiştim, kimse dinlemedi!","Uzman değilim ama her konuda fikrim var!","Hakem görmedi ama ben gördüm!"],
    ah: ["[pained] Ay! Ben bunu öngörmüştüm!","[shocked] Oha! Analizim bozuldu!","[pained] Ahh! Kravatım!"],
    ko: "[groaning, weak] Tamam... bu konuda... yorum yapmıyorum..." },
  kripto: { ses: "film", tag: "[hyped, overconfident, salesy]",
    lines: ["Bu coin aya gidecek, evini sat al!","Düştü mü? Hayır, indirimde!","Ben milyoner olacağım, yarın sabah!","Grafiğe bak, kesin yükselecek!","Kaybetmedim, uzun vadeli yatırım!","Benim kursumu al, zengin ol!","Arabayı sattım, coin aldım!","Ayı piyasası mı? Ben boğayım!"],
    ah: ["[pained] Ay! Cüzdanım!","[shocked] Oha! Piyasa çöktü!","[pained] Ahh! Coinim!"],
    ko: "[groaning, weak] Tamam... hepsini... zararına sattım..." },
  kornaci: { ses: "seyfullah", tag: "[angry, impatient, shouting driver]",
    lines: ["Işık daha yeşile dönmedi, bip biiip!","Önündeki uyuyor mu? Biiip!","Korna çalmazsam araba gitmiyor ki!","Gece ikide de korna çalarım, ne olacak!","Hadi be kardeşim, sabah oldu!","Yeşil yandı, bir saniye geçti, bip bip!","Kornam benim sesim, susmam!","Düğün yok ama ben yine çalarım!"],
    ah: ["[pained] Ay! Kornam!","[shocked] Oha! Biip!","[pained] Ahh! Direksiyonum!"],
    ko: "[groaning, weak] Tamam... bir daha... kornaya basmayacağım..." },
  kaynakci: { ses: "emre", tag: "[cocky, smug, arrogant]",
    lines: ["Sıra mı? Ben sırada beklemem!","Emniyet şeridi benim özel yolum!","Sinyal mi? O ne işe yarıyor?","En öne geçip araya kafayı sokarım!","Siz bekleyin, benim işim acil!","Sağdan geçtim, soldan geçtim, öndeyim!","Köprü trafiğinde en önde ben varım!","Bekleyenler enayi, ben akıllıyım!"],
    ah: ["[pained] Ay! Şeridim!","[shocked] Oha! Sıraya mı soktun beni?","[pained] Ahh! Tamponum!"],
    ko: "[groaning, weak] Tamam... sıraya gireceğim... en arkaya..." },
  geveze: { ses: "mert", tag: "[extremely fast, breathless, non-stop chatterbox]",
    lines: ["Dur dur, daha bitmedi, bir şey anlatacağım!","Teyzemin komşusunun oğlu var ya, işte o...","Neyse uzatmayayım ama bir şey daha söyleyeyim!","Sesli mesaj attım, sadece on iki dakika!","Sözümü kesme, ben konuşuyorum!","Kısaca anlatayım: her şey üç yıl önce başladı...","Telefonda iki saat konuştuk, daha bitmedi!","Ben aslında az konuşurum, biliyorsun değil mi?"],
    ah: ["[pained] Ay! Lafımı kestin!","[shocked] Oha! Nerede kalmıştım?","[pained] Ahh! Dilim!"],
    ko: "[groaning, weak] Tamam... sustum... ama bir şey daha... yok yok, sustum..." },
};
const EFEKT = [
  ["sfx/tokat1.mp3", 0.6, "a single loud cartoon face slap, sharp skin smack, comedic, dry"],
  ["sfx/tokat2.mp3", 0.6, "one crisp open hand slap on a cheek, loud smack, comedy sound effect"],
  ["sfx/tokat3.mp3", 0.6, "a wet loud slap on a face, slapstick comedy smack"],
  ["sfx/tokat4.mp3", 0.7, "quick whoosh then a loud face slap, cartoon"],
  ["sfx/yumruk1.mp3", 0.6, "a single heavy cartoon punch to the face, boxing glove thud, comedic, dry"],
  ["sfx/yumruk2.mp3", 0.7, "quick whoosh then a punchy boxing glove hit, cartoon fight, dry"],
  ["sfx/tekme.mp3", 0.9, "big cartoon kick impact, whoosh then a heavy thump, slapstick comedy, dry"],
  ["sfx/mega.mp3", 1.6, "huge exaggerated cartoon slap with a whoosh, big impact boom and ringing, comedic"],
  ["sfx/ko.mp3", 3, "boxing ring bell ding ding ding, then cartoon dizzy birds tweeting"],
  ["sfx/kalabalik.mp3", 2.5, "small crowd laughing and going ooooh after someone gets slapped"],
  ["sfx/takip.mp3", 1, "short bright cheerful notification chime, game reward"],
];

const jobs = [];
for (const [id, k] of Object.entries(KARAKTER)) {
  k.lines.forEach((t, i) => jobs.push(["v", `${id}/t${i + 1}.mp3`, k.ses, `${k.tag} ${t}`]));
  k.ah.forEach((t, i) => jobs.push(["v", `${id}/ah${i + 1}.mp3`, k.ses, t]));
  jobs.push(["v", `${id}/ko.mp3`, k.ses, k.ko]);
}
for (const [f, sn, p] of EFEKT) jobs.push(["e", f, sn, p]);

let n = 0;
for (const [tip, f, a, b] of jobs) {
  const out = path.join(OUT, f);
  if (fs.existsSync(out)) continue;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const args = tip === "v" ? ["araclar/eleven.js", a, out, b] : ["araclar/efekt.js", out, String(a), b];
  try { execFileSync(process.execPath, args, { cwd: LP, stdio: "inherit" }); n++; }
  catch (e) { console.error("HATA:", f); }
}
console.log(`bitti: ${n} yeni dosya`);
