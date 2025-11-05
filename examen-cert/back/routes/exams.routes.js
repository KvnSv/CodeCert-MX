import { Router } from "express";
import { authRequired } from "../middleware/authRequired.js";
import { getMeta, start, submit } from "../controllers/exams.controller.js";
const r = Router();
r.get("/meta", getMeta);                 // pública para dibujar certificaciones
r.post("/start", authRequired, start);   // protegida
r.post("/submit", authRequired, submit); // protegida
export default r;
