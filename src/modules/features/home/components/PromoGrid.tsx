import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PromoCard, type PromoItem } from './PromoCard';

export const promoItems: PromoItem[] = [
  {
    id: 'plan-future',
    title: 'Turn your plans into reality',
    cta: 'Plan my future',
    iconColor: '#2E7D32',
    iconSymbol: '$',
  },
  {
    id: 'everyday-offers',
    title: 'Everyday Offers',
    cta: 'Find out more',
    iconColor: '#FF9800',
    iconSymbol: '$',
  },
  {
    id: 'credit-score',
    title: "What's your credit score?",
    cta: '',
    iconColor: '#E53935',
    iconSymbol: '~',
  },
  {
    id: 'travel-hub',
    title: 'Going abroad? Explore our Travel Hub',
    cta: '',
    iconColor: '#00897B',
    iconSymbol: '>',
  },
];

interface PromoGridProps {
  items?: PromoItem[];
  onItemPress?: (item: PromoItem) => void;
}

export function PromoGrid({ items = promoItems, onItemPress }: PromoGridProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>More for you</Text>
      <View style={styles.grid}>
        <View style={styles.row}>
          <PromoCard item={items[0]} onPress={onItemPress} />
          <PromoCard item={items[1]} onPress={onItemPress} />
        </View>
        <View style={styles.row}>
          <PromoCard item={items[2]} onPress={onItemPress} />
          <PromoCard item={items[3]} onPress={onItemPress} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
    marginLeft: 6,
  },
  grid: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
  },
});
