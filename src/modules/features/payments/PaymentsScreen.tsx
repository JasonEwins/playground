import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText, IconSymbol } from '@/components/ui';
import { useTheme } from '@/modules/core/theme';
import type { RootStackScreenProps } from '@/modules/core/navigation/types';

type PaymentsScreenProps = RootStackScreenProps<'Payments'>;

export function PaymentsScreen({ navigation }: PaymentsScreenProps) {
  const { colors, colorScheme } = useTheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#1C1C1E' : '#F2F2F7' }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: isDark ? '#2C2C2E' : '#FFFFFF' }]}>
        <View style={styles.headerContent}>
          <ThemedText type="title" style={styles.title}>
            Pay & transfer
          </ThemedText>
          <Pressable onPress={() => navigation.goBack()} style={styles.closeButton}>
            <IconSymbol name="xmark" size={24} color={colors.text} />
          </Pressable>
        </View>
        <View style={[styles.headerDivider, { backgroundColor: isDark ? '#3A3A3C' : '#E5E5EA' }]} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* From Section */}
        <ThemedText style={styles.sectionLabel}>From:</ThemedText>
        <Pressable style={[styles.card, { backgroundColor: isDark ? '#2C2C2E' : '#FFFFFF' }]}>
          <View style={styles.cardIcon}>
            <IconSymbol name="creditcard.fill" size={24} color={colors.icon} />
          </View>
          <View style={styles.cardContent}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
              Club Lloyds
            </ThemedText>
            <ThemedText style={styles.cardSubtitle}>30-90-53 / 13559160</ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.cardAmount}>
              £3,328.07
            </ThemedText>
            <ThemedText style={styles.cardSubtitle}>(Overdraft limit: £250.00)</ThemedText>
          </View>
          <IconSymbol name="chevron.right" size={20} color={colors.icon} />
        </Pressable>

        {/* To Section */}
        <ThemedText style={[styles.sectionLabel, { marginTop: 24 }]}>To:</ThemedText>
        <Pressable style={[styles.card, { backgroundColor: isDark ? '#2C2C2E' : '#FFFFFF' }]}>
          <View style={styles.cardIcon}>
            <IconSymbol name="creditcard.fill" size={24} color={colors.icon} />
          </View>
          <View style={styles.cardContent}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
              Choose who to pay
            </ThemedText>
            <ThemedText style={styles.cardSubtitle}>Or pay someone new</ThemedText>
          </View>
          <IconSymbol name="chevron.right" size={20} color={colors.icon} />
        </Pressable>
      </View>

      {/* Bottom safe area */}
      <View style={{ height: insets.bottom }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    position: 'relative',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  closeButton: {
    position: 'absolute',
    right: 20,
    padding: 8,
  },
  headerDivider: {
    height: StyleSheet.hairlineWidth,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
  },
  cardSubtitle: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 2,
  },
  cardAmount: {
    fontSize: 17,
    marginTop: 4,
  },
});
