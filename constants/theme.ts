/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    // UI Component Colors
    card: '#fff',
    cardBorder: '#E5E7EB',
    muted: '#F3F4F6',
    mutedForeground: '#6B7280',
    accent: '#F3F4F6',
    accentForeground: '#11181C',
    destructive: '#EF4444',
    destructiveForeground: '#fff',
    border: '#E5E7EB',
    input: '#E5E7EB',
    ring: '#0a7ea4',
    primary: '#0a7ea4',
    primaryForeground: '#fff',
    secondary: '#F3F4F6',
    secondaryForeground: '#11181C',
    success: '#10B981',
    warning: '#F59E0B',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // UI Component Colors
    card: '#1F2937',
    cardBorder: '#374151',
    muted: '#374151',
    mutedForeground: '#9CA3AF',
    accent: '#374151',
    accentForeground: '#F9FAFB',
    destructive: '#DC2626',
    destructiveForeground: '#fff',
    border: '#374151',
    input: '#374151',
    ring: '#fff',
    primary: '#fff',
    primaryForeground: '#151718',
    secondary: '#374151',
    secondaryForeground: '#F9FAFB',
    success: '#059669',
    warning: '#D97706',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

/**
 * Spacing constants for consistent padding and margins
 */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

/**
 * Border radius constants for consistent rounding
 */
export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;
