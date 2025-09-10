import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { classifyWaste, ApiWasteResult } from "../services/api";
import { saveScanResult } from "../utils/storage";
import { getBinIcon } from "../utils/binUtils";
import { LoadingCard, ErrorCard, ActionButtons } from "../components";
import { useTranslation } from "react-i18next";

export default function ResultScreen() {
	const { imageUri } = useLocalSearchParams<{ imageUri: string }>();
	const router = useRouter();
	const [result, setResult] = useState<ApiWasteResult | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [isSaved, setIsSaved] = useState(false);
	const { t } = useTranslation();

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
				setError(response.error || t("result.failedToAnalyze"));
			}
		} catch (err) {
			setError(t("result.wentWrong"));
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
			<View className="border-b border-gray-100 bg-white pb-2 pt-12">
				<View className="flex-row items-center px-4">
					<TouchableOpacity onPress={handleGoBack}>
						<Ionicons name="arrow-back" size={24} color="#374151" />
					</TouchableOpacity>
				</View>
			</View>

			<ScrollView className="flex-1">
				{imageUri && (
					<View className="h-80 bg-gray-100">
						<Image source={{ uri: imageUri }} className="h-full w-full" resizeMode="cover" />
					</View>
				)}

				{loading ? (
					<View className="min-h-96 flex-1 items-center justify-center px-6 pt-10">
						<LoadingCard
							title={t("result.analyzingTitle")}
							description={t("result.analyzingDescription")}
						/>
					</View>
				) : (
					<View className="p-6">
						{result && !loading && !error && (
							<View>
								<View className="mb-6">
									<Text className="mb-2 text-2xl font-bold text-gray-900">{result.wasteType}</Text>
									{/*{result.confidence && (
										<View className="flex-row items-center">
											<View className="mr-2 rounded-full bg-green-100 px-3 py-1">
												<Text className="text-xs font-semibold text-green-800">
													{result.confidence}% {t("result.matchSuffix")}
												</Text>
											</View>
										</View>
									)}*/}
								</View>
								<ActionButtons onDiscard={handleDiscard} onContinue={handleContinue} />
								<View
									className={`${
										result.binType === "recycling"
											? "bg-blue-500"
											: result.binType === "compost"
												? "bg-green-500"
												: result.binType === "donation"
													? "bg-purple-500"
													: result.binType === "hazardous"
														? "bg-red-500"
														: "bg-gray-500"
									} mb-6 rounded-2xl p-6 shadow-sm`}
								>
									<View className="mb-4 flex-row items-center">
										<View className="mr-4 rounded-full bg-white/20 p-3">
											<Ionicons name={getBinIcon(result.binType)} size={28} color="white" />
										</View>
										<Text className="flex-1 text-xl font-bold text-white">{result.binName}</Text>
									</View>
									<Text className="text-base font-medium leading-6 text-white">
										{result.instructions}
									</Text>
								</View>
							</View>
						)}
						{error && (
							<ErrorCard title={t("result.analysisFailed")} message={error} onRetry={handleRetry} />
						)}
					</View>
				)}
			</ScrollView>
		</View>
	);
}
