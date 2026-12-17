import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { TripDetailResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

// One finished trip, for the past trip screen.
export const useTrip = (tripId: string) => {
	return useQuery({
		queryKey: queryKeys.trip(tripId),
		queryFn: () => apiFetch<TripDetailResponse>(`/trips/${tripId}`),
	});
};
