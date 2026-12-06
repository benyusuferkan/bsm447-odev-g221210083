import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { calculateReadingTime } from '../constants/api';

export default function DetailScreen({ route }) {
  // Secilen kayit navigasyon parametresiyle (route.params) alinir
  const { post } = route.params || {};

  if (!post) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Yazı bilgisi bulunamadı.</Text>
      </View>
    );
  }

  const readingMinutes = calculateReadingTime(post.body);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>Tahmini okuma süresi: {readingMinutes} dk</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#ffffff',
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
  },
  emptyText: {
    fontSize: 15,
    color: '#485460',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e272e',
    marginBottom: 8,
  },
  meta: {
    fontSize: 13,
    color: '#808e9b',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#2f3640',
  },
});
