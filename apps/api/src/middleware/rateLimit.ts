import { rateLimit } from "express-rate-limit";

export const joinLimiter = rateLimit({
	limit: 10,
	legacyHeaders: false,
	windowMs: 15 * 60 * 1000,
	message: {
		error: {
			message: "Too many requests, please try again later.",
			code: "TOO_MANY_REQUESTS",
		},
	},
});
