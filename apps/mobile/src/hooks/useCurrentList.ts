import { apiFetch } from "@/lib/api";
import { CurrentListResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useCurrentList = () => {
	return useQuery({
		queryKey: ["currentList"],
		queryFn: () => apiFetch<CurrentListResponse>("/lists/current"),
	});
};
