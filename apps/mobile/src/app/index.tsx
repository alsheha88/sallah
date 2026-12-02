import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import TextField from "@/components/TextField";
import { Text, View } from "react-native";

export default function Index() {
	return (
		<Screen scroll className="gap-4 py-4">
			<TextField label="Household name" placeholder="e.g. Al-Sheha home" />
			<View className="flex-1" />
			<Button label="Create household" onPress={() => console.log("pressed")} />
		</Screen>
	);
}
