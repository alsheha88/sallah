import type {
	AddTripItemData,
	MarkItemData,
	StartTripData,
	UpdateTripItemData,
} from "@machlah/shared";
import { prisma } from "../../lib/prisma";
import type { CurrentMember } from "../../types/express";
import { ConflictError, NotFoundError } from "../../errors/AppErrors";
import type { Trip } from "../../generated/prisma/client";

const ensureItemInOpenTrip = async (member: CurrentMember, itemId: string) => {
	const tripItem = await prisma.tripItem.findFirst({
		where: {
			id: itemId,
			trip: { householdId: member.householdId, status: "OPEN" },
		},
	});
	if (!tripItem) throw new NotFoundError("No item was found");

	return tripItem;
};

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
					needsRecheck: true,
					catalogItem: {
						select: {
							id: true,
							name: true,
							imageUrl: true,
							category: true,
						},
					},
					addedBy: { select: { name: true, role: true } },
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

	const trip = await prisma.trip.findFirst({
		where: { householdId: member.householdId, status: "OPEN" },
	});
	if (!trip) throw new NotFoundError("Start a trip first");

	return await prisma.tripItem.create({
		data: {
			tripId: trip.id,
			catalogItemId: data.catalogItemId,
			quantity: data.quantity,
			addedById: member.id,
			note: data.note || null,
		},
	});
};

export const updateTripItemService = async (
	member: CurrentMember,
	itemId: string,
	data: UpdateTripItemData,
) => {
	const { status } = await ensureItemInOpenTrip(member, itemId);
	const wasMarked = status !== "NEEDED";
	return await prisma.tripItem.update({
		where: { id: itemId },
		data: {
			...(data.quantity !== undefined ? { quantity: data.quantity } : {}),
			...(data.note !== undefined ? { note: data.note || null } : {}),
			...(wasMarked
				? {
						status: "NEEDED",
						needsRecheck: true,
						handledById: null,
						handledAt: null,
					}
				: {}),
		},
	});
};
export const deleteTripItemService = async (
	member: CurrentMember,
	itemId: string,
) => {
	const { status } = await ensureItemInOpenTrip(member, itemId);
	if (status !== "NEEDED")
		throw new ConflictError("The driver already marked this item");
	await prisma.tripItem.delete({
		where: { id: itemId },
	});
};

export const startTripService = async (
	member: CurrentMember,
	data: StartTripData,
) => {
	return await prisma.$transaction(async (tx) => {
		const existingTrip = await tx.trip.findFirst({
			where: { householdId: member.householdId, status: "OPEN" },
		});
		if (existingTrip) throw new ConflictError("A trip is already open");
		const trip = await tx.trip.create({
			data: { createdById: member.id, householdId: member.householdId },
		});
		if (data.fromTripId) {
			const oldTrip = await tx.trip.findFirst({
				where: {
					householdId: member.householdId,
					id: data.fromTripId,
					status: "DONE",
				},
				select: {
					items: {
						where: { catalogItem: { archived: false } },
						select: { quantity: true, note: true, catalogItemId: true },
					},
				},
			});
			if (!oldTrip) throw new NotFoundError("Trip not found");

			await tx.tripItem.createMany({
				data: oldTrip.items.map((item) => ({
					quantity: item.quantity,
					catalogItemId: item.catalogItemId,
					note: item.note,
					tripId: trip.id,
					addedById: member.id,
				})),
			});
		}

		return trip.id;
	});
};

export const cancelTripService = async (member: CurrentMember) => {
	const trip = await prisma.trip.findFirst({
		where: { householdId: member.householdId, status: "OPEN" },
	});
	if (!trip) throw new NotFoundError("No open trip");
	const items = await prisma.tripItem.count({
		where: { tripId: trip.id },
	});
	if (items > 0) throw new ConflictError("Remove the items first");
	await prisma.trip.delete({
		where: { id: trip.id, householdId: member.householdId, status: "OPEN" },
	});
};

export const getTripHistoryService = async (member: CurrentMember) => {
	const trips = await prisma.trip.findMany({
		where: { householdId: member.householdId, status: "DONE" },
		select: {
			id: true,
			closedAt: true,
			createdAt: true,
			createdBy: { select: { name: true } },
			items: { select: { status: true } },
		},
		orderBy: { closedAt: "desc" },
		take: 20,
	});

	const tripHistory = trips.map((trip) => {
		const { items, ...rest } = trip;
		const boughtCount = items.filter((item) => item.status === "TAKEN").length;
		const notFoundCount = items.filter(
			(item) => item.status === "UNAVAILABLE",
		).length;

		return { ...rest, boughtCount, notFoundCount };
	});

	return tripHistory;
};

export const markTripItemService = async (
	member: CurrentMember,
	itemId: string,
	data: MarkItemData,
) => {
	await ensureItemInOpenTrip(member, itemId);
	const isUndo = data.status === "NEEDED";

	return await prisma.tripItem.update({
		where: { id: itemId },
		data: {
			status: data.status,
			handledById: isUndo ? null : member.id,
			handledAt: isUndo ? null : new Date(),
			needsRecheck: false,
		},
	});
};

export const finishTripService = async (member: CurrentMember) => {
	const openTrip = await prisma.trip.findFirst({
		where: { householdId: member.householdId, status: "OPEN" },
	});
	if (!openTrip) throw new NotFoundError("No open trip");

	await prisma.$transaction(async (tx) => {
		await tx.tripItem.updateMany({
			where: { tripId: openTrip.id, status: "NEEDED" },
			data: {
				status: "UNAVAILABLE",
				handledById: member.id,
				handledAt: new Date(),
				needsRecheck: false,
			},
		});
		await tx.trip.updateMany({
			where: { id: openTrip.id, status: "OPEN" },
			data: {
				status: "DONE",
				closedById: member.id,
				closedAt: new Date(),
			},
		});
	});
};

// One finished trip, for the past trip screen. Same item shape as the current
// trip, plus who finished it and when.
export const getTripService = async (member: CurrentMember, tripId: string) => {
	const trip = await prisma.trip.findFirst({
		where: { id: tripId, householdId: member.householdId, status: "DONE" },
		select: {
			id: true,
			createdAt: true,
			closedAt: true,
			createdBy: { select: { name: true } },
			closedBy: { select: { name: true } },
			items: {
				select: {
					id: true,
					quantity: true,
					note: true,
					status: true,
					createdAt: true,
					needsRecheck: true,
					catalogItem: {
						select: { id: true, name: true, imageUrl: true, category: true },
					},
					addedBy: { select: { name: true, role: true } },
				},
				orderBy: { createdAt: "asc" },
			},
		},
	});
	if (!trip) throw new NotFoundError("Trip not found");

	return trip;
};
