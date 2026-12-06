import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import SuggestionRow from "@/components/SuggestionRow";
import Screen from "@/components/Screen";
import { useCatalog } from "@/hooks/useCatalog";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { ShoppingBasket } from "lucide-react-native";
import { useState } from "react";
import { FlatList } from "react-native";
import { ApiError } from "@/lib/api";
import { useAddTripItem } from "@/hooks/useAddTripItem";
import Composer from "@/components/Composer";
import TripItemRow from "@/components/TripItemRow";
import AddNewItemRow from "@/components/AddNewItemRow";
import { useRouter } from "expo-router";

export default function List() {
	const [text, setText] = useState("");
	const router = useRouter();
	const { data: catalog } = useCatalog();
	const { data } = useCurrentTrip();
	const { mutate, error } = useAddTripItem();
	const query = text.trim().toLowerCase();

	const suggestions =
		catalog?.items
			.filter((item) => item.name.toLowerCase().includes(query))
			.slice(0, 6) ?? [];
	const exactMatch =
		catalog?.items.some((item) => item.name.toLowerCase() === query) ?? false;

	return (
		<Screen edges={["top"]}>
			<FlatList
				contentContainerClassName="grow"
				data={data?.trip?.items ?? []}
				ListEmptyComponent={
					<EmptyState
						title={"No open list"}
						message={
							"Add an item to start a new trip. Everyone in the house sees the same list."
						}
						icon={ShoppingBasket}
					/>
				}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => <TripItemRow tripItem={item} />}
			/>
			{query !== "" &&
				suggestions.length > 0 &&
				suggestions.map((item) => (
					<SuggestionRow
						item={item}
						onSelect={(item) => {
							mutate({ catalogItemId: item.id, quantity: 1 });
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
