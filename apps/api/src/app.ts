import express from "express";
import { prisma } from "./lib/prisma";
import { logger } from "./lib/logger";
import { pinoHttp } from "pino-http";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(pinoHttp({ logger }));
app.use(express.json());

app.get("/health", async (_req, res) => {
	const householdCount = await prisma.household.count();
	res.json({ count: householdCount, status: "OK" });
});

app.use(errorHandler);

export default app;
