// GitHub Actions'ta ElevenLabs ile ses üretir (anahtar: depo secret'ı ELEVENLABS_API_KEY).
// Liste: tools/ses-listesi.json  →  [["ses", "çıkış yolu (ses/ altında)", "metin"], ["efekt", "yol", "istem", süre_sn], ...]
// Var olan dosyayı yeniden üretmez (krediyi korur).
const fs=require('fs'), path=require('path');
const KEY=process.env.ELEVENLABS_API_KEY; if(!KEY){ console.error('ELEVENLABS_API_KEY secret yok'); process.exit(1); }
const API='https://api.elevenlabs.io/v1', H={'xi-api-key':KEY};
const SESLER={ hasan:['QAABwpMjK3YR9pYW5FDO','Recep Sağlık'], emre:['Q5n6GDIjpN0pLOlycRFT','Yunus'], mert:['qUGjOGoUuQBTUqwY8n0e','Arman Yılmazkurt'],
  film:['5nr6ATQepuidiLb6OT3B','Ozan Karaca'], anlatici2:['mBUB5zYuPwfVE6DTcEjf','Eda Atlas'], kam:['AMjkpTkYyZF0aFQa3oLV','Levent'], seyfullah:['mF7tIc9VLrznhGooGjaT','Seyfullah'] };
const eklendi=new Set();
async function sesId(k){ const s=SESLER[k]; if(!s) return k; const [id,ad]=s; if(eklendi.has(id)) return id;
  const mine=await (await fetch(API+'/voices',{headers:H})).json();
  if(!mine.voices?.some(v=>v.voice_id===id)){ const q=await (await fetch(API+'/shared-voices?language=tr&search='+encodeURIComponent(ad)+'&page_size=30',{headers:H})).json();
    const v=q.voices?.find(x=>x.voice_id===id); if(!v) throw new Error(ad+' kütüphanede yok');
    const r=await fetch(API+'/voices/add/'+v.public_owner_id+'/'+id,{method:'POST',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({new_name:ad})}); if(!r.ok) console.log('(ses hesaba eklenemedi, doğrudan denenecek)',ad); }
  eklendi.add(id); return id; }
(async()=>{ const L=JSON.parse(fs.readFileSync(path.join(__dirname,'ses-listesi.json'),'utf8')); let n=0, hata=0;
  for(const [ses,yol,metin,sn] of L){ const MODEL=(typeof sn==='string')?sn:'eleven_v4'; const out=path.join(__dirname,'..','ses',yol); if(fs.existsSync(out)) continue; fs.mkdirSync(path.dirname(out),{recursive:true});
    try{ let r;
      if(ses==='efekt') r=await fetch(API+'/sound-generation?output_format=mp3_44100_128',{method:'POST',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({text:metin,duration_seconds:+sn||2,prompt_influence:0.6})});
      else r=await fetch(API+'/text-to-speech/'+await sesId(ses)+'?output_format=mp3_44100_128',{method:'POST',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({text:metin,model_id:MODEL,language_code:'tr'})});
      if(r.status===402&&ses!=='efekt'){ // ücretsiz hesap: kütüphane sesi yok → hazır ses (erkek: Adam, kadın: Sarah)
        const hazir=ses==='anlatici2'?'EXAVITQu4vr4xnSDxMaL':'pNInz6obpgDQGcFmaJgB';
        r=await fetch(API+'/text-to-speech/'+hazir+'?output_format=mp3_44100_128',{method:'POST',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({text:metin,model_id:MODEL,language_code:'tr'})}); }
      if(!r.ok) throw new Error(r.status+' '+(await r.text()).slice(0,200)); fs.writeFileSync(out,Buffer.from(await r.arrayBuffer())); n++; console.log('✓',yol);
    }catch(e){ hata++; console.log('HATA',yol,e.message); } }
  const k=await (await fetch(API+'/user/subscription',{headers:H})).json(); console.log('üretilen',n,'hata',hata,'· kredi',k.character_count+'/'+k.character_limit);
})();
