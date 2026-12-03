import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import Screen from "@/components/Screen";
import TextField from "@/components/TextField";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function Join() {
	const router = useRouter();
	return (
		<Screen scroll className="px-6 py-8 justify-center">
			<View className="gap-6">
				<Logo />
				<View className="gap-2">
					<AppText variant="title-l">Join a household</AppText>
					<AppText variant="body-m" className="text-content-secondary">
						Enter the code from the household owner. You only do this once on
						this phone.
					</AppText>
				</View>
				<TextField
					label={"Household code"}
					placeholder="Enter your code here..."
				/>
				<TextField label={"Your name"} placeholder="Enter your name" />
				<View className="gap-2">
					<AppText className="text-content-secondary" variant="label-m">
						Your role
					</AppText>
				</View>
				<Button label={"Join household"} />
				<AppText
					className="text-center text-content-tertiary"
					variant="caption">
					You'll stay signed in on this phone.
				</AppText>
			</View>
		</Screen>
	);
}
