import "../global.css";
import {
	useFonts,
	Figtree_400Regular,
	Figtree_500Medium,
	Figtree_600SemiBold,
	Figtree_700Bold,
} from "@expo-google-fonts/figtree";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { View, useColorScheme } from "react-native";
import { vars } from "nativewind";
import { colors } from "@/theme/colors";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [loaded, error] = useFonts({
		Figtree_400Regular,
		Figtree_500Medium,
		Figtree_600SemiBold,
		Figtree_700Bold,
	});
	const scheme = useColorScheme() ?? "dark";

	useEffect(() => {
		if (loaded || error) {
			SplashScreen.hideAsync();
		}
	}, [loaded, error]);
	if (!loaded && !error) return null;

	return (
		<QueryClientProvider client={queryClient}>
			<View className="flex-1" style={vars(colors[scheme])}>
				<Stack screenOptions={{ headerShown: false }} />
			</View>
		</QueryClientProvider>
	);
}
