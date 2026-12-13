import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type {
	CreateCatalogItemData,
	CreateCatalogItemResponse,
} from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useEditCatalogItem = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			itemId,
			...body
		}: CreateCatalogItemData & { itemId: string }) =>
			apiFetch<CreateCatalogItemResponse>(`/catalog/${itemId}`, {
				method: "PATCH",
				body,
			}),
		onSuccess: async () =>
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: queryKeys.usual }),
				queryClient.invalidateQueries({ queryKey: queryKeys.catalog }),
				queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
			]),
	});
};
