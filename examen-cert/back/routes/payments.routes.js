import { Router } from "express";
import { authRequired } from "../middleware/authRequired.js";
import { pay } from "../controllers/payments.controller.js";
const r = Router();
r.post("/", authRequired, pay); // simulado, bandera booleana
export default r;
