import { Stack } from "expo-router";

export default function AppLayout() {


	return (
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Screen name="(tabs)" />
			<Stack.Screen
				name="finish"
				options={{
					presentation: "formSheet",
					sheetAllowedDetents: "fitToContents",
				}}
			/>
			<Stack.Screen
				name="catalog-item"
				options={{
					presentation: "formSheet",
					sheetAllowedDetents: "fitToContents",
				}}
			/>
			<Stack.Screen
				name="item-form"
				options={{
					presentation: "formSheet",
					sheetAllowedDetents: "fitToContents",
				}}
			/>
		</Stack>
	);
}
