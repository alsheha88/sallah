import { cn } from "@/lib/cn";
import { type TextProps, Text } from "react-native";

export type TextVariant =
	| "display"
	| "title-l"
	| "title-m"
	| "title-s"
	| "body-l"
	| "body-m"
	| "body-s"
	| "label-l"
	| "label-m"
	| "label-s"
	| "caption";

type AppTextProps = TextProps & {
	className?: string;
	variant?: TextVariant;
};

const variantMap: Record<TextVariant, string> = {
	display: "font-figtree-bold text-[32px] leading-[40px] tracking-[-0.5px]",
	"title-l": "font-figtree-bold text-[24px] leading-[32px] tracking-[-0.3px]",
	"title-m":
		"font-figtree-semibold text-[20px] leading-[28px] tracking-[-0.2px]",
	"title-s": "font-figtree-semibold text-[17px] leading-[24px]",
	"body-l": "font-figtree text-[17px] leading-[26px]",
	"body-m": "font-figtree text-[15px] leading-[22px]",
	"body-s": "font-figtree text-[13px] leading-[18px]",
	"label-l": "font-figtree-semibold text-[16px] leading-[20px]",
	"label-m": "font-figtree-semibold text-[14px] leading-[18px]",
	"label-s":
		"font-figtree-semibold text-[12px] leading-[16px] tracking-[0.1px]",
	caption: "font-figtree-medium text-[12px] leading-[16px]",
};

export default function AppText({
	className,
	variant = "body-m",
	...rest
}: AppTextProps) {
	return (
		<Text
			{...rest}
			className={cn(variantMap[variant], "text-content-primary", className)}
		/>
	);
}
