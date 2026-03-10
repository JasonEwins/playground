import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppHeader } from './AppHeader';

interface MainLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
}

export function MainLayout({ children, showHeader = true }: MainLayoutProps) {
  return (
    <View style={styles.container}>
      {showHeader && (
        <AppHeader
          greeting="Good morning"
          userName="Jason"
          unreadCount={99}
          onMailPress={() => console.log('Mail pressed')}
          onHelpPress={() => console.log('Help pressed')}
          onProfilePress={() => console.log('Profile pressed')}
        />
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  content: {
    flex: 1,
  },
});
