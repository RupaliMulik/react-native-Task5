import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import GymSearchScreen from './src/screens/GymSearchScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      {/* Dark UI → light-content status bar */}
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <GymSearchScreen />
    </SafeAreaProvider>
  );
};

export default App;
