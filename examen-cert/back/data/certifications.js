// 4 certificaciones (solo una activa: JS). Las demás deshabilitadas con mensaje y fecha.
export const CERTS = [
  { id: "js",  name: "Certificación JavaScript",  minScore: 60, timeMinutes: 12, price: 350, active: true,  availableFrom:"Disponible ya" },
  { id: "ts",  name: "Certificación TypeScript",  minScore: 65, timeMinutes: 15, price: 400, active: false, availableFrom:"Disponible 15/12/2025" },
  { id: "node",name: "Certificación Node.js",     minScore: 70, timeMinutes: 15, price: 450, active: false, availableFrom:"Disponible 22/01/2026" },
  { id: "react",name:"Certificación React",       minScore: 70, timeMinutes: 18, price: 500, active: false, availableFrom:"Disponible 10/02/2026" }
];
