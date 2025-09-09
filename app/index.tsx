import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import {
	getStoredStats,
	ScanStats,
	getScanResults,
	ScanResult,
} from "../utils/storage";
import { IconButton } from "../components";

export default function HomeScreen() {
	const router = useRouter();
	const [stats, setStats] = useState<ScanStats>({
		totalScans: 0,
		recycledItems: 0,
		compostItems: 0,
		donatedItems: 0,
		hazardousItems: 0,
		trashItems: 0,
	});
	const [recent, setRecent] = useState<ScanResult[]>([]);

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
		const scans = await getScanResults();
		setStats(storedStats);
		setRecent(scans.slice(0, 6));
	};

	const getRecyclingRate = () => {
		if (stats.totalScans === 0) return 0;
		return Math.round((stats.recycledItems / stats.totalScans) * 100);
	};

	return (
		<SafeAreaView className="flex-1 bg-white" edges={["top"]}>
			<ScrollView
				className="flex-1"
				contentContainerStyle={{ paddingBottom: 32 }}
			>
				<View className="px-6 pb-2 pt-4">
					<View className="mb-4 flex-row items-center justify-between">
						<View>
							<Text className="text-xs text-gray-500">
								Welcome back
							</Text>
							<Text className="text-2xl font-bold text-gray-900">
								Tarteeb
							</Text>
						</View>
						<TouchableOpacity
							onPress={() => router.push("/stats")}
							className="rounded-full bg-gray-100 px-3 py-2"
						>
							<Text className="text-xs font-semibold text-gray-700">
								{stats.totalScans} scans
							</Text>
						</TouchableOpacity>
					</View>

					<View className="mb-6 overflow-hidden rounded-2xl border border-primary/20 bg-primary/10 p-5">
						<View className="mb-4 flex-row items-center">
							<View className="mr-3 rounded-xl bg-primary p-3">
								<Ionicons name="scan" size={22} color="white" />
							</View>
							<View className="flex-1">
								<Text className="font-semibold text-gray-900">
									Scan and classify waste
								</Text>
								<Text className="text-xs text-gray-600">
									Get instant guidance and save results
								</Text>
							</View>
						</View>
						<IconButton
							onPress={() => router.push("/scan")}
							icon="camera"
							title="Start Scanning"
							className="rounded-xl bg-primary py-4"
							iconSize={20}
						/>
					</View>

					<View className="mb-6">
						<Text className="mb-3 text-lg font-bold text-gray-900">
							Your Impact
						</Text>
						<View className="rounded-2xl bg-gray-50 p-5">
							<View className="mb-4 flex-row gap-3">
								<View className="flex-1 items-center rounded-xl border border-gray-100 bg-white p-3">
									<Text className="mb-1 text-[10px] text-gray-500">
										Total
									</Text>
									<Text className="text-xl font-bold text-primary">
										{stats.totalScans}
									</Text>
								</View>
								<View className="flex-1 items-center rounded-xl border border-gray-100 bg-white p-3">
									<Text className="mb-1 text-[10px] text-gray-500">
										Recycled
									</Text>
									<Text
										className="text-xl font-bold text-green-600"
										numberOfLines={1}
										adjustsFontSizeToFit
										minimumFontScale={0.8}
									>
										{getRecyclingRate()}%
									</Text>
								</View>
								<View className="flex-1 items-center rounded-xl border border-gray-100 bg-white p-3">
									<Text className="mb-1 text-[10px] text-gray-500">
										Compost
									</Text>
									<Text className="text-xl font-bold text-amber-600">
										{stats.compostItems}
									</Text>
								</View>
							</View>
							<View className="space-y-3">
								<View>
									<View className="mb-1 flex-row justify-between">
										<Text className="text-xs text-gray-600">
											Recycled
										</Text>
										<Text className="text-xs font-semibold text-green-700">
											{stats.recycledItems}
										</Text>
									</View>
									<View className="h-2 overflow-hidden rounded-full bg-gray-200">
										<View
											style={{
												width: `${stats.totalScans ? (stats.recycledItems / stats.totalScans) * 100 : 0}%`,
											}}
											className="h-2 bg-green-500"
										/>
									</View>
								</View>
								<View>
									<View className="mb-1 flex-row justify-between">
										<Text className="text-xs text-gray-600">
											Trash
										</Text>
										<Text className="text-xs font-semibold text-gray-700">
											{stats.trashItems}
										</Text>
									</View>
									<View className="h-2 overflow-hidden rounded-full bg-gray-200">
										<View
											style={{
												width: `${stats.totalScans ? (stats.trashItems / stats.totalScans) * 100 : 0}%`,
											}}
											className="h-2 bg-gray-500"
										/>
									</View>
								</View>
							</View>
						</View>
					</View>

					{recent.length > 0 && (
						<View className="mb-6">
							<View className="px-6">
								<Text className="mb-3 text-lg font-bold text-gray-900">
									Recent Scans
								</Text>
							</View>
							<ScrollView
								horizontal
								showsHorizontalScrollIndicator={false}
								className="pl-6"
							>
								{recent.map((item) => (
									<TouchableOpacity
										key={item.id}
										onPress={() =>
											router.push({
												pathname: "/scan-detail",
												params: { id: item.id },
											})
										}
										className="mr-3"
									>
										<View className="h-28 w-40 overflow-hidden rounded-xl bg-gray-100">
											{item.imageUri ? (
												<Image
													source={{
														uri: item.imageUri,
													}}
													className="h-full w-full"
													resizeMode="cover"
												/>
											) : (
												<View className="h-full w-full items-center justify-center">
													<Ionicons
														name="image"
														size={20}
														color="#6B7280"
													/>
												</View>
											)}
										</View>
										<View className="mt-2">
											<Text
												className="text-xs font-semibold text-gray-700"
												numberOfLines={1}
											>
												{item.wasteType}
											</Text>
											<Text className="text-[10px] text-gray-500">
												{item.binName}
											</Text>
										</View>
									</TouchableOpacity>
								))}
							</ScrollView>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
