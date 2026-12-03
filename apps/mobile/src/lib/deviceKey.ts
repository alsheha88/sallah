import * as SecureStore from "expo-secure-store";

export const DEVICE_KEY_STORAGE = "machlah.deviceKey";

export const getDeviceKey = async (): Promise<string | null> => {
	const result = await SecureStore.getItemAsync(DEVICE_KEY_STORAGE);
	if (result) return result;

	return null;
};
export const saveDeviceKey = async (key: string):Promise<void> => {
	await SecureStore.setItemAsync(DEVICE_KEY_STORAGE, key);
};
export const clearDeviceKey = async ():Promise<void> => {
	await SecureStore.deleteItemAsync(DEVICE_KEY_STORAGE);
};
