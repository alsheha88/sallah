export type CatalogItemResponse = {
	name: string;
	id: string;
	imageUrl: string | null;
	category:
		| "VEGETABLES"
		| "FRUIT"
		| "DAIRY"
		| "MEAT"
		| "BAKERY"
		| "PANTRY"
		| "DRINKS"
		| "CLEANING"
		| "LAUNDRY"
		| "DISPOSABLES"
		| "OTHER";
};
