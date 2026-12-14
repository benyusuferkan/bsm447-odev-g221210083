// React kutuphanesini JSX kullanimi icin iceri aktarir
import React from 'react';
// Telefonun en ustundeki saat/sarj durum cubugunun yazi rengini ayarlamak icin kullanilir
import { StatusBar } from 'expo-status-bar';
// Centikli ekranlarda (notch) icerigin ekran disina tasmasini onleyen sarmalayici
import { SafeAreaProvider } from 'react-native-safe-area-context';
// Karanlik / aydinlik tema verisini tum uygulamaya dagitan saglayici ve kanca (hook)
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
// Alt sekmeleri (Bottom Tab) ve Detay ekranini (Stack) yoneten ana navigasyon yapisi
import AppNavigator from './src/navigation/AppNavigator';

// Tema bilgisine erisip StatusBar rengini aktif temaya gore degistiren ic bilesen
function ThemedApp() {
  // ThemeContext uzerinden karanlik modun acik olup olmadigini (true/false) alir
  const { isDark } = useTheme();

  return (
    <>
      {/* Tum ekranlarin ve sekmelerin yer aldigi navigasyon yapisi */}
      <AppNavigator />
      {/* Karanlik temada durum cubugu simgeleri acik renk ('light'), aydinlikta koyu ('dark') olur */}
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}

// Uygulamanin en distaki ana bileseni
export default function App() {
  return (
    // Guvenli ekran alanlarini hesaplayan en dis katman
    <SafeAreaProvider>
      {/* Tema secimini AsyncStorage'dan yukleyen ve alt bilesenlere aktaran katman */}
      <ThemeProvider>
        <ThemedApp />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
