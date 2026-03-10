import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';

// Root Stack Parameter List
export type RootStackParamList = {
  LockScreen: undefined;
  MainTabs: undefined;
  Modal: undefined;
  Transactions: { accountId: string };
  Payments: undefined;
};

// Tab Parameter List
export type TabParamList = {
  Home: undefined;
  Explore: undefined;
  PaymentsTab: undefined; // Placeholder - tapping navigates to Payments modal
};

// Screen Props Types
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

// Declare global types for TypeScript
declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
