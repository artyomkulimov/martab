import React, { useState, useEffect } from "react";
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
	Alert,
	Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import {
	getStoredStats,
	getScanResults,
	clearAllData,
	ScanStats,
	ScanResult,
} from "../utils/storage";
import { openMaps } from "../utils/mapUtils";
import { getBinIcon } from "../utils/binUtils";
import { formatDate } from "../utils/dateUtils";
import trashLocationService from "../services/trashLocationService";
import { TrashLocation, formatDistance } from "../utils/locationUtils";

export default function StatsScreen() {
	const [stats, setStats] = useState<ScanStats>({
		totalScans: 0,
		recycledItems: 0,
		compostItems: 0,
		donatedItems: 0,
		hazardousItems: 0,
		trashItems: 0,
	});
	const [recentScans, setRecentScans] = useState<ScanResult[]>([]);
	const [nearbyLocations, setNearbyLocations] = useState<TrashLocation[]>([]);
	const [loadingLocations, setLoadingLocations] = useState(true);

	useEffect(() => {
		loadData();
	}, []);

	useFocusEffect(
		React.useCallback(() => {
			loadData();
		}, [])
	);

	const loadData = async () => {
		const storedStats = await getStoredStats();
		const scanResults = await getScanResults();
		setStats(storedStats);
		setRecentScans(scanResults.slice(0, 10));

		setLoadingLocations(true);
		try {
			const locations = await trashLocationService.getNearestLocations(4);
			setNearbyLocations(locations);
		} catch (error) {
			console.error("Error loading nearby locations:", error);
		} finally {
			setLoadingLocations(false);
		}
	};

	const handleClearData = () => {
		Alert.alert(
			"Clear All Data",
			"This will permanently delete all your scan history and statistics. This action cannot be undone.",
			[
				{ text: "Cancel", style: "cancel" },
				{
					text: "Clear",
					style: "destructive",
					onPress: async () => {
						await clearAllData();
						await loadData();
					},
				},
			]
		);
	};

	const getRecyclingRate = () => {
		if (stats.totalScans === 0) return 0;
		return Math.round(
			((stats.recycledItems +
				stats.compostItems +
				stats.donatedItems +
				stats.hazardousItems) /
				stats.totalScans) *
				100
		);
	};

	return (
		<View className="flex-1 bg-white">
			<ScrollView className="flex-1 px-6">
				<SafeAreaView>
					<View className="mb-8">
						{stats.totalScans > 0 ? (
							<View>
								<View className="bg-primary/5 rounded-xl p-6 mb-6">
									<Text className="text-lg font-bold text-gray-900 mb-4">
										Overall Impact
									</Text>
									<View className="flex-row justify-between mb-4">
										<View className="items-center flex-1">
											<Text className="text-2xl font-bold text-primary mb-1">
												{stats.totalScans}
											</Text>
											<Text className="text-gray-600 text-sm text-center">
												Total Scans
											</Text>
										</View>
										<View className="items-center flex-1">
											<Text className="text-2xl font-bold text-green-600 mb-1">
												{getRecyclingRate()}%
											</Text>
											<Text className="text-gray-600 text-sm text-center">
												Recycling Rate
											</Text>
										</View>
									</View>
								</View>

								<View className="mb-6">
									<Text className="text-lg font-bold text-gray-900 mb-4">
										Category Breakdown
									</Text>
									<View className="flex-row gap-3">
										<View className="bg-green-50 rounded-xl p-4 flex-1">
											<View className="items-center mb-2">
												<Ionicons
													name="sync"
													size={20}
													color="#10B981"
												/>
												<Text className="text-gray-900 font-semibold text-center text-xs mt-1">
													Recycled
												</Text>
											</View>
											<Text
												className="text-xl font-bold text-center"
												style={{ color: "#10B981" }}
											>
												{stats.recycledItems}
											</Text>
										</View>
										<View className="bg-amber-50 rounded-xl p-4 flex-1">
											<View className="items-center mb-2">
												<Ionicons
													name="leaf"
													size={20}
													color="#D97706"
												/>
												<Text className="text-gray-900 font-semibold text-center text-xs mt-1">
													Compost
												</Text>
											</View>
											<Text
												className="text-xl font-bold text-center"
												style={{ color: "#D97706" }}
											>
												{stats.compostItems}
											</Text>
										</View>
										<View className="bg-gray-50 rounded-xl p-4 flex-1">
											<View className="items-center mb-2">
												<Ionicons
													name="trash-bin"
													size={20}
													color="#6B7280"
												/>
												<Text className="text-gray-900 font-semibold text-center text-xs mt-1">
													Trash
												</Text>
											</View>
											<Text
												className="text-xl font-bold text-center"
												style={{ color: "#6B7280" }}
											>
												{stats.trashItems}
											</Text>
										</View>
									</View>
								</View>

								{recentScans.length > 0 && (
									<View className="mb-6">
										<Text className="text-lg font-bold text-gray-900 mb-4">
											Recent Scans
										</Text>
										{recentScans.map((scan) => {
											const getBinColor = (
												type: string
											) => {
												switch (type) {
													case "recycling":
														return "#10B981";
													case "compost":
														return "#D97706";
													default:
														return "#6B7280";
												}
											};

											return (
												<View
													key={scan.id}
													className="bg-gray-50 rounded-xl p-4 mb-3"
												>
													<View className="flex-row items-center">
														<View className="w-12 h-12 mr-3 rounded-lg overflow-hidden bg-gray-200">
															{scan.imageUri ? (
																<Image
																	source={{
																		uri: scan.imageUri,
																	}}
																	className="w-full h-full"
																	resizeMode="cover"
																/>
															) : (
																<View className="w-full h-full bg-gray-200 items-center justify-center">
																	<Ionicons
																		name="image-outline"
																		size={
																			16
																		}
																		color="#9CA3AF"
																	/>
																</View>
															)}
														</View>
														<View className="flex-1">
															<Text className="font-semibold text-gray-900">
																{scan.wasteType}
															</Text>
															<Text className="text-sm text-gray-600">
																{scan.binName} •{" "}
																{formatDate(
																	scan.timestamp
																)}
															</Text>
														</View>
														<View className="ml-2">
															<Ionicons
																name={getBinIcon(
																	scan.binType
																)}
																size={20}
																color={getBinColor(
																	scan.binType
																)}
															/>
														</View>
													</View>
												</View>
											);
										})}
									</View>
								)}
							</View>
						) : (
							<View className="bg-gray-50 rounded-xl p-8 items-center mb-6">
								<Ionicons
									name="bar-chart-outline"
									size={48}
									color="#9CA3AF"
								/>
								<Text className="text-gray-600 mt-3 text-center">
									No scan data yet. Start scanning to see your
									statistics!
								</Text>
							</View>
						)}

						<View className="mb-6">
							<View className="flex-row items-center justify-between mb-4">
								<Text className="text-lg font-bold text-gray-900">
									Nearby Recycling Centers
								</Text>
								<TouchableOpacity
									onPress={loadData}
									className="bg-gray-100 rounded-full p-2"
								>
									<Ionicons
										name="refresh"
										size={16}
										color="#6B7280"
									/>
								</TouchableOpacity>
							</View>
							{loadingLocations ? (
								<View className="bg-gray-50 rounded-xl p-8 items-center">
									<Ionicons
										name="location-outline"
										size={48}
										color="#9CA3AF"
									/>
									<Text className="text-gray-600 mt-3 text-center">
										Finding nearby recycling centers...
									</Text>
								</View>
							) : nearbyLocations.length > 0 ? (
								nearbyLocations.map((location, index) => (
									<View
										key={location.id}
										className="bg-white border border-gray-200 rounded-xl p-4 mb-3"
									>
										<View className="flex-row items-start justify-between mb-2">
											<View className="flex-1">
												<Text className="font-bold text-gray-900">
													{location.facilityName}
												</Text>
												<Text className="text-sm text-gray-600 mt-1">
													{location.address}
												</Text>
												<View className="flex-row items-center mt-2">
													<View className="bg-primary/10 rounded-full px-2 py-1 mr-2">
														<Text className="text-primary text-xs font-semibold">
															{location.distance
																? formatDistance(
																		location.distance
																	)
																: "N/A"}
														</Text>
													</View>
													<Text className="text-xs text-gray-600">
														{location.facilityType}
													</Text>
												</View>
												<Text className="text-xs text-gray-500 mt-1">
													{location.hours}
												</Text>
											</View>
										</View>
										<View className="flex-row gap-2 mt-3">
											<TouchableOpacity
												onPress={() =>
													openMaps(location.address)
												}
												className="flex-1 bg-primary rounded-lg py-2 px-3"
											>
												<View className="flex-row items-center justify-center">
													<Ionicons
														name="location"
														size={16}
														color="white"
													/>
													<Text className="text-white font-semibold ml-1">
														Directions
													</Text>
												</View>
											</TouchableOpacity>
										</View>
									</View>
								))
							) : (
								<View className="bg-gray-50 rounded-xl p-8 items-center">
									<Ionicons
										name="location-outline"
										size={48}
										color="#9CA3AF"
									/>
									<Text className="text-gray-600 mt-3 text-center">
										No recycling centers found nearby.
										Please check your location settings.
									</Text>
								</View>
							)}
						</View>

						{stats.totalScans > 0 && (
							<View className="mb-8">
								<TouchableOpacity
									onPress={handleClearData}
									className="bg-red-50 border border-red-200 rounded-xl p-4"
								>
									<View className="flex-row items-center justify-center">
										<Ionicons
											name="trash-bin"
											size={20}
											color="#EF4444"
										/>
										<Text className="text-red-600 font-semibold ml-2">
											Clear All Data
										</Text>
									</View>
								</TouchableOpacity>
							</View>
						)}
					</View>
				</SafeAreaView>
			</ScrollView>
		</View>
	);
}
