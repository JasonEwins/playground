import { Pressable, StyleSheet } from 'react-native';

import { ThemedText, ThemedView } from '@/components/ui';
import type { RootStackScreenProps } from '@/modules/core/navigation/types';

type ModalScreenProps = RootStackScreenProps<'Modal'>;

export function ModalScreen({ navigation }: ModalScreenProps) {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      <Pressable onPress={() => navigation.goBack()} style={styles.link}>
        <ThemedText type="link">Go to home screen</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
