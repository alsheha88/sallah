import ItemForm from "@/components/ItemForm";
import Screen from "@/components/Screen";
import { apiFetch } from "@/lib/api";
import {
	CreateCatalogItemData,
	CreateCatalogItemResponse,
	CreateHouseholdResponse,
	ItemFormData,
	ListItemResponse,
} from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ItemFormScreen() {
	const { name, itemId } = useLocalSearchParams<{
		name?: string;
		itemId?: string;
	}>();
	const queryClient = useQueryClient();
	const router = useRouter();
	const { mutate, error, isPending } = useMutation({
		mutationFn: async (data: ItemFormData) => {
			const { catalogItem } = await apiFetch<CreateCatalogItemResponse>(
				"/catalog",
				{
					method: "POST",
					body: { name: data.name, category: data.category },
				},
			);

			return apiFetch<ListItemResponse>("/lists/current/items", {
				method: "POST",
				body: {
					catalogItemId: catalogItem.id,
					quantity: data.quantity,
					note: data.note,
				},
			});
		},
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["currentList"] }),
				queryClient.invalidateQueries({ queryKey: ["catalog"] }),
			]);
			router.back();
		},
	});

	return (
		<Screen edges={["bottom"]} scroll>
			<ItemForm
				defaultValues={{ name: name ?? "", note: "", quantity: 1 }}
				formHeader={"New item"}
				onSubmit={(data) => mutate(data)}
				submitLabel={"Add to list"}
				isSubmitting={isPending}
				errorMessage={error?.message}
			/>
		</Screen>
	);
}
