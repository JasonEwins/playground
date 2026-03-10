import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurContainer } from '@/components/ui/BlurContainer';

export function QuickActions() {
  return (
    <View style={styles.container}>
      {/* Flashlight button */}
      <View style={styles.buttonWrapper}>
        <BlurContainer intensity={40} tint="dark" style={styles.button}>
          <Ionicons name="flashlight" size={24} color="white" />
        </BlurContainer>
      </View>

      {/* Camera button */}
      <View style={styles.buttonWrapper}>
        <BlurContainer intensity={40} tint="dark" style={styles.button}>
          <Ionicons name="camera" size={24} color="white" />
        </BlurContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 46,
    width: '100%',
  },
  buttonWrapper: {
    borderRadius: 25,
    overflow: 'hidden',
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
});
