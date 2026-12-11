import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import Screen from "@/components/Screen";
import TopBar from "@/components/TopBar";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { useMarkItem } from "@/hooks/useMarkItem";
import { useMe } from "@/hooks/useMe";
import { useIsFocused, useRouter } from "expo-router";
import { ShoppingBasket } from "lucide-react-native";
import { RefreshControl, ScrollView, SectionList, View } from "react-native";
import { useState } from "react";
import { startedLine } from "@/lib/trip";
import ShopProgress from "@/components/ShopProgress";
import { CATEGORIES } from "@machlah/shared";
import { CATEGORY_LABELS } from "@/constants/categories";
import SectionHeader from "@/components/SectionHeader";
import ShopRow from "@/components/ShopRow";
import Button from "@/components/Button";

export default function Shop() {
	const router = useRouter();
	const isFocused = useIsFocused();
	const {
		data: currentTrip,
		isPending: isLoadingCurrentTrip,
		refetch: refetchCurrentTrip,
	} = useCurrentTrip({
		refetchInterval: isFocused ? 5000 : false,
	});
	const { data } = useMe();
	const canMark = data?.member.role === "SHOPPER";
	const canFinish =
		data?.member.role === "SHOPPER" || data?.member.role === "OWNER";
	const { mutate, isPending: isMarking, variables } = useMarkItem();
	const [isPulling, setIsPulling] = useState(false);

	const onRefresh = async () => {
		setIsPulling(true);
		await refetchCurrentTrip();
		setIsPulling(false);
	};

	if (isLoadingCurrentTrip)
		return (
			<Screen edges={["top"]}>
				<TopBar title={"Shopping"} />
			</Screen>
		);
	if (!currentTrip?.trip)
		return (
			<Screen edges={["top"]}>
				<TopBar title={"Shopping"} />
				<ScrollView
					contentContainerClassName="grow"
					refreshControl={
						<RefreshControl refreshing={isPulling} onRefresh={onRefresh} />
					}>
					<View className="flex-1 justify-center px-4">
						<EmptyState
							title={"No trip right now"}
							message={
								"When the house starts a trip, it shows here and updates live."
							}
							icon={ShoppingBasket}
						/>
					</View>
				</ScrollView>
			</Screen>
		);
	const trip = currentTrip.trip;
	const taken = trip.items.filter((item) => item.status === "TAKEN").length;
	const total = trip.items.length;
	const categorySections = CATEGORIES.map((category) => {
		const data = trip.items.filter(
			(i) => i.status !== "TAKEN" && i.catalogItem.category === category,
		);
		const left = data.filter((i) => i.status === "NEEDED").length;
		return {
			title: CATEGORY_LABELS[category],
			data,
			detail: left > 0 ? `${left} left` : "Not found",
		};
	}).filter((section) => section.data.length > 0);

	const inCart = trip.items.filter((i) => i.status === "TAKEN");
	const cartSection = {
		title: "In the cart",
		data: inCart,
		detail: inCart.length === 1 ? "1 item" : `${inCart.length} items`,
	};
	const sections =
		inCart.length > 0 ? [...categorySections, cartSection] : categorySections;

	return (
		<Screen edges={["top"]}>
			<TopBar
				title="Shopping"
				subtitle={startedLine(trip) + " · updates live"}
			/>
			<ShopProgress taken={taken} total={total} />
			<SectionList
				onRefresh={onRefresh}
				refreshing={isPulling}
				contentContainerClassName="grow"
				sections={sections}
				renderSectionHeader={({ section }) => (
					<SectionHeader title={section.title} detail={section.detail} />
				)}
				ListEmptyComponent={
					<View className="flex-1 justify-center px-4">
						<EmptyState
							title={"Nothing on the list yet"}
							message={"Items appear here as the house adds them."}
							icon={ShoppingBasket}
						/>
					</View>
				}
				keyExtractor={(item) => item.id}
				stickySectionHeadersEnabled={false}
				renderItem={({ item }) => (
					<ShopRow
						tripItem={item}
						canMark={canMark}
						onMark={(status) => mutate({ status, itemId: item.id })}
						isBusy={isMarking && variables?.itemId === item.id}
					/>
				)}
			/>
			{canFinish && (
				<View className="px-4 py-2">
					<Button
						label="Finish trip"
						onPress={() => router.push("/(app)/finish")}
					/>
				</View>
			)}
		</Screen>
	);
}
