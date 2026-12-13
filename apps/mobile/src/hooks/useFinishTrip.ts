import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useFinishTrip = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: () =>
			apiFetch<null>("/trips/current/finish", { method: "POST" }),
		onSuccess: async () =>
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
				queryClient.invalidateQueries({ queryKey: queryKeys.tripHistory }),
				queryClient.invalidateQueries({ queryKey: queryKeys.usual }),
			]),
	});
};
