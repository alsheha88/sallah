import { View } from "react-native";
import AppText from "./AppText";
import ShopRow from "./ShopRow";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { useFinishTrip } from "@/hooks/useFinishTrip";
import Button from "./Button";
import { useRouter } from "expo-router";

export default function FinishTripForm() {
	const router = useRouter();
	const { mutate, isPending: isFinishing, error } = useFinishTrip();
	const { data: currentTrip } = useCurrentTrip();
	const trip = currentTrip?.trip;

	const bought =
		trip?.items.filter((item) => item.status === "TAKEN").length ?? 0;
	const notFoundItems =
		trip?.items.filter((item) => item.status !== "TAKEN") ?? [];
	const notFound = notFoundItems.length;
	return (
		<View className="bg-surface rounded-t-3xl px-4 pt-6 grow">
			<AppText variant="title-m" className="">
				Finish this trip?
			</AppText>
			<View className="pt-2 pb-6 gap-4">
				<View className="flex-row items-center gap-3">
					<View className="bg-sunken rounded-2xl gap-1 px-4 py-4 flex-1">
						<AppText variant="display" className="text-brand-primary">
							{bought}
						</AppText>
						<AppText variant="label-m" className="text-content-secondary">
							Bought
						</AppText>
					</View>
					<View className="bg-sunken rounded-2xl gap-1 px-4 py-4 flex-1">
						<AppText variant="display" className="text-status-warning-fg">
							{notFound}
						</AppText>
						<AppText variant="label-m" className="text-content-secondary">
							Not found
						</AppText>
					</View>
				</View>
				<AppText variant="body-m" className="text-content-secondary">
					Not-found items are saved with this trip, so you can see them in Past
					trips.
				</AppText>
				{notFound > 0 &&
					notFoundItems.map((item) => (
						<ShopRow
							key={item.id}
							tripItem={item}
							canMark={false}
							onMark={() => {}}
							isBusy={false}
						/>
					))}
				<View className="gap-2">
					<Button
						label="Finish trip"
						onPress={() =>
							mutate(undefined, { onSuccess: () => router.back() })
						}
						isLoading={isFinishing}
					/>
					<Button
						label="Keep shopping"
						variant="secondary"
						onPress={() => router.back()}
					/>
					{error && (
						<AppText variant="caption" className="text-status-danger-fg">
							{error.message}
						</AppText>
					)}
				</View>
			</View>
		</View>
	);
}
