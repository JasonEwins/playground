import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function DateTimeWidget() {
  // Static values for the simulation
  const dayOfWeek = 'Saturday';
  const month = 'February';
  const day = '22';
  const time = '9:41';

  return (
    <View style={styles.container}>
      <Text style={styles.date}>
        {dayOfWeek}, {month} {day}
      </Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 20,
  },
  date: {
    color: 'white',
    fontSize: 22,
    fontWeight: '500',
    fontFamily: 'System',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  time: {
    color: 'white',
    fontSize: 82,
    fontWeight: '200',
    fontFamily: 'System', // Will use SF Pro Rounded due to ui-rounded on iOS
    letterSpacing: -2,
    marginTop: -4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
