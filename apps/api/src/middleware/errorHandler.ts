import type { NextFunction, Request, Response } from "express";
import { AppError, ValidationError } from "../errors/AppErrors";
import { Prisma } from "../generated/prisma/client";
import { logger } from "../lib/logger";

export const errorHandler = (
	err: Error,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	if (err instanceof ValidationError) {
		res.status(err.statusCode).json({
			error: { code: err.code, message: err.message, details: err.details },
		});
		return;
	}

	if (err instanceof AppError) {
		res
			.status(err.statusCode)
			.json({ error: { code: err.code, message: err.message } });

		return;
	}

	if (err instanceof Prisma.PrismaClientKnownRequestError) {
		if (err.code === "P2002") {
			res.status(409).json({
				error: {
					code: "CONFLICT",
					message: "A record with this value already exists",
				},
			});

			return;
		}
		if (err.code === "P2025") {
			res.status(404).json({
				error: { code: "NOT_FOUND", message: "Record not found" },
			});
			return;
		}
		if (err.code === "P2003") {
			res.status(409).json({
				error: {
					code: "CONFLICT",
					message: "This change conflicts with related data",
				},
			});
			return;
		}
	}

	logger.error({ err }, "Unhandled error");
	res.status(500).json({
		error: { code: "INTERNAL_ERROR", message: "Something went wrong" },
	});
};
