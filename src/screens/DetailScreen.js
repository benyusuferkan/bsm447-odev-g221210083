// React ve ekran odaklandiginda calisan kanca / state araclari
import React, { useCallback, useState } from 'react';
// Uzun yazilar icin kaydirilabilir kapsayici (ScrollView), metin, buton ve View bilesenleri
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// Ekran her gorunur oldugunda kayit durumunu tazelemek icin React Navigation kancasi
import { useFocusEffect } from '@react-navigation/native';
// Okuma suresi, etiket, yer imi ve istatistik ikonlari icin Ionicons seti
import { Ionicons } from '@expo/vector-icons';
// Kelime sayisi ve dakikada 200 kelimeye gore okuma suresi hesaplayan fonksiyonlar
import { calculateReadingTime, countWords } from '../constants/api';
// Aktif karanlik / aydinlik tema renklerine ulasan kanca
import { useTheme } from '../context/ThemeContext';
// Yazinin AsyncStorage'da kayitli olup olmadigini kontrol eden ve kaydeden/cikaran fonksiyonlar
import { isPostSaved, toggleSavedPost } from '../utils/storage';

// 2. Ana Ekran: Secilen yazinin tum ayrintilarini ve Kaydet / Cikar dugmesini gosteren Detay Ekrani
export default function DetailScreen({ route, navigation }) {
  // Secilen blog kaydi global degisken kullanilmadan navigasyon parametresiyle (route.params) alinir
  // (API nesnesinde gelen alanlar: id, title, body, tags, reactions: { likes, dislikes }, views, userId)
  const { post } = route.params || {};

  // Aktif temanin renk paletini alir
  const { colors } = useTheme();
  // Bu yazinin Kaydedilenler listesinde olup olmadigini tutan state
  const [isSaved, setIsSaved] = useState(false);

  // Ekran her odaklandiginda (ornegin Kaydedilenler'den silinip geri donuldugunde) kayit durumunu gunceller
  useFocusEffect(
    useCallback(() => {
      let active = true;

      if (post?.id != null) {
        isPostSaved(post.id).then((savedState) => {
          // Bilesen hala ekrandaysa isSaved state'ini gunceller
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

  // Eger parametre bos geldiyse cokmemesi icin bilgilendirme mesaji gosterir
  if (!post) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Yazı bilgisi bulunamadı.
        </Text>
      </View>
    );
  }

  // Kaydet / Kaydedilenlerden cikar dugmesine basildiginda AsyncStorage uzerinde kaydi gunceller
  const handleToggleSave = async () => {
    const result = await toggleSavedPost(post);
    setIsSaved(result.saved);
  };

  // Konuya ozel beklenti: Bir etiket cipine dokunuldugunda Liste ekranina donup o etiketin yazilarini listeler
  const handleTagPress = (selectedTag) => {
    navigation.navigate('MainTabs', {
      screen: 'Liste',
      params: {
        tag: selectedTag,
        requestId: Date.now(),
      },
    });
  };

  // Govde metninin toplam kelime sayisini ve tahmini okuma suresini hesaplar
  const wordCount = countWords(post.body);
  const readingMinutes = calculateReadingTime(post.body);
  // Istatistik degerlerini guvenli sekilde okur (yoksa 0 kullanir)
  const likes = post.reactions?.likes ?? 0;
  const dislikes = post.reactions?.dislikes ?? 0;
  const views = post.views ?? 0;
  // Etiket listesini dizi olarak hazirlar
  const tags = Array.isArray(post.tags) ? post.tags : [];

  return (
    // Icerik ekrana sigmazsa dikey kaydirma saglayan ana kapsayici
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      {/* Makale basligi, okuma suresi, etiket cipleri ve tam metni iceren ust kart */}
      <View
        style={[
          styles.articleCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        {/* Yazinin tam basligi */}
        <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>

        {/* Kelime sayisindan hesaplanan tahmini okuma suresi satiri */}
        <View style={styles.readingRow}>
          <Ionicons name="time-outline" size={16} color={colors.primary} />
          <Text style={[styles.readingText, { color: colors.textSecondary }]}>
            Tahmini okuma süresi: {readingMinutes} dk ({wordCount} kelime)
          </Text>
        </View>

        {/* Konuya ozel beklenti: Etiketleri tiklanabilir cipler halinde gosteren bolum */}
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

        {/* Etiketler ile makale metni arasindaki ince yatay cizgi */}
        <View
          style={[styles.divider, { backgroundColor: colors.divider }]}
        />

        {/* Yazinin tam metni (body) */}
        {/* (Not: Uzun metni once 3 satir gosterip "Devamini goster / Gizle" ile acmak gerekirse */}
        {/*  Text bilesenine numberOfLines={expanded ? undefined : 3} prop'u verilir) */}
        <Text style={[styles.body, { color: colors.textBody }]}>
          {post.body}
        </Text>
      </View>

      {/* Kayit durumuna gore yazisi ve rengi degisen Kaydet / Kaydedilenlerden cikar dugmesi */}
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

      {/* K32 detay tablosunda istenen begenmeme (reactions.dislikes) ve diger istatistikleri gosteren kart */}
      {/* (Not: API'den gelen henuz gosterilmemis ek alanlar: post.userId [Yazar ID] ve post.id [Yazi No]; */}
      {/*  bilgileri iki sutunlu "Etiket <-> Deger" satirlar halinde gostermek icin flexDirection: 'row', justifyContent: 'space-between' kullanilir) */}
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
          {/* Begenmeme sayisi (reactions.dislikes) */}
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

          {/* Begeni sayisi (reactions.likes) */}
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

          {/* Goruntulenme sayisi (views) */}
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

// Detay ekranina ait gorunum stilleri
const styles = StyleSheet.create({
  container: {
    padding: 16, // Dis kenar boslugu
    flexGrow: 1, // Icerik kisa olsa bile ekrani doldurur
    gap: 14, // Kartlar ve kaydet butonu arasindaki dikey bosluk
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
