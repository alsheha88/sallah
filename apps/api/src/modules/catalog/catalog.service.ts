import type { CreateCatalogItemData } from "@machlah/shared";
import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";
import { ConflictError } from "../../errors/AppErrors";

export const getCatalogService = async (member: CurrentMember) => {
	return await prisma.catalogItem.findMany({
		where: { householdId: member.householdId, archived: false },
		select: { id: true, name: true, category: true, imageUrl: true },
		orderBy: { name: "asc" },
	});
};

export const createCatalogItemService = async (
	member: CurrentMember,
	data: CreateCatalogItemData,
) => {
	const existingItem = await prisma.catalogItem.findFirst({
		where: {
			name: { equals: data.name, mode: "insensitive" },
			householdId: member.householdId,
		},
	});
	if (existingItem)
		throw new ConflictError("Catalog item with this name already exists");
	const catalogItem = await prisma.catalogItem.create({
		data: {
			name: data.name,
			category: data.category,
			householdId: member.householdId,
			createdById: member.id,
		},
		select: { id: true, name: true, imageUrl: true, category: true },
	});

	return catalogItem;
};
