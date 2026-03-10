import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AppHeaderProps {
  greeting?: string;
  userName?: string;
  unreadCount?: number;
  onMailPress?: () => void;
  onHelpPress?: () => void;
  onProfilePress?: () => void;
}

export function AppHeader({
  greeting = 'Good morning',
  userName = 'Jason',
  unreadCount = 99,
  onMailPress,
  onHelpPress,
  onProfilePress,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  const displayCount = unreadCount > 99 ? '99+' : String(unreadCount);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.headerLeft}>
        <Pressable style={styles.mailButton} onPress={onMailPress}>
          <Text style={styles.mailIcon}>@</Text>
          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{displayCount}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <Text style={styles.greeting}>
        {greeting} {userName}
      </Text>

      <View style={styles.headerRight}>
        <Pressable style={styles.headerIcon} onPress={onHelpPress}>
          <Text style={styles.iconText}>?</Text>
        </Pressable>
        <Pressable style={styles.headerIcon} onPress={onProfilePress}>
          <Text style={styles.iconText}>@</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#FFF',
  },
  headerLeft: {
    width: 50,
  },
  mailButton: {
    position: 'relative',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mailIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: -4,
    backgroundColor: '#E53935',
    borderRadius: 10,
    minWidth: 20,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  headerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 16,
    color: '#666',
  },
});
