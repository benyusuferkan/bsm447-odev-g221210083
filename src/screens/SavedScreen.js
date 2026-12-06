import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Kaydedilen Yazılar</Text>
      <Text style={styles.description}>
        Henüz kaydedilmiş bir yazı bulunmuyor.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e272e',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#485460',
    textAlign: 'center',
  },
});
