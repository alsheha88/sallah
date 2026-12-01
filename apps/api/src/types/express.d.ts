import type { Member } from "../generated/prisma/client";

type CurrentMember = Omit<Member, "deviceKeyHash" | "createdAt">;

declare global {
	namespace Express {
		interface Request {
			member?: CurrentMember;
		}
	}
}
