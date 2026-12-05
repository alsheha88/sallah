import AppText from "@/components/AppText";
import Button from "@/components/Button";
import ItemForm from "@/components/ItemForm";
import Screen from "@/components/Screen";
import { useCurrentList } from "@/hooks/useCurrentList";
import { useCreateItem } from "@/hooks/useCreateItem";
import { useEditItem } from "@/hooks/useEditItem";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ItemFormScreen() {
	const { name, itemId } = useLocalSearchParams<{
		name?: string;
		itemId?: string;
	}>();
	const router = useRouter();
	const { data } = useCurrentList();
	const item = itemId
		? data?.list?.listItems.find((i) => i.id === itemId)
		: undefined;
	const isEdit = itemId !== undefined;
	const { mutate: addItem, error: addError, isPending: isAdding } =
		useCreateItem();
	const { mutate: editItem, error: editError, isPending: isEditing } =
		useEditItem();
	if (isEdit && !item)
		return (
			<Screen
				edges={["bottom"]}
				className="items-center justify-center gap-4 px-6 py-8">
				<AppText variant="body-l">This item is no longer on the list</AppText>
				<Button
					label="Back"
					variant="secondary"
					onPress={() => router.back()}
				/>
			</Screen>
		);

	const defaultValues = item
		? {
				name: item.catalogItem.name,
				category: item.catalogItem.category,
				quantity: item.quantity,
				note: item.note ?? "",
			}
		: { name: name ?? "", quantity: 1, note: "" };
	const isSubmitting = isEdit ? isEditing : isAdding;
	const formHeader = isEdit ? "Shop section" : "New Item";
	const submitLabel = isEdit ? "Save" : "Add to list";
	const errorMessage = isEdit ? editError?.message : addError?.message;
	return (
		<Screen edges={["bottom"]} scroll>
			<ItemForm
				defaultValues={defaultValues}
				formHeader={formHeader}
				onSubmit={(data) =>
					item
						? editItem({ data, item }, { onSuccess: () => router.back() })
						: addItem(data, { onSuccess: () => router.back() })
				}
				submitLabel={submitLabel}
				isSubmitting={isSubmitting}
				errorMessage={errorMessage}
			/>
		</Screen>
	);
}
