import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import type { TransactionListItemProps } from './types';

export const TransactionListItem: React.FC<TransactionListItemProps> = ({
  transaction,
  balance,
  onPress,
}) => {
  const isNegative = transaction.amount < 0;
  const formattedAmount = `${isNegative ? '- ' : ''}£${Math.abs(transaction.amount).toFixed(2)}`;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
      onPress={() => onPress?.(transaction)}
    >
      <View style={styles.iconContainer}>
        {/* Placeholder for icon - can be replaced with actual icon component */}
        <View style={styles.iconPlaceholder}>
          <Text style={styles.iconText}>{transaction.merchant.charAt(0)}</Text>
        </View>
        {transaction.paymentStatus === 'pending' && (
          <View style={styles.pendingBadge}>
            <View style={styles.clockIcon} />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.merchantName} numberOfLines={1}>
          {transaction.merchant}
        </Text>
      </View>

      <View style={styles.amountContainer}>
        <Text style={[styles.amount, isNegative && styles.negativeAmount]}>
          {formattedAmount}
        </Text>
        {balance && <Text style={styles.balance}>{balance}</Text>}
      </View>

      <View style={styles.chevron}>
        <Text style={styles.chevronText}>›</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  pressed: {
    opacity: 0.7,
    backgroundColor: '#F9F9F9',
  },
  iconContainer: {
    position: 'relative',
    marginRight: 16,
  },
  iconPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
  },
  pendingBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#000',
  },
  content: {
    flex: 1,
    marginRight: 16,
  },
  merchantName: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000',
  },
  amountContainer: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  amount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  negativeAmount: {
    color: '#000',
  },
  balance: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  chevron: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevronText: {
    fontSize: 24,
    color: '#CCC',
    fontWeight: '300',
  },
});
