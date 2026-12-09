import { queryKeys } from "@/lib/queryKeys";
import { apiFetch } from "@/lib/api";
import { CurrentTripResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useCurrentTrip = (options?: {
	refetchInterval: number | false;
}) => {
	return useQuery({
		queryKey: queryKeys.currentTrip,
		queryFn: () => apiFetch<CurrentTripResponse>("/trips/current"),
		refetchInterval: options?.refetchInterval,
	});
};
