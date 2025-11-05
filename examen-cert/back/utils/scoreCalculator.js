// ===============================
//  MÓDULO DE CALIFICACIÓN EXAMEN JS
// ===============================

// Respuestas correctas (orden 1–16)
export const ANSWERS_JS = [
  "Object", "===", "const", "'object'", "join()", "break",
  "// comentario", "try/catch", "push()", "JSON.parse()",
  "false", "let", "pop()", "undefined", "||", "forEach()"
];

/**
 * Evalúa las respuestas del examen y devuelve el resultado
 * @param {Array} userAnswers - arreglo con respuestas del usuario (texto o índice)
 * @param {Array} questions - banco de preguntas usado (puede venir de BANK_JS)
 * @returns {Object} resultado con calificación, aciertos y si aprobó
 */
export function evaluateExam(userAnswers = [], questions = []) {
  let correctCount = 0;

  // comparar respuesta usuario vs respuesta correcta
  questions.forEach((q, i) => {
    const userAnswer = userAnswers[i];
    const correctText = q.options[q.correct];
    if (
      (typeof userAnswer === "string" && userAnswer.trim() === correctText) ||
      (typeof userAnswer === "number" && q.options[userAnswer] === correctText)
    ) {
      correctCount++;
    }
  });

  const total = questions.length;
  const score = ((correctCount / total) * 100).toFixed(1);
  const passed = score >= 60;

  return {
    correctCount,
    total,
    score: Number(score),
    passed,
    minScore: 60,
    message: passed ? "¡Felicidades, has aprobado la certificación!" : "No alcanzaste el puntaje mínimo."
  };
}
