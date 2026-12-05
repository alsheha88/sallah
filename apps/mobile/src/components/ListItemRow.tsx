import type { CurrentList } from "@machlah/shared";
import { Pressable, View } from "react-native";
import ItemThumbnail from "./ItemThumbnail";
import AppText from "./AppText";
import { useUpdateListItem } from "@/hooks/useUpdateListItem";
import { useRemoveListItem } from "@/hooks/useRemoveListItem";
import QuantityStepper from "./QuantityStepper";
import { useRouter } from "expo-router";

type ListItemRowProps = {
	listItem: CurrentList["listItems"][number];
};
export default function ListItemRow({ listItem }: ListItemRowProps) {
	const router = useRouter();
	const { mutate: updateItem, isPending: isUpdating } = useUpdateListItem();
	const { mutate: removeItem, isPending: isRemoving } = useRemoveListItem();
	const isBusy = isUpdating || isRemoving;

	return (
		<Pressable
			className="px-4 py-3 flex-row gap-3 items-center bg-surface active:bg-hover"
			accessibilityRole="button"
			accessibilityLabel={`Edit ${listItem.catalogItem.name}`}
			onPress={() =>
				router.push({ pathname: "/item-form", params: { itemId: listItem.id } })
			}>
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
				onChange={(quantity) => updateItem({ itemId: listItem.id, quantity })}
				onRemove={() => removeItem(listItem.id)}
				disabled={isBusy}
				name={listItem.catalogItem.name}
			/>
		</Pressable>
	);
}
