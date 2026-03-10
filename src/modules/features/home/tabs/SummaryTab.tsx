import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';

import { ThemedView } from '@/components/ui';
import type { RootStackParamList } from '@/modules/core/navigation/types';
import { accounts, type Account } from '@/modules/features/accounts';
import { AccountCard, PromoGrid } from '../components';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export function SummaryTab() {
  const navigation = useNavigation<NavigationProp>();

  const handleAccountPress = (account: Account) => {
    navigation.navigate('Transactions', { accountId: account.id });
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Your accounts section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your accounts</Text>
          <Pressable style={styles.customiseButton}>
            <Text style={styles.customiseText}>Customise</Text>
            <Text style={styles.customiseIcon}>=</Text>
          </Pressable>
        </View>

        {/* Account cards */}
        {accounts.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
            onPress={handleAccountPress}
          />
        ))}

        {/* More for you section */}
        <PromoGrid onItemPress={(item) => console.log('Promo pressed:', item.id)} />

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  customiseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  customiseText: {
    fontSize: 14,
    color: '#666',
  },
  customiseIcon: {
    fontSize: 16,
    color: '#666',
  },
  bottomSpacer: {
    height: 24,
  },
});
