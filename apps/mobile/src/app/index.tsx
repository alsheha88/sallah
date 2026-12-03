import { getDeviceKey } from "@/lib/deviceKey";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";

export default function Index() {
	const [hasKey, setHasKey] = useState<boolean | null>(null);

	useEffect(() => {
		const fetchKey = async () => {
			const key = await getDeviceKey();
			setHasKey(!!key);
		};

		fetchKey();
	}, []);
	if (hasKey === null) return null;
	return hasKey ? <Redirect href={"/list"} /> : <Redirect href="/welcome" />;
}
