import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Owner only: the removed member's phone loses access on its next request.
export const useRemoveMember = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (memberId: string) =>
			apiFetch<null>(`/households/members/${memberId}`, { method: "DELETE" }),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: queryKeys.members }),
	});
};
