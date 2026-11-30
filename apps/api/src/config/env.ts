import "dotenv/config";
import z from "zod";

const envSchema = z.object({
	PORT: z.coerce.number().default(3000),
	NODE_ENV: z.enum(["production", "development"]).default("development"),
	DATABASE_URL: z.string(),
	DIRECT_URL: z.string(),
	LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]).default("info"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
	console.error(result.error);
	process.exit(1);
}

export const env = result.data;
