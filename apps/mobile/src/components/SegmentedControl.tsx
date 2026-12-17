import { cn } from "@/lib/cn";
import { Pressable, View } from "react-native";
import AppText from "./AppText";

type SegmentedControlProps<T extends string> = {
	value: T;
	onChange: (value: T) => void;
	options: readonly { value: T; label: string }[]
};

export default function SegmentedControl<T extends string>({
	value,
	onChange,
	options,
}: SegmentedControlProps<T>) {
	return (
		<View className="px-4 py-2">
			<View className="p-1 bg-sunken rounded-full flex-row">
				{options.map((option) => {
					const isSelected = option.value === value;

					return (
						<Pressable
							key={option.value}
							onPress={() => onChange(option.value)}
							className={cn(
								"px-4 py-2 flex-1 rounded-full items-center",
								isSelected ? "bg-surface" : "",
							)}>
							<AppText
								variant="label-m"
								className={cn(
									isSelected
										? "text-content-primary"
										: "text-content-secondary",
								)}>
								{option.label}
							</AppText>
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}
