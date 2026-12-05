import { queryKeys } from "@/lib/queryKeys";
import { apiFetch } from "@/lib/api";
import { type CatalogResponse } from "@machlah/shared";
import { useQuery } from "@tanstack/react-query";

export const useCatalog = () => {
	return useQuery({
		queryKey: queryKeys.catalog,
		queryFn: () => apiFetch<CatalogResponse>("/catalog"),
		staleTime: 5 * 60 * 1000,
	});
};
