import { TextInput, View } from "react-native";
import { type ComponentProps } from "react";
import AppText from "./AppText";
import { cn } from "@/lib/cn";
import { useToken } from "@/theme/useToken";

type TextFieldProps = ComponentProps<typeof TextInput> & {
	label: string;
	error?: string;
	className?: string;
};

export default function TextField({
	label,
	error,
	className,
	...rest
}: TextFieldProps) {
	const selection = useToken("--brand-primary");
	return (
		<View className={cn("gap-1", className)}>
			<AppText variant="label-m" className="text-content-secondary">
				{label}
			</AppText>
			<TextInput
				{...rest}
				className={cn(
					"h-[52px] rounded-xl px-4 bg-surface border border-line-default font-figtree text-[17px] text-content-primary focus:border-2 focus:border-line-focus",
					error && "border-status-danger focus:border-status-danger",
				)}
				placeholderClassName="text-content-tertiary"
				selectionColor={selection}
			/>
			{error && (
				<AppText className="text-status-danger-fg" variant="caption">
					{error}
				</AppText>
			)}
		</View>
	);
}
