import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface IconButtonProps {
	onPress: () => void;
	icon: keyof typeof Ionicons.glyphMap;
	title: string;
	className?: string;
	iconColor?: string;
	iconSize?: number;
	disabled?: boolean;
	activeOpacity?: number;
}

export function IconButton({
	onPress,
	icon,
	title,
	className = "bg-primary rounded-2xl px-8 py-6 shadow-sm",
	iconColor = "white",
	iconSize = 24,
	disabled = false,
	activeOpacity = 0.8,
}: IconButtonProps) {
	return (
		<TouchableOpacity
			onPress={onPress}
			className={className}
			style={styles.button}
			activeOpacity={activeOpacity}
			disabled={disabled}
		>
			<View className="flex-row items-center justify-center" style={styles.content}>
				<Ionicons name={icon} size={iconSize} color={iconColor} />
				<Text className="text-white text-lg font-bold ml-3" style={styles.text}>
					{title}
				</Text>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	button: {
		backgroundColor: '#0F766E',
		borderRadius: 16,
		paddingHorizontal: 32,
		paddingVertical: 24,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 3.84,
		elevation: 5,
	},
	content: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
	},
	text: {
		color: 'white',
		fontSize: 18,
		fontWeight: 'bold',
		marginLeft: 12,
	},
});