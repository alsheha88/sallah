import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import Screen from "@/components/Screen";
import { useCurrentList } from "@/hooks/useCurrentList";
import { FlatList, View } from "react-native";

export default function List() {
	const { data } = useCurrentList();
	return (
		<Screen>
			<FlatList
				contentContainerClassName="grow"
				data={data?.list?.listItems ?? []}
				ListEmptyComponent={<EmptyState />}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => <AppText>{item.catalogItem.name}</AppText>}
			/>
		</Screen>
	);
}
