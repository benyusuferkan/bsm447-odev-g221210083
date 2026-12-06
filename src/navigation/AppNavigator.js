import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#3c40c6',
        tabBarInactiveTintColor: '#808e9b',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'newspaper-outline';

          if (route.name === 'Liste') {
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          } else if (route.name === 'Kaydedilenler') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ title: 'Yazılar' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

// Ana navigasyon: Detay ekrani alt sekmelerin ustunde Stack Navigator ile acilir
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetailScreen}
          options={{ title: 'Yazı Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
