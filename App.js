import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { DEFAULT_TAG, getPostsByTagUrl } from './src/constants/api';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Gizem Blogu</Text>
        <Text style={styles.subtitle}>
          K32 · Blog Okuyucu ({`"${DEFAULT_TAG}"`} etiketli yazılar)
        </Text>
        <Text style={styles.endpoint}>{getPostsByTagUrl()}</Text>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e272e',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#485460',
    textAlign: 'center',
    marginBottom: 12,
  },
  endpoint: {
    fontSize: 12,
    color: '#808e9b',
    textAlign: 'center',
  },
});
