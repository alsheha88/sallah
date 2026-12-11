import { useMe } from "@/hooks/useMe";
import { useToken } from "@/theme/useToken";
import { Tabs } from "expo-router";
import { ShoppingCart, List, Home, Package } from "lucide-react-native";
export default function TabsLayout() {
	const { data, isPending } = useMe();
	const active = useToken("--brand-primary");
	const inactive = useToken("--text-tertiary");
	const backgroundColor = useToken("--bg-surface");
	const borderTopColor = useToken("--border-subtle");
	if (isPending) return null;
	const member = data?.member;
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: active,
				tabBarInactiveTintColor: inactive,
				tabBarStyle: { backgroundColor, borderTopColor },
			}}>
			<Tabs.Screen
				name="list"
				options={{
					title: "List",
					tabBarIcon: ({ focused, color, size }) => {
						return <List size={24} color={color} />;
					},
					href: member?.role === "SHOPPER" ? null : undefined,
				}}
			/>
			<Tabs.Screen
				name="usual"
				options={{
					title: "Items",
					tabBarIcon: ({ focused, color, size }) => {
						return <Package size={24} color={color} />;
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
