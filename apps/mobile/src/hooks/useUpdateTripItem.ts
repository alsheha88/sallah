import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { TripItemResponse, UpdateTripItemData } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// The item id travels with the variables, so one hook works for any item.
export const useUpdateTripItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			itemId,
			...body
		}: UpdateTripItemData & { itemId: string }) =>
			apiFetch<TripItemResponse>(`/trips/current/items/${itemId}`, {
				method: "PATCH",
				body,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
	});
};
