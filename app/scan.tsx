import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter, useFocusEffect } from "expo-router";

export default function ScanScreen() {
	const [permission, requestPermission] = useCameraPermissions();
	const [isProcessing, setIsProcessing] = useState(false);
	const [torchOn, setTorchOn] = useState(false);
	const [isFocused, setIsFocused] = useState(false);
	const cameraRef = useRef<CameraView>(null);
	const router = useRouter();

	useEffect(() => {
		if (permission && !permission.granted && permission.canAskAgain) {
			requestPermission();
		}
	}, [permission]);

	useFocusEffect(
		React.useCallback(() => {
			setIsFocused(true);
			return () => setIsFocused(false);
		}, [])
	);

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
			<SafeAreaView className="flex-1 items-center justify-center bg-black">
				<Text className="text-white">Loading camera...</Text>
			</SafeAreaView>
		);
	}

	if (!permission.granted) {
		return (
			<SafeAreaView
				className="flex-1 items-center justify-center bg-black px-6"
				edges={["top"]}
			>
				<Ionicons name="camera-outline" size={64} color="white" />
				<Text className="mb-6 mt-4 text-center text-lg text-white">
					Camera access required
				</Text>
				<TouchableOpacity
					onPress={requestPermission}
					className="rounded-full bg-primary px-8 py-3"
				>
					<Text className="font-semibold text-white">
						Allow Camera
					</Text>
				</TouchableOpacity>
			</SafeAreaView>
		);
	}

	return (
		<View className="flex-1 bg-black">
			{isFocused && (
				<CameraView
					ref={cameraRef}
					className="absolute bottom-0 left-0 right-0 top-0"
					facing="back"
					enableTorch={torchOn}
				/>
			)}
			<SafeAreaView className="absolute bottom-0 left-0 right-0 top-0">
				<View className="flex-1">
					<View className="flex-1 items-center justify-center">
						<View className="relative h-80 w-80">
							<View
								className="absolute left-0 top-0 h-8 w-8 rounded-tl-2xl border-l-4 border-t-4"
								style={{ borderColor: "#10B981" }}
							/>
							<View
								className="absolute right-0 top-0 h-8 w-8 rounded-tr-2xl border-r-4 border-t-4"
								style={{ borderColor: "#10B981" }}
							/>
							<View
								className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-2xl border-b-4 border-l-4"
								style={{ borderColor: "#10B981" }}
							/>
							<View
								className="absolute bottom-0 right-0 h-8 w-8 rounded-br-2xl border-b-4 border-r-4"
								style={{ borderColor: "#10B981" }}
							/>
							<View
								className="absolute inset-0 rounded-3xl"
								style={{
									backgroundColor: "rgba(255,255,255,0.03)",
								}}
							/>
						</View>
						<Text className="mt-4 text-center text-sm text-white">
							Align the item within the frame
						</Text>
					</View>

					<View className="absolute right-4 top-4">
						<TouchableOpacity
							onPress={() => setTorchOn((v) => !v)}
							className="rounded-full bg-white/20 p-3"
						>
							<Ionicons
								name={torchOn ? "flash" : "flash-off"}
								size={22}
								color="white"
							/>
						</TouchableOpacity>
					</View>

					<View className="absolute bottom-8 left-0 right-0 items-center">
						<TouchableOpacity
							onPress={takePicture}
							disabled={isProcessing}
							className="rounded-full bg-white p-1"
						>
							<View className="h-16 w-16 items-center justify-center rounded-full bg-primary">
								{isProcessing ? (
									<Text className="text-white">...</Text>
								) : (
									<Ionicons
										name="scan"
										size={30}
										color="white"
									/>
								)}
							</View>
						</TouchableOpacity>
						<Text className="mt-2 text-xs uppercase tracking-wide text-white">
							Tap to scan
						</Text>
					</View>
				</View>
			</SafeAreaView>
		</View>
	);
}
