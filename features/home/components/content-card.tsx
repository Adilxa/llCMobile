import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { ContentItem } from '../constants';

interface ContentCardProps {
  item: ContentItem;
  onPress?: () => void;
}

export function ContentCard({ item, onPress }: ContentCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card variant="elevated" padding="lg" style={styles.card}>
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: colors.accent }]}>
            <IconSymbol name={item.icon} size={32} color={colors.tint} />
          </View>
          <Badge>{item.category}</Badge>
        </View>

        <ThemedText type="subtitle" style={styles.title}>
          {item.title}
        </ThemedText>

        <ThemedText style={[styles.description, { color: colors.mutedForeground }]}>
          {item.description}
        </ThemedText>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});
