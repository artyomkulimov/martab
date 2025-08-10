import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-5">
        <View className="mt-6 mb-4">
          <Text className="text-3xl font-bold text-gray-900">مرحباً</Text>
          <Text className="text-3xl font-bold text-gray-900">Welcome</Text>
          <Text className="text-gray-600 mt-2">
            Sort your waste properly with AI assistance
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push('/scan')}
          className="bg-primary rounded-2xl p-8 mb-6 shadow-sm"
          activeOpacity={0.8}
        >
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-white text-2xl font-bold mb-2">
                Scan Waste
              </Text>
              <Text className="text-white/80">
                Use AI to identify and sort
              </Text>
            </View>
            <View className="bg-white/20 rounded-full p-4">
              <Ionicons name="camera" size={32} color="white" />
            </View>
          </View>
        </TouchableOpacity>

        <View className="flex-row mb-6 gap-4">
          <View className="flex-1 bg-blue-50 rounded-xl p-4">
            <View className="flex-row items-center justify-between mb-2">
              <Ionicons name="scan" size={24} color="#3B82F6" />
              <Text className="text-blue-600 text-xs">Today</Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900">12</Text>
            <Text className="text-gray-600 text-sm">Items scanned</Text>
          </View>

          <View className="flex-1 bg-green-50 rounded-xl p-4">
            <View className="flex-row items-center justify-between mb-2">
              <Ionicons name="leaf" size={24} color="#10B981" />
              <Text className="text-green-600 text-xs">This month</Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900">2.4kg</Text>
            <Text className="text-gray-600 text-sm">CO₂ saved</Text>
          </View>
        </View>

        <View className="flex-row mb-6 gap-4">
          <View className="flex-1 bg-amber-50 rounded-xl p-4">
            <View className="flex-row items-center justify-between mb-2">
              <Ionicons name="trophy" size={24} color="#F59E0B" />
              <Text className="text-amber-600 text-xs">Score</Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900">89%</Text>
            <Text className="text-gray-600 text-sm">Accuracy</Text>
          </View>

          <View className="flex-1 bg-purple-50 rounded-xl p-4">
            <View className="flex-row items-center justify-between mb-2">
              <Ionicons name="trending-up" size={24} color="#8B5CF6" />
              <Text className="text-purple-600 text-xs">Progress</Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900">+15%</Text>
            <Text className="text-gray-600 text-sm">This week</Text>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Recent Activity
          </Text>
          {[1, 2, 3].map((item) => (
            <View
              key={item}
              className="flex-row items-center bg-gray-50 rounded-xl p-4 mb-3"
            >
              <View className="bg-gray-200 rounded-lg w-12 h-12 mr-3" />
              <View className="flex-1">
                <Text className="font-medium text-gray-900">
                  Plastic Bottle
                </Text>
                <Text className="text-sm text-gray-600">
                  Recycling Bin • 2 hours ago
                </Text>
              </View>
              <Ionicons name="checkmark-circle" size={24} color="#10B981" />
            </View>
          ))}
        </View>

        <View className="mb-10">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Quick Tips
          </Text>
          <View className="bg-secondary/20 rounded-xl p-4">
            <View className="flex-row items-start">
              <Ionicons
                name="information-circle"
                size={24}
                color="#0F766E"
                style={{ marginRight: 10 }}
              />
              <View className="flex-1">
                <Text className="font-medium text-gray-900 mb-1">
                  Did you know?
                </Text>
                <Text className="text-sm text-gray-600">
                  Rinsing containers before recycling helps prevent
                  contamination and improves recycling quality.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}