const symptomRoot=document.getElementById("symptoms");
const count=document.getElementById("count"),hint=document.getElementById("hint");
const results=document.getElementById("results"),output=document.getElementById("output");
const ruleCount=document.getElementById("ruleCount");
function renderSymptoms(){
 const groups=[...new Set(KNOWLEDGE_BASE.symptoms.map(x=>x.group))];
 symptomRoot.innerHTML=groups.map(group=>`<div class="group"><h3>${group}</h3>${
  KNOWLEDGE_BASE.symptoms.filter(x=>x.group===group).map(x=>`<label class="option"><input type="checkbox" value="${x.code}"><span>${x.label}</span></label>`).join("")
 }</div>`).join("");
 symptomRoot.addEventListener("change",updateCount);
}
function selected(){return [...document.querySelectorAll("#symptoms input:checked")].map(x=>x.value)}
function updateCount(){count.textContent=selected().length+" dipilih"}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
document.getElementById("analyze").addEventListener("click",()=>{
 const facts=selected();
 if(!facts.length){hint.textContent="Silakan pilih minimal satu gejala terlebih dahulu.";hint.style.color="#b45d45";return}
 hint.textContent="Penelusuran selesai.";hint.style.color="";
 const result=runForwardChaining(facts,KNOWLEDGE_BASE.rules);
 const labels=facts.map(code=>{const s=KNOWLEDGE_BASE.symptoms.find(x=>x.code===code);return code+" — "+s.label});
 let html=`<p class="selected"><b>Fakta yang dipilih:</b><br>${labels.map(safe).join("<br>")}</p>`;
 if(!result.firedRules.length) html+='<div class="empty"><b>Belum ditemukan aturan yang cocok.</b><br>Kombinasi gejala belum memenuhi seluruh fakta pada aturan IF–THEN. Sistem tidak memaksakan kesimpulan.</div>';
 result.firedRules.forEach(rule=>{
  const chips=rule.requiredFacts.map(code=>{const s=KNOWLEDGE_BASE.symptoms.find(x=>x.code===code);return `<span>${code}: ${safe(s.label)}</span>`}).join("");
  html+=`<article class="card"><div class="rule">${rule.id} · ATURAN AKTIF (FIRED RULE)</div><h3>${safe(rule.conclusion)}</h3><p>${safe(rule.explanation)}</p><p><b>Fakta pada bagian IF yang terpenuhi:</b></p><div class="chips">${chips}</div></article>`;
 });
 html+='<div class="warning"><b>Ingat:</b> hasil hanya untuk pembelajaran, bukan diagnosis medis atau rekomendasi obat. Konsultasikan keluhan kepada tenaga kesehatan.</div>';
 output.innerHTML=html;ruleCount.textContent=result.firedRules.length+" aturan aktif";results.hidden=false;results.scrollIntoView({behavior:"smooth"});
});
document.getElementById("reset").addEventListener("click",()=>{document.querySelectorAll("#symptoms input").forEach(x=>x.checked=false);results.hidden=true;output.innerHTML="";hint.textContent="Pilih minimal satu gejala untuk memulai.";hint.style.color="";updateCount()});
renderSymptoms();