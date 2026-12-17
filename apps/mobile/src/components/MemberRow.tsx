import type { HouseholdMember } from "@machlah/shared";
import { Pressable, View } from "react-native";
import { X } from "lucide-react-native";
import { useToken } from "@/theme/useToken";
import { formatSeen } from "@/lib/date";
import AppText from "./AppText";
import Avatar from "./Avatar";

const ROLE_LINE: Record<HouseholdMember["role"], string> = {
	OWNER: "Owner · manages the household",
	HELPER: "Helper · adds items",
	SHOPPER: "Driver · shops",
};

type MemberRowProps = {
	member: HouseholdMember;
	isYou: boolean;
	onRemove?: () => void;
};

export default function MemberRow({ member, isYou, onRemove }: MemberRowProps) {
	const iconColor = useToken("--text-tertiary");
	const detail = isYou
		? ROLE_LINE[member.role]
		: `${ROLE_LINE[member.role]} · ${formatSeen(member.lastSeenAt)}`;

	return (
		<View className="flex-row items-center gap-3 px-4 py-3 bg-surface">
			<Avatar name={member.name} role={member.role} size={32} />
			<View className="flex-1 gap-0.5">
				<AppText variant="label-l" className="text-content-primary">
					{member.name}
				</AppText>
				<AppText variant="body-s" className="text-content-secondary">
					{detail}
				</AppText>
			</View>
			{isYou && (
				<View className="px-2 py-0.5 rounded-full bg-sunken">
					<AppText variant="caption" className="text-content-secondary">
						You
					</AppText>
				</View>
			)}
			{onRemove && (
				<Pressable
					onPress={onRemove}
					hitSlop={8}
					className="w-8 h-8 items-center justify-center rounded-full active:bg-hover"
					accessibilityRole="button"
					accessibilityLabel={`Remove ${member.name}`}>
					<X color={iconColor} size={18} />
				</Pressable>
			)}
		</View>
	);
}
