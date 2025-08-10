import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatCard, ActionButton, GlassCard } from '../src/components';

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
              <Text className="text-white/80">Use AI to identify and sort</Text>
            </View>
            <View className="bg-white/20 rounded-full p-4">
              <Ionicons name="camera" size={32} color="white" />
            </View>
          </View>
        </TouchableOpacity>

        <View className="flex-row mb-6 gap-3">
          <StatCard
            icon="scan"
            value="12"
            label="Items scanned"
            accent="blue"
            period="Today"
            className="flex-1"
          />
          <StatCard
            icon="leaf"
            value="2.4kg"
            label="CO₂ saved"
            accent="green"
            period="This month"
            className="flex-1"
          />
        </View>

        <View className="flex-row mb-6 gap-3">
          <StatCard
            icon="trophy"
            value="89%"
            label="Accuracy"
            accent="amber"
            period="Score"
            className="flex-1"
          />
          <StatCard
            icon="trending-up"
            value="+15%"
            label="This week"
            accent="purple"
            period="Progress"
            className="flex-1"
          />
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
          <GlassCard
            className="bg-gradient-to-r from-secondary/30 to-primary/20 p-4"
            intensity="light"
          >
            <View className="flex-row items-start">
              <View className="bg-primary/20 rounded-full p-2 mr-3">
                <Ionicons name="bulb" size={20} color="#0F766E" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 mb-2">
                  💡 Did you know?
                </Text>
                <Text className="text-gray-700 leading-5">
                  Rinsing containers before recycling helps prevent
                  contamination and improves recycling quality by up to 40%.
                </Text>
              </View>
            </View>
          </GlassCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
