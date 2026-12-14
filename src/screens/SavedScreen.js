// React ve odaklanma sirasinda veriyi yenilemek icin kullanilan kancalar
import React, { useCallback, useState } from 'react';
// Liste (FlatList), metin, dokunulabilir dugme ve kapsayici View bilesenleri
// (Onay penceresi gostermek gerekirse react-native icinden Alert.alert kullanilabilir)
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// Sekmeye her gecildiginde guncel kayitlari yuklemek icin useFocusEffect kancasi
import { useFocusEffect } from '@react-navigation/native';
// Bos liste ve silme simgeleri icin Ionicons seti
import { Ionicons } from '@expo/vector-icons';
// Yaziyi kart gorunumuyle cizen ortak PostCard bileseni
import PostCard from '../components/PostCard';
// Aktif karanlik / aydinlik tema renklerini okuyan kanca
import { useTheme } from '../context/ThemeContext';
// AsyncStorage uzerinden kayitli yazilari okuyan ve tek/toplu silen yardimci fonksiyonlar
import { getSavedPosts, removeSavedPost } from '../utils/storage';

// 3. Ana Ekran: Kullanicinin kaydettigi yazilari uygulama kapatilip acilsa da kalici gosteren ekran
export default function SavedScreen({ navigation }) {
  // Aktif temanin renk paletini alir
  const { colors } = useTheme();
  // Cihaz hafizasindan (AsyncStorage) okunan kayitli yazilar dizisi
  const [savedPosts, setSavedPosts] = useState([]);

  // Kaydedilenler sekmesi her gorunur oldugunda guncel listeyi AsyncStorage'dan ceker
  useFocusEffect(
    useCallback(() => {
      let active = true;

      getSavedPosts().then((posts) => {
        // Bilesen aktifse state'i hafizadaki guncel diziyle esitler
        if (active) {
          setSavedPosts(posts);
        }
      });

      return () => {
        active = false;
      };
    }, [])
  );

  // Secilen yaziyi kaydedilenler listesinden cikarir ve ekrandaki listeyi aninda gunceller
  const handleRemove = async (postId) => {
    const updated = await removeSavedPost(postId);
    setSavedPosts(updated);
  };

  // Kaydedilenler listesi bosken ortada simge ve "Henuz kayit yok" aciklamasini gosterir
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

  // Kayitli yazilar varsa en son kaydedilen en ustte olacak sekilde FlatList ile listeler
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={savedPosts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <View style={styles.savedItemWrapper}>
            {/* Karta dokunuldugunda ayni Detay ekrani secilen kayitla (route.params) acilir */}
            {/* (Kayit tarihi gosterilmesi istenirse storage.js'in ekledigi item.savedAt alani kullanilir) */}
            <PostCard
              post={item}
              index={index}
              onPress={() => navigation.navigate('Detay', { post: item })}
            />

            {/* Kartin altinda yer alan hizli Kaydedilenlerden cikar dugmesi */}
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

// Kaydedilenler ekranina ait gorunum stilleri
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ekranin tamamini doldurur
  },
  listContent: {
    padding: 16, // Liste dis kenar boslugu
  },
  savedItemWrapper: {
    marginBottom: 6, // Her kayit grubu arasi bosluk
  },
  quickRemoveButton: {
    flexDirection: 'row', // Cop kutusu ikonu ile metni yan yana hizalar
    alignItems: 'center',
    alignSelf: 'flex-end', // Dugmeyi kartin sag alt kenarina yaslar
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
    flex: 1, // Bos liste uyarisini ekranin tam ortasina yerlestirir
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
