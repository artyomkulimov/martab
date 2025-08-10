import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { WasteTypeCard, ActionButton, GlassCard } from '../src/components';

export default function HistoryScreen() {
  const wasteCategories = [
    {
      name: 'Plastic',
      count: 45,
      color: 'bg-blue-500',
      icon: 'water',
      trend: 12,
    },
    {
      name: 'Paper',
      count: 32,
      color: 'bg-green-500',
      icon: 'document',
      trend: -5,
    },
    { name: 'Metal', count: 18, color: 'bg-gray-500', icon: 'cube', trend: 8 },
    {
      name: 'Organic',
      count: 28,
      color: 'bg-amber-500',
      icon: 'leaf',
      trend: 3,
    },
  ];

  const recentScans = [
    {
      id: 1,
      item: 'Plastic Bottle',
      category: 'Plastic',
      bin: 'Blue Bin',
      time: '2 hours ago',
      status: 'recycled',
    },
    {
      id: 2,
      item: 'Aluminum Can',
      category: 'Metal',
      bin: 'Gray Bin',
      time: '5 hours ago',
      status: 'recycled',
    },
    {
      id: 3,
      item: 'Food Waste',
      category: 'Organic',
      bin: 'Green Bin',
      time: 'Yesterday',
      status: 'composted',
    },
    {
      id: 4,
      item: 'Newspaper',
      category: 'Paper',
      bin: 'Blue Bin',
      time: 'Yesterday',
      status: 'recycled',
    },
    {
      id: 5,
      item: 'Glass Jar',
      category: 'Glass',
      bin: 'Blue Bin',
      time: '2 days ago',
      status: 'recycled',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-5">
        <View className="mt-6 mb-4">
          <Text className="text-2xl font-bold text-gray-900">Your Impact</Text>
          <Text className="text-gray-600 mt-1">
            Track your recycling progress
          </Text>
        </View>

        <GlassCard
          className="bg-gradient-to-r from-primary/10 to-accent/10 p-5 mb-6"
          intensity="light"
        >
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-xl font-bold text-gray-900">
                This Month
              </Text>
              <Text className="text-gray-600 text-sm">
                Your environmental impact
              </Text>
            </View>
            <TouchableOpacity className="bg-primary/20 rounded-full p-2">
              <Ionicons name="calendar" size={20} color="#0F766E" />
            </TouchableOpacity>
          </View>
          <View className="flex-row justify-between">
            <View className="items-center">
              <Text className="text-3xl font-bold text-primary mb-1">123</Text>
              <Text className="text-gray-600 text-sm text-center">
                Items sorted
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-3xl font-bold text-green-600 mb-1">
                89%
              </Text>
              <Text className="text-gray-600 text-sm text-center">
                Accuracy rate
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-3xl font-bold text-blue-600 mb-1">
                4.2kg
              </Text>
              <Text className="text-gray-600 text-sm text-center">
                CO₂ saved
              </Text>
            </View>
          </View>
        </GlassCard>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">
            Waste Categories
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {wasteCategories.map((category, index) => (
              <WasteTypeCard
                key={category.name}
                name={category.name}
                count={category.count}
                color={category.color}
                icon={category.icon as any}
                trend={category.trend}
                className="flex-1 min-w-[45%]"
              />
            ))}
          </View>
        </View>

        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-semibold text-gray-900">
              Recent Scans
            </Text>
            <TouchableOpacity>
              <Text className="text-primary">View all</Text>
            </TouchableOpacity>
          </View>
          {recentScans.map((scan) => (
            <TouchableOpacity
              key={scan.id}
              className="bg-gray-50 rounded-xl p-4 mb-3"
            >
              <View className="flex-row items-center">
                <View className="bg-gray-200 rounded-lg w-12 h-12 mr-3" />
                <View className="flex-1">
                  <Text className="font-medium text-gray-900">{scan.item}</Text>
                  <Text className="text-sm text-gray-600">
                    {scan.bin} • {scan.time}
                  </Text>
                </View>
                {scan.status === 'recycled' ? (
                  <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                ) : (
                  <Ionicons name="leaf" size={24} color="#F59E0B" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mb-10">
          <ActionButton
            title="Export Report"
            subtitle="Download your environmental impact report"
            icon="download"
            variant="primary"
            size="large"
            rightElement={
              <Ionicons name="chevron-forward" size={20} color="white" />
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
