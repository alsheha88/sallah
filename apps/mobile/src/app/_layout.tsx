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
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { View } from "react-native";
import { vars } from "nativewind";
import { colors } from "@/theme/colors";
import { ThemeProvider, useTheme } from "@/theme/ThemeProvider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider>
				<ThemedApp />
			</ThemeProvider>
		</QueryClientProvider>
	);
}

// Inside the provider, so it can read the chosen theme.
function ThemedApp() {
	const [loaded, error] = useFonts({
		Figtree_400Regular,
		Figtree_500Medium,
		Figtree_600SemiBold,
		Figtree_700Bold,
	});
	const { scheme, isReady } = useTheme();

	// Keep the splash until the fonts and the saved theme are both ready, so
	// the app never flashes in the wrong theme.
	useEffect(() => {
		if ((loaded || error) && isReady) {
			SplashScreen.hideAsync();
		}
	}, [loaded, error, isReady]);
	if ((!loaded && !error) || !isReady) return null;

	return (
		<View className="flex-1" style={vars(colors[scheme])}>
			<StatusBar style={scheme === "dark" ? "light" : "dark"} />
			<Stack screenOptions={{ headerShown: false }} />
		</View>
	);
}
