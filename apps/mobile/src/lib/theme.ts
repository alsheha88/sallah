import * as SecureStore from "expo-secure-store";

// Where the user's theme choice from Home is saved on this phone.
// No saved choice means "follow the phone's setting".
const THEME_STORAGE = "machlah.theme";

export type Theme = "light" | "dark";

export const loadSavedTheme = async (): Promise<Theme | null> => {
	const saved = await SecureStore.getItemAsync(THEME_STORAGE);
	return saved === "light" || saved === "dark" ? saved : null;
};

export const saveTheme = async (theme: Theme) => {
	await SecureStore.setItemAsync(THEME_STORAGE, theme);
};
