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
import { getSavedPosts, removeSavedPost } from '../utils/storage';

export default function SavedScreen({ navigation }) {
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
      <View style={styles.emptyContainer}>
        <Ionicons name="bookmark-outline" size={52} color="#808e9b" />
        <Text style={styles.emptyHeading}>Henüz kayıt yok</Text>
        <Text style={styles.emptyDescription}>
          Yazı detayındaki &quot;Kaydet&quot; düğmesiyle eklediğiniz yazılar
          uygulama kapatılıp açılsa bile burada saklanır.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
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
              style={styles.quickRemoveButton}
              activeOpacity={0.75}
              onPress={() => handleRemove(item.id)}
            >
              <Ionicons name="trash-outline" size={15} color="#eb3b5a" />
              <Text style={styles.quickRemoveText}>Kaydedilenlerden çıkar</Text>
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
    backgroundColor: '#f5f6fa',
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
    backgroundColor: '#ffeef1',
  },
  quickRemoveText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#eb3b5a',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyHeading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1e272e',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#485460',
    textAlign: 'center',
    lineHeight: 21,
  },
});
