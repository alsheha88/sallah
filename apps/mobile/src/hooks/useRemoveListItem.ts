import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useRemoveListItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (itemId: string) =>
			apiFetch<null>(`/lists/current/items/${itemId}`, {
				method: "DELETE",
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentList }),
	});
};
