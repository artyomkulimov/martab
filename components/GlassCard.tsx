import React from 'react';
import { View, ViewProps } from 'react-native';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  intensity?: 'light' | 'medium' | 'dark';
}

export function GlassCard({ children, intensity = 'medium', className = '', ...props }: GlassCardProps) {
  const intensityClasses = {
    light: 'bg-white/10 backdrop-blur-sm',
    medium: 'bg-white/20 backdrop-blur-md',
    dark: 'bg-white/30 backdrop-blur-lg',
  };

  return (
    <View
      className={`rounded-2xl border border-white/10 ${intensityClasses[intensity]} ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}