import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { MarkItemData, MarkItemResponse } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useMarkItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ itemId, ...body }: MarkItemData & { itemId: string }) =>
			apiFetch<MarkItemResponse>(`/trips/current/items/${itemId}/status`, {
				method: "PATCH",
				body,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
	});
};
