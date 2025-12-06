/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import 'react-native-gesture-handler'; // This must be the first import
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import './src/i18n'; // Import i18n configuration

const App = () => {
  return <AppNavigator />;
};

export default App;
