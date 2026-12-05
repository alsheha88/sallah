import { apiFetch } from "@/lib/api";
import { saveDeviceKey } from "@/lib/deviceKey";
import type {
	JoinHouseholdData,
	JoinHouseholdResponse,
} from "@machlah/shared";
import { useMutation } from "@tanstack/react-query";

export const useJoinHousehold = () => {
	return useMutation({
		mutationFn: (data: JoinHouseholdData) =>
			apiFetch<JoinHouseholdResponse>("/households/join", {
				method: "POST",
				body: data,
			}),
		onSuccess: (res) => saveDeviceKey(res.deviceKey),
	});
};
