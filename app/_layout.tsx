import { Tabs } from "expo-router";
import React, { useEffect } from "react";
import { Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../src/i18n";
import { useTranslation } from "react-i18next";
import { initLanguage } from "../src/i18n";

export default function RootLayout() {
	const { t } = useTranslation();
	useEffect(() => {
		initLanguage();
	}, []);
	return (
		<SafeAreaProvider>
			<Tabs
				screenOptions={{
					tabBarActiveTintColor: "#0F766E",
					tabBarInactiveTintColor: "#9CA3AF",
					tabBarStyle: {
						backgroundColor: "#FFFFFF",
						borderTopWidth: 1,
						borderTopColor: "#E5E7EB",
						paddingBottom: Platform.OS === "ios" ? 20 : 10,
						paddingTop: 10,
						height: Platform.OS === "ios" ? 85 : 65,
					},
					headerStyle: {
						backgroundColor: "#0F766E",
					},
					headerTintColor: "#FFFFFF",
					headerTitleStyle: {
						fontWeight: "600",
					},
				}}
			>
				<Tabs.Screen
					name="index"
					options={{
						title: t("tabs.home"),
						headerShown: false,
						tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
					}}
				/>
				<Tabs.Screen
					name="scan"
					options={{
						title: t("tabs.scan"),
						headerShown: false,
						tabBarIcon: ({ color, size }) => <Ionicons name="camera" size={size} color={color} />,
					}}
				/>
				<Tabs.Screen
					name="stats"
					options={{
						title: t("tabs.stats"),
						headerShown: false,
						tabBarIcon: ({ color, size }) => (
							<Ionicons name="bar-chart" size={size} color={color} />
						),
					}}
				/>
				<Tabs.Screen
					name="result"
					options={{
						href: null,
						headerShown: false,
					}}
				/>
				<Tabs.Screen
					name="scan-detail"
					options={{
						href: null,
						headerShown: false,
					}}
				/>
			</Tabs>
		</SafeAreaProvider>
	);
}
