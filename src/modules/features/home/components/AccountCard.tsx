import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { Account } from '@/modules/features/accounts';

interface AccountCardProps {
  account: Account;
  onPress: (account: Account) => void;
}

export function AccountCard({ account, onPress }: AccountCardProps) {
  const formatBalance = (balance: number) => {
    return `£${balance.toLocaleString('en-GB', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const getAccountDetails = () => {
    if (account.cardNumber) {
      return account.cardNumber;
    }
    if (account.sortCode && account.accountNumber) {
      return `${account.sortCode} / ${account.accountNumber}`;
    }
    return '';
  };

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(account)}
    >
      <View style={styles.iconContainer}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>L</Text>
        </View>
      </View>
      <View style={styles.details}>
        <Text style={styles.accountName}>{account.name}</Text>
        <Text style={styles.accountInfo}>{getAccountDetails()}</Text>
      </View>
      <Text style={styles.balance}>{formatBalance(account.balance)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: '#F5F5F5',
  },
  iconContainer: {
    marginRight: 12,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  iconText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  details: {
    flex: 1,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  accountInfo: {
    fontSize: 14,
    color: '#666',
  },
  balance: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
});
