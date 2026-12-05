import ItemForm from "@/components/ItemForm";
import Screen from "@/components/Screen";
import { apiFetch } from "@/lib/api";
import { ItemFormData } from "@machlah/shared";
import { useMutation } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";

export default function ItemFormScreen() {
	const { name, itemId } = useLocalSearchParams<{
		name?: string;
		itemId?: string;
	}>();

	return (
		<Screen edges={["bottom"]} scroll>
			<ItemForm
				defaultValues={{ name: name ?? "", note: "", quantity: 1 }}
				formHeader={"New item"}
				onSubmit={(data) => console.log(data)}
				submitLabel={"Add to list"}
				isSubmitting={false}
			/>
		</Screen>
	);
}
