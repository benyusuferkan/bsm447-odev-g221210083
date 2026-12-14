# Gizem Blogu — BSM447 Dönem Ödevi

React Native ve Expo kullanılarak geliştirilen **Blog Okuyucu** mobil uygulaması.

## Öğrenci ve Ödev Bilgileri

- **Öğrenci No:** G221210083
- **Konu ve Varyant:** K32 · Blog Okuyucu — d) `"mystery"` etiketli yazılar (`https://dummyjson.com/posts/tag/mystery`)
- **Konuya Özel Beklenti:**
  - Detay ekranında etiketler (`tags`) çip olarak gösterilir; bir çipe dokunulduğunda `posts/tag/{etiket}` isteğiyle o etiketin yazıları listelenir.
  - Yazının kelime sayısından tahmini okuma süresi hesaplanır (dakikada 200 kelime).
- **Ek Kural:** 7 · Karanlık / aydınlık tema (Anahtarla tema değişir; seçim kalıcı olarak saklanır ve uygulama aynı temayla açılır).
- **Kalıcı Veri Yöntemi:** `AsyncStorage` (`@react-native-async-storage/async-storage`)

## Ekranlar

1. **Liste Ekranı:** API'den çekilen blog yazılarını `FlatList` ile listeler ve büyük/küçük harfe duyarsız arama (`TextInput`) sunar.
2. **Detay Ekranı:** Seçilen yazının tam metnini, okuma süresini, beğenmeme sayısını, etiket çiplerini ve Kaydet / Kaydedilenlerden çıkar düğmesini gösterir.
3. **Kaydedilenler Ekranı:** Kaydedilen yazıları uygulama kapatılıp açıldığında korunacak biçimde listeler.

## Ekran Görüntüleri

> Uygulama ekranları tamamlandığında 3 ekran görüntüsü buraya eklenecektir.

## İndirme ve Tanıtım Bağlantıları

- **APK Bağlantısı:** _EAS Build ile üretildikten sonra eklenecektir._
- **Ekran Kaydı (Video):** _Uygulama tamamlandığında eklenecektir._

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```

## Android APK Üretimi (EAS Build)

```bash
eas build -p android --profile preview
```

