import { Pressable, View } from "react-native";
import AppText from "./AppText";
import { formatDayTime } from "@/lib/date";
import { useToken } from "@/theme/useToken";
import { ChevronRight } from "lucide-react-native";
import { TripSummary } from "@machlah/shared";

type TripRowProps = {
	trip: TripSummary;
	onPress?: () => void;
};

export default function TripRow({ trip, onPress }: TripRowProps) {
	const dateTime = formatDayTime(trip.closedAt);
	const summaryLine = [
		`${trip.boughtCount} bought`,
		trip.notFoundCount > 0 && `${trip.notFoundCount} not found`,
		trip.createdBy && `by ${trip.createdBy.name}`,
	]
		.filter((i) => !!i)
		.join(" · ");

	const color = useToken("--text-tertiary");
	return (
		<Pressable
			className="px-4 py-3 items-center flex-row"
			onPress={onPress}
			disabled={!onPress}>
			<View className="gap-1 flex-1">
				<AppText variant="title-s" className="text-content-primary">
					{dateTime}
				</AppText>
				<AppText variant="body-s" className="text-content-secondary">
					{summaryLine}
				</AppText>
			</View>
			<ChevronRight color={color} size={20} />
		</Pressable>
	);
}
