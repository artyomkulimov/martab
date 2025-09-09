import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

interface LoadingCardProps {
	title: string;
	description: string;
}

// TODO: NativeWind does not work for some weird reason here, feel like it has to do with the parent

export function LoadingCard({ title, description }: LoadingCardProps) {
	const { t } = useTranslation();
	return (
		<View style={styles.container}>
			<View style={styles.iconCircle}>
				<Ionicons name="scan" size={28} color="#FFFFFF" />
			</View>
			<Text style={styles.title}>{title}</Text>
			<Text style={styles.description}>{description}</Text>
			<ActivityIndicator size="large" color="#0F766E" style={styles.spinner} />
			<Text style={styles.progressText}>{t("components.loading.processing")}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		width: "100%",
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 24,
		backgroundColor: "transparent",
	},
	iconCircle: {
		width: 64,
		height: 64,
		borderRadius: 32,
		backgroundColor: "#0F766E",
		alignItems: "center",
		justifyContent: "center",
		marginBottom: 16,
	},
	title: {
		fontSize: 20,
		fontWeight: "600",
		color: "#111827",
		textAlign: "center",
		marginBottom: 8,
	},
	description: {
		fontSize: 14,
		lineHeight: 20,
		textAlign: "center",
		color: "#6B7280",
		maxWidth: 480,
		marginBottom: 16,
	},
	spinner: {
		marginTop: 8,
	},
	progressText: {
		fontSize: 12,
		color: "#9CA3AF",
		fontWeight: "500",
		marginTop: 8,
	},
});
