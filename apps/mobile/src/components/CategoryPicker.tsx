import { View } from "react-native";
import { CATEGORIES, type Category } from "@machlah/shared";
import { CATEGORY_LABELS } from "@/constants/categories";
import AppText from "./AppText";
import Chip from "./Chip";

type CategoryPickerProps = {
	value: Category | undefined;
	onChange: (category: Category) => void;
	error?: string;
};

// The "Shop section" chips, shared by the item form and the catalog item form.
export default function CategoryPicker({
	value,
	onChange,
	error,
}: CategoryPickerProps) {
	return (
		<View className="gap-2">
			<AppText variant="label-m" className="text-content-secondary">
				Shop section
			</AppText>
			<View className="flex-row flex-wrap gap-2">
				{CATEGORIES.map((category) => (
					<Chip
						key={category}
						label={CATEGORY_LABELS[category]}
						selected={value === category}
						onPress={() => onChange(category)}
					/>
				))}
			</View>
			{error && (
				<AppText variant="caption" className="text-status-danger-fg">
					{error}
				</AppText>
			)}
		</View>
	);
}
