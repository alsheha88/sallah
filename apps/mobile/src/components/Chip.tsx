import { Pressable } from "react-native";
import AppText from "./AppText";
import { cn } from "@/lib/cn";

type ChipProps = {
	label: string;
	selected: boolean;
	onPress: () => void;
};

function Chip({ label, selected, onPress }: ChipProps) {
	return (
		<Pressable
			className={cn(`bg-surface px-3 h-12 rounded-full items-center justify-center border border-line-default`, selected && "border-transparent bg-content-primary")}
			onPress={onPress}>
			<AppText variant="label-m" className={cn("text-content-secondary", selected && "text-surface")}>
				{label}
			</AppText>
		</Pressable>
	);
}

export default Chip;
