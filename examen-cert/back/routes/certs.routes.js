import { Router } from "express";
import { authRequired } from "../middleware/authRequired.js";
import { download } from "../controllers/certs.controller.js";
const r = Router();
r.get("/:attemptId/pdf", authRequired, download); // protegida
export default r;
