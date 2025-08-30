import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";

export default function ScanScreen() {
	const [permission, requestPermission] = useCameraPermissions();
	const [isProcessing, setIsProcessing] = useState(false);
	const cameraRef = useRef<CameraView>(null);
	const router = useRouter();

	useEffect(() => {
		if (permission && !permission.granted && permission.canAskAgain) {
			requestPermission();
		}
	}, [permission]);

	const takePicture = async () => {
		if (!cameraRef.current) return;

		try {
			setIsProcessing(true);
			const photo = await cameraRef.current.takePictureAsync({
				quality: 0.8,
				base64: false,
			});

			if (photo) {
				router.push({
					pathname: "/result",
					params: { imageUri: photo.uri },
				});
			}
		} catch (error) {
			Alert.alert("Error", "Failed to capture image");
		} finally {
			setIsProcessing(false);
		}
	};

	if (!permission) {
		return (
			<SafeAreaView className="flex-1 bg-black items-center justify-center">
				<Text className="text-white">Loading camera...</Text>
			</SafeAreaView>
		);
	}

	if (!permission.granted) {
		return (
			<SafeAreaView className="flex-1 bg-black items-center justify-center px-6">
				<Ionicons name="camera-outline" size={64} color="white" />
				<Text className="text-white text-lg text-center mt-4 mb-6">
					Camera access required
				</Text>
				<TouchableOpacity
					onPress={requestPermission}
					className="bg-primary px-8 py-3 rounded-full"
				>
					<Text className="text-white font-semibold">
						Allow Camera
					</Text>
				</TouchableOpacity>
			</SafeAreaView>
		);
	}

	return (
		<View className="flex-1 bg-black">
			<CameraView
				ref={cameraRef}
				className="absolute top-0 right-0 bottom-0 left-0"
				facing="back"
			/>
			<SafeAreaView className="absolute top-0 right-0 bottom-0 left-0">
				<View className="flex-1">
					<View className="flex-1 items-center justify-center">
						<View className="w-80 h-80 border-2 border-white/50 rounded-3xl" />
						<Text className="text-white text-sm mt-4 text-center">
							Position waste item within frame
						</Text>
					</View>

					<View className="absolute bottom-8 left-0 right-0 items-center">
						<TouchableOpacity
							onPress={takePicture}
							disabled={isProcessing}
							className="bg-white rounded-full p-1"
						>
							<View className="bg-primary rounded-full w-16 h-16 items-center justify-center">
								{isProcessing ? (
									<Text className="text-white">...</Text>
								) : (
									<Ionicons name="scan" size={30} color="white" />
								)}
							</View>
						</TouchableOpacity>
						<Text className="text-white text-xs mt-2 uppercase tracking-wide">
							Tap to scan
						</Text>
					</View>
				</View>
			</SafeAreaView>
		</View>
	);
}