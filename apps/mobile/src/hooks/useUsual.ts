import { apiFetch } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import { CatalogResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useUsual = () => {
	return useQuery({
		queryKey: queryKeys.usual,
		queryFn: () => apiFetch<CatalogResponse>("/catalog/usual"),
	});
};
