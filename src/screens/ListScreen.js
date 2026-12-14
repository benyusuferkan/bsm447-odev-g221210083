// React ve state / yan etki (useEffect) / fonksiyon hafizalama (useCallback) kancalari
import React, { useCallback, useEffect, useState } from 'react';
// Yuklenme gostergesi, liste (FlatList), arama kutusu (TextInput), buton ve duzen bilesenleri
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// Arama buyuteci, temizleme (x) ve etiket simgeleri icin Ionicons seti
import { Ionicons } from '@expo/vector-icons';
// Her bir blog satirini cizen kart bileseni
import PostCard from '../components/PostCard';
// Varsayilan etiket ('mystery') ve etikete gore API adresi ureten fonksiyon
import { DEFAULT_TAG, getPostsByTagUrl } from '../constants/api';
// Karanlik / aydinlik tema renk paletine erisen kanca
import { useTheme } from '../context/ThemeContext';

// 1. Ana Ekran: API'den blog yazilarini ceken, FlatList ile listeleyen ve TextInput ile suzen Liste Ekrani
export default function ListScreen({ navigation, route }) {
  // Aktif temanin renk tablosunu alir
  const { colors } = useTheme();

  // Su an listelenen aktif etiket (acilista varsayilan olarak 'mystery')
  const [activeTag, setActiveTag] = useState(DEFAULT_TAG);
  // API'den gelen ham yazi listesini tutan state (asil veri burada korunur)
  const [posts, setPosts] = useState([]);
  // Arama kutusuna (TextInput) yazilan metni tutan state
  const [searchQuery, setSearchQuery] = useState('');
  // Ilk veri cekilirken yukleniyor gostergesini acip kapatan state
  const [loading, setLoading] = useState(true);
  // Liste asagi cekilip yenilenirken (pull-to-refresh) donen gostergenin state'i
  const [refreshing, setRefreshing] = useState(false);
  // Internet/sunucu hatasi olusursa hata mesajini tutan state
  const [error, setError] = useState(null);

  // Secili etikete gore API adresinden (https://dummyjson.com/posts/tag/{etiket}) canli veri ceker
  const fetchPosts = useCallback(async (tagToLoad, isPullRefresh = false) => {
    try {
      // Asagi cekerek yenileme ise refreshing, ilk acilis ise loading gostergesini baslatir
      if (isPullRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      // Yeni istek oncesi eski hata mesajini temizler
      setError(null);

      // Sunucuya HTTP GET istegi atar (JSON'u projeye kopyalamadan canli ceker)
      const response = await fetch(getPostsByTagUrl(tagToLoad));
      // Sunucu 200 OK disinda bir durum dondururse hata firlatir
      if (!response.ok) {
        throw new Error('Sunucudan geçerli yanıt alınamadı.');
      }

      // Gelen cevabi JSON nesnesine donusturur
      const data = await response.json();
      // data.posts bir diziyse state'e kaydeder, degilse bos dizi atar
      setPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch (err) {
      // Internet kapaliysa veya baglanti koptuysa kullaniciya anlamli hata mesaji gosterir
      setError('Yazılar yüklenemedi. İnternet bağlantınızı kontrol edin.');
    } finally {
      // Istek basarili da olsa hatali da olsa yuklenme gostergelerini kapatir
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Detay ekraninda bir etiket cipine dokunuldugunda route.params ile gelen yeni etiketi yakalar
  useEffect(() => {
    const incomingTag = route?.params?.tag;
    if (incomingTag) {
      // Yeni etikete gecilirken arama kutusunu sifirlar ve aktif etiketi gunceller
      setSearchQuery('');
      setActiveTag(incomingTag);
    }
  }, [route?.params?.tag, route?.params?.requestId]);

  // activeTag her degistiginde ust basligi gunceller ve o etiketin yazilarini API'den ceker
  useEffect(() => {
    navigation.setOptions({ title: `Yazılar (#${activeTag})` });
    fetchPosts(activeTag);
  }, [activeTag, fetchPosts, navigation]);

  // Farkli bir etikete gecildikten sonra tek dokunusla varsayilan #mystery etiketine geri dondurur
  const handleResetTag = () => {
    setSearchQuery('');
    setActiveTag(DEFAULT_TAG);
    navigation.setParams({ tag: DEFAULT_TAG, requestId: Date.now() });
  };

  // Buyuk / kucuk harfe duyarsiz (toLowerCase) arama suzmesi
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = normalizedQuery
    ? posts.filter((item) => item.title.toLowerCase().includes(normalizedQuery))
    : posts;

  // (Not: Asil posts dizisini bozmadan listeyi ters cevirmek gerekirse [...filteredPosts].reverse(),
  //  basliga gore A->Z siralamak gerekirse [...filteredPosts].sort((a, b) => a.title.localeCompare(b.title)) kullanilir)

  // 1. Durum: Veri sunucudan gelirken ekranda donen yukleniyor gostergesi ve bilgi yazisi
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

  // 2. Durum: Internet yokken veya sunucu hatasinda cokmeden gosterilen hata mesaji ve Tekrar Dene dugmesi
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

  // 3. Durum: Arama cubugu, aktif etiket bilgisi ve FlatList yazi listesi
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Ust bolum: Arama kutusu ve aktif etiket satiri */}
      <View style={styles.searchWrapper}>
        {/* Arama kutusu kapsayicisi */}
        <View
          style={[
            styles.searchBox,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          {/* Sol buyutec simgesi */}
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />

          {/* Kullanicinin basliga gore arama yaptigi metin kutusu */}
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Yazı başlığına göre ara..."
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Arama kutusunda metin varken sagda gorunen temizle (x) dugmesi */}
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Aktif etiket rozeti, toplam kayit sayisi ve varsayilan etikete donus dugmesi */}
        <View style={styles.tagBar}>
          <View style={styles.tagInfoGroup}>
            {/* Su an hangi etiketin listelendigini gosteren rozet */}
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

            {/* Arama yapildikca anlik guncellenen listelenen kayit sayisi */}
            <Text style={[styles.countText, { color: colors.textMuted }]}>
              {filteredPosts.length} yazı
            </Text>
          </View>

          {/* Eger kullanici baska bir etikete gecmisse ana varyant olan #mystery'ye donme butonu */}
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

      {/* Yazilari performansli sekilde listeleyen FlatList bileseni */}
      {/* (Not: Tek sutun / iki sutun izgara gecisi icin numColumns={isGrid ? 2 : 1} ve key={isGrid ? 'g' : 'l'} verilir; */}
      {/*  satirlar arasina ince gri ayrac cizgisi koymak icin ItemSeparatorComponent prop'u kullanilir) */}
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        refreshing={refreshing}
        onRefresh={() => fetchPosts(activeTag, true)}
        renderItem={({ item, index }) => (
          <PostCard
            post={item}
            index={index}
            onPress={() => navigation.navigate('Detay', { post: item })}
          />
        )}
        ListEmptyComponent={
          // Arama sonucunda hic eslesme kalmazsa "Sonuc bulunamadi." mesaji gosterir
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

// Liste ekranina ait stil tanimlari
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ekranin tamamini kaplar
  },
  searchWrapper: {
    paddingHorizontal: 16, // Sag ve soldan 16 birim bosluk
    paddingTop: 12, // Ustten bosluk
    paddingBottom: 4, // Alttan bosluk
    gap: 8, // Arama kutusu ile etiket cubugu arasi bosluk
  },
  searchBox: {
    flexDirection: 'row', // Ikon, TextInput ve temizle dugmesini yan yana dizer
    alignItems: 'center', // Dikeyde ortalar
    borderRadius: 10, // Koseleri yuvarlatir
    paddingHorizontal: 12, // Yatay ic bosluk
    height: 44, // Sabit arama kutusu yuksekligi
    borderWidth: 1, // Kenarlik kalinligi
    gap: 8, // Elemanlar arasi bosluk
  },
  searchInput: {
    flex: 1, // Kalan tum yatay alani doldurur
    fontSize: 15, // Yazi boyutu
    paddingVertical: 8, // Dikey ic bosluk
  },
  tagBar: {
    flexDirection: 'row', // Sol bilgi grubu ile sag sifirlama butonunu ayni satirda tutar
    alignItems: 'center', // Dikeyde ortalar
    justifyContent: 'space-between', // Iki uca yaslar
    flexWrap: 'wrap', // Kucuk ekranda alt satira kaymasina izin verir
    gap: 8,
  },
  tagInfoGroup: {
    flexDirection: 'row', // Etiket rozeti ile kayit sayisini yan yana gosterir
    alignItems: 'center',
    gap: 8,
  },
  countText: {
    fontSize: 12, // Kayit sayaci yazi boyutu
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
    padding: 16, // Liste icerigi dis boslugu
    paddingTop: 10,
  },
  centered: {
    flex: 1, // Yukleniyor ve hata ekranlarini tam ortalar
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
