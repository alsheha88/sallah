import {
	ActivityIndicator,
	Pressable,
	type PressableProps,
} from "react-native";
import AppText, { type TextVariant } from "./AppText";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "large" | "medium";

const containerMap: Record<ButtonVariant, string> = {
	primary: "bg-brand-primary active:bg-brand-primary-pressed",
	secondary: "bg-surface border border-line-default active:bg-hover",
	danger: "bg-status-danger-bg active:opacity-80",
	ghost: "bg-transparent active:bg-hover",
};

const labelMap: Record<ButtonVariant, string> = {
	primary: "text-content-on-brand",
	secondary: "text-content-primary",
	danger: "text-status-danger-fg",
	ghost: "text-content-brand",
};
const sizeMap: Record<ButtonSize, string> = {
	large: "px-5 h-[52px]",
	medium: "px-4 h-[44px]",
};

const sizeLabelMap: Record<ButtonSize, TextVariant> = {
	large: "label-l",
	medium: "label-m",
};

type ButtonProps = PressableProps & {
	label: string;
	className?: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
	isLoading?: boolean;
};
const base = "flex-row items-center justify-center gap-2 rounded-xl";
export default function Button({
	label,
	className,
	variant = "primary",
	size = "large",
	isLoading,
	disabled,
	...rest
}: ButtonProps) {
	const isDisabled = disabled || isLoading;
	return (
		<Pressable
			{...rest}
			className={cn(
				base,
				containerMap[variant],
				sizeMap[size],
				isDisabled && "opacity-50",
				className,
			)}
			disabled={isDisabled}
			accessibilityRole="button">
			<AppText
				variant={sizeLabelMap[size]}
				className={cn(labelMap[variant], isLoading && "opacity-0")}>
				{label}
			</AppText>
			{isLoading && <ActivityIndicator className={cn("absolute", labelMap[variant])} />}
		</Pressable>
	);
}
