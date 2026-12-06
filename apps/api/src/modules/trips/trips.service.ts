import type { AddTripItemData, UpdateTripItemData } from "@machlah/shared";
import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";
import { NotFoundError } from "../../errors/AppErrors";

export const getCurrentTripService = async (member: CurrentMember) => {
	return await prisma.trip.findFirst({
		where: { householdId: member.householdId, status: "OPEN" },
		select: {
			id: true,
			createdBy: { select: { name: true } },
			createdAt: true,
			items: {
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

export const addTripItemService = async (
	member: CurrentMember,
	data: AddTripItemData,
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
		let trip = await tx.trip.findFirst({
			where: { householdId: member.householdId, status: "OPEN" },
		});
		if (!trip) {
			trip = await tx.trip.create({
				data: { createdById: member.id, householdId: member.householdId },
			});
		}
		const tripItem = await tx.tripItem.create({
			data: {
				tripId: trip.id,
				catalogItemId: data.catalogItemId,
				quantity: data.quantity,
				addedById: member.id,
				note: data.note || null,
			},
		});

		return tripItem;
	});
};

export const updateTripItemService = async (
	member: CurrentMember,
	itemId: string,
	data: UpdateTripItemData,
) => {
	await ensureItemInOpenTrip(member, itemId);
	return await prisma.tripItem.update({
		where: { id: itemId },
		data: {
			...(data.quantity !== undefined ? { quantity: data.quantity } : {}),
			...(data.note !== undefined ? { note: data.note || null } : {}),
		},
	});
};
export const deleteTripItemService = async (
	member: CurrentMember,
	itemId: string,
) => {
	await ensureItemInOpenTrip(member, itemId);
	await prisma.tripItem.delete({
		where: { id: itemId },
	});
};
const ensureItemInOpenTrip = async (member: CurrentMember, itemId: string) => {
	const tripItem = await prisma.tripItem.findFirst({
		where: {
			id: itemId,
			trip: { householdId: member.householdId, status: "OPEN" },
		},
	});
	if (!tripItem) throw new NotFoundError("No item was found");
};
