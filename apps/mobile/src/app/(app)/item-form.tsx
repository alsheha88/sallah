import AppText from "@/components/AppText";
import Screen from "@/components/Screen";
import { useLocalSearchParams } from "expo-router";

export default function ItemForm() {
	const { name, itemId } = useLocalSearchParams<{ name?: string; itemId?: string }>();
	return (
		<Screen edges={["bottom"]}>
			<AppText variant="body-m">{name}</AppText>
		</Screen>
	);
}
