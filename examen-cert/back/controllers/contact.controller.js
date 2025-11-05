import { contacts } from "../data/users.js";
export function send(req,res){
  const { name, email, message } = req.body || {};
  contacts.push({ name, email, message, ts: Date.now() });
  console.log("CONTACTOS =>", contacts);         // imprime cada vez que se use el formulario
  res.json({ ok:true });
}
