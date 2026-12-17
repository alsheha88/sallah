import AppText from "@/components/AppText";
import Button from "@/components/Button";
import CatalogItemForm from "@/components/CatalogItemForm";
import Screen from "@/components/Screen";
import { useCatalog } from "@/hooks/useCatalog";
import { useEditCatalogItem } from "@/hooks/useEditCatalogItem";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function CatalogItemScreen() {
	const { itemId } = useLocalSearchParams<{ itemId: string }>();
	const router = useRouter();
	const { data } = useCatalog();
	const { mutate, isPending, error } = useEditCatalogItem();
	const item = data?.items.find((i) => i.id === itemId);

	if (!item)
		return (
			<Screen
				edges={["bottom"]}
				className="items-center justify-center gap-4 px-6 py-8">
				<AppText variant="body-l">This item no longer exists</AppText>
				<Button
					label="Back"
					variant="secondary"
					onPress={() => router.back()}
				/>
			</Screen>
		);

	return (
		<Screen edges={["bottom"]} scroll>
			<CatalogItemForm
				defaultValues={{
					name: item.name,
					category: item.category,
					pinned: item.pinned,
				}}
				onSubmit={(values) =>
					mutate(
						{ itemId: item.id, ...values },
						{ onSuccess: () => router.back() },
					)
				}
				isSubmitting={isPending}
				errorMessage={error?.message}
			/>
		</Screen>
	);
}
