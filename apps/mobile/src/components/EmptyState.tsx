import { View } from "react-native";
import AppText from "./AppText";
import { type LucideIcon } from "lucide-react-native";
import { useToken } from "@/theme/useToken";

type EmptyStateProps = {
	title: string;
	message: string;
	icon: LucideIcon;
};

export default function EmptyState({ title, message, icon }: EmptyStateProps) {
	const color = useToken("--brand-subtle-fg");
	const Icon = icon;
	return (
		<View className="flex-1 gap-4 items-center justify-center px-6 py-8">
			<View className="items-center justify-center bg-brand-subtle rounded-full w-[72px] h-[72px]">
				<Icon color={color} size={24} />
			</View>
			<AppText variant="title-m">{title}</AppText>
			<AppText variant="body-m" className="text-center text-content-secondary">
				{message}
			</AppText>
		</View>
	);
}
