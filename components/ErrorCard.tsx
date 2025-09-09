import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

interface ErrorCardProps {
	title: string;
	message: string;
	onRetry?: () => void;
	retryText?: string;
}

export function ErrorCard({ title, message, onRetry, retryText }: ErrorCardProps) {
	const { t } = useTranslation();
	const retryLabel = retryText ?? t("components.error.retry");
	return (
		<View className="mb-6 rounded-xl border border-red-200 bg-red-50 p-6">
			<View className="mb-4 flex-row items-center">
				<View className="mr-3 rounded-full bg-red-100 p-2">
					<Ionicons name="alert-circle" size={24} color="#EF4444" />
				</View>
				<Text className="text-lg font-bold text-red-900">{title}</Text>
			</View>
			<Text className="mb-6 leading-5 text-red-700">{message}</Text>
			{onRetry && (
				<TouchableOpacity onPress={onRetry} className="self-start rounded-xl bg-red-500 px-6 py-3">
					<Text className="font-bold text-white">{retryLabel}</Text>
				</TouchableOpacity>
			)}
		</View>
	);
}
