import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StatCardProps extends ViewProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: string | number;
  label: string;
  accent: string;
  period?: string;
  gradient?: boolean;
}

export function StatCard({
  icon,
  value,
  label,
  accent,
  period,
  gradient = false,
  className = '',
  ...props
}: StatCardProps) {
  const gradientColors = {
    blue: gradient
      ? 'bg-gradient-to-br from-blue-400 to-blue-600'
      : 'bg-blue-50',
    green: gradient
      ? 'bg-gradient-to-br from-green-400 to-green-600'
      : 'bg-green-50',
    amber: gradient
      ? 'bg-gradient-to-br from-amber-400 to-amber-600'
      : 'bg-amber-50',
    purple: gradient
      ? 'bg-gradient-to-br from-purple-400 to-purple-600'
      : 'bg-purple-50',
    teal: gradient
      ? 'bg-gradient-to-br from-teal-400 to-teal-600'
      : 'bg-teal-50',
  };

  const iconColors = {
    blue: gradient ? 'white' : '#3B82F6',
    green: gradient ? 'white' : '#10B981',
    amber: gradient ? 'white' : '#F59E0B',
    purple: gradient ? 'white' : '#8B5CF6',
    teal: gradient ? 'white' : '#0F766E',
  };

  const textColor = gradient ? 'text-white' : 'text-gray-900';
  const subtextColor = gradient ? 'text-white/80' : 'text-gray-600';

  return (
    <View
      className={`rounded-2xl p-4 shadow-sm ${gradientColors[accent as keyof typeof gradientColors]} ${className}`}
      {...props}
    >
      <View className="flex-row items-center justify-between mb-3">
        <Ionicons
          name={icon}
          size={24}
          color={iconColors[accent as keyof typeof iconColors]}
        />
        {period && (
          <Text
            className={`text-xs font-medium ${gradient ? 'text-white/90' : `text-${accent}-600`}`}
          >
            {period}
          </Text>
        )}
      </View>
      <Text className={`text-3xl font-bold mb-1 ${textColor}`}>{value}</Text>
      <Text className={`text-sm ${subtextColor}`}>{label}</Text>
    </View>
  );
}
