import { apiFetch } from "@/lib/api";
import { clearDeviceKey } from "@/lib/deviceKey";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Helper or driver leaves: the server marks them removed, then this phone
// forgets its key and every cached answer, so nothing of this household is
// left behind. The screen sends the user back to Welcome.
export const useLeaveHousehold = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => apiFetch<null>("/households/leave", { method: "POST" }),
		onSuccess: async () => {
			await clearDeviceKey();
			queryClient.clear();
		},
	});
};
