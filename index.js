// Expo uygulamasinin baslangic (giris) dosyasi
import { registerRootComponent } from 'expo';

// Ana uygulama bilesenini (App.js) iceri aktarir
import App from './App';

// Uygulamanin kok bilesenini hem Expo Go hem de APK derlemesi icin sisteme kaydeder
registerRootComponent(App);
