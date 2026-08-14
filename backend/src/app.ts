import express from "express";
import cors from "cors";
import morgan from "morgan";

import healthRouter from "./routes/HealthRoute";
import ErrorMiddleware from "./middlewares/ErrorMiddleware";
import cEFRLevelRouter from "./routes/CEFRLevelRoute";
import rankRouter from "./routes/RankRoute";
import userRouter from "./routes/UserRoute";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/health", healthRouter);
app.use("/api/cefr-levels", cEFRLevelRouter);
app.use("/api/ranks", rankRouter);
app.use("/api/users", userRouter);


app.use(ErrorMiddleware);

export default app;