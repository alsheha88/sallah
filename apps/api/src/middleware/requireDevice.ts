// Types
import type { RequestHandler, Request } from "express";
// Error Handlers
import { UnauthorizedError } from "../errors/AppErrors";
// Library
import { hashDeviceKey } from "../lib/deviceKey";
import { prisma } from "../lib/prisma";

export const requireDevice: RequestHandler = async (req, _res, next) => {
	const authorization = req.headers.authorization;
	const fiveMinutes = 5 * 60 * 1000;

	if (!authorization || !authorization.startsWith("Bearer "))
		throw new UnauthorizedError("Unauthorized");

	const deviceKey = authorization.slice(7);

	const deviceKeyHash = hashDeviceKey(deviceKey);

	const member = await prisma.member.findUnique({
		where: { deviceKeyHash, removedAt: null },
		select: {
			id: true,
			name: true,
			role: true,
			lastSeenAt: true,
			householdId: true,
		},
	});
	if (!member) throw new UnauthorizedError("Unauthorized");

	if (Date.now() - member.lastSeenAt.getTime() > fiveMinutes) {
		await prisma.member.update({
			where: { id: member.id },
			data: { lastSeenAt: new Date() },
		});
	}
	req.member = member;

	next();
};

export const getMember = (req: Request) => {
	if (req.member) {
		return req.member;
	}

	throw new Error("requireDevice is missing on this route");
};
