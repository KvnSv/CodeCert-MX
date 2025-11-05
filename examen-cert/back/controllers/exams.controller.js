import { CERTS } from "../data/certifications.js";
import { BANK_JS } from "../data/bankQuestions.js";
import { users, attempts } from "../data/users.js";
import { shuffle } from "../utils/shuffle.js";
import { evaluateExam } from "../utils/scoreCalculator.js";
function buildQuestions(bank, count=8){
  const chosen = shuffle(bank).slice(0,count).map(q => ({
    id: q.id,
    text: q.text,
    // barajar opciones sin revelar cuál es correcta
    options: shuffle(q.options).map((opt, idx) => ({ id: idx, text: opt }))
  }));
  return chosen;
}

export function getMeta(req,res){
  // útil para mostrar tiempos/costos en front
  res.json({ certs: CERTS });
}

export function start(req,res){
  const { certId } = req.body || {};
  const user = users.find(u => u.id === req.userId);
  const cert = CERTS.find(c => c.id===certId);

  console.log(`Acceso al  /api/exams/start  y ${user.fullName}`);

  if(!cert || !cert.active) return res.status(400).json({ error:"Certificación no disponible" });
  if(!user.paid[certId])   return res.status(403).json({ error:"Debes pagar antes de iniciar" });
  const existing = attempts.find(a => a.userId===user.id && a.certId===certId);
  if(existing) return res.status(400).json({ error:"El examen solo se puede aplicar una vez" });

  const questions = buildQuestions(BANK_JS, 8);
  const attempt = { id: crypto.randomUUID?.() ?? String(Date.now()), userId:user.id, certId, questions, answers:[], score:null, passed:null };
  attempts.push(attempt);

  res.json({ attemptId: attempt.id, timeMinutes: cert.timeMinutes, questions });
}

export function submit(req,res){
  const { attemptId, answers=[] } = req.body || {};
  const attempt = attempts.find(a=>a.id===attemptId && a.userId===req.userId);

  const userName = (attempt && users.find(u=>u.id===attempt.userId)?.fullName) || "desconocido";
  console.log(`Acceso al  /api/exams/submit  y ${userName}`);

  if(!attempt) return res.status(404).json({ error:"Attempt no encontrado" });

  // Calificar: mapear respuesta a índice real correcto
  const bankById = new Map(BANK_JS.map(q => [q.id, q]));
  let correct = 0;

  attempt.questions.forEach((q, i) => {
    const real = bankById.get(q.id);
    const chosenText = q.options.find(o => o.id===answers[i])?.text;
    const realCorrectText = real.options[real.correct];
    if (chosenText === realCorrectText) correct++;
  });

  const score = Math.round((correct / attempt.questions.length) * 100);
  const cert = CERTS.find(c=>c.id===attempt.certId);
  const passed = score >= cert.minScore;

  attempt.answers = answers;
  attempt.score = score;
  attempt.passed = passed;

  res.json({ score, passed, minScore: cert.minScore });
}

export const submitExam = (req, res) => {
  try {
    const { attemptId, answers } = req.body;
    if (!attemptId || !answers) {
      return res.status(400).json({ error: "Datos incompletos" });
    }

    // Evaluar el examen
    const result = evaluateExam(answers, BANK_JS);

    // Guardar resultado en memoria (si tienes arreglo global)
    // attempts.find(a => a.id === attemptId).result = result;

    return res.json(result);
  } catch (err) {
    console.error("Error en submitExam:", err);
    res.status(500).json({ error: "Error interno al evaluar" });
  }
};
