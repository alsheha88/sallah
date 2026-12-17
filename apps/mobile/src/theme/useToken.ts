import { colors } from "./colors";
import { useTheme } from "./ThemeProvider";

export const useToken = (name: keyof typeof colors.light) => {
	const { scheme } = useTheme();

	return colors[scheme][name];
};
