import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

// Ust baslikta karanlik / aydinlik temayi degistiren anahtar bileseni
export default function ThemeToggle({ compact = false }) {
  const { isDark, colors, toggleTheme } = useTheme();

  return (
    <View style={[styles.container, !compact && styles.tabHeaderSpacing]}>
      <Ionicons
        name={isDark ? 'moon' : 'sunny'}
        size={18}
        color={isDark ? '#ffd32a' : '#f39c12'}
      />
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: '#ced6e0', true: colors.primary }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tabHeaderSpacing: {
    marginRight: 10,
  },
});
