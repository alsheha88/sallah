import { z } from "zod";

export const createHouseholdSchema = z.object({
	householdName: z
		.string()
		.trim()
		.min(1, "Household name is required")
		.max(40, "Name cannot be more than 40 characters"),
	ownerName: z
		.string()
		.trim()
		.min(1, "Your name is required")
		.max(40, "Name cannot be more than 40 characters"),
});

export const joinHouseholdSchema = z.object({
	joinCode: z
		.string()
		.trim()
		.length(6, "The code has 6 characters")
		.toUpperCase(),
	memberName: z
		.string()
		.trim()
		.min(1, "Your name is required")
		.max(40, "Name cannot be more than 40 characters"),
	role: z.enum(["HELPER", "SHOPPER"], { error: "Choose your role" }),
});

export type CreateHouseholdData = z.infer<typeof createHouseholdSchema>;
export type JoinHouseholdData = z.infer<typeof joinHouseholdSchema>;

export type CreateHouseholdResponse = {
	household: {
		id: string;
		joinCode: string;
		name: string;
	};
	owner: {
		id: string;
		name: string;
		role: "OWNER";
		householdId: string;
	};
	deviceKey: string;
};
export type JoinHouseholdResponse = {
	household: {
		id: string;
		name: string;
	};
	member: {
		id: string;
		name: string;
		role: "HELPER" | "SHOPPER";
	};
	deviceKey: string;
};
export type MeResponse = {
	member: {
		role: "OWNER" | "HELPER" | "SHOPPER";
		name: string;
		id: string;
		lastSeenAt: string;
		householdId: string;
	};
	household: {
		joinCode: string;
		id: string;
		name: string;
	};
};

export type HouseholdMember = {
	id: string;
	name: string;
	role: "OWNER" | "HELPER" | "SHOPPER";
	lastSeenAt: string;
};
export type MembersResponse = { members: HouseholdMember[] };
export type RegenerateJoinCodeResponse = {
	id: string;
	name: string;
	joinCode: string;
};
