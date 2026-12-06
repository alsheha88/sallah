import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { CurrentTripResponse, StartTripData } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useStartTrip = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (data: StartTripData) =>
			apiFetch<CurrentTripResponse>("/trips", {
				method: "POST",
				body: data,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.currentTrip }),
	});
};
