import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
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
			activeOpacity={activeOpacity}
			disabled={disabled}
		>
			<View className="flex-row items-center justify-center">
				<Ionicons name={icon} size={iconSize} color={iconColor} />
				<Text className="text-white text-lg font-bold ml-3">
					{title}
				</Text>
			</View>
		</TouchableOpacity>
	);
}