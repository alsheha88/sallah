import type { CurrentTrip } from "@machlah/shared";
import { Pressable, View } from "react-native";
import ItemThumbnail from "./ItemThumbnail";
import AppText from "./AppText";
import { useUpdateTripItem } from "@/hooks/useUpdateTripItem";
import { useRemoveTripItem } from "@/hooks/useRemoveTripItem";
import QuantityStepper from "./QuantityStepper";
import { useRouter } from "expo-router";
import Avatar from "./Avatar";
import { formatDay, formatDayTime, formatTime } from "@/lib/date";

type TripItemRowProps = {
	tripItem: CurrentTrip["items"][number];
};
export default function TripItemRow({ tripItem }: TripItemRowProps) {
	const router = useRouter();
	const { mutate: updateItem, isPending: isUpdating } = useUpdateTripItem();
	const { mutate: removeItem, isPending: isRemoving } = useRemoveTripItem();
	const isBusy = isUpdating || isRemoving;
	console.log(tripItem.addedBy);
	console.log(formatDayTime(tripItem.createdAt));
	return (
		<Pressable
			className="px-4 py-3 flex-row gap-3 items-center bg-surface active:bg-hover"
			accessibilityRole="button"
			accessibilityLabel={`Edit ${tripItem.catalogItem.name}`}
			onPress={() =>
				router.push({ pathname: "/item-form", params: { itemId: tripItem.id } })
			}>
			<ItemThumbnail imageUrl={tripItem.catalogItem.imageUrl} />
			<View className="gap-1 flex-1">
				<AppText variant="label-l" className="text-content-primary">
					{tripItem.catalogItem.name}
				</AppText>
				<View className="flex-row gap-1 items-center">
					{tripItem.addedBy && (
						<Avatar
							name={tripItem.addedBy.name}
							role={tripItem.addedBy.role}
							size={24}
						/>
					)}
					{tripItem.note && (
						<AppText variant="body-s" className="text-content-secondary">
							{tripItem.note}
						</AppText>
					)}
				</View>
			</View>
			<QuantityStepper
				value={tripItem.quantity}
				onChange={(quantity) => updateItem({ itemId: tripItem.id, quantity })}
				onRemove={() => removeItem(tripItem.id)}
				disabled={isBusy}
				name={tripItem.catalogItem.name}
			/>
		</Pressable>
	);
}
