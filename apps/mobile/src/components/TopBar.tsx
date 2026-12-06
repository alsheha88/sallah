import { View } from "react-native";
import AppText from "./AppText";

type TopBarProps = {
	title: string;
	subtitle?: string;
};

export default function TopBar({ title, subtitle }: TopBarProps) {
	return (
		<View className="px-4 py-2 gap-1">
			<AppText variant="title-l" className="text-content-primary">
				{title}
			</AppText>
			{subtitle && (
				<AppText variant="caption" className="text-content-tertiary">
					{subtitle}
				</AppText>
			)}
		</View>
	);
}
