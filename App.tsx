/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navbar from './src/components/Navbar';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider style={isDarkMode ? styles.darkMode : styles.lightMode}>
      <View style={{ flex: 1, alignItems: 'flex-end' }}>
        <Text
          style={[
            isDarkMode ? styles.darkMode : styles.lightMode,
            styles.title,
          ]}
        >
          Bhatko
        </Text>
        <Navbar />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  title: {
    flex: 1,
    alignItems: 'flex-end',
    backgroundColor: 'red',
    fontSize: 30,
    fontWeight: 'bold',
  },
  darkMode: {
    color: '#FFFFFF',
    backgroundColor: '#000000',
  },
  lightMode: {
    color: '#000000',
    backgroundColor: '#ffffff',
  },
});

export default App;
