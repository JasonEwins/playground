import React from 'react'
import { StyleSheet, View } from 'react-native'

export function HomeIndicator() {
  return (
    <View style={styles.container}>
      <View style={styles.indicator} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingBottom: 8,
  },
  indicator: {
    width: 134,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 2.5,
  },
})
