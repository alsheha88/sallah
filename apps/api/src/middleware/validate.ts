import type { RequestHandler } from "express";
import { ValidationError } from "../errors/AppErrors";
import type z from "zod";

export const validate = (schema: z.ZodType) => {
	const middleware: RequestHandler = (req, _res, next) => {
		const result = schema.safeParse(req.body);

		if (!result.success)
			throw new ValidationError(
				"Failed to validate request data",
				result.error.issues,
			);
		req.body = result.data;

		next();
	};

	return middleware;
};

