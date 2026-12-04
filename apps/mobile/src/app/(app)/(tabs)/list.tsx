import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import Screen from "@/components/Screen";
import { useCurrentList } from "@/hooks/useCurrentList";
import { useToken } from "@/theme/useToken";
import { Camera, Plus, ShoppingBasket } from "lucide-react-native";
import { useState } from "react";
import { FlatList, Pressable, TextInput, View } from "react-native";

export default function List() {
	const [text, setText] = useState("");
	const color = useToken("--text-secondary");
	const selectionColor = useToken("--brand-primary");
	const { data } = useCurrentList();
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
			<View className="py-2 px-4">
				<View className="flex-row gap-2 px-4 h-[52px] bg-surface-raised border border-line-default rounded-[20px]">
					<Pressable
						className="items-center justify-center"
						accessibilityRole="button"
						accessibilityLabel="Add item">
						<Plus color={color} />
					</Pressable>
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
