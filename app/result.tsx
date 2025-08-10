import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface WasteClassification {
  type: string;
  category: string;
  confidence: number;
  binType: 'blue' | 'green' | 'gray' | 'black' | 'red';
  binName: string;
  instructions: string[];
  recyclable: boolean;
  preparation: string[];
  environmentalImpact: string;
  alternativeDisposal?: string;
}

const mockClassifyWaste = (): WasteClassification => {
  const classifications: WasteClassification[] = [
    {
      type: 'Plastic Bottle',
      category: 'Plastic',
      confidence: 92,
      binType: 'blue',
      binName: 'Recycling Bin',
      instructions: [
        'Empty the bottle completely',
        'Rinse with water',
        'Remove cap and label if possible',
        'Place in blue recycling bin',
      ],
      recyclable: true,
      preparation: ['Rinse clean', 'Remove cap'],
      environmentalImpact: 'Saves 2.5kg CO₂ when recycled',
      alternativeDisposal: 'Return to bottle deposit machine for refund',
    },
    {
      type: 'Aluminum Can',
      category: 'Metal',
      confidence: 95,
      binType: 'gray',
      binName: 'Metal Recycling',
      instructions: [
        'Empty the can',
        'Rinse if needed',
        'Crush to save space',
        'Place in gray metal bin',
      ],
      recyclable: true,
      preparation: ['Rinse', 'Crush flat'],
      environmentalImpact: 'Saves 95% energy vs new production',
    },
    {
      type: 'Food Waste',
      category: 'Organic',
      confidence: 88,
      binType: 'green',
      binName: 'Compost Bin',
      instructions: [
        'Remove any packaging',
        'Place in green compost bin',
        'Can be used for home composting',
      ],
      recyclable: false,
      preparation: ['Remove packaging'],
      environmentalImpact: 'Reduces methane emissions when composted',
    },
  ];

  return classifications[Math.floor(Math.random() * classifications.length)];
};

export default function ResultScreen() {
  const { imageUri } = useLocalSearchParams<{ imageUri: string }>();
  const router = useRouter();
  const [classification, setClassification] =
    useState<WasteClassification | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (imageUri) {
      classifyImage();
    }
  }, [imageUri]);

  const classifyImage = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const result = mockClassifyWaste();
    setClassification(result);
    setLoading(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const saveToHistory = async () => {
    if (!classification) return;

    try {
      const history = await AsyncStorage.getItem('scanHistory');
      const historyArray = history ? JSON.parse(history) : [];

      const newEntry = {
        id: Date.now().toString(),
        imageUri,
        classification,
        timestamp: new Date().toISOString(),
      };

      historyArray.unshift(newEntry);
      await AsyncStorage.setItem(
        'scanHistory',
        JSON.stringify(historyArray.slice(0, 50))
      );

      setSaved(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      setTimeout(() => {
        router.back();
      }, 1000);
    } catch (error) {
      Alert.alert('Error', 'Failed to save to history');
    }
  };

  const getBinColor = (binType: string) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      gray: 'bg-gray-500',
      black: 'bg-gray-900',
      red: 'bg-red-500',
    };
    return colors[binType as keyof typeof colors] || 'bg-gray-500';
  };

  const getBinIcon = (binType: string) => {
    const icons = {
      blue: 'recycle',
      green: 'leaf',
      gray: 'cube-outline',
      black: 'trash-can',
      red: 'alert-circle',
    };
    return icons[binType as keyof typeof icons] || 'trash-can';
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Classification Result',
          headerStyle: { backgroundColor: '#0F766E' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: '600' },
        }}
      />
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView className="flex-1">
          {imageUri && (
            <View className="relative">
              <Image
                source={{ uri: imageUri }}
                className="w-full h-64"
                resizeMode="cover"
              />
              {loading && (
                <View className="absolute inset-0 bg-black/50 items-center justify-center">
                  <View className="bg-white rounded-full p-4">
                    <Text className="text-primary font-semibold">
                      Analyzing...
                    </Text>
                  </View>
                </View>
              )}
            </View>
          )}

          {classification && !loading && (
            <View className="px-5 py-6">
              <View className="flex-row items-center justify-between mb-4">
                <View>
                  <Text className="text-2xl font-bold text-gray-900">
                    {classification.type}
                  </Text>
                  <Text className="text-gray-600">
                    {classification.category}
                  </Text>
                </View>
                <View className="items-center">
                  <View className="bg-primary/10 rounded-full px-3 py-1 mb-1">
                    <Text className="text-primary font-semibold">
                      {classification.confidence}%
                    </Text>
                  </View>
                  <Text className="text-xs text-gray-600">Confidence</Text>
                </View>
              </View>

              <View
                className={`${getBinColor(
                  classification.binType
                )} rounded-xl p-4 mb-6`}
              >
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-row items-center">
                    <MaterialCommunityIcons
                      name={getBinIcon(classification.binType) as any}
                      size={32}
                      color="white"
                    />
                    <View className="ml-3">
                      <Text className="text-white font-bold text-lg">
                        {classification.binName}
                      </Text>
                      <Text className="text-white/80 text-sm">
                        {classification.recyclable
                          ? 'Recyclable'
                          : 'Non-recyclable'}
                      </Text>
                    </View>
                  </View>
                  {classification.recyclable && (
                    <Ionicons name="checkmark-circle" size={24} color="white" />
                  )}
                </View>
              </View>

              <View className="mb-6">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Disposal Instructions
                </Text>
                {classification.instructions.map((instruction, index) => (
                  <View key={index} className="flex-row items-start mb-2">
                    <View className="bg-primary/10 rounded-full w-6 h-6 items-center justify-center mr-3 mt-0.5">
                      <Text className="text-primary text-xs font-semibold">
                        {index + 1}
                      </Text>
                    </View>
                    <Text className="flex-1 text-gray-700">{instruction}</Text>
                  </View>
                ))}
              </View>

              {classification.preparation.length > 0 && (
                <View className="bg-amber-50 rounded-xl p-4 mb-6">
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="alert-circle" size={20} color="#F59E0B" />
                    <Text className="ml-2 font-semibold text-gray-900">
                      Preparation Required
                    </Text>
                  </View>
                  {classification.preparation.map((prep, index) => (
                    <Text key={index} className="text-gray-700 ml-7">
                      • {prep}
                    </Text>
                  ))}
                </View>
              )}

              <View className="bg-green-50 rounded-xl p-4 mb-6">
                <View className="flex-row items-center mb-2">
                  <Ionicons name="leaf" size={20} color="#10B981" />
                  <Text className="ml-2 font-semibold text-gray-900">
                    Environmental Impact
                  </Text>
                </View>
                <Text className="text-gray-700 ml-7">
                  {classification.environmentalImpact}
                </Text>
              </View>

              {classification.alternativeDisposal && (
                <View className="bg-blue-50 rounded-xl p-4 mb-6">
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="bulb" size={20} color="#3B82F6" />
                    <Text className="ml-2 font-semibold text-gray-900">
                      Alternative Option
                    </Text>
                  </View>
                  <Text className="text-gray-700 ml-7">
                    {classification.alternativeDisposal}
                  </Text>
                </View>
              )}

              <TouchableOpacity
                className="bg-primary/10 rounded-xl p-4 mb-4"
                activeOpacity={0.8}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <Ionicons name="location" size={24} color="#0F766E" />
                    <View className="ml-3">
                      <Text className="font-semibold text-gray-900">
                        Nearest Facility
                      </Text>
                      <Text className="text-sm text-gray-600">
                        Al Warsan Recycling Center • 2.3 km
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#0F766E" />
                </View>
              </TouchableOpacity>

              <View className="flex-row gap-3">
                <TouchableOpacity
                  onPress={saveToHistory}
                  disabled={saved}
                  className={`flex-1 ${
                    saved ? 'bg-green-500' : 'bg-primary'
                  } rounded-xl py-4`}
                  activeOpacity={0.8}
                >
                  <View className="flex-row items-center justify-center">
                    <Ionicons
                      name={saved ? 'checkmark-circle' : 'save'}
                      size={20}
                      color="white"
                    />
                    <Text className="text-white font-semibold ml-2">
                      {saved ? 'Saved!' : 'Save to History'}
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => router.back()}
                  className="flex-1 bg-gray-200 rounded-xl py-4"
                  activeOpacity={0.8}
                >
                  <Text className="text-gray-900 font-semibold text-center">
                    Scan Another
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
