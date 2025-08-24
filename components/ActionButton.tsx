import React from 'react';
import { TouchableOpacity, Text, View, TouchableOpacityProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ActionButtonProps extends TouchableOpacityProps {
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  variant?: 'primary' | 'secondary' | 'accent' | 'glass';
  size?: 'small' | 'medium' | 'large';
  rightElement?: React.ReactNode;
}

export function ActionButton({
  title,
  subtitle,
  icon,
  variant = 'primary',
  size = 'medium',
  rightElement,
  className = '',
  ...props
}: ActionButtonProps) {
  const variants = {
    primary: 'bg-primary shadow-lg shadow-primary/20',
    secondary: 'bg-gray-100 border border-gray-200',
    accent: 'bg-accent shadow-lg shadow-accent/20',
    glass: 'bg-white/10 backdrop-blur-md border border-white/20',
  };

  const textColors = {
    primary: 'text-white',
    secondary: 'text-gray-900',
    accent: 'text-white',
    glass: 'text-white',
  };

  const subtextColors = {
    primary: 'text-white/80',
    secondary: 'text-gray-600',
    accent: 'text-white/80',
    glass: 'text-white/70',
  };

  const iconColors = {
    primary: 'white',
    secondary: '#374151',
    accent: 'white',
    glass: 'white',
  };

  const sizes = {
    small: 'px-4 py-3',
    medium: 'px-6 py-4',
    large: 'px-8 py-6',
  };

  const iconSizes = {
    small: 20,
    medium: 24,
    large: 28,
  };

  return (
    <TouchableOpacity
      className={`rounded-2xl flex-row items-center justify-between ${sizes[size]} ${variants[variant]} ${className}`}
      activeOpacity={0.8}
      {...props}
    >
      <View className="flex-row items-center flex-1">
        <View className={`rounded-xl p-2 mr-3 ${variant === 'glass' ? 'bg-white/20' : 'bg-white/20'}`}>
          <Ionicons 
            name={icon} 
            size={iconSizes[size]} 
            color={iconColors[variant]} 
          />
        </View>
        <View className="flex-1">
          <Text className={`font-semibold ${size === 'large' ? 'text-xl' : 'text-lg'} ${textColors[variant]}`}>
            {title}
          </Text>
          {subtitle && (
            <Text className={`text-sm mt-1 ${subtextColors[variant]}`}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {rightElement}
    </TouchableOpacity>
  );
}