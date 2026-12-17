import z from "zod";
import type { Category, ItemStatus } from "./catalogItemSchema";

export type Role = "OWNER" | "HELPER" | "SHOPPER";

export type CurrentTripResponse = {
	trip: CurrentTrip | null;
};

export type CurrentTrip = {
	id: string;
	createdAt: string;
	createdBy: {
		name: string;
	} | null;
	items: {
		id: string;
		createdAt: string;
		status: ItemStatus;
		quantity: number;
		note: string | null;
		needsRecheck: boolean;
		addedBy: {
			name: string;
			role: Role;
		} | null;
		catalogItem: {
			id: string;
			name: string;
			imageUrl: string | null;
			category: Category;
		};
	}[];
};
export type TripItemResponse = {
	tripItem: TripItem;
};

export type TripItem = {
	id: string;
	createdAt: string;
	status: ItemStatus;
	quantity: number;
	addedById: string | null;
	handledById: string | null;
	handledAt: string | null;
	note: string | null;
	tripId: string;
	catalogItemId: string;
};

export type MarkItemResponse = {
	tripItem: {
		catalogItemId: string;
		quantity: number;
		note: string | null;
		status: ItemStatus;
		id: string;
		createdAt: string;
		addedById: string | null;
		handledById: string | null;
		handledAt: string | null;
		needsRecheck: boolean;
		tripId: string;
	};
};

export const addTripItemSchema = z.object({
	catalogItemId: z.uuid(),
	quantity: z
		.number()
		.int()
		.min(1, "Quantity must be at least 1")
		.max(99, "Quantity can't be more than 99"),
	note: z
		.string()
		.trim()
		.max(200, "Exceeded the limit of 200 characters")
		.optional(),
});

export const updateTripItemSchema = z.object({
	quantity: z
		.number()
		.int()
		.min(1, "Quantity must be at least 1")
		.max(99, "Quantity can't be more than 99")
		.optional(),
	note: z
		.string()
		.trim()
		.max(200, "Exceeded the limit of 200 characters")
		.nullish(),
});

export const startTripSchema = z.object({
	fromTripId: z.uuid().optional(),
});

export type TripSummary = {
	id: string;
	createdAt: string;
	closedAt: string;
	createdBy: { name: string } | null;
	boughtCount: number;
	notFoundCount: number;
};
export type TripHistoryResponse = { trips: TripSummary[] };
export type StartTripData = z.infer<typeof startTripSchema>;

export type AddTripItemData = z.infer<typeof addTripItemSchema>;
export type UpdateTripItemData = z.infer<typeof updateTripItemSchema>;

// A finished trip, for the past trip screen.
export type TripDetail = CurrentTrip & {
	closedAt: string;
	closedBy: { name: string } | null;
};
export type TripDetailResponse = { trip: TripDetail };
