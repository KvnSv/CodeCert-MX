import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import examsRoutes from "./routes/exams.routes.js";
import certsRoutes from "./routes/certs.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import paymentsRoutes from "./routes/payments.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/exams", examsRoutes);
app.use("/api/certs", certsRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/payments", paymentsRoutes);

app.listen(3000, () => console.log("BACK levantado en http://localhost:3000"));
