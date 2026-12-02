import { Redirect } from "expo-router";

export default function Index() {
	const hasDeviceKey = true;

	return hasDeviceKey ? <Redirect href={"/list"} /> : <Redirect href="/welcome" />;
}
