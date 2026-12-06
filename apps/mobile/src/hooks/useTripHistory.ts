import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { TripHistoryResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useTripHistory = () => {
	return useQuery({
		queryKey: queryKeys.tripHistory,
		queryFn: () => apiFetch<TripHistoryResponse>("/trips/history"),
	});
};
