import z from "zod";
import type { Category } from "./catalogItemSchema";

export type CurrentListResponse = {
	list: CurrentList | null;
};

export type CurrentList = {
	id: string;
	createdAt: string;
	createdBy: {
		name: string;
	} | null;
	listItems: {
		id: string;
		createdAt: string;
		status: ItemStatus;
		quantity: number;
		note: string | null;
		addedBy: {
			name: string;
		} | null;
		catalogItem: {
			id: string;
			name: string;
			imageUrl: string | null;
			category: Category;
		};
	}[];
};
export type ItemStatus = "NEEDED" | "TAKEN" | "UNAVAILABLE";
export type ListItemResponse = {
	listItem: ListItem;
};

export type ListItem = {
	id: string;
	createdAt: string;
	status: ItemStatus;
	quantity: number;
	addedById: string | null;
	handledById: string | null;
	handledAt: string | null;
	note: string | null;
	listId: string;
	catalogItemId: string;
};

export const addListItemSchema = z.object({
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

export const updateListItemSchema = z.object({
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

export type AddListItemData = z.infer<typeof addListItemSchema>;
export type UpdateListItemData = z.infer<typeof updateListItemSchema>;
