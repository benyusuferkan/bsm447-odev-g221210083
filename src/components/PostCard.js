// React kutuphanesini iceri aktarir
import React from 'react';
// Kart dokunma alani (TouchableOpacity), metin (Text) ve duzen (View) bilesenleri
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Begeni, goruntulenme ve sure ikonlari icin Ionicons seti
import { Ionicons } from '@expo/vector-icons';
// Yazinin govde metninden tahmini okuma suresini hesaplayan yardimci fonksiyon
import { calculateReadingTime } from '../constants/api';
// Aktif karanlik / aydinlik tema renklerine ulasmak icin useTheme kancasi
import { useTheme } from '../context/ThemeContext';

// Liste ve Kaydedilenler ekranlarinda her bir blog yazisini gosteren tekrar kullanilabilir kart bileseni
// post: yazi verisi, index: satirin listedeki sira indeksi (0, 1, 2...), onPress: karta dokunulunca calisacak fonksiyon
// showTags: listedeki alt etiketleri/detaylari gizleyip gostermek gerekirse kullanilabilecek kontrol prop'u
export default function PostCard({ post, index = 0, onPress, showTags = true }) {
  // Aktif temanin renk paletini alir (or. colors.surface, colors.surfaceAlt, colors.text)
  const { colors } = useTheme();

  // API'den gelen begeni sayisi (alan bos gelirse varsayilan olarak 0 alir)
  const likes = post.reactions?.likes ?? 0;
  // API'den gelen goruntulenme sayisi
  const views = post.views ?? 0;
  // Yazinin kelime sayisina gore hesaplanan okuma suresi (dakika)
  const readingMinutes = calculateReadingTime(post.body);
  // Yazinin etiket dizisinden ilk 3 etiketi kart uzerinde rozet olarak gostermek icin ayirir
  const tags = Array.isArray(post.tags) ? post.tags.slice(0, 3) : [];

  return (
    // Karta dokunuldugunda onPress tetiklenir ve Detay ekrani secilen post ile acilir
    // (Not: Satirlara sirayla iki farkli zebra arka plan rengi vermek gerekirse index % 2 === 0 ? colors.surface : colors.surfaceAlt kullanilir)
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
      {/* Yazi basligi: basina sira numarasi eklemek icin `${index + 1}. ${post.title}` yazilabilir */}
      {/* Uzun basligi tek satirda "..." ile kisaltmak gerekirse Text'e numberOfLines={1} eklenir */}
      {/* Sol tarafa bas harften yuvarlak daire avatar eklemek gerekirse post.title.charAt(0) daire View icine alinir */}
      <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>

      {/* Etiket rozetleri satiri: showTags true ve etiket listesi dolu oldugu surece gorunur */}
      {showTags && tags.length > 0 && (
        <View style={styles.tagsRow}>
          {tags.map((tag) => (
            <View
              key={tag}
              style={[
                styles.miniTag,
                {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.primaryBorder,
                },
              ]}
            >
              <Text style={[styles.miniTagText, { color: colors.primary }]}>
                #{tag}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* K32 konu kartinda istenen liste istatistikleri: begeni, goruntulenme ve okuma suresi */}
      <View style={styles.statsRow}>
        {/* Begeni sayisi (reactions.likes) */}
        <View style={styles.statItem}>
          <Ionicons name="heart-outline" size={15} color="#ef5777" />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            {likes} beğeni
          </Text>
        </View>

        {/* Goruntulenme sayisi (views) */}
        <View style={styles.statItem}>
          <Ionicons name="eye-outline" size={15} color={colors.primary} />
          <Text style={[styles.statText, { color: colors.textSecondary }]}>
            {views} görüntülenme
          </Text>
        </View>

        {/* Kelime sayisindan hesaplanan okuma suresi */}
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

// Kart bilesenine ait gorunum ve golge (shadow / elevation) stilleri
const styles = StyleSheet.create({
  card: {
    borderRadius: 12, // Kart koselerini yuvarlatir
    padding: 16, // Kart ic boslugu
    marginBottom: 12, // Kartlar arasi dikey bosluk
    borderWidth: 1, // Ince cerceve kalinligi
    elevation: 2, // Android kart golgesi derinligi
    shadowColor: '#000', // iOS/Web golge rengi
    shadowOffset: { width: 0, height: 1 }, // Golge yonu
    shadowOpacity: 0.08, // Golge saydamligi
    shadowRadius: 3, // Golge yayilim yaricapi
  },
  title: {
    fontSize: 16, // Baslik yazi boyutu
    fontWeight: 'bold', // Kalin yazi tipi
    marginBottom: 8, // Altindaki etiketlerle arasindaki bosluk
    lineHeight: 22, // Satir yuksekligi
  },
  tagsRow: {
    flexDirection: 'row', // Etiket rozetlerini yan yana dizer
    flexWrap: 'wrap', // Ekrana sigmazsa alt satira gecirir
    gap: 6, // Rozetler arasi bosluk
    marginBottom: 10, // Istatistik satiriyla arasindaki bosluk
  },
  miniTag: {
    paddingVertical: 2, // Dikey ic bosluk
    paddingHorizontal: 8, // Yatay ic bosluk
    borderRadius: 10, // Hap seklinde yuvarlak kose
    borderWidth: 1, // Rozet kenarligi
  },
  miniTagText: {
    fontSize: 11, // Kucuk etiket yazi boyutu
    fontWeight: '600', // Yari kalin yazi
  },
  statsRow: {
    flexDirection: 'row', // Begeni, goruntulenme ve sureyi yan yana dizer
    alignItems: 'center', // Dikeyde ortalar
    flexWrap: 'wrap', // Dar ekranda tasmayi onler
    gap: 14, // Istatistik gruplari arasi bosluk
  },
  statItem: {
    flexDirection: 'row', // Ikon ile sayiyi yan yana hizalar
    alignItems: 'center', // Ikon ve metni dikeyde ortalar
    gap: 4, // Ikon ile metin arasi bosluk
  },
  statText: {
    fontSize: 13, // Istatistik yazi boyutu
  },
});
