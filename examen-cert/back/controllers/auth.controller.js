import crypto from "crypto";
import { users, sessions } from "../data/users.js";

export function login(req,res){
  const { account, password } = req.body || {};
  const user = users.find(u => u.account===account && u.password===password);
  if(!user) return res.status(401).json({ ok:false, message:"Credenciales inválidas" });

  const token = crypto.randomUUID();            // ← PROHIBIDO JWT, aquí cumples
  sessions.push({ token, userId: user.id });

  console.log(`Acceso al  /api/auth/login  y ${user.fullName}`); // evidencia
  res.json({ ok:true, token, user: { id:user.id, account:user.account, fullName:user.fullName } });
}
