import React, { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { calculateReadingTime, countWords } from '../constants/api';
import { useTheme } from '../context/ThemeContext';
import { isPostSaved, toggleSavedPost } from '../utils/storage';

export default function DetailScreen({ route, navigation }) {
  // Secilen kayit navigasyon parametresiyle (route.params) alinir
  const { post } = route.params || {};
  const { colors } = useTheme();
  const [isSaved, setIsSaved] = useState(false);

  // Ekran odaklandiginda yazinin kayit durumunu AsyncStorage'dan kontrol eder
  useFocusEffect(
    useCallback(() => {
      let active = true;

      if (post?.id != null) {
        isPostSaved(post.id).then((savedState) => {
          if (active) {
            setIsSaved(savedState);
          }
        });
      }

      return () => {
        active = false;
      };
    }, [post?.id])
  );

  if (!post) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Yazı bilgisi bulunamadı.
        </Text>
      </View>
    );
  }

  // Kaydet / Kaydedilenlerden cikar dugmesine basildiginda kalici listeyi gunceller
  const handleToggleSave = async () => {
    const result = await toggleSavedPost(post);
    setIsSaved(result.saved);
  };

  // Bir etiket cipine dokunuldugunda Liste ekranina o etiketi parametre olarak gonderir
  const handleTagPress = (selectedTag) => {
    navigation.navigate('MainTabs', {
      screen: 'Liste',
      params: {
        tag: selectedTag,
        requestId: Date.now(),
      },
    });
  };

  const wordCount = countWords(post.body);
  const readingMinutes = calculateReadingTime(post.body);
  const likes = post.reactions?.likes ?? 0;
  const dislikes = post.reactions?.dislikes ?? 0;
  const views = post.views ?? 0;
  const tags = Array.isArray(post.tags) ? post.tags : [];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <View
        style={[
          styles.articleCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>

        <View style={styles.readingRow}>
          <Ionicons name="time-outline" size={16} color={colors.primary} />
          <Text style={[styles.readingText, { color: colors.textSecondary }]}>
            Tahmini okuma süresi: {readingMinutes} dk ({wordCount} kelime)
          </Text>
        </View>

        {tags.length > 0 && (
          <View style={styles.tagsSection}>
            <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
              Etiketler (listelemek için dokunun)
            </Text>
            <View style={styles.tagsRow}>
              {tags.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.tagChip,
                    {
                      backgroundColor: colors.primarySoft,
                      borderColor: colors.primaryBorder,
                    },
                  ]}
                  activeOpacity={0.7}
                  onPress={() => handleTagPress(tag)}
                >
                  <Ionicons
                    name="pricetag-outline"
                    size={13}
                    color={colors.primary}
                  />
                  <Text style={[styles.tagText, { color: colors.primary }]}>
                    #{tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View
          style={[styles.divider, { backgroundColor: colors.divider }]}
        />

        <Text style={[styles.body, { color: colors.textBody }]}>
          {post.body}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          { backgroundColor: isSaved ? colors.danger : colors.primary },
        ]}
        activeOpacity={0.8}
        onPress={handleToggleSave}
      >
        <Ionicons
          name={isSaved ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color="#ffffff"
        />
        <Text style={styles.saveButtonText}>
          {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>

      <View
        style={[
          styles.statsCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          Yazı İstatistikleri
        </Text>
        <View style={styles.statsRow}>
          <View
            style={[
              styles.statBox,
              { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <Ionicons
              name="thumbs-down-outline"
              size={20}
              color={colors.danger}
            />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {dislikes}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Beğenmeme
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <Ionicons name="heart-outline" size={20} color="#ef5777" />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {likes}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Beğeni
            </Text>
          </View>

          <View
            style={[
              styles.statBox,
              { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <Ionicons name="eye-outline" size={20} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text }]}>
              {views}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Görüntülenme
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
    gap: 14,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
  },
  articleCard: {
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 29,
    marginBottom: 10,
  },
  readingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  readingText: {
    fontSize: 13,
    fontWeight: '500',
  },
  tagsSection: {
    marginBottom: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsCard: {
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  statBox: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
  },
});
