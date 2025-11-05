// 6 usuarios predefinidos (sin DB). paid es por certificación.
export const users = [
  { id: 1, account: "alice",   password: "123", fullName: "Alice Pérez",   city:"Aguascalientes", paid: {} },
  { id: 2, account: "bob",     password: "123", fullName: "Bob García",    city:"Aguascalientes", paid: {} },
  { id: 3, account: "kevin",   password: "123", fullName: "Kevin Saldivar",city:"Aguascalientes", paid: {} },
  { id: 4, account: "diana",   password: "123", fullName: "Diana López",   city:"Aguascalientes", paid: {} },
  { id: 5, account: "carlos",  password: "123", fullName: "Carlos Ruiz",   city:"Aguascalientes", paid: {} },
  { id: 6, account: "sofia",   password: "123", fullName: "Sofía Torres",  city:"Aguascalientes", paid: {} }
];

// memoria de sesiones y attempts
export const sessions = [];       // { token, userId }
export const attempts = [];       // { id, userId, certId, questions:[...], answers:[], passed:boolean|null, score:number|null }
export const contacts = [];       // { name,email,message, ts }
