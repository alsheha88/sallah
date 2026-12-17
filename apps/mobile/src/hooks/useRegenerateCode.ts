import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { RegenerateJoinCodeResponse } from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Owner only: replaces the join code, so the old one stops working.
export const useRegenerateCode = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () =>
			apiFetch<RegenerateJoinCodeResponse>("/households/join-code", {
				method: "POST",
			}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.me }),
	});
};
