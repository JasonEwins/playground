import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import { TabNavigator } from './TabNavigator';
import { MainLayout } from '@/components/layout';

// Import screens
import { ModalScreen } from '@/modules/features/modal';
import { TransactionsScreen } from '@/modules/features/transactions';
import { PaymentsScreen } from '@/modules/features/payments';
import { LockScreen } from '@/modules/features/lockscreen';

const Stack = createStackNavigator<RootStackParamList>();

// Wrap TabNavigator with MainLayout for global header
function MainTabsWithHeader() {
  return (
    <MainLayout>
      <TabNavigator />
    </MainLayout>
  );
}

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="LockScreen"
      screenOptions={{
        headerBackTitle: '',
      }}
    >
      <Stack.Screen
        name="LockScreen"
        component={LockScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
          animation: 'none',
        }}
      />
      <Stack.Screen name="MainTabs" component={MainTabsWithHeader} options={{ headerShown: false }} />
      <Stack.Screen
        name="Modal"
        component={ModalScreen}
        options={{
          presentation: 'modal',
          title: 'Modals',
        }}
      />
      <Stack.Screen
        name="Transactions"
        component={TransactionsScreen}
        options={{
          headerStyle: {
            backgroundColor: '#FFF',
          },
          headerTintColor: '#000',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      />
      <Stack.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{
          presentation: 'modal',
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}
