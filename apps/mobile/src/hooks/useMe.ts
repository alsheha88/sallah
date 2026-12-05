import { queryKeys } from "@/lib/queryKeys";
import { apiFetch } from "@/lib/api";
import { MeResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useMe = () => {
	return useQuery({
		queryKey: queryKeys.me,
		queryFn: () =>
			apiFetch<MeResponse>("/households/me", {
				method: "GET",
			}),
	});
};
