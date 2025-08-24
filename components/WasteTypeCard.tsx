import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface WasteTypeCardProps extends TouchableOpacityProps {
  name: string;
  count: number;
  color: string;
  icon:
    | keyof typeof Ionicons.glyphMap
    | keyof typeof MaterialCommunityIcons.glyphMap;
  iconSet?: 'Ionicons' | 'MaterialCommunityIcons';
  trend?: number;
  isSelected?: boolean;
}

export function WasteTypeCard({
  name,
  count,
  color,
  icon,
  iconSet = 'Ionicons',
  trend,
  isSelected = false,
  className = '',
  ...props
}: WasteTypeCardProps) {
  const IconComponent =
    iconSet === 'MaterialCommunityIcons' ? MaterialCommunityIcons : Ionicons;

  return (
    <TouchableOpacity
      className={`bg-white rounded-2xl p-4 shadow-sm border-2 ${
        isSelected ? 'border-primary' : 'border-gray-100'
      } ${className}`}
      activeOpacity={0.7}
      {...props}
    >
      <View className="flex-row items-center justify-between mb-3">
        <View className={`${color} rounded-xl p-2`}>
          <IconComponent name={icon as any} size={24} color="white" />
        </View>
        {trend !== undefined && (
          <View
            className={`rounded-full px-2 py-1 ${
              trend > 0
                ? 'bg-green-100'
                : trend < 0
                  ? 'bg-red-100'
                  : 'bg-gray-100'
            }`}
          >
            <View className="flex-row items-center">
              <Ionicons
                name={
                  trend > 0
                    ? 'trending-up'
                    : trend < 0
                      ? 'trending-down'
                      : 'remove'
                }
                size={12}
                color={
                  trend > 0 ? '#10B981' : trend < 0 ? '#EF4444' : '#6B7280'
                }
              />
              <Text
                className={`text-xs ml-1 font-medium ${
                  trend > 0
                    ? 'text-green-600'
                    : trend < 0
                      ? 'text-red-600'
                      : 'text-gray-600'
                }`}
              >
                {Math.abs(trend)}%
              </Text>
            </View>
          </View>
        )}
      </View>

      <Text className="text-2xl font-bold text-gray-900 mb-1">{count}</Text>
      <Text className="text-sm text-gray-600">{name} items</Text>

      {isSelected && (
        <View className="absolute top-2 right-2">
          <View className="bg-primary rounded-full p-1">
            <Ionicons name="checkmark" size={12} color="white" />
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}
