import React from 'react';
import { AppProviders } from './modules/core/providers/AppProviders';
import { RootNavigator } from './modules/core/navigation/RootNavigator';

export function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}
