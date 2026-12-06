import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCancelTrip = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: () => apiFetch<null>("/trips/current", { method: "DELETE" }),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
	});
};
