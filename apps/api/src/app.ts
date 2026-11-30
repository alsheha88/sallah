import express from "express";
import { prisma } from "./lib/prisma";
import { logger } from "./lib/logger";
import { pinoHttp } from "pino-http";
import { errorHandler } from "./middleware/errorHandler";
import { NotFoundError } from "./errors/AppErrors";

const app = express();
app.use(pinoHttp({ logger }));
app.use(express.json());

app.get("/health", async (_req, res, next) => {
	const householdCount = await prisma.household.count();
	res.json({ count: householdCount, status: "OK" });
});
app.use((_req, _res, next) => {
	next(new NotFoundError("Route not found"));
});

app.use(errorHandler);

export default app;
