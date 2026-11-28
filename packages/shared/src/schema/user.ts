import { z } from "zod";

export const userSchema = z.object({
	name: z
		.string()
		.min(1, "This field is required")
		.max(40, "name cannot be more than 40 characters"),
	email: z.email(),
});
