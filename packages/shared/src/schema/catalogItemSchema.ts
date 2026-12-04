export type CatalogResponse = {
	items: CatalogItem[];
};

export type CatalogItem = {
	name: string;
	id: string;
	imageUrl: string | null;
	category: Category;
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
