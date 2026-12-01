import AppText from "@/components/AppText";
import { Text, View } from "react-native";


export default function Index() {
	return (
		<View className="flex-1 bg-app items-center justify-center">
			<AppText className="text-content-tertiary" variant="body-m">Hello</AppText>
		</View>
	);
}
