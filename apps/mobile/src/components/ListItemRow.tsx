import type {
	CurrentList,
	ListItemResponse,
	UpdateListItemData,
} from "@machlah/shared";
import { Pressable, View } from "react-native";
import ItemThumbnail from "./ItemThumbnail";
import AppText from "./AppText";
import { Plus, Minus, Trash } from "lucide-react-native";
import { useToken } from "@/theme/useToken";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import QuantityStepper from "./QuantityStepper";

type ListItemRowProps = {
	listItem: CurrentList["listItems"][number];
};
export default function ListItemRow({ listItem }: ListItemRowProps) {
	const queryClient = useQueryClient();
	const { mutate: updateQuantity, isPending: isUpdating } = useMutation({
		mutationFn: (body: UpdateListItemData) =>
			apiFetch<ListItemResponse>(`/lists/current/items/${listItem.id}`, {
				method: "PATCH",
				body,
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: ["currentList"] }),
	});
	const { mutate: removeItem, isPending: isRemoving } = useMutation({
		mutationFn: () =>
			apiFetch<null>(`/lists/current/items/${listItem.id}`, {
				method: "DELETE",
			}),
		onSuccess: () =>
			queryClient.invalidateQueries({ queryKey: ["currentList"] }),
	});
	const isBusy = isUpdating || isRemoving;
	const color = useToken("--text-secondary");
	return (
		<View className="px-4 py-3 flex-row gap-3 items-center bg-surface">
			<ItemThumbnail imageUrl={listItem.catalogItem.imageUrl} />
			<View className="gap-1 flex-1">
				<AppText variant="label-l" className="text-content-primary">
					{listItem.catalogItem.name}
				</AppText>
				<View className="flex-row gap-1 items-center">
					<View className="w-6 h-6 rounded-full bg-avatar-amber-bg justify-center items-center">
						<AppText variant="label-s" className="text-avatar-amber-fg">
							{listItem.addedBy?.name.slice(0, 1).toUpperCase() ?? "?"}
						</AppText>
					</View>
					{listItem.note && (
						<AppText variant="body-s" className="text-content-secondary">
							{listItem.note}
						</AppText>
					)}
				</View>
			</View>
			<QuantityStepper
				value={listItem.quantity}
				onChange={(quantity) => updateQuantity({ quantity })}
				onRemove={() => removeItem()}
				disabled={isBusy}
				name={listItem.catalogItem.name}
			/>
		</View>
	);
}
