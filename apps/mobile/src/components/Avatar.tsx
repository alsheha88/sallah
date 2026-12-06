import { useToken } from "@/theme/useToken";
import { Role } from "@machlah/shared";
import { View } from "react-native";
import AppText from "./AppText";
import { colors } from "../theme/colors";

const roleColor: Record<
	Role,
	{ bg: keyof typeof colors.light; fg: keyof typeof colors.light }
> = {
	HELPER: {
		bg: "--avatar-plum-bg",
		fg: "--avatar-plum-fg",
	},
	SHOPPER: {
		bg: "--avatar-amber-bg",
		fg: "--avatar-amber-fg",
	},
	OWNER: {
		bg: "--avatar-blue-bg",
		fg: "--avatar-blue-fg",
	},
};

type AvatarProps = {
	name: string;
	role: Role;
	size: 24 | 32;
};

export default function Avatar({ name, role, size }: AvatarProps) {
	const bg = useToken(roleColor[role].bg);
	const fg = useToken(roleColor[role].fg);
	return (
		<View
			className="justify-center items-center"
			style={{
				backgroundColor: bg,
				width: size,
				height: size,
				borderRadius: 999,
			}}>
			<AppText
				variant={size === 24 ? "label-s" : "label-m"}
				style={{ color: fg }}>
				{name.slice(0, 1).toUpperCase()}
			</AppText>
		</View>
	);
}
