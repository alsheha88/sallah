import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import SuggestionRow from "@/components/SuggestionRow";
import Screen from "@/components/Screen";
import { useCatalog } from "@/hooks/useCatalog";
import { useCurrentList } from "@/hooks/useCurrentList";
import { ShoppingBasket } from "lucide-react-native";
import { useState } from "react";
import { FlatList } from "react-native";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiError, apiFetch } from "@/lib/api";
import { AddListItemData, ListItemResponse } from "@machlah/shared";
import Composer from "@/components/Composer";
import ListItemRow from "@/components/ListItemRow";
import AddNewItemRow from "@/components/AddNewItemRow";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function List() {
	const [text, setText] = useState("");
	const { name, itemId } = useLocalSearchParams<{
		name?: string;
		itemId?: string;
	}>();
	const router = useRouter();
	const { data: catalog } = useCatalog();
	const { data } = useCurrentList();
	const queryClient = useQueryClient();
	const { mutate, error } = useMutation({
		mutationFn: (body: AddListItemData) =>
			apiFetch<ListItemResponse>("/lists/current/items", {
				method: "POST",
				body,
			}),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["currentList"] });
		},
	});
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
				renderItem={({ item }) => <ListItemRow listItem={item} />}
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
