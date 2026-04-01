import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant = 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: string;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant = 'default',
  size = 'md',
  children,
  loading = false,
  fullWidth = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const buttonStyle: ViewStyle = {
    ...styles.base,
    ...(fullWidth && styles.fullWidth),
    ...(size === 'sm' && styles.sm),
    ...(size === 'md' && styles.md),
    ...(size === 'lg' && styles.lg),
    ...(disabled && { opacity: 0.5 }),
  };

  const variantStyle: ViewStyle = getVariantStyle(variant, colors);

  return (
    <TouchableOpacity
      style={cn(buttonStyle, variantStyle, style)}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor(variant, colors)} />
      ) : (
        <ThemedText
          style={[
            styles.text,
            { color: getTextColor(variant, colors) },
            size === 'sm' && styles.textSm,
            size === 'lg' && styles.textLg,
          ]}
        >
          {children}
        </ThemedText>
      )}
    </TouchableOpacity>
  );
}

function getVariantStyle(variant: ButtonVariant, colors: typeof Colors.light): ViewStyle {
  switch (variant) {
    case 'primary':
      return { backgroundColor: colors.primary };
    case 'secondary':
      return { backgroundColor: colors.secondary };
    case 'outline':
      return {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.border,
      };
    case 'ghost':
      return { backgroundColor: 'transparent' };
    default:
      return { backgroundColor: colors.tint };
  }
}

function getTextColor(variant: ButtonVariant, colors: typeof Colors.light): string {
  switch (variant) {
    case 'primary':
      return colors.primaryForeground;
    case 'secondary':
      return colors.secondaryForeground;
    case 'outline':
    case 'ghost':
      return colors.text;
    default:
      return '#fff';
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  sm: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    minHeight: 36,
  },
  md: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    minHeight: 44,
  },
  lg: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    minHeight: 56,
  },
  text: {
    fontWeight: '600',
  },
  textSm: {
    fontSize: 14,
  },
  textLg: {
    fontSize: 18,
  },
});
