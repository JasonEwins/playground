import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export function StatusBar() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top > 0 ? insets.top - 10 : 8 }]}>
      {/* Left cluster - hidden on Dynamic Island devices since iOS shows them in the island */}
      <View style={styles.leftCluster}>
        <Text style={styles.time}>9:41</Text>
      </View>

      {/* Center spacer for Dynamic Island */}
      <View style={styles.centerSpacer} />

      {/* Right cluster */}
      <View style={styles.rightCluster}>
        <Ionicons name="cellular" size={16} color="white" style={styles.icon} />
        <Ionicons name="wifi" size={16} color="white" style={styles.icon} />
        <View style={styles.batteryContainer}>
          <View style={styles.batteryOuter}>
            <View style={styles.batteryInner} />
          </View>
          <View style={styles.batteryNub} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    height: 44,
  },
  leftCluster: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  centerSpacer: {
    width: 125, // Space for Dynamic Island
  },
  rightCluster: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  time: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'System',
  },
  icon: {
    marginLeft: 5,
  },
  batteryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  batteryOuter: {
    width: 24,
    height: 11,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: 'white',
    padding: 1,
  },
  batteryInner: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 1,
  },
  batteryNub: {
    width: 2,
    height: 5,
    backgroundColor: 'white',
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    marginLeft: 1,
  },
});
