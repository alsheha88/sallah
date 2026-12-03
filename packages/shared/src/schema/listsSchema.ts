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
		status: "NEEDED" | "TAKEN" | "UNAVAILABLE";
		quantity: string;
		note: string | null;
		addedBy: {
			name: string;
		} | null;
		catalogItem: {
			name: string;
			id: string;
		};
	}[];
};
