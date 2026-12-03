import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import Screen from "@/components/Screen";
import { useCurrentList } from "@/hooks/useCurrentList";
import { ShoppingBasket } from "lucide-react-native";
import { FlatList, View } from "react-native";

export default function List() {
	const { data } = useCurrentList();
	return (
		<Screen>
			<FlatList
				contentContainerClassName="grow"
				data={data?.list?.listItems ?? []}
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
				renderItem={({ item }) => <AppText>{item.catalogItem.name}</AppText>}
			/>
		</Screen>
	);
}
