import { useColorScheme } from "react-native";
import { colors } from "./colors";

export const useToken = (name: keyof typeof colors.light) => {
	const scheme = useColorScheme() ?? "dark";

	return colors[scheme][name];
};
