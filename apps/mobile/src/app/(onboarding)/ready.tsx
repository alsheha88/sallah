import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import Screen from "@/components/Screen";
import { useMe } from "@/hooks/useMe";
import { useRouter } from "expo-router";
import { View, Share } from "react-native";

export default function Ready() {
	const { data } = useMe();
	const router = useRouter();
	const shareCode = () => {
		if (!data?.household.joinCode) return;
		Share.share({
			message: `Join our household on Machlah using this code ${data.household.joinCode}`,
		});
	};
	return (
		<Screen scroll className="px-6 py-8 justify-center">
			<View className="gap-6">
				<Logo />
				<View className="gap-2">
					<AppText variant="title-l">Your household is ready</AppText>
					<AppText variant="body-m" className="text-content-secondary">
						Share this code with your helper and driver. They enter it once in
						the app.
					</AppText>
				</View>
				<View className="items-center justify-center bg-sunken py-6 gap-1 rounded-lg">
					<AppText variant="label-m" className="text-content-secondary">
						Household code
					</AppText>
					<AppText variant="display">
						{data?.household.joinCode ?? "——"}
					</AppText>
				</View>
				<Button
					label={"Share code"}
					onPress={shareCode}
					disabled={!data?.household.joinCode}
				/>
				<Button
					variant="secondary"
					label={"Go to the list"}
					onPress={() => router.replace("/list")}
				/>
				<AppText
					className="text-center text-content-tertiary"
					variant="caption">
					You can find the code later on the Home tab.
				</AppText>
			</View>
		</Screen>
	);
}
