import express from "express";
import cors from "cors";
import morgan from "morgan";

import healthRouter from "./routes/HealthRoute";
import ErrorMiddleware from "./middlewares/ErrorMiddleware";
import cEFRLevelRouter from "./routes/CEFRLevelRoute";
import rankRouter from "./routes/RankRoute";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/health", healthRouter);
app.use("/api/cefr-levels", cEFRLevelRouter);
app.use("/api/ranks", rankRouter);


app.use(ErrorMiddleware);

export default app;