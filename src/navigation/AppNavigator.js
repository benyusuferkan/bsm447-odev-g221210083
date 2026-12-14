// React kutuphanesini iceri aktarir
import React from 'react';
// React Navigation kapsayicisi ve hazir karanlik / aydinlik navigasyon temalari
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
// Alt sekme cubugunu (Liste ve Kaydedilenler) olusturan Bottom Tab Navigator
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Detay ekranini alt sekmelerin ustunde acan Stack Navigator
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Alt sekmelerdeki simgeler icin Ionicons paketi
import { Ionicons } from '@expo/vector-icons';

// Tema renklerini okuyan kanca ve ust basliktaki tema degistirme anahtari
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';

// Uygulamadaki uc ana ekran: Liste, Detay ve Kaydedilenler
import ListScreen from '../screens/ListScreen';
import DetailScreen from '../screens/DetailScreen';
import SavedScreen from '../screens/SavedScreen';

// Alt sekme ve yigin (stack) navigasyon nesnelerini olusturur
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Alt sekmeler duzeni: Liste ve Kaydedilenler ekranlarini alt barda gosterir
// (Yeni bir sekme — ornegin Hakkinda ekrani — eklemek gerekirse buraya yeni bir Tab.Screen eklenir)
function MainTabs() {
  // Aktif temanin renklerini alir
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Ust baslik (header) arka plan ve yazi rengi
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.text,
        // Sag ust kosede karanlik / aydinlik tema degistirme anahtarini gosterir
        headerRight: () => <ThemeToggle />,
        // Alt sekme cubugu arka plan ve ust cizgi rengi
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        // Secili ve secili olmayan sekme ikon/etiket renkleri
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        // Sekme adina gore alt bardaki simgeyi belirler (sekme simgesini degistirmek icin buradaki iconName guncellenir)
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'newspaper-outline';

          if (route.name === 'Liste') {
            // Liste sekmesi seciliyken dolu gazete, degilken cizgisel gazete ikonu
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          } else if (route.name === 'Kaydedilenler') {
            // Kaydedilenler sekmesi seciliyken dolu yer imi, degilken cizgisel yer imi ikonu
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      {/* 1. Alt Sekme: Blog yazilarini API'den cekip suzen Liste ekrani */}
      {/* Sekme etiket yazisini degistirmek icin options icindeki title veya tabBarLabel kullanilir */}
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ title: 'Yazılar' }}
      />

      {/* 2. Alt Sekme: AsyncStorage'daki kalici kayitlari gosteren Kaydedilenler ekrani */}
      {/* Sekme uzerinde kayit sayisi rozeti gostermek gerekirse options icine tabBarBadge eklenebilir */}
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{ title: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

// Ana navigasyon yapisi: Bottom Tab sekmeleri altta, Detay ekrani ise Stack ile bunlarin ustunde acilir
export default function AppNavigator() {
  // Aktif temanin modunu ve renk paletini alir
  const { isDark, colors } = useTheme();
  // React Navigation taban temasini (yazi tipleri dahil) secer
  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  // Navigasyon kapsayicisinin renklerini kendi tema paletimizle esitler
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
          // Stack baslik cubugu arka plan ve geri oku/baslik rengi
          headerStyle: {
            backgroundColor: colors.surface,
          },
          headerTintColor: colors.text,
        }}
      >
        {/* Ilk Stack ekrani alt sekmeleri (MainTabs) barindirir; cift baslik olmamasi icin headerShown: false */}
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* Detay ekrani: Liste veya Kaydedilenler'de bir yazıya dokunuldugunda route.params ile ustte acilir */}
        {/* Ust baslikta sabit yazi yerine secilen kaydin kendi basligini gostermek gerekirse: */}
        {/* options={({ route }) => ({ title: route.params?.post?.title || 'Yazı Detayı', headerRight: () => <ThemeToggle compact /> })} */}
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
