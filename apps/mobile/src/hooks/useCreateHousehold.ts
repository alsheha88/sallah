import { apiFetch } from "@/lib/api";
import { saveDeviceKey } from "@/lib/deviceKey";
import type {
	CreateHouseholdData,
	CreateHouseholdResponse,
} from "@machlah/shared";
import { useMutation } from "@tanstack/react-query";

export const useCreateHousehold = () => {
	return useMutation({
		mutationFn: (data: CreateHouseholdData) =>
			apiFetch<CreateHouseholdResponse>("/households", {
				method: "POST",
				body: data,
			}),
		onSuccess: (res) => saveDeviceKey(res.deviceKey),
	});
};
