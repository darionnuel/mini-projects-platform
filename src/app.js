import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { logger } from "./logger.js";
import { errorHandler } from "./middlewares/error.js";
import { projectsRouter } from "./modules/projects/routes.js";
import { applicationsRouter } from "./modules/applications/routes.js";
import authRouter from "./modules/auth/routes.js";

export const app = express();

app.use(helmet());

app.use(
  cors({
    origin: [process.env.PUBLIC_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(pinoHttp({ logger }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/projects", applicationsRouter);

app.use((_req, res) => res.status(404).json({ error: "Not Found" }));

app.use(errorHandler);
