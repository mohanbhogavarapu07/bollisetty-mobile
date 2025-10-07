/**
 * Mana Bolisetti - Government Service App
 * A scalable React Native application
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from './src/App';

function MainApp() {
  return (
    <SafeAreaProvider>
      <App />
    </SafeAreaProvider>
  );
}

export default MainApp;
