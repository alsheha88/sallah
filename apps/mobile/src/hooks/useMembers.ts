import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type { MembersResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useMembers = () => {
	return useQuery({
		queryKey: queryKeys.members,
		queryFn: () => apiFetch<MembersResponse>("/households/members"),
	});
};
