import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { calculateReadingTime } from '../constants/api';
import { useTheme } from '../context/ThemeContext';

export default function PostCard({ post, onPress }) {
  const { colors } = useTheme();
  const likes = post.reactions?.likes ?? 0;
  const views = post.views ?? 0;
  const readingMinutes = calculateReadingTime(post.body);

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Ionicons name="heart-outline" size={15} color="#ef5777" />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            {likes} beğeni
          </Text>
        </View>

        <View style={styles.statItem}>
          <Ionicons name="eye-outline" size={15} color={colors.primary} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            {views} görüntülenme
          </Text>
        </View>

        <View style={styles.statItem}>
          <Ionicons name="time-outline" size={15} color={colors.textMuted} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            {readingMinutes} dk
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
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
  },
});
