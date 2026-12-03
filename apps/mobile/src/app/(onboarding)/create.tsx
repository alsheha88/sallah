import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import Screen from "@/components/Screen";
import TextField from "@/components/TextField";
import { View } from "react-native";

export default function Create() {
	return (
		<Screen scroll className="px-6 py-8 justify-center">
			<View className="gap-6">
				<Logo />
				<View className="gap-2">
					<AppText variant="title-l">Create your household</AppText>
					<AppText variant="body-m" className="text-content-secondary">
						You'll get a code to share with your helper and driver.
					</AppText>
				</View>
				<TextField label={"Household name"} />
				<TextField label={"Your name"} />
				<Button label={"Create household"} />
				<AppText
					className="text-center text-content-tertiary"
					variant="caption">
					You'll be the owner. You can change roles later.
				</AppText>
			</View>
		</Screen>
	);
}
