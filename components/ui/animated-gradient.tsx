import React from 'react';
import { StyleSheet, ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface AnimatedGradientProps extends ViewProps {
  variant?: 'primary' | 'secondary';
}

export function AnimatedGradient({
  variant = 'primary',
  style,
  children,
  ...props
}: AnimatedGradientProps) {
  const colorScheme = useColorScheme() ?? 'light';

  const gradients = {
    light: {
      primary: ['#667eea', '#764ba2'],
      secondary: ['#f093fb', '#f5576c'],
    },
    dark: {
      primary: ['#4c63d2', '#5a3d8a'],
      secondary: ['#c471ed', '#c9355c'],
    },
  };

  const colors = gradients[colorScheme][variant];

  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.gradient, style]}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});
