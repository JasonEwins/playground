import React, { ReactNode } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '../theme';
import { navigationRef } from '../navigation/navigationRef';
import { linking } from '../navigation/linking';

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <NavigationContainer ref={navigationRef} linking={linking}>
          {children}
          <StatusBar style="auto" />
        </NavigationContainer>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
