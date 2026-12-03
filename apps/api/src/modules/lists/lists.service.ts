import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";

export const getCurrentListService = async (member: CurrentMember) => {
	return await prisma.shoppingList.findFirst({
		where: { householdId: member.householdId, status: "OPEN" },
		select: {
			id: true,
			createdBy: { select: { name: true } },
			createdAt: true,
			listItems: {
				select: {
					id: true,
					quantity: true,
					note: true,
					status: true,
					createdAt: true,
					catalogItem: {
						select: {
							id: true,
							name: true,
						},
					},
					addedBy: { select: { name: true } },
				},
				orderBy: { createdAt: "asc" },
			},
		},
	});
};
