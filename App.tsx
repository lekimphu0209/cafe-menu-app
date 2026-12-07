import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { store } from './store/store';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import CartScreen from './screens/CartScreen';

// Kiểu params của từng màn hình trong Stack
export type RootStackParamList = {
  Home: undefined;
  Detail: { id: string };
  Cart: undefined;
};

// Câu 8a: createNativeStackNavigator với 3 màn hình
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // Câu 1a: toàn bộ app bọc trong SafeAreaProvider
    <SafeAreaProvider>
      {/* Câu 9b: bọc ứng dụng bằng Provider với store */}
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Detail"
              component={DetailScreen}
              options={{ title: 'Chi tiết đồ uống' }}
            />
            <Stack.Screen
              name="Cart"
              component={CartScreen}
              options={{ title: 'Giỏ hàng' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}
