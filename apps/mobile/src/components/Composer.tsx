import { useToken } from "@/theme/useToken";
import { Camera, Plus, Search } from "lucide-react-native";
import { Dispatch, SetStateAction } from "react";
import { Pressable, TextInput, View } from "react-native";

type ComposerProps = {
	text: string;
	setText: Dispatch<SetStateAction<string>>;
};

export default function Composer({ text, setText }: ComposerProps) {
	const color = useToken("--text-secondary");
	const selectionColor = useToken("--brand-primary");
	return (
		<View className="py-2 px-4">
			<View className="flex-row gap-2 px-4 h-[52px] bg-surface-raised border border-line-default rounded-[20px] ">
				<View
					className="items-center justify-center"
					accessibilityRole="button"
					accessibilityLabel="Add item">
					{text === "" ? (
						<Plus color={color} size={20} />
					) : (
						<Search color={color} size={20} />
					)}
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
					<Camera color={color} size={20} />
				</Pressable>
			</View>
		</View>
	);
}
