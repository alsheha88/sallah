import type { Member } from "../generated/prisma/client";

type CurrentMember = Pick<
	Member,
	"id" | "name" | "role" | "householdId" | "lastSeenAt"
>;

declare global {
	namespace Express {
		interface Request {
			member?: CurrentMember;
		}
	}
}
