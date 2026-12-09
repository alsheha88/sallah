import { View } from "react-native";
import AppText from "./AppText";

type ShopProgressProps = {
	taken: number;
	total: number;
};

export default function ShopProgress({ taken, total }: ShopProgressProps) {
	const percent = total > 0 ? (taken / total) * 100 : 0;
	return (
		<View className="px-4 py-3 gap-2">
			<View className="flex-row items-center justify-between">
				<AppText variant="label-m" className="text-content-primary">
					{taken} of {total} in the cart
				</AppText>
				<AppText variant="caption" className="text-content-tertiary">
					{total - taken} left
				</AppText>
			</View>
			<View className="h-2 w-full rounded-full bg-sunken">
				<View
					className="h-full bg-brand-primary rounded-full"
					style={{ width: `${percent}%` }}
				/>
			</View>
		</View>
	);
}
