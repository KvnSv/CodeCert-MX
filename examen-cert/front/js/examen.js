import { post } from "./api.js";

let questions = JSON.parse(localStorage.getItem("questions") || "[]");
let answers   = JSON.parse(sessionStorage.getItem("answers") || "[]");
if (!answers.length) answers = new Array(questions.length).fill(null);

let timeLeft  = parseInt(localStorage.getItem("timeMinutes") || "10", 10) * 60;
const attemptId = localStorage.getItem("attemptId");

let timerId = null;
let current = 0;

const el = s => document.querySelector(s);

function fmtTime(sec){
  const m = Math.floor(sec/60).toString().padStart(2,"0");
  const s = (sec%60).toString().padStart(2,"0");
  return `${m}:${s}`;
}

function updateTimer(){
  const T = el("#timer");
  if (T) T.textContent = fmtTime(timeLeft);
  timeLeft--;
  if (timeLeft < 0) submitExam(true);
}

function saveAnswers(){
  sessionStorage.setItem("answers", JSON.stringify(answers));
}

function renderProgress(){
  const answered = answers.filter(a => a !== null).length;
  const total = questions.length;
  const pct = Math.round((answered/total)*100);
  const bar = el("#progressBar");
  const txt = el("#progressText");
  if (bar) bar.style.width = `${pct}%`;
  if (txt) txt.textContent = `${answered}/${total} respondidas`;
}

function renderPalette(){
  const pal = el("#palette");
  pal.innerHTML = "";
  questions.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "dot";
    b.textContent = i+1;
    if (i === current) b.classList.add("active");
    if (answers[i] !== null) b.classList.add("done");
    b.addEventListener("click", () => { current = i; renderQuestion(); });
    pal.appendChild(b);
  });
}

function renderPager(){
  const p = el("#pager");
  if (p) p.textContent = `Pregunta ${current+1}/${questions.length}`;
  el("#btnPrev").disabled = current === 0;
  el("#btnNext").disabled = current === questions.length-1;
}

function renderQuestion(){
  const q = questions[current];
  const card = el("#questionCard");
  card.innerHTML = `
    <div class="qhead">
      <span class="qbadge">Q${current+1}</span>
      <h3>${q.text}</h3>
    </div>
    <div class="qoptions">
      ${q.options.map(o => `
        <label class="opt">
          <input type="radio" name="q${current}" value="${o.id}" ${answers[current]===o.id?"checked":""}>
          <span>${o.text}</span>
        </label>
      `).join("")}
    </div>
  `;

  card.querySelectorAll("input[type=radio]").forEach(r => {
    r.addEventListener("change", e => {
      answers[current] = parseInt(e.target.value,10);
      saveAnswers();
      renderPalette();
      renderProgress();
    });
  });

  renderPager();
}

function summaryModal(){
  const answered = answers.filter(a => a !== null).length;
  const pending = questions.length - answered;
  const list = questions.map((_,i)=>`<span class="pill ${answers[i]!==null?"ok":"warn"}">${i+1}</span>`).join(" ");
  Swal.fire({
    title: "Resumen del examen",
    html: `
      <p><strong>Contestadas:</strong> ${answered}/${questions.length}</p>
      <div style="margin:10px 0;">${list}</div>
      <p class="muted">Puedes hacer clic en los números de la izquierda para saltar a cualquier pregunta.</p>
    `,
    icon: pending? "warning":"success",
    showCancelButton: true,
    confirmButtonText: "Enviar ahora",
    cancelButtonText: "Seguir respondiendo"
  }).then(r=>{
    if (r.isConfirmed) submitExam(false);
  });
}

export function mount(){
  // header info
  const user = JSON.parse(sessionStorage.getItem("user") || "{}");
  el("#userTag").textContent = user?.account || "Invitado";
  el("#examUser").textContent = user?.fullName || "";

  // UI
  renderQuestion();
  renderPalette();
  renderProgress();
  timerId = setInterval(updateTimer, 1000);

  // Nav
  el("#btnPrev").addEventListener("click", ()=>{ if(current>0){ current--; renderQuestion(); } });
  el("#btnNext").addEventListener("click", ()=>{ if(current<questions.length-1){ current++; renderQuestion(); } });
  el("#btnSubmit").addEventListener("click", ()=>summaryModal());
  el("#btnSummary").addEventListener("click", ()=>summaryModal());

  // PDF
  el("#pdfLink").addEventListener("click", async (e)=>{
    e.preventDefault();
    await downloadPDF();
  });
}

async function submitExam(byTimer){
  // bloquear acciones y detener timer
  el("#btnSubmit").setAttribute("disabled","true");
  if (timerId){ clearInterval(timerId); timerId = null; }

  const r = await post("/exams/submit", { attemptId, answers }, true);
  const d = await r.json();
  if(!r.ok){
    Swal.fire("Error", d.error || "No se pudo calificar", "error");
    if (!byTimer) el("#btnSubmit").removeAttribute("disabled");
    return;
  }

  const title = d.passed ? "¡Aprobaste!" : "No aprobado";
  Swal.fire(title, `Tu calificación: ${d.score} (mínimo ${d.minScore})`, d.passed ? "success" : "warning");

  if(d.passed){
    const link = el("#pdfLink");
    link.classList.remove("hidden");
    sessionStorage.setItem("attemptId", attemptId);
  }
}

async function downloadPDF(){
  const token = sessionStorage.getItem("token");
  const aId   = sessionStorage.getItem("attemptId") || attemptId;

  if (!token || !aId){
    Swal.fire("Error", "Sesión expirada o intento no válido", "error");
    return;
  }

  const resp = await fetch(`http://localhost:3000/api/certs/${aId}/pdf`, {
    method: "GET",
    headers: { "Authorization": `Bearer ${token}` }
  });

  if (!resp.ok){
    let msg = "No autorizado";
    try { const err = await resp.json(); msg = err.error || msg; } catch(_){}
    Swal.fire("Error", msg, "error");
    return;
  }

  const blob = await resp.blob();
  const url  = window.URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "certificado.pdf";
  a.click();
  window.URL.revokeObjectURL(url);
}
