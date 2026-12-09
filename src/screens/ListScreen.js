import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../components/PostCard';
import { DEFAULT_TAG, getPostsByTagUrl } from '../constants/api';

export default function ListScreen({ navigation, route }) {
  const [activeTag, setActiveTag] = useState(DEFAULT_TAG);
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Secili etikete gore API adresinden (posts/tag/{etiket}) yazilari ceker
  const fetchPosts = useCallback(async (tagToLoad) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(getPostsByTagUrl(tagToLoad));
      if (!response.ok) {
        throw new Error('Sunucudan geçerli yanıt alınamadı.');
      }

      const data = await response.json();
      setPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch (err) {
      setError('Yazılar yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Detay ekranindaki bir etiket cipine dokunuldugunda gelen etiketi uygular
  useEffect(() => {
    const incomingTag = route?.params?.tag;
    if (incomingTag) {
      setSearchQuery('');
      setActiveTag(incomingTag);
    }
  }, [route?.params?.tag, route?.params?.requestId]);

  // Aktif etiket degistiginde yeni etiketin yazilarini API'den ceker ve basligi gunceller
  useEffect(() => {
    navigation.setOptions({ title: `Yazılar (#${activeTag})` });
    fetchPosts(activeTag);
  }, [activeTag, fetchPosts, navigation]);

  const handleResetTag = () => {
    setSearchQuery('');
    setActiveTag(DEFAULT_TAG);
    navigation.setParams({ tag: DEFAULT_TAG, requestId: Date.now() });
  };

  // Buyuk/kucuk harfe duyarsiz arama suzmesi
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = normalizedQuery
    ? posts.filter((item) => item.title.toLowerCase().includes(normalizedQuery))
    : posts;

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3c40c6" />
        <Text style={styles.statusText}>
          #{activeTag} etiketli yazılar yükleniyor...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => fetchPosts(activeTag)}
        >
          <Text style={styles.retryButtonText}>Tekrar Dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#808e9b" />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Yazı başlığına göre ara..."
            placeholderTextColor="#808e9b"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close-circle" size={18} color="#808e9b" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.tagBar}>
          <View style={styles.activeTagBadge}>
            <Ionicons name="pricetag" size={13} color="#3c40c6" />
            <Text style={styles.activeTagText}>Etiket: #{activeTag}</Text>
          </View>

          {activeTag !== DEFAULT_TAG && (
            <TouchableOpacity
              style={styles.resetTagButton}
              onPress={handleResetTag}
            >
              <Ionicons name="refresh-outline" size={14} color="#ffffff" />
              <Text style={styles.resetTagText}>#{DEFAULT_TAG} varsayılanına dön</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => navigation.navigate('Detay', { post: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {normalizedQuery
              ? 'Sonuç bulunamadı.'
              : 'Bu etikette gösterilecek yazı bulunamadı.'}
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    gap: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#dfe4ea',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1e272e',
    paddingVertical: 8,
  },
  tagBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  activeTagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#eef0ff',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d6daff',
  },
  activeTagText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3c40c6',
  },
  resetTagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#3c40c6',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 14,
  },
  resetTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  listContent: {
    padding: 16,
    paddingTop: 10,
  },
  centered: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  statusText: {
    marginTop: 12,
    fontSize: 14,
    color: '#485460',
  },
  errorText: {
    fontSize: 15,
    color: '#d63031',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#3c40c6',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyText: {
    textAlign: 'center',
    color: '#808e9b',
    fontSize: 15,
    marginTop: 32,
  },
});
