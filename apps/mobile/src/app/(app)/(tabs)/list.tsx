import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import ListItem from "@/components/ListItem";
import Screen from "@/components/Screen";
import { CATEGORY_LABELS } from "@/constants/categories";
import { useCatalog } from "@/hooks/useCatalog";
import { useCurrentList } from "@/hooks/useCurrentList";
import { useToken } from "@/theme/useToken";
import { Camera, Plus, ShoppingBasket, ImageIcon } from "lucide-react-native";
import { useState } from "react";
import { FlatList, Pressable, TextInput, View, Image } from "react-native";

export default function List() {
	const [text, setText] = useState("");
	const color = useToken("--text-secondary");
	const selectionColor = useToken("--brand-primary");
	const { data: catalog } = useCatalog();
	const { data } = useCurrentList();
	const query = text.trim().toLowerCase();

	const suggestions =
		catalog?.items
			.filter((item) => item.name.toLowerCase().includes(query))
			.slice(0, 6) ?? [];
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
				renderItem={({ item }) => <AppText>{item.catalogItem.name}</AppText>}
			/>
			{query !== "" &&
				suggestions.length > 0 &&
				suggestions.map((item) => (
					<ListItem
						item={item}
						color={color}
						selectionColor={selectionColor}
						setText={setText}
					/>
				))}
			<View className="py-2 px-4">
				<View className="flex-row gap-2 px-4 h-[52px] bg-surface-raised border border-line-default rounded-[20px] ">
					<View
						className="items-center justify-center"
						accessibilityRole="button"
						accessibilityLabel="Add item">
						<Plus color={color} />
					</View>
					<TextInput
						className="flex-1 font-figtree text-[17px] text-content-primary"
						placeholderClassName="text-content-tertiary"
						selectionColor={selectionColor}
						placeholder="Add an item…"
						returnKeyType="done"
						autoCorrect={false}
						value={text}
						onChangeText={setText}
					/>
					<Pressable
						className="items-center justify-center"
						accessibilityRole="button"
						accessibilityLabel="Add photo">
						<Camera color={color} />
					</Pressable>
				</View>
			</View>
		</Screen>
	);
}
