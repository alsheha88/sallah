import AppText from "@/components/AppText";
import Screen from "@/components/Screen";
import { View } from "react-native";
import Button from "@/components/Button";
import { useRouter } from "expo-router";
import Logo from "@/components/Logo";

export default function Welcome() {
	const router = useRouter();
	return (
		<Screen scroll className="px-6 py-8 justify-center">
			<View className="gap-6">
				<Logo />
				<View className="gap-2">
					<AppText variant="title-l">Your home's grocery list</AppText>
					<AppText variant="body-m" className="text-content-secondary">
						One shared grocery list for your home.
					</AppText>
				</View>
				<Button
					label={"Create a household"}
					onPress={() => router.push("/create")}
				/>
				<Button
					variant="secondary"
					label={"Join with a code"}
					onPress={() => router.push("/join")}
				/>
				<AppText
					className="text-center text-content-tertiary"
					variant="caption">
					No accounts or passwords. Each phone joins once.
				</AppText>
			</View>
		</Screen>
	);
}
