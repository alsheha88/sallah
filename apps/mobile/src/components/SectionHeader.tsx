import { View } from "react-native";
import AppText from "./AppText";

type SectionHeaderProps = {
	title: string;
	count: number;
};

export default function SectionHeader({ title, count }: SectionHeaderProps) {
	return (
		<View className="flex-row justify-between items-center px-4 py-2">
			<AppText variant="label-m" className="text-content-secondary">
				{title}
			</AppText>
			<AppText variant="caption" className="text-content-tertiary">
				{count > 1 ? `${count} items` : `${count} item`}
			</AppText>
		</View>
	);
}
