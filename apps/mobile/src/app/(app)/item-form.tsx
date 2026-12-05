import AppText from "@/components/AppText";
import Button from "@/components/Button";
import ItemForm from "@/components/ItemForm";
import Screen from "@/components/Screen";
import { useCurrentList } from "@/hooks/useCurrentList";
import { apiFetch } from "@/lib/api";
import {
	CreateCatalogItemData,
	CreateCatalogItemResponse,
	CreateHouseholdResponse,
	CurrentList,
	ItemFormData,
	ListItem,
	ListItemResponse,
} from "@machlah/shared";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { View } from "react-native";

export default function ItemFormScreen() {
	const { name, itemId } = useLocalSearchParams<{
		name?: string;
		itemId?: string;
	}>();
	const router = useRouter();
	const { data } = useCurrentList();
	const queryClient = useQueryClient();
	const item = itemId
		? data?.list?.listItems.find((i) => i.id === itemId)
		: undefined;
	const isEdit = itemId !== undefined;
	const {
		mutate: addItem,
		error: addError,
		isPending: isAdding,
	} = useMutation({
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
	const {
		mutate: editItem,
		error: editError,
		isPending: isEditing,
	} = useMutation({
		mutationFn: async ({
			data,
			item,
		}: {
			data: ItemFormData;
			item: CurrentList["listItems"][number];
		}) => {
			await Promise.all([
				apiFetch<CreateCatalogItemResponse>(`/catalog/${item.catalogItem.id}`, {
					method: "PATCH",
					body: {
						name: data.name,
						category: data.category,
					},
				}),
				apiFetch<ListItemResponse>(`/lists/current/items/${item.id}`, {
					method: "PATCH",
					body: {
						quantity: data.quantity,
						note: data.note,
					},
				}),
			]);
		},
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ["currentList"] }),
				queryClient.invalidateQueries({ queryKey: ["catalog"] }),
			]);
			router.back();
		},
	});
	if (isEdit && !item)
		return (
			<Screen
				edges={["bottom"]}
				className="items-center justify-center gap-4 px-6 py-8">
				<AppText variant="body-l">This item is no longer on the list</AppText>
				<Button
					label="Back"
					variant="secondary"
					onPress={() => router.back()}
				/>
			</Screen>
		);

	const defaultValues = item
		? {
				name: item.catalogItem.name,
				category: item.catalogItem.category,
				quantity: item.quantity,
				note: item.note ?? "",
			}
		: { name: name ?? "", quantity: 1, note: "" };
	const isSubmitting = isEdit ? isEditing : isAdding;
	const formHeader = isEdit ? "Shop section" : "New Item";
	const submitLabel = isEdit ? "Save" : "Add to list";
	const errorMessage = isEdit ? editError?.message : addError?.message;
	return (
		<Screen edges={["bottom"]} scroll>
			<ItemForm
				defaultValues={defaultValues}
				formHeader={formHeader}
				onSubmit={(data) => (item ? editItem({ data, item }) : addItem(data))}
				submitLabel={submitLabel}
				isSubmitting={isSubmitting}
				errorMessage={errorMessage}
			/>
		</Screen>
	);
}
