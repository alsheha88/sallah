import { z } from "zod";

export const createHouseholdSchema = z.object({
	householdName: z
		.string()
		.trim()
		.min(1, "Household name is required")
		.max(40, "name cannot be more than 40 characters"),
	ownerName: z
		.string()
		.trim()
		.min(1, "Your name is required")
		.max(40, "name cannot be more than 40 characters"),
});

export type CreateHouseholdData = z.infer<typeof createHouseholdSchema>;
