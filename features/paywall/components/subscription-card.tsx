import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThemedText } from '@/components/themed-text';
import { Spacing, Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { SubscriptionPlan } from '@/types/subscription';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  selected: boolean;
  onSelect: () => void;
}

export function SubscriptionCard({ plan, selected, onSelect }: SubscriptionCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity onPress={onSelect} activeOpacity={0.7}>
      <Card
        variant="elevated"
        padding="lg"
        style={[
          styles.card,
          selected && { borderColor: colors.primary, borderWidth: 2 },
        ]}
      >
        {plan.popular && (
          <View style={styles.badgeContainer}>
            <Badge variant="success">Популярно</Badge>
          </View>
        )}

        <View style={styles.header}>
          <ThemedText type="subtitle">{plan.period === 'monthly' ? 'Месяц' : 'Год'}</ThemedText>
        </View>

        <View style={styles.priceContainer}>
          <ThemedText type="title">{plan.priceLabel}</ThemedText>
          {plan.originalPrice && (
            <ThemedText style={[styles.originalPrice, { color: colors.mutedForeground }]}>
              ${plan.originalPrice}
            </ThemedText>
          )}
        </View>

        <View style={styles.features}>
          {plan.features.map((feature, index) => (
            <ThemedText key={index} style={styles.feature}>
              • {feature}
            </ThemedText>
          ))}
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
  },
  badgeContainer: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  originalPrice: {
    fontSize: 16,
    textDecorationLine: 'line-through',
  },
  features: {
    gap: Spacing.xs,
  },
  feature: {
    fontSize: 14,
    lineHeight: 20,
  },
});
