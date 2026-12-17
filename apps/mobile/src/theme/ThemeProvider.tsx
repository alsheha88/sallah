import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from "react";
import { useColorScheme } from "react-native";
import { loadSavedTheme, saveTheme, type Theme } from "@/lib/theme";

// The one place the app decides light or dark. The root layout's color
// variables (used by every className) and useToken (icons, tab bar, switches)
// both read from here, so they can never disagree.
type ThemeContextValue = {
	scheme: Theme;
	isReady: boolean;
	setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const system = useColorScheme() === "light" ? "light" : "dark";
	const [saved, setSaved] = useState<Theme | null>(null);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		loadSavedTheme()
			.then(setSaved)
			.finally(() => setIsReady(true));
	}, []);

	const setTheme = (theme: Theme) => {
		setSaved(theme);
		saveTheme(theme);
	};

	return (
		<ThemeContext.Provider
			value={{ scheme: saved ?? system, isReady, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export const useTheme = () => {
	const value = useContext(ThemeContext);
	if (!value) throw new Error("useTheme must be used inside ThemeProvider");
	return value;
};
