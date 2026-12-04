import { ImageIcon, Plus } from "lucide-react-native";
import { Pressable, Image, View } from "react-native";
import AppText from "./AppText";
import { CATEGORY_LABELS } from "@/constants/categories";
import { CatalogItem } from "@machlah/shared";

type ListItemProps = {
	item: CatalogItem;
	color: string;
	selectionColor: string;
	setText: (text: string) => void;
};
export default function ListItem({
	item,
	setText,
	color,
	selectionColor,
}: ListItemProps) {
	return (
		<Pressable
			className="px-4 py-2 flex-row gap-3 bg-surface-raised items-center"
			key={item.id}
			accessibilityRole="button"
			accessibilityLabel={`Add ${item.name}`}
			onPress={() => {
				console.log(item);
				setText("");
			}}>
			{item.imageUrl ? (
				<Image
					src={item.imageUrl}
					width={56}
					height={56}
					className="rounded-lg"
				/>
			) : (
				<View className="w-14 h-14 bg-sunken rounded-lg items-center justify-center">
					<ImageIcon color={color} />
				</View>
			)}
			<View className="gap-1 flex-1">
				<AppText className="text-content-primary" variant="label-l">
					{item.name}
				</AppText>
				<AppText className="text-content-tertiary" variant="caption">
					{CATEGORY_LABELS[item.category]}
				</AppText>
			</View>
			<Plus color={selectionColor} />
		</Pressable>
	);
}
