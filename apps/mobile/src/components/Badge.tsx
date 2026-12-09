import { View } from "react-native";
import AppText from "./AppText";

type BadgeProps = {
	label: string;
	tone: "warning" | "brand";
};

export default function Badge({ tone, label }: BadgeProps) {
	const badgeStyles: Record<typeof tone, { bg: string; fg: string }> = {
		warning: { bg: "bg-status-warning-bg", fg: "text-status-warning-fg" },
		brand: { bg: "bg-status-success-bg", fg: "text-status-success-fg" },
	};
	return (
		<View
			className={`px-2 py-0.5 rounded-full self-start justify-center items-center ${badgeStyles[tone].bg}`}>
			<AppText variant="label-s" className={`${badgeStyles[tone].fg}`}>
				{label}
			</AppText>
		</View>
	);
}
