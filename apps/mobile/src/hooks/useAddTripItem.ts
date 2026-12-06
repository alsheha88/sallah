import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { AddTripItemData, TripItemResponse } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddTripItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (body: AddTripItemData) =>
			apiFetch<TripItemResponse>("/trips/current/items", {
				method: "POST",
				body,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
	});
};
