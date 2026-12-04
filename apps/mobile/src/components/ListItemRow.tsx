import { CurrentList } from "@machlah/shared";
import { Pressable, View } from "react-native";
import ItemThumbnail from "./ItemThumbnail";
import AppText from "./AppText";
import { Plus, Minus } from "lucide-react-native";
import { useToken } from "@/theme/useToken";
import { useState } from "react";

type ListItemRowProps = {
	listItem: CurrentList["listItems"][number];
};
export default function ListItemRow({ listItem }: ListItemRowProps) {
	const [quantity, setQuantity] = useState(1);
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
					<AppText variant="body-s" className="text-content-secondary">
						{listItem.note}
					</AppText>
				</View>
			</View>
			<View className="bg-sunken flex-row gap-3 items-center px-[2px] py-[2px] rounded-full">
				<Pressable
					className="w-9 h-9 bg-surface rounded-full items-center justify-center"
					onPress={() => {
						if (quantity > 1) {
							setQuantity(quantity - 1);
						}
					}}>
					<Minus color={color} size={16} />
				</Pressable>
				<AppText variant="label-m" className="text-content-primary">
					{listItem.quantity}
				</AppText>
				<Pressable
					className="w-9 h-9 bg-surface rounded-full items-center justify-center"
					onPress={() => setQuantity(quantity + 1)}>
					<Plus color={color} size={16} />
				</Pressable>
			</View>
		</View>
	);
}
