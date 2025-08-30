import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ErrorCardProps {
	title: string;
	message: string;
	onRetry?: () => void;
	retryText?: string;
}

export function ErrorCard({
	title,
	message,
	onRetry,
	retryText = "Try Again",
}: ErrorCardProps) {
	return (
		<View className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
			<View className="flex-row items-center mb-4">
				<View className="bg-red-100 rounded-full p-2 mr-3">
					<Ionicons name="alert-circle" size={24} color="#EF4444" />
				</View>
				<Text className="text-red-900 font-bold text-lg">
					{title}
				</Text>
			</View>
			<Text className="text-red-700 mb-6 leading-5">
				{message}
			</Text>
			{onRetry && (
				<TouchableOpacity
					onPress={onRetry}
					className="bg-red-500 rounded-xl py-3 px-6 self-start"
				>
					<Text className="text-white font-bold">
						{retryText}
					</Text>
				</TouchableOpacity>
			)}
		</View>
	);
}