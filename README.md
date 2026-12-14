# Gizem Blogu — BSM447 Dönem Ödevi

React Native ve Expo kullanılarak geliştirilen **Blog Okuyucu** mobil uygulaması.

## Öğrenci ve Ödev Bilgileri

- **Öğrenci No:** G221210083
- **Konu ve Varyant:** K32 · Blog Okuyucu — d) `"mystery"` etiketli yazılar (`https://dummyjson.com/posts/tag/mystery`)
- **Konuya Özel Beklenti:**
  - Detay ekranında etiketler (`tags`) çip olarak gösterilir; bir çipe dokunulduğunda `posts/tag/{etiket}` isteğiyle o etiketin yazıları listelenir.
  - Yazının kelime sayısından tahmini okuma süresi hesaplanır (dakikada 200 kelime).
- **Ek Kural:** 7 · Karanlık / aydınlık tema (Üst başlıktaki anahtarla tema değişir; seçim kalıcı olarak saklanır ve uygulama kapatılıp açıldığında aynı temayla açılır).
- **Kalıcı Veri Yöntemi:** `AsyncStorage` (`@react-native-async-storage/async-storage`)

## İndirme ve Tanıtım Bağlantıları

- **APK Bağlantısı (GitHub Kalıcı İndirme):** [gizem-blogu-g221210083.apk](https://github.com/benyusuferkan/bsm447-odev-g221210083/releases/download/v1.0.0/gizem-blogu-g221210083.apk)
- **APK Bağlantısı (Expo EAS Build):** [EAS Android APK İndir](https://expo.dev/artifacts/eas/sanro7bSOORRTTh7AZdq7F81Mk9kaIFUzhVPqTLtx9s.apk) · [EAS Derleme Sayfası ve QR Kod](https://expo.dev/accounts/way_nat/projects/bsm447-odev-g221210083/builds/89ff54ca-b0d2-4f4e-b8da-391e10c30d10)
- **Ekran Kaydı (30 sn Tanıtım Videosu - MP4):** [gizem-blogu-ekran-kaydi.mp4](https://github.com/benyusuferkan/bsm447-odev-g221210083/releases/download/v1.0.0/gizem-blogu-ekran-kaydi.mp4) · [GitHub Sürüm Sayfası (v1.0.0)](https://github.com/benyusuferkan/bsm447-odev-g221210083/releases/tag/v1.0.0)

## Ekran Görüntüleri

| 1. Liste Ekranı (Karanlık Tema) | 2. Detay Ekranı | 3. Kaydedilenler Ekranı |
| :---: | :---: | :---: |
| ![Liste Ekranı](./assets/screenshots/1-liste-karanlik.png) | ![Detay Ekranı](./assets/screenshots/2-detay.png) | ![Kaydedilenler Ekranı](./assets/screenshots/3-kaydedilenler.png) |

## Ekranlar ve Özellikler

1. **Liste Ekranı (`ListScreen`):** API'den çekilen blog yazılarını `FlatList` (`keyExtractor`) ile listeler, aşağı çekerek yenileme (`onRefresh`) ve büyük/küçük harfe duyarsız anlık arama (`TextInput`) sunar.
2. **Detay Ekranı (`DetailScreen`):** Seçilen kaydı `route.params` ile alır; yazının tam metnini (`body`), kelime sayısından hesaplanan okuma süresini, beğenmeme/beğeni/görüntülenme istatistiklerini, tıklanabilir etiket çiplerini (`tags`) ve **Kaydet / Kaydedilenlerden çıkar** düğmesini gösterir.
3. **Kaydedilenler Ekranı (`SavedScreen`):** Kaydedilen yazıları `AsyncStorage` üzerinde uygulama kapatılıp açıldığında korunacak biçimde saklar ve listeler.

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```

## Android APK Üretimi (EAS Build)

```bash
eas build -p android --profile preview
```
