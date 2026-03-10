import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Account } from '@/modules/features/accounts';

interface AccountBalanceHeaderProps {
  account: Account;
}

const formatCurrency = (amount: number) => {
  return `£${amount.toLocaleString('en-GB', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export function AccountBalanceHeader({ account }: AccountBalanceHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.balanceSection}>
        <Text style={styles.balanceAmount}>{formatCurrency(account.balance)}</Text>
        <Text style={styles.balanceLabel}>Balance after pending</Text>
      </View>
      {account.overdraftLimit && (
        <View style={styles.balanceSection}>
          <Text style={styles.overdraftAmount}>
            {formatCurrency(account.overdraftLimit)}
          </Text>
          <Text style={styles.balanceLabel}>Overdraft limit</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  balanceSection: {
    flex: 1,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  overdraftAmount: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 13,
    color: '#666',
  },
});
