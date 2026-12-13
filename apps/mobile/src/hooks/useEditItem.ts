import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type {
	CreateCatalogItemResponse,
	CurrentTrip,
	ItemFormData,
	TripItemResponse,
} from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Edit mode of the item form: the catalog fields and the list item fields
// are independent, so both requests run at the same time.
export const useEditItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			data,
			item,
		}: {
			data: ItemFormData;
			item: CurrentTrip["items"][number];
		}) =>
			Promise.all([
				apiFetch<CreateCatalogItemResponse>(`/catalog/${item.catalogItem.id}`, {
					method: "PATCH",
					body: { name: data.name, category: data.category },
				}),
				apiFetch<TripItemResponse>(`/trips/current/items/${item.id}`, {
					method: "PATCH",
					body: { quantity: data.quantity, note: data.note },
				}),
			]),
		onSuccess: () =>
			Promise.all([
				queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
				queryClient.invalidateQueries({ queryKey: queryKeys.catalog }),
				queryClient.invalidateQueries({ queryKey: queryKeys.usual }),
			]),
	});
};
