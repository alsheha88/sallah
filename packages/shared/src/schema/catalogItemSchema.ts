import z from "zod";
import { addTripItemSchema } from "./tripsSchema";

export type CatalogResponse = {
	items: CatalogItem[];
};

export const ITEM_STATUSES = ["NEEDED", "TAKEN", "UNAVAILABLE"] as const;

export type ItemStatus = (typeof ITEM_STATUSES)[number];

export type CatalogItem = {
	name: string;
	id: string;
	imageUrl: string | null;
	category: Category;
	pinned: boolean;
};

export const CATEGORIES = [
	"VEGETABLES",
	"FRUIT",
	"DAIRY",
	"MEAT",
	"BAKERY",
	"PANTRY",
	"DRINKS",
	"CLEANING",
	"LAUNDRY",
	"DISPOSABLES",
	"OTHER",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const createCatalogItemSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "This field is required")
		.max(40, "Item name cannot be more than 40 characters"),
	category: z.enum(CATEGORIES, { error: "Choose a shop section" }),
	pinned: z.boolean().optional(),
});

export const markItemSchema = z.object({
	status: z.enum(ITEM_STATUSES),
});

export type MarkItemData = z.infer<typeof markItemSchema>;
export const updateCatalogItemSchema = createCatalogItemSchema;

export type UpdateCatalogItemData = z.infer<typeof updateCatalogItemSchema>;
export type CreateCatalogItemData = z.infer<typeof createCatalogItemSchema>;

export const itemFormSchema = createCatalogItemSchema.extend({
	quantity: addTripItemSchema.shape.quantity,
	note: addTripItemSchema.shape.note,
});

export type ItemFormData = z.infer<typeof itemFormSchema>;
export type CreateCatalogItemResponse = { catalogItem: CatalogItem };
