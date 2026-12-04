import { useToken } from "@/theme/useToken";
import { ImageIcon } from "lucide-react-native";
import { View } from "react-native";

export default function EmptyImage() {
	const color = useToken("--text-secondary");

	return (
		<View className="w-14 h-14 bg-sunken rounded-lg items-center justify-center">
			<ImageIcon color={color} />
		</View>
	);
}
