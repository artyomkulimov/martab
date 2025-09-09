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
			const sorted = [...locations].sort(
				(a, b) =>
					(a.distance ?? Number.MAX_SAFE_INTEGER) -
					(b.distance ?? Number.MAX_SAFE_INTEGER)
			);
			setNearbyLocations(sorted);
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

	const responsibleCount =
		stats.recycledItems +
		stats.compostItems +
		stats.donatedItems +
		stats.hazardousItems;

	return (
		<SafeAreaView className="flex-1 bg-white" edges={["top"]}>
			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 24 }}
			>
				<View className="px-6">
					<View className="mb-6 mt-2">
						<Text className="text-xs text-gray-500">
							Your recycling summary
						</Text>
						<Text className="text-2xl font-bold text-gray-900">
							Statistics
						</Text>
					</View>

					{stats.totalScans > 0 ? (
						<View>
							<View className="mb-6 rounded-2xl border border-primary/20 bg-primary/5 p-6">
								<Text className="mb-2 text-lg font-bold text-gray-900">
									Overall Impact
								</Text>
								<View className="flex flex-col space-y-4">
									<View>
										<Text className="text-xs text-gray-500">
											Recycling Rate
										</Text>
										<Text className="mt-1 text-4xl font-black text-primary">
											{getRecyclingRate()}%
										</Text>
									</View>
									<View>
										<Text className="text-xs text-gray-500">
											Total Scans
										</Text>
										<Text className="mt-1 text-2xl font-extrabold text-gray-900">
											{stats.totalScans}
										</Text>
									</View>
									<View>
										<Text className="text-xs text-gray-500">
											Kept from Trash
										</Text>
										<Text
											className="text-2xl font-extrabold"
											style={{ color: "#10B981" }}
										>
											{responsibleCount}
										</Text>
									</View>
								</View>
							</View>

							<View className="mb-6">
								<Text className="mb-4 text-lg font-bold text-gray-900">
									Category Breakdown
								</Text>
								<View className="flex-row flex-wrap justify-between gap-y-3">
									<View className="w-[48%] rounded-xl bg-green-50 p-4">
										<View className="mb-2 items-center">
											<Ionicons
												name="sync"
												size={20}
												color="#10B981"
											/>
											<Text className="mt-1 text-center text-xs font-semibold text-gray-900">
												Recycled
											</Text>
										</View>
										<Text
											className="text-center text-xl font-bold"
											style={{ color: "#10B981" }}
										>
											{stats.recycledItems}
										</Text>
									</View>
									<View className="w-[48%] rounded-xl bg-amber-50 p-4">
										<View className="mb-2 items-center">
											<Ionicons
												name="leaf"
												size={20}
												color="#D97706"
											/>
											<Text className="mt-1 text-center text-xs font-semibold text-gray-900">
												Compost
											</Text>
										</View>
										<Text
											className="text-center text-xl font-bold"
											style={{ color: "#D97706" }}
										>
											{stats.compostItems}
										</Text>
									</View>
									<View className="w-[48%] rounded-xl bg-purple-50 p-4">
										<View className="mb-2 items-center">
											<Ionicons
												name="heart"
												size={20}
												color="#7C3AED"
											/>
											<Text className="mt-1 text-center text-xs font-semibold text-gray-900">
												Donation
											</Text>
										</View>
										<Text
											className="text-center text-xl font-bold"
											style={{ color: "#7C3AED" }}
										>
											{stats.donatedItems}
										</Text>
									</View>
									<View className="w-[48%] rounded-xl bg-red-50 p-4">
										<View className="mb-2 items-center">
											<Ionicons
												name="warning"
												size={20}
												color="#EF4444"
											/>
											<Text className="mt-1 text-center text-xs font-semibold text-gray-900">
												Hazardous
											</Text>
										</View>
										<Text
											className="text-center text-xl font-bold"
											style={{ color: "#EF4444" }}
										>
											{stats.hazardousItems}
										</Text>
									</View>
									<View className="w-full rounded-xl bg-gray-50 p-4">
										<View className="mb-2 items-center">
											<Ionicons
												name="trash-bin"
												size={20}
												color="#6B7280"
											/>
											<Text className="mt-1 text-center text-xs font-semibold text-gray-900">
												Trash
											</Text>
										</View>
										<Text
											className="text-center text-xl font-bold"
											style={{ color: "#6B7280" }}
										>
											{stats.trashItems}
										</Text>
									</View>
								</View>
							</View>

							{recentScans.length > 0 && (
								<View className="mb-6">
									<Text className="mb-4 text-lg font-bold text-gray-900">
										Recent Scans
									</Text>
									{recentScans.map((scan) => {
										const getBinColor = (type: string) => {
											switch (type) {
												case "recycling":
													return "#10B981";
												case "compost":
													return "#D97706";
												case "donation":
													return "#7C3AED";
												case "hazardous":
													return "#EF4444";
												default:
													return "#6B7280";
											}
										};

										return (
											<View
												key={scan.id}
												className="mb-3 rounded-xl bg-gray-50 p-4"
											>
												<View className="flex-row items-center">
													<View className="mr-3 h-12 w-12 overflow-hidden rounded-lg bg-gray-200">
														{scan.imageUri ? (
															<Image
																source={{
																	uri: scan.imageUri,
																}}
																className="h-full w-full"
																resizeMode="cover"
															/>
														) : (
															<View className="h-full w-full items-center justify-center bg-gray-200">
																<Ionicons
																	name={getBinIcon(
																		scan.binType
																	)}
																	size={20}
																	color="#6B7280"
																/>
															</View>
														)}
													</View>
													<View className="flex-1">
														<Text className="font-semibold text-gray-900">
															{scan.wasteType}
														</Text>
														<Text className="text-xs text-gray-600">
															{formatDate(
																scan.timestamp
															)}
														</Text>
													</View>
													<View className="items-center">
														<View className="rounded-full bg-gray-100 px-3 py-1">
															<Text
																className="text-xs"
																style={{
																	color: getBinColor(
																		scan.binType
																	),
																}}
															>
																{scan.binName}
															</Text>
														</View>
													</View>
												</View>
											</View>
										);
									})}
								</View>
							)}

							<View className="mt-8">
								<Text className="mb-4 text-lg font-bold text-gray-900">
									Nearby Recycling Locations
								</Text>
								{loadingLocations ? (
									<View className="items-center rounded-xl bg-gray-50 p-6">
										<Text className="text-gray-600">
											Loading locations...
										</Text>
									</View>
								) : (
									<View>
										{nearbyLocations.map((loc) => (
											<View
												key={loc.id}
												className="mb-3 rounded-xl bg-gray-50 p-4"
											>
												<View className="flex-row items-center justify-between">
													<View className="flex-1">
														<Text className="font-semibold text-gray-900">
															{loc.facilityName}
														</Text>
														<Text className="text-xs text-gray-600">
															{loc.address}
														</Text>
														{typeof loc.distance ===
															"number" && (
															<Text className="text-[11px] text-gray-500">
																{formatDistance(
																	loc.distance
																)}{" "}
																away
															</Text>
														)}
													</View>
													<TouchableOpacity
														onPress={() =>
															openMaps(
																loc.address
															)
														}
														className="rounded-full bg-primary px-4 py-2"
													>
														<Text className="text-sm text-white">
															Open in Maps
														</Text>
													</TouchableOpacity>
												</View>
											</View>
										))}
									</View>
								)}
							</View>

							<View className="mb-10 mt-8">
								<TouchableOpacity
									onPress={handleClearData}
									className="items-center rounded-xl border border-red-200 bg-red-50 p-4"
								>
									<Text className="font-semibold text-red-700">
										Clear All Data
									</Text>
								</TouchableOpacity>
							</View>
						</View>
					) : (
						<View className="items-center rounded-xl bg-gray-50 p-6">
							<Ionicons
								name="scan-circle-outline"
								size={48}
								color="#9CA3AF"
							/>
							<Text className="mt-3 text-center text-gray-600">
								Start scanning to see your statistics here
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
