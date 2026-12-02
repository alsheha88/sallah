import { cn } from "@/lib/cn";
import { type ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

type ScreenProps = {
	children: ReactNode;
	scroll?: boolean;
	edges?: Edge[];
	className?: string;
};

export default function Screen({
	children,
	scroll,
	edges = ["top", "bottom"],
	className,
}: ScreenProps) {
	return (
		<SafeAreaView className={"flex-1 bg-app"} edges={edges}>
			<KeyboardAvoidingView
				className={"flex-1"}
				behavior={Platform.OS === "ios" ? "padding" : undefined}>
				{scroll ? (
					<ScrollView
						contentContainerClassName={cn("grow px-4", className)}
						keyboardShouldPersistTaps="handled">
						{children}
					</ScrollView>
				) : (
					<View className={cn("flex-1 px-4", className)}>{children}</View>
				)}
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
