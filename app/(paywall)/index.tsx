import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SubscriptionCard } from '@/features/paywall/components/subscription-card';
import { FeatureList } from '@/features/paywall/components/feature-list';
import { useSubscription } from '@/features/paywall/hooks/use-subscription';
import { Spacing } from '@/constants/theme';

export default function PaywallScreen() {
  const { plans, selectedPlanId, loading, setSelectedPlanId, handlePurchase } = useSubscription();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <ThemedText type="title" style={styles.title}>
              Получите премиум
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Разблокируйте все возможности приложения
            </ThemedText>
          </View>

          <View style={styles.features}>
            <FeatureList />
          </View>

          <Separator style={styles.separator} />

          <View style={styles.plans}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Выберите план
            </ThemedText>
            {plans.map((plan) => (
              <SubscriptionCard
                key={plan.id}
                plan={plan}
                selected={selectedPlanId === plan.id}
                onSelect={() => setSelectedPlanId(plan.id)}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={handlePurchase}
            loading={loading}
          >
            Продолжить
          </Button>
          <ThemedText style={styles.terms}>
            Нажимая "Продолжить", вы соглашаетесь с условиями использования
          </ThemedText>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: Spacing.md,
    paddingTop: Spacing.xl,
    alignItems: 'center',
  },
  title: {
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
  },
  features: {
    padding: Spacing.md,
  },
  separator: {
    marginVertical: Spacing.lg,
  },
  plans: {
    padding: Spacing.md,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  footer: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  terms: {
    fontSize: 12,
    opacity: 0.5,
    textAlign: 'center',
  },
});
