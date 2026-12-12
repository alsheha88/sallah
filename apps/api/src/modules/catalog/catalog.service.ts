import type {
	CreateCatalogItemData,
	UpdateCatalogItemData,
} from "@machlah/shared";
import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";
import { ConflictError, NotFoundError } from "../../errors/AppErrors";

const ensureNameAvailable = async (
	member: CurrentMember,
	name: string,
	excludedId?: string,
) => {
	const existingItem = await prisma.catalogItem.findFirst({
		where: {
			name: { equals: name, mode: "insensitive" },
			householdId: member.householdId,
			...(excludedId ? { id: { not: excludedId } } : {}),
		},
	});
	if (existingItem)
		throw new ConflictError("Catalog item with this name already exists");
};

export const getCatalogService = async (member: CurrentMember) => {
	return await prisma.catalogItem.findMany({
		where: { householdId: member.householdId, archived: false },
		select: {
			id: true,
			name: true,
			category: true,
			imageUrl: true,
			pinned: true,
		},
		orderBy: { name: "asc" },
	});
};

export const createCatalogItemService = async (
	member: CurrentMember,
	data: CreateCatalogItemData,
) => {
	await ensureNameAvailable(member, data.name);
	const catalogItem = await prisma.catalogItem.create({
		data: {
			name: data.name,
			category: data.category,
			householdId: member.householdId,
			createdById: member.id,
		},
		select: {
			id: true,
			name: true,
			imageUrl: true,
			category: true,
			pinned: true,
		},
	});

	return catalogItem;
};

export const updateCatalogItemService = async (
	member: CurrentMember,
	itemId: string,
	data: UpdateCatalogItemData,
) => {
	const itemQuery = await prisma.catalogItem.findFirst({
		where: { id: itemId, householdId: member.householdId },
	});
	if (!itemQuery) throw new NotFoundError("Item not found");
	await ensureNameAvailable(member, data.name, itemId);

	const catalogItem = await prisma.catalogItem.update({
		where: { householdId: member.householdId, id: itemId },
		data: {
			name: data.name,
			category: data.category,
			...(data.pinned !== undefined ? { pinned: data.pinned } : {}),
		},
		select: {
			id: true,
			name: true,
			category: true,
			imageUrl: true,
			pinned: true,
		},
	});

	return catalogItem;
};

export const getUsualCatalogItemsService = async (member: CurrentMember) => {
	const trips = await prisma.trip.findMany({
		where: { householdId: member.householdId, status: "DONE" },
		orderBy: { closedAt: "desc" },
		take: 10,
		select: { id: true },
	});
	const doneTrips = trips.map((trip) => trip.id);
	const frequentList = await prisma.tripItem.groupBy({
		by: ["catalogItemId"],
		where: { tripId: { in: doneTrips }, status: "TAKEN" },
		having: {
			catalogItemId: { _count: { gte: 3 } },
		},
	});
	const frequentIds = frequentList.map((item) => item.catalogItemId);

	const items = await prisma.catalogItem.findMany({
		where: {
			householdId: member.householdId,
			archived: false,
			OR: [{ pinned: true }, { id: { in: frequentIds } }],
		},
		select: {
			id: true,
			name: true,
			category: true,
			imageUrl: true,
			pinned: true,
		},
		orderBy: { name: "asc" },
	});

	return items;
};
