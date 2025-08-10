import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ScanScreen() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 relative">
        <View className="flex-1 bg-gray-900 items-center justify-center">
          <Text className="text-white text-lg mb-4">Camera View</Text>
          <Text className="text-white/60 text-sm">Camera preview will appear here</Text>
        </View>

        <View className="absolute top-4 right-4">
          <TouchableOpacity className="bg-black/50 rounded-full p-3">
            <Ionicons name="flash-off" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View className="absolute top-4 left-4">
          <TouchableOpacity className="bg-black/50 rounded-full p-3">
            <Ionicons name="information-circle-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View className="absolute bottom-0 left-0 right-0 bg-black/80 pb-8 pt-6">
          <View className="items-center">
            <TouchableOpacity className="bg-white rounded-full p-5 mb-4">
              <View className="bg-primary rounded-full w-16 h-16 items-center justify-center">
                <Ionicons name="camera" size={32} color="white" />
              </View>
            </TouchableOpacity>
            <Text className="text-white text-sm">Tap to scan</Text>
          </View>

          <View className="flex-row justify-center mt-4 px-4 gap-2">
            {[1, 2, 3].map((item) => (
              <View key={item} className="bg-gray-700 rounded-lg w-16 h-16" />
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}