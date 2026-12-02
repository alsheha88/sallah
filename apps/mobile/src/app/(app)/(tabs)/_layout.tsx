import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs screenOptions={{ headerShown: false }}>
			<Tabs.Screen name="list" />
			<Tabs.Screen name="usual" />
			<Tabs.Screen name="shop" />
			<Tabs.Screen name="home" />
		</Tabs>
	);
}
