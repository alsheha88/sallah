import { useToken } from "@/theme/useToken";
import { Tabs } from "expo-router";
import { ShoppingCart, List, Star, Home } from "lucide-react-native";
export default function TabsLayout() {
	const active = useToken("--brand-primary");
	const inactive = useToken("--brand-primary");
	const backgroundColor = useToken("--bg-surface");
	const borderTopColor = useToken("--border-subtle");
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: active,
				tabBarInactiveTintColor: inactive,
				tabBarStyle: {
					backgroundColor,
					borderTopColor,
				},
			}}>
			<Tabs.Screen
				name="list"
				options={{
					title: "List",
					tabBarIcon: ({ focused, color, size }) => {
						return <List size={24} color={color} />;
					},
				}}
			/>
			<Tabs.Screen
				name="usual"
				options={{
					title: "Usual",
					tabBarIcon: ({ focused, color, size }) => {
						return <Star size={24} color={color} />;
					},
				}}
			/>
			<Tabs.Screen
				name="shop"
				options={{
					title: "Shop",
					tabBarIcon: ({ focused, color, size }) => {
						return <ShoppingCart size={24} color={color} />;
					},
				}}
			/>
			<Tabs.Screen
				name="home"
				options={{
					title: "Home",
					tabBarIcon: ({ focused, color, size }) => {
						return <Home size={24} color={color} />;
					},
				}}
			/>
		</Tabs>
	);
}
