import { Pressable, SectionList, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { CATEGORIES } from "@machlah/shared";
import AppText from "@/components/AppText";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import SectionHeader from "@/components/SectionHeader";
import ShopRow from "@/components/ShopRow";
import { CATEGORY_LABELS } from "@/constants/categories";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { useMe } from "@/hooks/useMe";
import { useStartTrip } from "@/hooks/useStartTrip";
import { useTrip } from "@/hooks/useTrip";
import { formatDay, formatTime } from "@/lib/date";
import { useToken } from "@/theme/useToken";

export default function PastTrip() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();
	const iconColor = useToken("--text-primary");

	const { data, isPending, error } = useTrip(id);
	const { data: me } = useMe();
	const { data: current } = useCurrentTrip();
	const {
		mutate: startTrip,
		isPending: isStarting,
		error: startError,
	} = useStartTrip();

	const canUseAgain = me?.member.role !== "SHOPPER";
	const hasOpenTrip = !!current?.trip;

	const header = (title: string, subtitle?: string) => (
		<View className="flex-row items-center gap-2 px-2 py-2">
			<Pressable
				onPress={() => router.back()}
				hitSlop={8}
				className="w-10 h-10 items-center justify-center rounded-full active:bg-hover"
				accessibilityRole="button"
				accessibilityLabel="Back">
				<ChevronLeft color={iconColor} size={24} />
			</Pressable>
			<View className="flex-1">
				<AppText variant="title-m" className="text-content-primary">
					{title}
				</AppText>
				{subtitle && (
					<AppText variant="caption" className="text-content-tertiary">
						{subtitle}
					</AppText>
				)}
			</View>
		</View>
	);

	if (isPending) return <Screen edges={["top"]}>{header("Past trip")}</Screen>;

	const trip = data?.trip;
	if (error || !trip)
		return (
			<Screen edges={["top"]}>
				{header("Past trip")}
				<View className="flex-1 items-center justify-center px-6">
					<AppText variant="body-l" className="text-center">
						This trip couldn't be found
					</AppText>
				</View>
			</Screen>
		);

	const subtitle = [
		`${formatTime(trip.createdAt)}–${formatTime(trip.closedAt)}`,
		trip.createdBy && `started by ${trip.createdBy.name}`,
		trip.closedBy && `finished by ${trip.closedBy.name}`,
	]
		.filter(Boolean)
		.join(" · ");

	const sections = CATEGORIES.map((category) => {
		const data = trip.items.filter((i) => i.catalogItem.category === category);
		const bought = data.filter((i) => i.status === "TAKEN").length;
		const notFound = data.length - bought;
		const detail = [
			bought > 0 && `${bought} bought`,
			notFound > 0 && `${notFound} not found`,
		]
			.filter(Boolean)
			.join(" · ");
		return { title: CATEGORY_LABELS[category], data, detail };
	}).filter((section) => section.data.length > 0);

	return (
		<Screen edges={["top"]}>
			{header(formatDay(trip.closedAt), subtitle)}
			<SectionList
				sections={sections}
				keyExtractor={(item) => item.id}
				stickySectionHeadersEnabled={false}
				renderSectionHeader={({ section }) => (
					<SectionHeader title={section.title} detail={section.detail} />
				)}
				renderItem={({ item }) => (
					<ShopRow
						tripItem={item}
						canMark={false}
						onMark={() => {}}
						isBusy={false}
					/>
				)}
			/>
			{canUseAgain && (
				<View className="px-4 py-2 gap-1">
					<Button
						label="Use again"
						onPress={() =>
							startTrip(
								{ fromTripId: trip.id },
								{ onSuccess: () => router.navigate("/list") },
							)
						}
						isLoading={isStarting}
						disabled={hasOpenTrip}
					/>
					{hasOpenTrip && (
						<AppText
							variant="caption"
							className="text-content-tertiary text-center">
							Finish the open trip first
						</AppText>
					)}
					{startError && (
						<AppText
							variant="caption"
							className="text-status-danger-fg text-center">
							{startError.message}
						</AppText>
					)}
				</View>
			)}
		</Screen>
	);
}
