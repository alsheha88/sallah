import { CurrentTrip, ItemStatus } from "@machlah/shared";
import { Pressable, View } from "react-native";
import ItemThumbnail from "./ItemThumbnail";
import AppText from "./AppText";
import Badge from "./Badge";
import Tick from "./Tick";

type ShopRowProps = {
	tripItem: CurrentTrip["items"][number];
	canMark: boolean;
	onMark: (status: ItemStatus) => void;
	isBusy: boolean;
};

export default function ShopRow({
	tripItem,
	canMark,
	onMark,
	isBusy,
}: ShopRowProps) {
	const isTaken = tripItem.status === "TAKEN";
	const details = [`×${tripItem.quantity}`, tripItem.note]
		.filter(Boolean)
		.join(" · ");

	return (
		<View
			className={`mx-4 mb-2 p-3 bg-surface border border-line-subtle rounded-lg flex-row items-center gap-3 ${isTaken ? "opacity-60" : ""}`}>
			<ItemThumbnail imageUrl={tripItem.catalogItem.imageUrl} />
			<View className="flex-1 gap-1">
				<AppText variant="title-s" className="text-content-primary">
					{tripItem.catalogItem.name}
				</AppText>
				<AppText variant="body-m" className="text-content-secondary">
					{details}
				</AppText>
				{tripItem.needsRecheck && <Badge label="Updated" tone="brand" />}
				{tripItem.status === "UNAVAILABLE" && (
					<Badge label="Not found" tone="warning" />
				)}
				{tripItem.status === "NEEDED" && canMark && (
					<Pressable
						className="self-start px-2.5 py-1 rounded-full border border-line-default"
						onPress={() => onMark("UNAVAILABLE")}
						disabled={isBusy}
						accessibilityLabel={`Mark ${tripItem.catalogItem.name} as not found`}>
						<AppText variant="label-s" className="text-content-secondary">
							Not found
						</AppText>
					</Pressable>
				)}
			</View>
			<Tick
				status={tripItem.status}
				onPress={() =>
					onMark(tripItem.status === "NEEDED" ? "TAKEN" : "NEEDED")
				}
				disabled={!canMark || isBusy}
			/>
		</View>
	);
}
