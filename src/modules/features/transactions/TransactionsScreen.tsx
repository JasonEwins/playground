import React, { useState, useLayoutEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  AccountBalanceHeader,
  TransactionTabs,
  TransactionList,
  transactions,
  type TabItem,
} from './components';
import type { RootStackScreenProps } from '@/modules/core/navigation/types';
import { getAccountById } from '@/modules/features/accounts';

// Generate tabs with 'All' first, then last 12 months (in reverse order for left scrolling)
const generateMonthTabs = (): TabItem[] => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const currentMonth = 10; // November (0-indexed)
  const monthsList: TabItem[] = [];

  // Add current month and previous 11 months
  for (let i = 0; i < 12; i++) {
    const monthIndex = (currentMonth - i + 12) % 12;
    const monthName = months[monthIndex];
    monthsList.push({
      key: monthName.toLowerCase(),
      label: monthName,
    });
  }

  // Reverse so December (oldest) is first, November (current) is last
  // Then add 'All' at the end so it appears on the right
  const reversedMonths = monthsList.reverse();
  return [...reversedMonths, { key: 'all', label: 'All' }];
};

const MONTH_TABS = generateMonthTabs();

type TransactionsScreenProps = RootStackScreenProps<'Transactions'>;

export function TransactionsScreen({ navigation, route }: TransactionsScreenProps) {
  const { accountId } = route.params;
  const account = getAccountById(accountId);

  const [activeMonth, setActiveMonth] = useState('all');
  const [activeFilter, setActiveFilter] = useState<'in' | 'out' | null>(null);

  useLayoutEffect(() => {
    if (account) {
      navigation.setOptions({
        title: account.name,
      });
    }
  }, [navigation, account]);

  return (
    <View style={styles.container}>
      {account && <AccountBalanceHeader account={account} />}

      <TransactionTabs items={MONTH_TABS} value={activeMonth} onTabChange={setActiveMonth} />
      <TransactionList
        transactions={transactions}
        startingBalance={account?.balance ?? 3282.37}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onDownload={() => console.log('Download pressed')}
        onSearch={() => console.log('Search pressed')}
        onTransactionPress={(transaction) =>
          console.log('Transaction pressed:', transaction.merchant)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
});
