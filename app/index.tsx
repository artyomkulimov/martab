import React, { useState, useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import { getStoredStats, ScanStats } from "../utils/storage";
import { IconButton } from "../components";

export default function HomeScreen() {
	const router = useRouter();
	const [stats, setStats] = useState<ScanStats>({
		totalScans: 0,
		recycledItems: 0,
		compostItems: 0,
		trashItems: 0,
		co2Saved: 0
	});

	useEffect(() => {
		loadStats();
	}, []);

	useFocusEffect(
		React.useCallback(() => {
			loadStats();
		}, [])
	);

	const loadStats = async () => {
		const storedStats = await getStoredStats();
		setStats(storedStats);
	};

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView className="flex-1 px-6">
				<View className="mt-8 mb-8">
					<View className="items-center mb-8">
						<View className="bg-primary/10 rounded-full p-5 mb-3">
							<Ionicons name="leaf" size={40} color="#0F766E" />
						</View>
						<Text className="text-2xl font-bold text-gray-900 text-center mb-2">
							Tarteeb
						</Text>
						<Text className="text-base text-gray-600 text-center">
							Sort your waste with AI
						</Text>
					</View>

					<IconButton
						onPress={() => router.push("/scan")}
						icon="camera"
						title="Start Scanning"
						className="bg-primary rounded-2xl px-8 py-6 shadow-sm mb-8"
					/>
					

					{stats.totalScans > 0 && (
						<View>
							<Text className="text-lg font-bold text-gray-900 my-4">
								Your Impact
							</Text>
							
							<View className="bg-gray-50 rounded-xl p-6 mb-4">
								<View className="flex-row items-center justify-between mb-4">
									<View className="flex-row items-center">
										<View className="bg-primary/10 rounded-full p-2 mr-3">
											<Ionicons name="scan" size={20} color="#0F766E" />
										</View>
										<Text className="text-gray-600">Total Scans</Text>
									</View>
								</View>
								
								<View className="flex-row justify-between">
									<View className="flex-1 items-center">
										<Text className="text-lg font-bold text-green-600 mb-1">
											{stats.recycledItems}
										</Text>
										<Text className="text-xs text-gray-600 text-center">
											Recycled
										</Text>
									</View>
									<View className="flex-1 items-center">
										<Text className="text-lg font-bold text-amber-600 mb-1">
											{stats.compostItems}
										</Text>
										<Text className="text-xs text-gray-600 text-center">
											Composted
										</Text>
									</View>
									<View className="flex-1 items-center">
										<Text className="text-lg font-bold text-gray-600 mb-1">
											{stats.trashItems}
										</Text>
										<Text className="text-xs text-gray-600 text-center">
											Trash
										</Text>
									</View>
								</View>
							</View>

							{stats.co2Saved > 0 && (
								<View className="bg-green-50 rounded-xl p-4">
									<View className="flex-row items-center">
										<Ionicons name="leaf" size={24} color="#10B981" />
										<View className="ml-3">
											<Text className="text-base font-bold text-gray-900">
												{stats.co2Saved.toFixed(1)}kg CO₂ Saved
											</Text>
											<Text className="text-xs text-gray-600">
												Environmental impact this month
											</Text>
										</View>
									</View>
								</View>
							)}
						</View>
					)}

					{stats.totalScans === 0 && (
						<View className="bg-gray-50 rounded-xl p-6 items-center">
							<Ionicons name="scan-circle-outline" size={48} color="#9CA3AF" />
							<Text className="text-gray-600 mt-3 text-center">
								Start scanning to track your environmental impact
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}