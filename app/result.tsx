import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { classifyWaste, ApiWasteResult } from "../services/api";
import { saveScanResult } from "../utils/storage";
import { getBinIcon } from "../utils/binUtils";
import { LoadingCard, ErrorCard, ActionButtons } from "../components";

export default function ResultScreen() {
	const { imageUri } = useLocalSearchParams<{ imageUri: string }>();
	const router = useRouter();
	const [result, setResult] = useState<ApiWasteResult | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [isSaved, setIsSaved] = useState(false);

	useEffect(() => {
		if (imageUri) {
			analyzeImage();
		}
	}, [imageUri]);

	const analyzeImage = async () => {
		try {
			setLoading(true);
			setError(null);
			setIsSaved(false);

			const response = await classifyWaste(imageUri);

			if (response.success && response.data) {
				setResult(response.data);
			} else {
				setError(response.error || "Failed to analyze image");
			}
		} catch (err) {
			setError("Something went wrong. Please try again.");
			console.error("Analysis error:", err);
		} finally {
			setLoading(false);
		}
	};

	const handleRetry = () => {
		analyzeImage();
	};

	const handleGoBack = () => {
		router.replace("/");
	};

	const handleDiscard = () => {
		router.replace("/scan");
	};

	const handleContinue = async () => {
		if (result && !isSaved) {
			try {
				await saveScanResult({
					imageUri,
					wasteType: result.wasteType,
					binType: result.binType,
					binName: result.binName,
					instructions: result.instructions,
					co2Impact: result.co2Impact,
				});
				setIsSaved(true);
			} catch (error) {
				console.error("Error saving scan result:", error);
			}
		}
		router.replace("/stats");
	};

	return (
		<View className="flex-1 bg-white">
			<View className="bg-white border-b border-gray-100 pt-12 pb-2">
				<View className="flex-row items-center px-4">
					<TouchableOpacity onPress={handleGoBack}>
						<Ionicons name="arrow-back" size={24} color="#374151" />
					</TouchableOpacity>
				</View>
			</View>

			<ScrollView className="flex-1">
				{imageUri && (
					<View className="h-80 bg-gray-100">
						<Image
							source={{ uri: imageUri }}
							className="w-full h-full"
							resizeMode="cover"
						/>
					</View>
				)}

				{loading ? (
					<View className="flex-1 justify-center items-center px-6 min-h-96 pt-10">
						<LoadingCard
							title="Analyzing Image"
							description="Our AI is identifying your waste item and determining the best disposal method"
						/>
					</View>
				) : (
					<View className="p-6">
						{result && !loading && !error && (
							<View>
								<View className="mb-6">
									<Text className="text-2xl font-bold text-gray-900 mb-2">
										{result.wasteType}
									</Text>
									{result.confidence && (
										<View className="flex-row items-center">
											<View className="bg-green-100 rounded-full px-3 py-1 mr-2">
												<Text className="text-green-800 font-semibold text-xs">
													{result.confidence}% match
												</Text>
											</View>
										</View>
									)}
								</View>
								<ActionButtons
									onDiscard={handleDiscard}
									onContinue={handleContinue}
								/>
								<View
									className={`${
										result.binType === "recycling"
											? "bg-green-500"
											: result.binType === "compost"
												? "bg-amber-600"
												: "bg-gray-500"
									} rounded-2xl p-6 mb-6 shadow-sm`}
								>
									<View className="flex-row items-center mb-4">
										<View className="bg-white/20 rounded-full p-3 mr-4">
											<Ionicons
												name={getBinIcon(
													result.binType
												)}
												size={28}
												color="white"
											/>
										</View>
										<Text className="text-white text-xl font-bold flex-1">
											{result.binName}
										</Text>
									</View>
									<Text className="text-white text-base leading-6 font-medium">
										{result.instructions}
									</Text>
								</View>

								{result.co2Impact > 0 && (
									<View className="bg-green-50 border border-green-200 rounded-xl p-5 mb-6">
										<View className="flex-row items-center">
											<View className="bg-green-100 rounded-full p-2 mr-3">
												<Ionicons
													name="leaf"
													size={24}
													color="#10B981"
												/>
											</View>
											<View className="flex-1">
												<Text className="text-green-900 text-base font-bold">
													+{result.co2Impact}kg CO₂
													Saved
												</Text>
												<Text className="text-green-700 text-xs">
													Great job on proper sorting!
												</Text>
											</View>
										</View>
									</View>
								)}
							</View>
						)}
						{error && (
							<ErrorCard
								title="Analysis Failed"
								message={error}
								onRetry={handleRetry}
							/>
						)}
					</View>
				)}
			</ScrollView>
		</View>
	);
}
