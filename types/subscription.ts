export type SubscriptionPeriod = 'monthly' | 'yearly';

export interface SubscriptionPlan {
  id: string;
  period: SubscriptionPeriod;
  price: number;
  priceLabel: string;
  originalPrice?: number;
  discount?: number;
  features: string[];
  popular?: boolean;
}

export interface SubscriptionState {
  isActive: boolean;
  type: string | null;
  purchaseDate: string | null;
}
