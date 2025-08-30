import { Platform, Alert, Linking, ActionSheetIOS } from "react-native";

export const openMaps = async (address: string) => {
	const encodedAddress = encodeURIComponent(address);

	const mapApps = [
		{
			name: "Apple Maps",
			url:
				Platform.OS === "ios"
					? `maps://app?q=${encodedAddress}`
					: `geo:0,0?q=${encodedAddress}`,
			packageName: Platform.OS === "ios" ? "maps://app" : "geo:",
		},
		{
			name: "Google Maps",
			url:
				Platform.OS === "ios"
					? `comgooglemaps://?q=${encodedAddress}`
					: `https://maps.google.com/?q=${encodedAddress}`,
			packageName: Platform.OS === "ios" ? "comgooglemaps://" : "com.google.android.apps.maps",
		},
		{
			name: "Waze",
			url: `waze://?q=${encodedAddress}`,
			packageName: "waze://",
		},
	];

	const availableApps: typeof mapApps = [];
	for (const app of mapApps) {
		try {
			const supported = await Linking.canOpenURL(app.packageName);
			if (supported) {
				availableApps.push(app);
			}
		} catch (error) {
			console.log(`Error checking ${app.name}:`, error);
		}
	}

	const hasGoogleMaps = availableApps.some(
		(app) => app.name === "Google Maps"
	);
	if (!hasGoogleMaps) {
		availableApps.push({
			name: "Google Maps",
			url: `https://maps.google.com/?q=${encodedAddress}`,
			packageName: "",
		});
	}

	if (Platform.OS === "ios") {
		const options = availableApps.map((app) => app.name);
		options.push("Cancel");

		ActionSheetIOS.showActionSheetWithOptions(
			{
				options,
				cancelButtonIndex: options.length - 1,
				title: "Open directions in...",
			},
			(buttonIndex) => {
				if (buttonIndex < availableApps.length) {
					Linking.openURL(availableApps[buttonIndex].url);
				}
			}
		);
	} else {
		console.log("android is currently not supported");
	}
};