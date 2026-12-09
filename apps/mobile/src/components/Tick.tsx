import { useToken } from "@/theme/useToken";
import { ItemStatus } from "@machlah/shared";
import { AlertCircle, Check, type LucideIcon } from "lucide-react-native";
import { Pressable } from "react-native";

type TickProps = {
	status: ItemStatus;
	onPress: () => void;
	disabled: boolean;
};
export default function Tick({ status, onPress, disabled }: TickProps) {
	const taken = useToken("--status-success-fg");
	const unavailable = useToken("--status-warning-fg");
	const statusStyles: Record<
		ItemStatus,
		{ bg: string; icon?: LucideIcon; color?: string }
	> = {
		NEEDED: { bg: "bg-transparent border border-line-strong" },
		TAKEN: {
			bg: "bg-status-success-bg",
			icon: Check,
			color: taken,
		},
		UNAVAILABLE: {
			bg: "bg-status-warning-bg",
			icon: AlertCircle,
			color: unavailable,
		},
	};
	const Icon = statusStyles[status].icon;
	return (
		<Pressable
			className={`w-11 h-11 items-center justify-center rounded-full ${statusStyles[status].bg}`}
			onPress={onPress}
			disabled={disabled}>
			{Icon && <Icon color={statusStyles[status].color} size={20} />}
		</Pressable>
	);
}
