import { Pressable, View } from "react-native";
import { Minus, Plus, Trash } from "lucide-react-native";
import AppText from "./AppText";
import { useToken } from "@/theme/useToken";

const MIN = 1;
const MAX = 99;

type QuantityStepperProps = {
	value: number;
	onChange: (value: number) => void;
	onRemove?: () => void;
	disabled?: boolean;
	name: string;
};

export default function QuantityStepper({
	value,
	onChange,
	onRemove,
	disabled = false,
	name,
}: QuantityStepperProps) {
	const color = useToken("--text-secondary");

	const canRemove = onRemove !== undefined && value === MIN;
	const canDecrease = value > MIN;
	const canIncrease = value < MAX;

	const handleDecrease = () => {
		if (canRemove) onRemove();
		else if (canDecrease) onChange(value - 1);
	};

	return (
		<View className="bg-sunken flex-row gap-3 items-center p-[2px] rounded-full">
			<Pressable
				className="w-9 h-9 bg-surface rounded-full items-center justify-center"
				onPress={handleDecrease}
				disabled={disabled || (!canDecrease && !canRemove)}
				accessibilityRole="button"
				accessibilityLabel={canRemove ? `Remove ${name}` : `Less ${name}`}>
				{canRemove ? (
					<Trash color={color} size={16} />
				) : (
					<Minus color={color} size={16} />
				)}
			</Pressable>

			<AppText variant="label-m" className="text-content-primary">
				{value}
			</AppText>

			<Pressable
				className="w-9 h-9 bg-surface rounded-full items-center justify-center"
				onPress={() => onChange(value + 1)}
				disabled={disabled || !canIncrease}
				accessibilityRole="button"
				accessibilityLabel={`More ${name}`}>
				<Plus color={color} size={16} />
			</Pressable>
		</View>
	);
}