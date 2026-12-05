import { Pressable, View } from "react-native";
import AppText from "./AppText";
import { Plus } from "lucide-react-native";
import { useToken } from "@/theme/useToken";

type AddNewItemRowProps = {
	name: string;
	onPress: () => void;
};

export default function AddNewItemRow({ name, onPress }: AddNewItemRowProps) {
	const color = useToken("--brand-subtle-fg");
	return (
		<Pressable
			className="items-center bg-surface-raised px-4 py-2 flex-row gap-3"
			onPress={onPress}
			accessibilityRole="button"
			accessibilityLabel={`Add “${name}” as a new item`}>
			<View className="items-center justify-center rounded-lg w-14 h-14 bg-brand-subtle">
				<Plus color={color} />
			</View>
			<View className="gap-1 flex-1">
				<AppText variant="label-l" className="text-content-brand">
					Add “{name}” as a new item
				</AppText>
				<AppText variant="caption" className="text-content-tertiary">
					Add a note now or later
				</AppText>
			</View>
		</Pressable>
	);
}
