import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { calculateReadingTime } from '../constants/api';

export default function PostCard({ post, onPress }) {
  const likes = post.reactions?.likes ?? 0;
  const views = post.views ?? 0;
  const readingMinutes = calculateReadingTime(post.body);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
      <Text style={styles.title}>{post.title}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Ionicons name="heart-outline" size={15} color="#ef5777" />
          <Text style={styles.statText}>{likes} beğeni</Text>
        </View>

        <View style={styles.statItem}>
          <Ionicons name="eye-outline" size={15} color="#3c40c6" />
          <Text style={styles.statText}>{views} görüntülenme</Text>
        </View>

        <View style={styles.statItem}>
          <Ionicons name="time-outline" size={15} color="#808e9b" />
          <Text style={styles.statText}>{readingMinutes} dk</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e272e',
    marginBottom: 10,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 14,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 13,
    color: '#485460',
  },
});
