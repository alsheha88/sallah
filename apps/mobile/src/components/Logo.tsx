import { ShoppingBasket } from "lucide-react-native";
import { View } from "react-native";
import AppText from "./AppText";
import { useToken } from "@/theme/useToken";

export default function Logo() {
	return (
		<View className="flex-row items-center gap-2">
			<View className="w-10 h-10 items-center justify-center bg-brand-primary rounded-xl">
				<ShoppingBasket color={useToken("--text-on-brand")} size={20} />
			</View>
			<AppText variant="title-m">Machlah</AppText>
		</View>
	);
}
