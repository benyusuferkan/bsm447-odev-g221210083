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
import { useTheme } from '../context/ThemeContext';

export default function ListScreen({ navigation, route }) {
  const { colors } = useTheme();
  const [activeTag, setActiveTag] = useState(DEFAULT_TAG);
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Secili etikete gore API adresinden (posts/tag/{etiket}) yazilari ceker
  const fetchPosts = useCallback(async (tagToLoad, isPullRefresh = false) => {
    try {
      if (isPullRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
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
      setRefreshing(false);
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
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.statusText, { color: colors.textSecondary }]}>
          #{activeTag} etiketli yazılar yükleniyor...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {error}
        </Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary }]}
          onPress={() => fetchPosts(activeTag)}
        >
          <Text style={styles.retryButtonText}>Tekrar Dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.searchWrapper}>
        <View
          style={[
            styles.searchBox,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Yazı başlığına göre ara..."
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.tagBar}>
          <View style={styles.tagInfoGroup}>
            <View
              style={[
                styles.activeTagBadge,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.primaryBorder,
                },
              ]}
            >
              <Ionicons name="pricetag" size={13} color={colors.primary} />
              <Text style={[styles.activeTagText, { color: colors.primary }]}>
                Etiket: #{activeTag}
              </Text>
            </View>
            <Text style={[styles.countText, { color: colors.textMuted }]}>
              {filteredPosts.length} yazı
            </Text>
          </View>

          {activeTag !== DEFAULT_TAG && (
            <TouchableOpacity
              style={[
                styles.resetTagButton,
                { backgroundColor: colors.primary },
              ]}
              onPress={handleResetTag}
            >
              <Ionicons name="refresh-outline" size={14} color="#ffffff" />
              <Text style={styles.resetTagText}>
                #{DEFAULT_TAG} varsayılanına dön
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        refreshing={refreshing}
        onRefresh={() => fetchPosts(activeTag, true)}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() => navigation.navigate('Detay', { post: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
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
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },
  tagBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagInfoGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  countText: {
    fontSize: 12,
    fontWeight: '500',
  },
  activeTagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  activeTagText: {
    fontSize: 13,
    fontWeight: '600',
  },
  resetTagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  statusText: {
    marginTop: 12,
    fontSize: 14,
  },
  errorText: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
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
    fontSize: 15,
    marginTop: 32,
  },
});
