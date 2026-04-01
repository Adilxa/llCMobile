import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'destructive';

export interface BadgeProps {
  children: string;
  variant?: BadgeVariant;
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const getColors = () => {
    switch (variant) {
      case 'success':
        return { bg: colors.success, fg: '#fff' };
      case 'warning':
        return { bg: colors.warning, fg: '#fff' };
      case 'destructive':
        return { bg: colors.destructive, fg: '#fff' };
      default:
        return { bg: colors.primary, fg: colors.primaryForeground };
    }
  };

  const { bg, fg } = getColors();

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <ThemedText style={[styles.text, { color: fg }]}>{children}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs / 2,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
