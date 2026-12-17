import AppText from "@/components/AppText";
import EmptyState from "@/components/EmptyState";
import ItemTile from "@/components/ItemTile";
import Screen from "@/components/Screen";
import SegmentedControl from "@/components/SegmentedControl";
import TopBar from "@/components/TopBar";
import { CATEGORY_LABELS } from "@/constants/categories";
import { useAddTripItem } from "@/hooks/useAddTripItem";
import { useCatalog } from "@/hooks/useCatalog";
import { useCurrentTrip } from "@/hooks/useCurrentTrip";
import { useMe } from "@/hooks/useMe";
import { useUsual } from "@/hooks/useUsual";
import { cn } from "@/lib/cn";
import { CATEGORIES, Category } from "@machlah/shared";
import { ShoppingBasket } from "lucide-react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { FlatList, Pressable, ScrollView, View } from "react-native";

export default function Items() {
	const router = useRouter();
	const [view, setView] = useState<"usual" | "all">("usual");
	const [category, setCategory] = useState<Category | null>(null);

	const { data } = useUsual();
	const { data: catalog } = useCatalog();
	const { data: currentTrip } = useCurrentTrip();
	const { mutate, isPending, variables } = useAddTripItem();
	const { data: memberInfor } = useMe();

	const role = memberInfor?.member.role;
	const items = (view === "all" ? catalog?.items : data?.items) ?? [];
	const chips = [
		null,
		...CATEGORIES.filter((c) => items.some((i) => i.category === c)),
	];
	const filteredItems = category
		? items.filter((item) => item.category === category)
		: items;

	const options = [
		{ label: "Usual", value: "usual" },
		{ label: "All", value: "all" },
	] as const;
	const onListIds = new Set(
		currentTrip?.trip?.items.map((i) => i.catalogItem.id),
	);
	const canAdd = !!currentTrip?.trip && role !== "SHOPPER";
	// Editing the catalog doesn't need an open trip, only the right role.
	const canEdit = role !== undefined && role !== "SHOPPER";
	const subtitle = canAdd
		? "Tap + to add to the trip"
		: role === "SHOPPER"
			? "View only"
			: "Start a trip to add items";
	return (
		<Screen edges={["top"]} className="gap-4">
			<TopBar title={"Items"} subtitle={subtitle} />
			<SegmentedControl
				value={view}
				onChange={(value) => {
					setView(value);
					setCategory(null);
				}}
				options={options}
			/>
			<ScrollView
				horizontal
				className="grow-0"
				contentContainerClassName="px-4 py-3 gap-2  items-center">
				{chips.map((chip) => {
					const isSelected = chip === category;
					return (
						<Pressable
							key={chip ?? "all"}
							onPress={() => setCategory(chip)}
							className={cn(
								"h-9 px-3 items-center justify-center bg-surface border border-line-default rounded-full",
								isSelected && "bg-content-primary border-none",
							)}>
							<AppText
								variant="label-m"
								className={cn(
									"text-content-secondary",
									isSelected && "text-surface",
								)}>
								{chip ? CATEGORY_LABELS[chip] : "All"}
							</AppText>
						</Pressable>
					);
				})}
			</ScrollView>
			<FlatList
				contentContainerClassName="grow px-2"
				numColumns={2}
				data={filteredItems}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<ItemTile
						item={item}
						state={
							!canAdd ? "readOnly" : onListIds.has(item.id) ? "onList" : "add"
						}
						onAdd={() => mutate({ catalogItemId: item.id, quantity: 1 })}
						isBusy={isPending && variables?.catalogItemId === item.id}
						onLongPress={
							canEdit
								? () =>
										router.push({
											pathname: "/catalog-item",
											params: { itemId: item.id },
										})
								: undefined
						}
					/>
				)}
				ListEmptyComponent={
					<View className="flex-1 justify-center px-4">
						<EmptyState
							title={view === "usual" ? "Nothing in Usual yet" : "No items yet"}
							message={
								view === "usual"
									? "Pin items, or finish a few trips, and your regular items show up here."
									: "Items you add to a trip are saved here."
							}
							icon={ShoppingBasket}
						/>
					</View>
				}
			/>
		</Screen>
	);
}
