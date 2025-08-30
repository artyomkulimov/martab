import React from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";

interface LoadingCardProps {
	title: string;
	description: string;
	color?: string;
	backgroundColor?: string;
}

export function LoadingCard({
	title,
	description,
	color = "#0F766E",
	backgroundColor = "bg-white",
}: LoadingCardProps) {
	return (
		<View style={styles.container}>
			<ActivityIndicator size="large" color={color} />
			<Text style={[styles.title, { color }]}>
				{title}
			</Text>
			<Text style={styles.description}>
				{description}
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: 'white',
		borderRadius: 16,
		padding: 32,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 8,
		alignItems: 'center',
		maxWidth: 300,
		width: '100%',
	},
	title: {
		fontSize: 18,
		fontWeight: 'bold',
		marginTop: 16,
		marginBottom: 8,
	},
	description: {
		color: '#6B7280',
		textAlign: 'center',
		lineHeight: 20,
		fontSize: 14,
	},
});