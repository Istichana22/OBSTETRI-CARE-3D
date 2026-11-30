const titles={dashboard:"Dashboard",materi:"Materi Kala III",anatomi:"Anatomy Explorer",simulasi:"Clinical Simulation",tutor:"AI Midwifery Tutor",kuis:"Kuis & Evaluasi"};
function showPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n.dataset.page===id));document.getElementById("pageTitle").textContent=titles[id]||"Dashboard";window.scrollTo(0,0)}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
const lessons=[
["Pengertian Kala III","Kala III persalinan adalah periode sejak bayi lahir sampai plasenta dan selaput ketuban lahir. Periode ini memerlukan pemantauan ibu dan penatalaksanaan sesuai standar pelayanan."],
["Fisiologi Kala III","Setelah bayi lahir, uterus berkontraksi dan mengalami retraksi. Perubahan ukuran dan bentuk uterus serta proses pemisahan plasenta dari dinding uterus berperan dalam kelahiran plasenta."],
["Tanda Pelepasan Plasenta","Tanda yang dapat diamati meliputi perubahan bentuk dan posisi fundus/uterus, tali pusat tampak memanjang, serta semburan darah. Tanda harus dinilai bersama kondisi klinis ibu."],
["Manajemen Aktif Kala III","Manajemen aktif kala III mencakup pemberian uterotonika profilaksis sesuai pedoman, penundaan penjepitan tali pusat sesuai rekomendasi, dan tarikan tali pusat terkendali oleh tenaga terlatih pada kondisi yang sesuai."],
["Pemeriksaan Plasenta","Setelah lahir, periksa kelengkapan sisi maternal dan fetal plasenta serta selaput ketuban. Nilai juga perdarahan, kontraksi/tonus uterus, dan kondisi umum ibu."],
["Komplikasi dan Kewaspadaan","Perdarahan postpartum merupakan komplikasi penting. Kenali perdarahan berlebihan, uterus lembek, retensio plasenta, dan tanda gangguan kondisi ibu. Aktifkan tata laksana kegawatdaruratan sesuai protokol fasilitas."],
["Dokumentasi Asuhan","Dokumentasikan waktu dan tindakan, obat sesuai instruksi/protokol, proses kelahiran plasenta, kelengkapan plasenta, kondisi uterus, jumlah/perkiraan perdarahan, tanda vital, dan respons ibu."]
];
const lessonList=document.getElementById("lessonList"),lessonContent=document.getElementById("lessonContent");
lessons.forEach((l,i)=>{let b=document.createElement("button");b.className="lesson-item"+(i===0?" active":"");b.textContent=(i+1)+". "+l[0];b.onclick=()=>{document.querySelectorAll(".lesson-item").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderLesson(i)};lessonList.appendChild(b)});
function renderLesson(i){lessonContent.innerHTML=`<span class="tag">MATERI ${String(i+1).padStart(2,"0")}</span><h3>${lessons[i][0]}</h3><p>${lessons[i][1]}</p><h4>Fokus pembelajaran</h4><p>Pahami konsep, hubungkan dengan kondisi klinis, dan gunakan pedoman resmi serta arahan dosen/pembimbing klinik sebagai acuan praktik.</p><div class="notice"><b>Catatan</b><p>Ringkasan ini untuk pengantar belajar. Verifikasi detail klinis dengan pedoman terbaru yang berlaku.</p></div>`}
renderLesson(0);
const answers=[
["tanda","Apa tanda-tanda pelepasan plasenta?","Tanda yang dapat diamati antara lain perubahan bentuk/posisi uterus, tali pusat tampak memanjang, dan semburan darah. Penilaian tetap dilakukan bersama kondisi ibu dan temuan klinis."],
["periksa","Apa yang diperiksa setelah plasenta lahir?","Periksa kelengkapan sisi maternal dan fetal plasenta serta selaput ketuban. Evaluasi tonus uterus, perdarahan, dan kondisi umum ibu."],
["mak","Apa prinsip umum manajemen aktif kala III?","Prinsipnya meliputi uterotonika profilaksis sesuai pedoman, penjepitan tali pusat sesuai rekomendasi, serta tarikan tali pusat terkendali oleh tenaga terlatih bila kondisi memungkinkan."]
];
function tutorReply(q){let s=q.toLowerCase();let hit=answers.find(a=>a[0]==="tanda"&&(s.includes("tanda")||s.includes("lepas")))||answers.find(a=>a[0]==="periksa"&&(s.includes("periksa")||s.includes("plasenta lahir")||s.includes("kelengkapan")))||answers.find(a=>a[0]==="mak"&&(s.includes("manajemen")||s.includes("mak"))) ;return hit?hit[2]:"Saya dapat membantu pada topik fisiologi kala III, tanda pelepasan plasenta, manajemen aktif kala III, dan pemeriksaan plasenta. Coba ajukan pertanyaan yang lebih spesifik. Ini jawaban demonstrasi lokal, bukan respons AI yang terhubung ke layanan eksternal."}
function sendChat(q){if(!q.trim())return;let box=document.getElementById("chatMessages");box.insertAdjacentHTML("beforeend",`<div class="bubble user">${escapeHtml(q)}</div><div class="bubble bot">${tutorReply(q)}</div>`);document.getElementById("chatInput").value="";box.scrollTop=box.scrollHeight}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat(document.getElementById("chatInput").value)});
document.querySelectorAll("[data-question]").forEach(b=>b.onclick=()=>sendChat(b.dataset.question));
