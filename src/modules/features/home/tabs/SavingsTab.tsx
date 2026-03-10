import { StyleSheet } from 'react-native';
import { ThemedText, ThemedView } from '@/components/ui';

export function SavingsTab() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Savings</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
