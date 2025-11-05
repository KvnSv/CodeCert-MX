import { get, post } from "./api.js";

function disabledMsg(cert){
  return cert.active ? "" : `No disponible. ${cert.availableFrom}`;
}

function iconPay(){
  return `
    <svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 7h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm18-2H3a2 2 0 0 0-2 2v1h22V7a2 2 0 0 0-2-2zM7 15h6v2H7v-2z"/>
    </svg>`;
}
function iconStart(){
  return `
    <svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7L8 5z"/>
    </svg>`;
}

export async function renderCerts(){
  const r = await get("/exams/meta");
  const data = await r.json();
  const wrap = document.querySelector("#certs");
  wrap.innerHTML = "";

  data.certs.forEach(c => {
    const card = document.createElement("article");
    card.className = "card";
    const disabledInfo = disabledMsg(c);

    // Botones según estado
    const btns = c.active
      ? `
        <div class="btn-group">
          <button class="btn btn-lg btn-pay" data-pay="${c.id}">${iconPay()}Pagar</button>
          <button class="btn btn-lg btn-start" data-start="${c.id}">${iconStart()}Iniciar examen</button>
        </div>`
      : `
        <div class="btn-group">
          <button class="btn btn-sm btn-ghost" disabled data-tip="${disabledInfo || "No disponible"}">Pagar</button>
          <button class="btn btn-sm btn-ghost" disabled data-tip="${disabledInfo || "No disponible"}">Iniciar examen</button>
        </div>`;

    card.innerHTML = `
      <h3>${c.name}</h3>
      <ul>
        <li><strong>Puntuación mínima:</strong> ${c.minScore}</li>
        <li><strong>Tiempo:</strong> ${c.timeMinutes} min</li>
        <li><strong>Costo:</strong> $${c.price} MXN</li>
      </ul>
      ${disabledInfo ? `<p class="muted">${disabledInfo}</p>` : ""}
      ${btns}
    `;
    wrap.appendChild(card);
  });

  // Delegación de eventos
  wrap.addEventListener("click", async (e)=>{
    const payId = e.target.closest("button")?.dataset?.pay;
    const startId = e.target.closest("button")?.dataset?.start;

    // PAGAR
    if(payId){
      const btn = e.target.closest("button");
      btn.classList.add("is-loading");
      try{
        const r = await post("/payments", { certId: payId }, true);
        const d = await r.json();
        if(!r.ok) return Swal.fire("Aviso", d.error || "No se pudo pagar", "warning");
        return Swal.fire("Pago registrado", "Listo, puedes iniciar el examen", "success");
      }finally{
        btn.classList.remove("is-loading");
      }
    }

    // INICIAR
    if(startId){
      const btn = e.target.closest("button");
      btn.classList.add("is-loading");
      try{
        const r = await post("/exams/start", { certId: startId }, true);
        const d = await r.json();
        if(!r.ok) return Swal.fire("Aviso", d.error || "No puedes iniciar", "warning");
        // Guardar attempt y redirigir
        localStorage.setItem("attemptId", d.attemptId);
        localStorage.setItem("timeMinutes", d.timeMinutes);
        localStorage.setItem("questions", JSON.stringify(d.questions));
        location.href = "examen.html";
      }finally{
        btn.classList.remove("is-loading");
      }
    }
  });
}
