import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";

export const getCatalogService = async (member: CurrentMember) => {
	return await prisma.catalogItem.findMany({
		where: { householdId: member.householdId, archived: false },
		select: { id: true, name: true, category: true, imageUrl: true },
		orderBy: { name: "asc" },
	});
};
