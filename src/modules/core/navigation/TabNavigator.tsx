import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator, BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import * as Haptics from 'expo-haptics';
import { HapticTab } from '@/components/navigation';
import { IconSymbol } from '@/components/ui';
import { useTheme } from '@/modules/core/theme';
import { TabParamList, RootStackParamList } from './types';

// Import screens
import { HomeScreen } from '@/modules/features/home';
import { ExploreScreen } from '@/modules/features/explore';

const Tab = createBottomTabNavigator<TabParamList>();

// Placeholder component for PaymentsTab
function PaymentsTabPlaceholder() {
  return <View />;
}

// Custom tab button that opens the Payments modal
function PaymentsTabButton(props: BottomTabBarButtonProps) {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <PlatformPressable
      {...props}
      onPress={() => {
        if (process.env.EXPO_OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        navigation.navigate('Payments');
      }}
      onPressIn={(ev) => {
        if (process.env.EXPO_OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        props.onPressIn?.(ev);
      }}
    />
  );
}

export function TabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tab.Screen
        name="PaymentsTab"
        component={PaymentsTabPlaceholder}
        options={{
          title: 'Payments',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="creditcard.fill" color={color} />,
          tabBarButton: PaymentsTabButton,
        }}
      />
    </Tab.Navigator>
  );
}
