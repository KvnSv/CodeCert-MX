import { sessions } from "../data/users.js";

export function authRequired(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "Unauthorized" });

  const token = auth.split(" ")[1];
  const session = sessions.find(s => s.token === token);
  if (!session) return res.status(401).json({ error: "Unauthorized" });

  req.userId = session.userId;
  next();
}
