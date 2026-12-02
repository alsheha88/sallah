import {
	QueryClient,
	onlineManager,
	focusManager,
} from "@tanstack/react-query";
import { AppState } from "react-native";
import { ApiError } from "./api";
import NetInfo from "@react-native-community/netinfo";

const retry = (failureCount: number, error: Error) => {
	if (error instanceof ApiError && error.status < 500) {
		return false;
	}

	return failureCount < 3;
};

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: { retry },
	},
});

AppState.addEventListener("change", (state) =>
	focusManager.setFocused(state === "active"),
);

onlineManager.setEventListener((setOnline) => {
	return NetInfo.addEventListener((state) => setOnline(!!state.isConnected));
});
