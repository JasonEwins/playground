import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export interface PromoItem {
  id: string;
  title: string;
  cta: string;
  iconColor: string;
  iconSymbol: string;
}

interface PromoCardProps {
  item: PromoItem;
  onPress?: (item: PromoItem) => void;
}

export function PromoCard({ item, onPress }: PromoCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress?.(item)}
    >
      <View style={[styles.iconCircle, { backgroundColor: item.iconColor }]}>
        <Text style={styles.iconText}>{item.iconSymbol}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.cta}>{item.cta}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    margin: 6,
    minHeight: 140,
  },
  cardPressed: {
    backgroundColor: '#EFEFEF',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 20,
    color: '#FFF',
  },
  title: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  cta: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000',
  },
});
