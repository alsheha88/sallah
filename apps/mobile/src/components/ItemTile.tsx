import { CatalogItem } from "@machlah/shared";
import { Pressable, View, Image } from "react-native";
import AppText from "./AppText";
import { useToken } from "@/theme/useToken";
import { Check, PlusIcon } from "lucide-react-native";
import EmptyImage from "./EmptyImage";
import { cn } from "@/lib/cn";
import { CATEGORY_LABELS } from "@/constants/categories";

type ItemTileProps = {
	item: CatalogItem;
	state: "add" | "onList" | "readOnly";
	onAdd?: () => void;
	onLongPress?: () => void;
	isBusy?: boolean;
};

export default function ItemTile({
	item,
	state,
	onAdd,
	onLongPress,
	isBusy,
}: ItemTileProps) {
	const plusIconColor = useToken("--text-primary");
	const checkIconColor = useToken("--text-on-brand");
	return (
		<Pressable
			className={cn(
				"flex-1 m-1.5 p-2 gap-2 rounded-2xl bg-surface border border-line-subtle",
				state === "onList" && "border-2 border-brand-primary",
			)}
			onLongPress={onLongPress}>
			{item.imageUrl ? (
				<View className="h-[104px] rounded-xl bg-sunken items-center justify-center overflow-hidden">
					<Image src={item.imageUrl} className="w-full h-full" />
				</View>
			) : (
				<View className="h-[104px] rounded-xl bg-sunken items-center justify-center overflow-hidden">
					<EmptyImage />
				</View>
			)}
			<View className="flex-row items-center gap-2">
				<View className="gap-0.5 flex-1">
					<AppText variant="label-m" className="text-content-primary">
						{item.name}
					</AppText>
					<AppText variant="caption" className="text-content-secondary">
						{CATEGORY_LABELS[item.category]}
					</AppText>
				</View>
				{state === "add" ? (
					<Pressable
						className="w-7 h-7 rounded-full bg-sunken items-center justify-center"
						onPress={onAdd}
						disabled={isBusy}
						accessibilityRole="button"
						accessibilityLabel={`Add ${item.name}`}
						hitSlop={8}>
						<PlusIcon color={plusIconColor} size={14} />
					</Pressable>
				) : state === "onList" ? (
					<View className="w-7 h-7 rounded-full bg-brand-primary items-center justify-center">
						<Check color={checkIconColor} size={14} />
					</View>
				) : null}
			</View>
		</Pressable>
	);
}
