// Uygulama kapatilip acildiginda verilerin silinmemesi icin cihaz hafizasina erisen kutuphane
import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen yazilarin cihaz hafizasinda tutulacagi benzersiz anahtar adi
const SAVED_POSTS_KEY = '@gizem_blogu_saved_posts';

// Son yapilan arama metnini cihaz hafizasinda saklamak gerekirse kullanilabilecek anahtar adi
const LAST_SEARCH_KEY = '@gizem_blogu_last_search';

// Kaydedilen tum yazilari AsyncStorage'dan okuyup JavaScript dizisi olarak dondurur
export async function getSavedPosts() {
  try {
    // Anahtara karsilik gelen JSON metnini hafizadan ceker
    const rawValue = await AsyncStorage.getItem(SAVED_POSTS_KEY);
    // Hafizada henuz hic kayit yoksa bos dizi dondurur
    if (!rawValue) {
      return [];
    }
    // JSON metnini tekrar diziye cevirir (JSON.parse)
    const parsed = JSON.parse(rawValue);
    // Deger gecerli bir diziyse kendisini, degilse bos dizi dondurur
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    // Okuma veya ayristirma hatasi olursa uygulamanin cokmemesi icin bos dizi dondurur
    return [];
  }
}

// Belirtilen id'ye sahip bir yazinin kaydedilenler listesinde olup olmadigini kontrol eder
export async function isPostSaved(postId) {
  // Mevcut kayitli yazilari hafizadan ceker
  const savedPosts = await getSavedPosts();
  // Dizide ayni id'ye sahip en az bir kayit varsa true, yoksa false dondurur
  return savedPosts.some((item) => item.id === postId);
}

// Yaziyi kaydeder; eger yazi zaten kayitliysa kaydedilenler listesinden cikarir
export async function toggleSavedPost(post) {
  // Mevcut kayitli listeyi okur
  const savedPosts = await getSavedPosts();
  // Bu yazinin listede zaten bulunup bulunmadigina bakar
  const exists = savedPosts.some((item) => item.id === post.id);

  let updatedPosts;
  if (exists) {
    // Zaten kayitliysa filter ile bu id'ye sahip yaziyi diziden cikarir
    updatedPosts = savedPosts.filter((item) => item.id !== post.id);
  } else {
    // Kayitli degilse kayit tarihini (savedAt) de nesneye ekleyip en basa ([yeni, ...eskiler]) koyar
    // En basa ekleme sayesinde en son kaydedilen yazi her zaman listenin en ustunde gorunur
    const postWithDate = {
      ...post,
      savedAt: new Date().toLocaleString('tr-TR'),
    };
    updatedPosts = [postWithDate, ...savedPosts];
  }

  // Guncellenmis diziyi JSON metnine cevirip (JSON.stringify) kalici hafizaya yazar
  await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(updatedPosts));
  // Yeni kayit durumunu (saved) ve guncel listeyi (posts) cagirana dondurur
  return {
    saved: !exists,
    posts: updatedPosts,
  };
}

// Tek bir yaziyi id numarasina gore kaydedilenler listesinden cikarir
export async function removeSavedPost(postId) {
  // Mevcut kayitlari hafizadan alir
  const savedPosts = await getSavedPosts();
  // Silinecek id haricindeki diger kayitlari filtreleyerek tutar
  const updatedPosts = savedPosts.filter((item) => item.id !== postId);
  // Guncel diziyi tekrar hafizaya kaydeder
  await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(updatedPosts));
  return updatedPosts;
}

// Kaydedilenler listesindeki tum kayitlari tek seferde kalici olarak temizler
export async function clearAllSavedPosts() {
  // Kayit anahtarini AsyncStorage uzerinden siler
  await AsyncStorage.removeItem(SAVED_POSTS_KEY);
  return [];
}

// Kullanicinin son arama metnini kalici hafizadan okur veya kaydeder
export async function getLastSearchQuery() {
  try {
    return (await AsyncStorage.getItem(LAST_SEARCH_KEY)) || '';
  } catch (err) {
    return '';
  }
}

export async function saveLastSearchQuery(query) {
  try {
    await AsyncStorage.setItem(LAST_SEARCH_KEY, query);
  } catch (err) {
    // Yazma hatasi olursa sessizce gecilir
  }
}
