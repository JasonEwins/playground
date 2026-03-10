import { LinkingOptions, getStateFromPath } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { Platform } from 'react-native';
import { RootStackParamList } from './types';

const prefix = Linking.createURL('/');

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [prefix, 'playground://'],
  config: {
    screens: {
      LockScreen: '',
      MainTabs: {
        path: 'home',
        screens: {
          Home: '',
          Explore: 'explore',
        },
      },
      Modal: 'modal',
      Transactions: {
        path: 'transactions/:accountId',
        parse: {
          accountId: (accountId: string) => accountId,
        },
      },
    },
  },
  // Always start at LockScreen on web to ensure the prototype flow works on refresh
  getStateFromPath: (path, options) => {
    if (Platform.OS === 'web') {
      // Always return LockScreen as the initial state for the prototype
      return {
        routes: [{ name: 'LockScreen' }],
      };
    }
    // Use default behavior for native
    return getStateFromPath(path, options);
  },
};
