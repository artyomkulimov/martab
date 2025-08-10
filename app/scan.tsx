import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';

export default function ScanScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [flashMode, setFlashMode] = useState<'off' | 'on'>('off');
  const [showInfo, setShowInfo] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recentScans, setRecentScans] = useState<string[]>([]);
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission]);

  const toggleFlash = () => {
    setFlashMode((current) => (current === 'off' ? 'on' : 'off'));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const takePicture = async () => {
    if (!cameraRef.current) return;

    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setIsProcessing(true);

      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });

      if (photo) {
        setCapturedImage(photo.uri);
        setRecentScans((prev) => [photo.uri, ...prev.slice(0, 2)]);

        setTimeout(() => {
          router.push({
            pathname: '/result',
            params: { imageUri: photo.uri },
          });
        }, 500);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to capture image');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!permission) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center">
        <Text className="text-white">Requesting camera permission...</Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center px-6">
        <Ionicons name="camera-outline" size={64} color="white" />
        <Text className="text-white text-lg text-center mt-4 mb-6">
          Camera access is required to scan waste items
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-primary px-8 py-3 rounded-full"
        >
          <Text className="text-white font-semibold">Grant Permission</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 relative">
        <CameraView
          ref={cameraRef}
          className="flex-1"
          facing={facing}
          enableTorch={flashMode === 'on'}
        >
          <View className="flex-1">
            <View className="absolute top-4 right-4 z-10">
              <TouchableOpacity
                onPress={toggleFlash}
                className="bg-black/50 rounded-full p-3"
              >
                <Ionicons
                  name={flashMode === 'on' ? 'flash' : 'flash-off'}
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            </View>

            <View className="absolute top-4 left-4 z-10">
              <TouchableOpacity
                onPress={() => setShowInfo(true)}
                className="bg-black/50 rounded-full p-3"
              >
                <Ionicons
                  name="information-circle-outline"
                  size={24}
                  color="white"
                />
              </TouchableOpacity>
            </View>

            <View className="flex-1 items-center justify-center">
              <View className="w-64 h-64 border-2 border-white/50 rounded-3xl">
                <View className="absolute -top-0.5 -left-0.5 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-3xl" />
                <View className="absolute -top-0.5 -right-0.5 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-3xl" />
                <View className="absolute -bottom-0.5 -left-0.5 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-3xl" />
                <View className="absolute -bottom-0.5 -right-0.5 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-3xl" />
              </View>
              <Text className="text-white text-sm mt-4 text-center">
                Position waste item within frame
              </Text>
            </View>

            <View className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent pb-8 pt-12">
              <View className="items-center">
                <TouchableOpacity
                  onPress={takePicture}
                  disabled={isProcessing}
                  className="bg-white rounded-full p-1 mb-4"
                  activeOpacity={0.8}
                >
                  <View className="bg-primary rounded-full w-20 h-20 items-center justify-center">
                    {isProcessing ? (
                      <Text className="text-white">...</Text>
                    ) : (
                      <Ionicons name="scan" size={36} color="white" />
                    )}
                  </View>
                </TouchableOpacity>
                <Text className="text-white text-xs uppercase tracking-wider">
                  Tap to identify
                </Text>
              </View>

              {recentScans.length > 0 && (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  className="mt-6 px-4"
                >
                  <Text className="text-white/60 text-xs mr-3 self-center">
                    Recent:
                  </Text>
                  {recentScans.map((uri, index) => (
                    <TouchableOpacity
                      key={index}
                      className="mr-2"
                      onPress={() =>
                        router.push({
                          pathname: '/result',
                          params: { imageUri: uri },
                        })
                      }
                    >
                      <Image
                        source={{ uri }}
                        className="w-14 h-14 rounded-lg"
                      />
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
            </View>
          </View>
        </CameraView>
      </View>

      <Modal
        visible={showInfo}
        transparent
        animationType="fade"
        onRequestClose={() => setShowInfo(false)}
      >
        <TouchableOpacity
          className="flex-1 bg-black/80 justify-center items-center px-6"
          activeOpacity={1}
          onPress={() => setShowInfo(false)}
        >
          <View className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <Text className="text-xl font-bold text-gray-900 mb-4">
              How to Scan Waste
            </Text>
            <View className="space-y-3">
              <View className="flex-row items-start">
                <Text className="text-primary mr-2">1.</Text>
                <Text className="flex-1 text-gray-700">
                  Position the item within the frame
                </Text>
              </View>
              <View className="flex-row items-start">
                <Text className="text-primary mr-2">2.</Text>
                <Text className="flex-1 text-gray-700">
                  Ensure good lighting for better accuracy
                </Text>
              </View>
              <View className="flex-row items-start">
                <Text className="text-primary mr-2">3.</Text>
                <Text className="flex-1 text-gray-700">
                  Tap the scan button to identify the item
                </Text>
              </View>
              <View className="flex-row items-start">
                <Text className="text-primary mr-2">4.</Text>
                <Text className="flex-1 text-gray-700">
                  Follow the disposal instructions provided
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setShowInfo(false)}
              className="bg-primary rounded-xl py-3 mt-6"
            >
              <Text className="text-white text-center font-semibold">
                Got it
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}
