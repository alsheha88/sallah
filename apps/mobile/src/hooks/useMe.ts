import { apiFetch } from "@/lib/api";
import { MeResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useMe = () => {
	return useQuery({
		queryKey: ["me"],
		queryFn: () =>
			apiFetch<MeResponse>("/households/me", {
				method: "GET",
			}),
	});
};
