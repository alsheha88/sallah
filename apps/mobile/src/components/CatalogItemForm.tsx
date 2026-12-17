import { Switch, View } from "react-native";
import { Camera } from "lucide-react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	createCatalogItemSchema,
	type CreateCatalogItemData,
} from "@machlah/shared";
import { useToken } from "@/theme/useToken";
import AppText from "./AppText";
import Button from "./Button";
import CategoryPicker from "./CategoryPicker";
import TextField from "./TextField";

type CatalogItemFormProps = {
	defaultValues: CreateCatalogItemData;
	onSubmit: (data: CreateCatalogItemData) => void;
	isSubmitting: boolean;
	errorMessage?: string;
};

// Edits a catalog item itself (name, section, pinned), not a trip item.
// Opened by long-pressing a tile on the Items tab.
export default function CatalogItemForm({
	defaultValues,
	onSubmit,
	isSubmitting,
	errorMessage,
}: CatalogItemFormProps) {
	const cameraColor = useToken("--brand-subtle-fg");
	const brand = useToken("--brand-primary");
	const { handleSubmit, control } = useForm<CreateCatalogItemData>({
		defaultValues,
		resolver: zodResolver(createCatalogItemSchema),
	});

	return (
		<View className="gap-4 px-4 pt-2 bg-surface">
			<AppText variant="title-m" className="px-4 pt-2">
				Edit item
			</AppText>
			<View className="gap-4 px-4 pt-2 pb-6">
				<View className="flex-row gap-4 items-center">
					<View className="items-center justify-center bg-brand-subtle border-dashed border-line-focus rounded-2xl w-[112px] h-[112px]">
						<Camera color={cameraColor} />
					</View>
					<View className="flex-1">
						<Controller
							name="name"
							control={control}
							render={({ field, fieldState }) => (
								<TextField
									label="Item name"
									value={field.value}
									onChangeText={field.onChange}
									onBlur={field.onBlur}
									ref={field.ref}
									error={fieldState.error?.message}
								/>
							)}
						/>
					</View>
				</View>
				<Controller
					control={control}
					name="category"
					render={({ field, fieldState }) => (
						<CategoryPicker
							value={field.value}
							onChange={field.onChange}
							error={fieldState.error?.message}
						/>
					)}
				/>
				<Controller
					control={control}
					name="pinned"
					render={({ field }) => (
						<View className="flex-row items-center gap-3 py-1">
							<View className="flex-1 gap-0.5">
								<AppText variant="label-l" className="text-content-primary">
									Show in Usual
								</AppText>
								<AppText variant="body-s" className="text-content-secondary">
									Keep it in Usual even if it isn't bought often.
								</AppText>
							</View>
							<Switch
								value={field.value ?? false}
								onValueChange={field.onChange}
								trackColor={{ true: brand }}
								accessibilityLabel="Show in Usual"
							/>
						</View>
					)}
				/>
				{errorMessage && (
					<AppText variant="caption" className="text-status-danger-fg">
						{errorMessage}
					</AppText>
				)}
				<Button
					label="Save"
					onPress={() => handleSubmit(onSubmit)()}
					isLoading={isSubmitting}
				/>
			</View>
		</View>
	);
}
