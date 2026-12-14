// React kutuphanesini iceri aktarir
import React from 'react';
// Stil tanimi, Switch (ac/kapat anahtari) ve kapsayici View bilesenleri
import { StyleSheet, Switch, View } from 'react-native';
// Gunes ve ay simgelerini gostermek icin Ionicons ikon seti
import { Ionicons } from '@expo/vector-icons';
// Aktif tema bilgisini ve tema degistirme fonksiyonunu almak icin useTheme kancasi
import { useTheme } from '../context/ThemeContext';

// Ekranlarin sag ust basliginda yer alan karanlik / aydinlik tema degistirme anahtari
// compact prop'u Stack basliginda ekstra sag bosluk birakmamak icin kullanilir
export default function ThemeToggle({ compact = false }) {
  // isDark: karanlik mod acik mi, colors: aktif renkler, toggleTheme: temayi degistiren fonksiyon
  const { isDark, colors, toggleTheme } = useTheme();

  return (
    // Simge ve anahtari yan yana (flexDirection: 'row') hizalayan kapsayici
    <View style={[styles.container, !compact && styles.tabHeaderSpacing]}>
      {/* Karanlik temada sari ay ('moon'), aydinlik temada turuncu gunes ('sunny') simgesi */}
      <Ionicons
        name={isDark ? 'moon' : 'sunny'}
        size={18}
        color={isDark ? '#ffd32a' : '#f39c12'}
      />
      {/* Dokunuldugunda onValueChange ile toggleTheme fonksiyonunu tetikleyen anahtar */}
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: '#ced6e0', true: colors.primary }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

// Bilesene ait gorunum stilleri
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', // Elemanlari yatayda yan yana dizer
    alignItems: 'center', // Dikey eksende ortalar
    gap: 4, // Simge ile Switch arasina 4 birim bosluk koyar
  },
  tabHeaderSpacing: {
    marginRight: 10, // Alt sekme ust basliginda sag kenardan 10 birim iceri ceker
  },
});
