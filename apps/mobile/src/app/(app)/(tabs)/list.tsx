import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import SuggestionRow from "@/components/SuggestionRow";
import Screen from "@/components/Screen";
import { useCatalog } from "@/hooks/useCatalog";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { ShoppingBasket } from "lucide-react-native";
import { useState } from "react";
import { FlatList, SectionList, View } from "react-native";
import { ApiError } from "@/lib/api";
import { useAddTripItem } from "@/hooks/useAddTripItem";
import Composer from "@/components/Composer";
import TripItemRow from "@/components/TripItemRow";
import AddNewItemRow from "@/components/AddNewItemRow";
import { useRouter } from "expo-router";
import { useTripHistory } from "@/hooks/useTripHistory";
import { useCancelTrip } from "@/hooks/useCancelTrip";
import TopBar from "@/components/TopBar";
import NoTrip from "@/components/NoTrip";
import { formatDay, formatTime, isToday } from "@/lib/date";
import Button from "@/components/Button";
import { CATEGORIES } from "@machlah/shared";
import { CATEGORY_LABELS } from "@/constants/categories";
import SectionHeader from "@/components/SectionHeader";

export default function List() {
	const [isPulling, setIsPulling] = useState(false);
	const [text, setText] = useState("");
	const router = useRouter();
	const { data: catalog } = useCatalog();
	const { data: tripHistory } = useTripHistory();
	const {
		data: currentTrip,
		isPending: isLoadingCurrentTrip,
		refetch,
	} = useCurrentTrip();
	const { mutate: cancelTrip, isPending: isCancelling } = useCancelTrip();
	const { mutate: addItem, error } = useAddTripItem();
	const query = text.trim().toLowerCase();
	const noTripSubtitle = tripHistory?.trips[0]
		? `Last trip finished ${formatDay(tripHistory.trips[0].closedAt)}`
		: undefined;

	if (isLoadingCurrentTrip)
		return (
			<Screen edges={["top"]}>
				<TopBar title={"Our list"} />
			</Screen>
		);
	if (!currentTrip?.trip)
		return (
			<Screen edges={["top"]}>
				<TopBar title={"Our list"} subtitle={noTripSubtitle} />
				<NoTrip />
			</Screen>
		);
	const trip = currentTrip.trip;
	const itemCount =
		trip.items.length === 1 ? "1 item" : `${trip.items.length} items`;
	const started = isToday(trip.createdAt)
		? `Started today at ${formatTime(trip.createdAt)}`
		: `Started ${formatDay(trip.createdAt)} at ${formatTime(trip.createdAt)}`;
	const startedBy = trip.createdBy ? ` by ${trip.createdBy.name}` : "";
	const openTripSubtitle = `${started}${startedBy} · ${itemCount}`;
	const suggestions =
		catalog?.items
			.filter((item) => item.name.toLowerCase().includes(query))
			.slice(0, 6) ?? [];
	const exactMatch =
		catalog?.items.some((item) => item.name.toLowerCase() === query) ?? false;

	const sections = CATEGORIES.map((category) => {
		return {
			title: CATEGORY_LABELS[category],
			data: trip.items.filter((i) => i.catalogItem.category === category),
		};
	}).filter((section) => section.data.length > 0);

	return (
		<Screen edges={["top"]} className="gap-4">
			<TopBar title="Our list" subtitle={openTripSubtitle} />
			<SectionList
				contentContainerClassName="grow"
				sections={sections}
				ListEmptyComponent={
					<View className="flex-1 justify-center px-4 gap-4">
						<EmptyState
							title={"Add the first item"}
							message={
								"Type below or pick from Items. Started by mistake? You can cancel while the list is empty."
							}
							icon={ShoppingBasket}
						/>
						<Button
							label="Cancel trip"
							variant="secondary"
							onPress={() => cancelTrip()}
							isLoading={isCancelling}
						/>
					</View>
				}
				keyExtractor={(item) => item.id}
				renderSectionHeader={({ section }) => (
					<SectionHeader
						title={section.title}
						detail={
							section.data.length === 1
								? "1 item"
								: `${section.data.length} items`
						}
					/>
				)}
				stickySectionHeadersEnabled={false}
				renderItem={({ item }) => <TripItemRow tripItem={item} />}
				onRefresh={async () => {
					setIsPulling(true);
					await refetch();
					setIsPulling(false);
				}}
				refreshing={isPulling}
			/>
			{query !== "" &&
				suggestions.length > 0 &&
				suggestions.map((item) => (
					<SuggestionRow
						item={item}
						onSelect={(item) => {
							addItem({ catalogItemId: item.id, quantity: 1 });
							setText("");
						}}
						key={item.id}
					/>
				))}
			{query !== "" && !exactMatch && (
				<AddNewItemRow
					name={text.trim()}
					onPress={() => {
						router.push({
							pathname: "/item-form",
							params: { name: text.trim() },
						});
						setText("");
					}}
				/>
			)}
			{error &&
				(error instanceof ApiError && error.code === "CONFLICT" ? (
					<AppText variant="caption" className="text-status-danger-fg px-4">
						Already on the list
					</AppText>
				) : (
					<AppText variant="caption" className="text-status-danger-fg px-4">
						{error?.message}
					</AppText>
				))}
			<Composer text={text} setText={setText} />
		</Screen>
	);
}
