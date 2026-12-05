import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { AddListItemData, ListItemResponse } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddListItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (body: AddListItemData) =>
			apiFetch<ListItemResponse>("/lists/current/items", {
				method: "POST",
				body,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentList }),
	});
};
