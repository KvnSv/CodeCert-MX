import PDFDocument from "pdfkit";
import { attempts, users } from "../data/users.js";
import { CERTS } from "../data/certifications.js";
import path from "path";
import url from "url";

export function download(req, res) {
  const { attemptId } = req.params;
  const attempt = attempts.find(a => a.id === attemptId && a.userId === req.userId);
  if (!attempt) return res.status(404).json({ error: "Attempt no encontrado" });
  if (!attempt.passed) return res.status(403).json({ error: "No aprobado" });

  const user = users.find(u => u.id === attempt.userId);
  const cert = CERTS.find(c => c.id === attempt.certId);

  res.setHeader("Content-Type", "application/pdf");
  const doc = new PDFDocument({ size: "A4", layout: "landscape", margin: 50 });
  doc.pipe(res);

  const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
  const img = p => path.join(__dirname, "../..", "front", "images", p);

  // ===== Fondo degradado =====
  try {
    doc.image(img("background.png"), 0, 0, { width: doc.page.width, height: doc.page.height });
  } catch (_) {}

  // ===== Marco exterior =====
  doc
    .rect(30, 30, doc.page.width - 60, doc.page.height - 60)
    .lineWidth(2)
    .strokeColor("#a78bfa")
    .stroke();

  // ===== Encabezado =====
  try {
    doc.image(img("logo.png"), 70, 45, { width: 100 });
  } catch (_) {}

  doc
    .font("Helvetica-Bold")
    .fontSize(22)
    .fillColor("#000000ff")
    .text(" CERTIFICATE OF COMPETENCE", 0, 55, { align: "center" });

  doc
    .font("Helvetica")
    .fontSize(12)
    .fillColor("#000000ff")
    .text("For successfully passing the examination to be recognized as a", 0, 80, { align: "center" });

  // ===== Nombre del certificado =====
  doc
    .font("Helvetica-Bold")
    .fontSize(20)
    .fillColor("#000000ff")
    .text(cert.name, 0, 105, { align: "center" });

  // ===== Nombre del usuario =====
  doc
    .font("Helvetica")
    .fontSize(12)
    .fillColor("#111827")
    .text("This certificate is proudly presented to", 0, 150, { align: "center" });

  doc
    .font("Helvetica-Bold")
    .fontSize(28)
    .fillColor("#0f172a")
    .text(user.fullName, 0, 175, { align: "center" });

  // ===== Línea de división =====
  doc
    .moveTo(150, 215)
    .lineTo(doc.page.width - 150, 215)
    .strokeColor("#a78bfa")
    .stroke();

  // ===== Detalles =====
  const infoY = 235;
  doc
    .font("Helvetica")
    .fontSize(12)
    .fillColor("#111827")
    .text(`Date: ${new Date().toLocaleDateString()}`, 0, infoY, { align: "center" })
    .text(`Location: ${user.city || "Aguascalientes, MX"}`, 0, infoY + 20, { align: "center" })
    .text(`Issued by: CodeCert MX`, 0, infoY + 40, { align: "center" });


 // ===== Firmas =====
const baseY = 400; // posición base
const textOffset = 100; // separación entre imagen y texto

try {
  doc.image(img("firma_instructor.png"), 150, baseY, { width: 150 });
} catch (_) {}

try {
  doc.image(img("firma_ceo.png"), doc.page.width - 300, baseY, { width: 150 });
} catch (_) {}

// Firma de la instructora
doc
  .font("Helvetica-Bold")
  .fillColor("#111827")
  .text("Dra. Kevin Galvez", 150, baseY + textOffset, {
    width: 150,
    align: "center",
  })
  .font("Helvetica")
  .fillColor("#475569")
  .text("Instructora", 150, baseY + textOffset + 15, {
    width: 150,
    align: "center",
  });

// Firma del CEO
doc
  .font("Helvetica-Bold")
  .fillColor("#111827")
  .text("Horacio Vázquez", doc.page.width - 300, baseY + textOffset, {
    width: 150,
    align: "center",
  })
  .font("Helvetica")
  .fillColor("#475569")
  .text("CEO, CodeCert MX", doc.page.width - 300, baseY + textOffset + 15, {
    width: 150,
    align: "center",
  });

  // ===== Pie de página =====
  doc
    .moveTo(100, doc.page.height - 70)
    .lineTo(doc.page.width - 100, doc.page.height - 70)
    .strokeColor("#a78bfa")
    .stroke();

  doc
    .fontSize(10)
    .fillColor("#475569")
    .text("© 2025 CodeCert MX — Certifica tu talento hoy", 0, doc.page.height - 60, { align: "center" });

  doc.end();
}
