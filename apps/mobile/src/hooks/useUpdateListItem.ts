import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { ListItemResponse, UpdateListItemData } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// The item id travels with the variables, so one hook works for any item.
export const useUpdateListItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			itemId,
			...body
		}: UpdateListItemData & { itemId: string }) =>
			apiFetch<ListItemResponse>(`/lists/current/items/${itemId}`, {
				method: "PATCH",
				body,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentList }),
	});
};
