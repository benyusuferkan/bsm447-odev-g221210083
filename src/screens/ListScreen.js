import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DEFAULT_TAG } from '../constants/api';

// Gecici navigasyon testi kaydi (3. gunde canli API verisi ile degistirilecek)
const TEST_POST = {
  id: 1,
  title: 'Navigasyon Test Yazısı',
  body: 'Bu kayıt Liste ekranından Detay ekranına route.params ile veri aktarımını doğrulamak için eklenmiştir.',
  tags: [DEFAULT_TAG],
  reactions: { likes: 12, dislikes: 2 },
  views: 145,
};

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Gizem Yazıları ({DEFAULT_TAG})</Text>
      <Text style={styles.description}>
        API bağlantısı ve FlatList listelemesi bir sonraki adımda eklenecektir.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Detay', { post: TEST_POST })}
      >
        <Text style={styles.buttonText}>Örnek Detay Ekranını Aç</Text>
      </TouchableOpacity>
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
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3c40c6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
