import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getScanResults, ScanResult } from "../utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { getBinIcon } from "../utils/binUtils";
import { formatDate } from "../utils/dateUtils";
import { useTranslation } from "react-i18next";

export default function ScanDetailScreen() {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();
	const [scan, setScan] = useState<ScanResult | null>(null);
	const { t } = useTranslation();

	useEffect(() => {
		load();
	}, [id]);

	const load = async () => {
		const scans = await getScanResults();
		const found = scans.find((s) => s.id === id) || null;
		setScan(found);
	};

	return (
		<SafeAreaView className="flex-1 bg-white" edges={["top"]}>
			<View className="border-b border-gray-100 bg-white pb-2">
				<View className="flex-row items-center justify-between px-4">
					<TouchableOpacity onPress={() => router.back()}>
						<Ionicons name="arrow-back" size={24} color="#374151" />
					</TouchableOpacity>
					{scan?.timestamp && (
						<Text className="text-xs text-gray-500">{formatDate(scan.timestamp)}</Text>
					)}
					<View style={{ width: 24 }} />
				</View>
			</View>
			<ScrollView className="flex-1">
				{scan?.imageUri && (
					<View className="h-80 bg-gray-100">
						<Image source={{ uri: scan.imageUri }} className="h-full w-full" resizeMode="cover" />
					</View>
				)}
				{scan ? (
					<View className="p-6">
						<View className="mb-6">
							<Text className="mb-2 text-2xl font-bold text-gray-900">{scan.wasteType}</Text>
						</View>
						<View
							className={
								`${
									scan.binType === "recycling"
										? "bg-blue-500"
										: scan.binType === "compost"
											? "bg-green-500"
											: scan.binType === "donation"
												? "bg-purple-500"
												: scan.binType === "hazardous"
													? "bg-red-500"
													: "bg-gray-500"
								}` + " mb-6 rounded-2xl p-6 shadow-sm"
							}
						>
							<View className="mb-4 flex-row items-center">
								<View className="mr-4 rounded-full bg-white/20 p-3">
									<Ionicons name={getBinIcon(scan.binType)} size={28} color="white" />
								</View>
								<Text className="flex-1 text-xl font-bold text-white">{scan.binName}</Text>
							</View>
							<Text className="text-base font-medium leading-6 text-white">
								{scan.instructions}
							</Text>
						</View>
					</View>
				) : (
					<View className="flex-1 items-center justify-center p-6">
						<Text className="text-gray-600">{t("scanDetail.notFound")}</Text>
					</View>
				)}
			</ScrollView>
		</SafeAreaView>
	);
}
