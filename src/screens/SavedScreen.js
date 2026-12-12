import React, { useCallback, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../components/PostCard';
import { useTheme } from '../context/ThemeContext';
import { getSavedPosts, removeSavedPost } from '../utils/storage';

export default function SavedScreen({ navigation }) {
  const { colors } = useTheme();
  const [savedPosts, setSavedPosts] = useState([]);

  // Sekme her acildiginda kaydedilen yazilari AsyncStorage'dan yukler
  useFocusEffect(
    useCallback(() => {
      let active = true;

      getSavedPosts().then((posts) => {
        if (active) {
          setSavedPosts(posts);
        }
      });

      return () => {
        active = false;
      };
    }, [])
  );

  const handleRemove = async (postId) => {
    const updated = await removeSavedPost(postId);
    setSavedPosts(updated);
  };

  if (savedPosts.length === 0) {
    return (
      <View
        style={[styles.emptyContainer, { backgroundColor: colors.background }]}
      >
        <Ionicons name="bookmark-outline" size={52} color={colors.textMuted} />
        <Text style={[styles.emptyHeading, { color: colors.text }]}>
          Henüz kayıt yok
        </Text>
        <Text
          style={[styles.emptyDescription, { color: colors.textSecondary }]}
        >
          Yazı detayındaki &quot;Kaydet&quot; düğmesiyle eklediğiniz yazılar
          uygulama kapatılıp açılsa bile burada saklanır.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={savedPosts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.savedItemWrapper}>
            <PostCard
              post={item}
              onPress={() => navigation.navigate('Detay', { post: item })}
            />
            <TouchableOpacity
              style={[
                styles.quickRemoveButton,
                { backgroundColor: colors.dangerSoft },
              ]}
              activeOpacity={0.75}
              onPress={() => handleRemove(item.id)}
            >
              <Ionicons name="trash-outline" size={15} color={colors.danger} />
              <Text style={[styles.quickRemoveText, { color: colors.danger }]}>
                Kaydedilenlerden çıkar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  savedItemWrapper: {
    marginBottom: 6,
  },
  quickRemoveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 5,
    marginTop: -6,
    marginBottom: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  quickRemoveText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    padding: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyHeading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
});
