// Packages
import express from "express";
import { pinoHttp } from "pino-http";
// Library
import { prisma } from "./lib/prisma";
import { logger } from "./lib/logger";
// Middleware
import { errorHandler } from "./middleware/errorHandler";
// Error Handler
import { NotFoundError } from "./errors/AppErrors";
// Routers
import householdRouter from "./modules/households/households.routes";
import tripsRouter from "./modules/trips/trip.routes";
import catalogRouter from "./modules/catalog/catalog.routes"

const app = express();
app.set("trust proxy", 1);
app.use(pinoHttp({ logger }));
app.use(express.json());

app.get("/health", async (_req, res) => {
	const householdCount = await prisma.household.count();
	res.json({ count: householdCount, status: "OK" });
});

app.use("/households", householdRouter);
app.use("/trips", tripsRouter);
app.use("/catalog", catalogRouter);
app.use((_req, _res, next) => {
	next(new NotFoundError("Route not found"));
});

app.use(errorHandler);

export default app;
