import React from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';
import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.text,
        headerRight: () => <ThemeToggle />,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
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
  const { isDark, colors } = useTheme();
  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.surface,
          },
          headerTintColor: colors.text,
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetailScreen}
          options={{
            title: 'Yazı Detayı',
            headerRight: () => <ThemeToggle compact />,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
