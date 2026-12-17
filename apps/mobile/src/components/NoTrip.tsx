import { RefreshControl, ScrollView, View } from "react-native";
import EmptyState from "./EmptyState";
import { ShoppingBasket } from "lucide-react-native";
import Button from "./Button";
import { useStartTrip } from "@/hooks/useStartTrip";
import { useTripHistory } from "@/hooks/useTripHistory";
import AppText from "./AppText";
import TripRow from "./TripRow";
import { useRouter } from "expo-router";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { useState } from "react";

export default function NoTrip() {
	const router = useRouter();
	const [isPulling, setIsPulling] = useState(false);
	const { refetch: refetchCurrentTrip } = useCurrentTrip();
	const {
		mutate: startTrip,
		isPending: isStarting,
		error: startTripError,
	} = useStartTrip();
	const { data: tripHistory, refetch: refetchTripHistory } = useTripHistory();
	const trips = tripHistory?.trips ?? [];

	return (
		<ScrollView
			contentContainerClassName="grow gap-4"
			refreshControl={
				<RefreshControl
					refreshing={isPulling}
					onRefresh={async () => {
						setIsPulling(true);
						await Promise.all([refetchCurrentTrip(), refetchTripHistory()]);
						setIsPulling(false);
					}}
				/>
			}>
			<View className="flex-1 justify-center items-center px-4">
				<EmptyState
					title={"No trip right now"}
					message={
						"Start a trip, then add what the house needs. The driver follows it live in Shop."
					}
					icon={ShoppingBasket}
				/>
				<Button
					label={"Start new trip"}
					className="self-stretch"
					onPress={() => startTrip({})}
					isLoading={isStarting}
				/>
				{startTripError?.message && (
					<AppText variant="caption" className="text-status-danger-fg">
						{startTripError.message}
					</AppText>
				)}
			</View>
			{trips.length > 0 && (
				<View>
					<View className="flex-row items-center justify-between px-4 py-2">
						<AppText variant="label-m" className="text-content-secondary">
							Past trips
						</AppText>
						<AppText variant="caption" className="text-content-secondary">
							{trips.length} trips
						</AppText>
					</View>
					{trips.map((trip) => (
						<TripRow
							key={trip.id}
							trip={trip}
							onPress={() => router.push(`/home/trips/${trip.id}`)}
						/>
					))}
				</View>
			)}
		</ScrollView>
	);
}
