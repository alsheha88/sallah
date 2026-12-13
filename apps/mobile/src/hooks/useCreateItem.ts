import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type {
	CreateCatalogItemResponse,
	ItemFormData,
	TripItemResponse,
} from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Add mode of the item form: create the catalog item, then add it to the list.
// The second request needs the first one's id, so they run in order.
export const useCreateItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (data: ItemFormData) => {
			const { catalogItem } = await apiFetch<CreateCatalogItemResponse>(
				"/catalog",
				{
					method: "POST",
					body: { name: data.name, category: data.category },
				},
			);

			return apiFetch<TripItemResponse>("/trips/current/items", {
				method: "POST",
				body: {
					catalogItemId: catalogItem.id,
					quantity: data.quantity,
					note: data.note,
				},
			});
		},
		onSuccess: () =>
			Promise.all([
				queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
				queryClient.invalidateQueries({ queryKey: queryKeys.catalog }),
				queryClient.invalidateQueries({queryKey: queryKeys.usual})
			]),
	});
};
