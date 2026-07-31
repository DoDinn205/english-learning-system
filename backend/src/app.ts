import express from "express";
import cors from "cors";
import morgan from "morgan";

import healthRouter from "./routes/HealthRoute";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/health", healthRouter);

export default app;