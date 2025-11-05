import { users } from "../data/users.js";

export function pay(req,res){
  const { certId } = req.body || {};
  const user = users.find(u => u.id===req.userId);
  if (!user) return res.status(401).json({ error:"Unauthorized" });
  if (user.paid[certId]) return res.status(400).json({ error:"Pago duplicado" });
  user.paid[certId] = true;
  res.json({ ok:true });
}
