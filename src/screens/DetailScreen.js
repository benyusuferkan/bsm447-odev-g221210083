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
import { isPostSaved, toggleSavedPost } from '../utils/storage';

export default function DetailScreen({ route, navigation }) {
  // Secilen kayit navigasyon parametresiyle (route.params) alinir
  const { post } = route.params || {};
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
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Yazı bilgisi bulunamadı.</Text>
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
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.articleCard}>
        <Text style={styles.title}>{post.title}</Text>

        <View style={styles.readingRow}>
          <Ionicons name="time-outline" size={16} color="#3c40c6" />
          <Text style={styles.readingText}>
            Tahmini okuma süresi: {readingMinutes} dk ({wordCount} kelime)
          </Text>
        </View>

        {tags.length > 0 && (
          <View style={styles.tagsSection}>
            <Text style={styles.sectionLabel}>
              Etiketler (listelemek için dokunun)
            </Text>
            <View style={styles.tagsRow}>
              {tags.map((tag) => (
                <TouchableOpacity
                  key={tag}
                  style={styles.tagChip}
                  activeOpacity={0.7}
                  onPress={() => handleTagPress(tag)}
                >
                  <Ionicons name="pricetag-outline" size={13} color="#3c40c6" />
                  <Text style={styles.tagText}>#{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.divider} />

        <Text style={styles.body}>{post.body}</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          isSaved ? styles.removeButton : styles.addButton,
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

      <View style={styles.statsCard}>
        <Text style={styles.sectionLabel}>Yazı İstatistikleri</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Ionicons name="thumbs-down-outline" size={20} color="#eb3b5a" />
            <Text style={styles.statValue}>{dislikes}</Text>
            <Text style={styles.statLabel}>Beğenmeme</Text>
          </View>

          <View style={styles.statBox}>
            <Ionicons name="heart-outline" size={20} color="#ef5777" />
            <Text style={styles.statValue}>{likes}</Text>
            <Text style={styles.statLabel}>Beğeni</Text>
          </View>

          <View style={styles.statBox}>
            <Ionicons name="eye-outline" size={20} color="#3c40c6" />
            <Text style={styles.statValue}>{views}</Text>
            <Text style={styles.statLabel}>Görüntülenme</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f5f6fa',
    flexGrow: 1,
    gap: 14,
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
  articleCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e272e',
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
    color: '#485460',
    fontWeight: '500',
  },
  tagsSection: {
    marginBottom: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#808e9b',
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
    backgroundColor: '#eef0ff',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#d6daff',
  },
  tagText: {
    fontSize: 13,
    color: '#3c40c6',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#eceff4',
    marginVertical: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
    color: '#2f3640',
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
  addButton: {
    backgroundColor: '#3c40c6',
  },
  removeButton: {
    backgroundColor: '#eb3b5a',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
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
    backgroundColor: '#f8f9fc',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e272e',
  },
  statLabel: {
    fontSize: 12,
    color: '#485460',
  },
});
