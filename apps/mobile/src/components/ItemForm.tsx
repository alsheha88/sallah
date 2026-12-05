import { Pressable, View } from "react-native";
import AppText from "./AppText";
import { Camera, Minus, Plus } from "lucide-react-native";
import { useToken } from "@/theme/useToken";
import TextField from "./TextField";
import { CATEGORY_LABELS } from "@/constants/categories";
import { CATEGORIES, itemFormSchema, type ItemFormData } from "@machlah/shared";
import Chip from "./Chip";
import Button from "./Button";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import QuantityStepper from "./QuantityStepper";

type ItemFormProps = {
	defaultValues: Partial<ItemFormData>;
	formHeader: string;
	onSubmit: (data: ItemFormData) => void;
	submitLabel: string;
	isSubmitting: boolean;
	errorMessage?: string;
};

export default function ItemForm({
	defaultValues,
	formHeader,
	onSubmit,
	submitLabel,
	isSubmitting,
	errorMessage,
}: ItemFormProps) {
	const color = useToken("--brand-subtle-fg");
	const {
		handleSubmit,
		control,
		formState: { errors },
	} = useForm<ItemFormData>({
		defaultValues,
		resolver: zodResolver(itemFormSchema),
	});
	return (
		<View className="gap-4 px-4 pt-2 bg-surface">
			<AppText variant="title-m" className="px-4 pt-2">
				{formHeader}
			</AppText>
			<View className="gap-4 px-4 pt-2 pb-6">
				<View className="flex-row gap-4">
					<View className="flex-row gap-4 items-center">
						<View className="items-center justify-center bg-brand-subtle border-dashed border-line-focus rounded-2xl w-[112px] h-[112px]">
							<Camera color={color} />
						</View>
					</View>
					<View className="gap-3 flex-1">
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
						<View className="flex-row items-center justify-between">
							<AppText variant="label-m" className="text-content-secondary">
								Quantity
							</AppText>
							<Controller
								control={control}
								name="quantity"
								render={({ field, fieldState }) => (
									<QuantityStepper
										value={field.value}
										onChange={field.onChange}
										name="Item"
									/>
								)}
							/>
						</View>
					</View>
				</View>
				<Controller
					name="note"
					control={control}
					render={({ field, fieldState }) => (
						<TextField
							label="Note"
							value={field.value}
							onChangeText={field.onChange}
							onBlur={field.onBlur}
							ref={field.ref}
							error={fieldState.error?.message}
						/>
					)}
				/>
				<View className="gap-2">
					<AppText variant="label-m" className="text-content-secondary">
						Shop section
					</AppText>

					<Controller
						control={control}
						name="category"
						render={({ field, fieldState }) => (
							<>
								<View className="flex-row flex-wrap gap-2">
									{CATEGORIES.map((item) => (
										<Chip
											key={item}
											label={CATEGORY_LABELS[item]}
											selected={field.value === item}
											onPress={() => field.onChange(item)}
										/>
									))}
								</View>
								{fieldState.error?.message && (
									<AppText variant="caption" className="text-status-danger-fg">
										{fieldState.error.message}
									</AppText>
								)}
							</>
						)}
					/>
				</View>
				{errorMessage && (
					<AppText variant="caption" className="text-status-danger-fg">
						{errorMessage}
					</AppText>
				)}
				<Button
					label={submitLabel}
					onPress={() => handleSubmit(onSubmit)()}
					isLoading={isSubmitting}
				/>
			</View>
		</View>
	);
}
