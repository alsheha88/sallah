import type { RequestHandler } from "express";
import type { Role } from "../generated/prisma/enums";
import { getMember } from "./requireDevice";
import { ForbiddenError } from "../errors/AppErrors";

export const requireRole = (...roles: Role[]) => {
	const checkRole: RequestHandler = (req, _res, next) => {
		const member = getMember(req);
		if (!roles.includes(member.role)) throw new ForbiddenError("Forbidden");

		next();
	};

    return checkRole;
};
