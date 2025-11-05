import { Router } from "express";
import { send } from "../controllers/contact.controller.js";
const r = Router();
r.post("/", send);
export default r;
