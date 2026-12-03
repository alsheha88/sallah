import { View } from "react-native";
import AppText from "./AppText";

export default function EmptyState() {
	return (
		<View className="flex-1 items-center justify-center">
			<AppText>Empty</AppText>
		</View>
	);
}
