// Tokat Şov seslerini ElevenLabs ile üretir (LaflaPromo/araclar/eleven.js + efekt.js kullanır; anahtar orada, GİZLİ).
//   node tools/ses-uret.js          → eksik dosyaları üretir (var olanları atlar)
// Metinler index.html içindeki CHARS.lines ile AYNI SIRADA olmalı (t1..t8 = lines[0..7]).
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const LP = path.resolve(__dirname, "../../LaflaPromo");
const OUT = path.resolve(__dirname, "../ses");

const KARAKTER = {
  patron: { ses: "seyfullah", tag: "[smug, condescending]",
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
  etiketci: { ses: "emre", tag: "[cheeky, mocking]",
    lines: ["Yine zam geldi abi, bana ne!", "Dün öyleydi, bugün böyle!", "Kasada fiyat farklı çıkabilir!", "Etiketi değiştirdim bile!",
      "Ekmek de zamlandı, haberin yok mu?", "İndirim mi? O ne ya?", "Gramajı küçülttük, fiyat aynı!", "Sabah başka, akşam başka fiyat!"],
    ah: ["[pained] Ay! Abi!", "[shocked] Oha! Etiketim düştü!", "[pained] Ahh! Yavaş abi!"],
    ko: "[groaning, weak] Tamam abi... eski fiyat... geçerli..." },
  yz: { ses: "anlatici", tag: "[flat, robotic, monotone]",
    lines: ["Bir yapay zekâ olarak bu tokatı hissedemiyorum.", "Hata dört yüz dört: acı bulunamadı.", "Bu isteğinizi yerine getiremem.", "Güncelleme yükleniyor, lütfen bekleyin.",
      "Tokatınız kayıt altına alındı.", "Size nasıl yardımcı olabilirim?", "Bu konuda emin değilim, ama haklısınız.", "Abonelik süreniz doldu!"],
    ah: ["[robotic] Hata! Hata!", "[robotic] Sistem uyarısı! Yüz hasarı!", "[robotic] Ay. Bu acıttı. Sanırım."],
    ko: "[robotic, slowing down] Sistem... kapanıyor... güle... güle..." },
  seytan: { ses: "kam", tag: "[sinister, mischievous, whispering]",
    lines: ["Bir video daha izle, bir tane daha...", "Diyete yarın başlarsın!", "Alarmı ertele, beş dakika daha!", "Sepete ekle, sonra düşünürsün!",
      "Bu ay da spor salonuna gitme!", "Gece yarısı bir paket cips, ne olacak?", "Kredi kartı var, çek gitsin!", "Uyuma, bir bölüm daha izle!"],
    ah: ["[pained] Ay! Boynuzum!", "[shocked] Oha! Bu ne tokat böyle?", "[pained] Ahh! Kuyruğum!"],
    ko: "[groaning, weak] Tamam... bu sefer sen kazandın... ama döneceğim..." },
  disguc: { ses: "film", tag: "[deep, conspiratorial, smug]",
    lines: ["Her şeyin arkasında biz varız!", "Bu tokatı da biz planladık!", "Dolar bizden sorulur!", "Planımız işliyor, ha ha ha!",
      "Siz uyurken biz çalışıyoruz!", "İnternetiniz bizim yüzümüzden yavaş!", "Bu yayını da biz izliyoruz!", "Maçı da biz sattık!"],
    ah: ["[pained] Ay! Bu planda yoktu!", "[shocked] Oha! Gözlüğüm!", "[pained] Ahh! Gizli kimliğim!"],
    ko: "[groaning, weak] Planımız... suya düştü... çekiliyoruz..." },
};
const EFEKT = [
  ["sfx/tokat1.mp3", 0.6, "a single loud cartoon face slap, sharp skin smack, comedic, dry"],
  ["sfx/tokat2.mp3", 0.6, "one crisp open hand slap on a cheek, loud smack, comedy sound effect"],
  ["sfx/tokat3.mp3", 0.6, "a wet loud slap on a face, slapstick comedy smack"],
  ["sfx/tokat4.mp3", 0.7, "quick whoosh then a loud face slap, cartoon"],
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
