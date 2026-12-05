import type { AddListItemData, UpdateListItemData } from "@machlah/shared";
import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";
import { NotFoundError } from "../../errors/AppErrors";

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
							imageUrl: true,
							category: true,
						},
					},
					addedBy: { select: { name: true } },
				},
				orderBy: { createdAt: "asc" },
			},
		},
	});
};

export const addListItemService = async (
	member: CurrentMember,
	data: AddListItemData,
) => {
	const catalogItem = await prisma.catalogItem.findUnique({
		where: {
			id: data.catalogItemId,
			householdId: member.householdId,
			archived: false,
		},
	});
	if (!catalogItem) throw new NotFoundError("Catalog item not found");
	return await prisma.$transaction(async (tx) => {
		let list = await tx.shoppingList.findFirst({
			where: { householdId: member.householdId, status: "OPEN" },
		});
		if (!list) {
			list = await tx.shoppingList.create({
				data: { createdById: member.id, householdId: member.householdId },
			});
		}
		const listItem = await tx.listItem.create({
			data: {
				listId: list.id,
				catalogItemId: data.catalogItemId,
				quantity: data.quantity,
				addedById: member.id,
				note: data.note || null,
			},
		});

		return listItem;
	});
};

export const updateListItemService = async (
	member: CurrentMember,
	itemId: string,
	data: UpdateListItemData,
) => {
	await ensureItemInOpenList(member, itemId);
	return await prisma.listItem.update({
		where: { id: itemId },
		data: {
			...(data.quantity !== undefined ? { quantity: data.quantity } : {}),
			...(data.note !== undefined ? { note: data.note || null } : {}),
		},
	});
};
export const deleteListItemService = async (
	member: CurrentMember,
	itemId: string,
) => {
	await ensureItemInOpenList(member, itemId);
	await prisma.listItem.delete({
		where: { id: itemId },
	});
};
const ensureItemInOpenList = async (member: CurrentMember, itemId: string) => {
	const listItem = await prisma.listItem.findFirst({
		where: {
			id: itemId,
			list: { householdId: member.householdId, status: "OPEN" },
		},
	});
	if (!listItem) throw new NotFoundError("No item was found");
};
