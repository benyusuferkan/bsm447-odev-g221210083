// React Context ve state/yasam dongusu kancalarini iceri aktarir
import React, { createContext, useContext, useEffect, useState } from 'react';
// Tema seciminin uygulama kapatilip acildiginda hatirlanmasi icin AsyncStorage kullanilir
import AsyncStorage from '@react-native-async-storage/async-storage';

// Secilen temanin ('dark' veya 'light') cihaz hafizasinda saklanacagi anahtar
const THEME_STORAGE_KEY = '@gizem_blogu_theme_mode';

// Aydinlik (Light) tema icin kullanilan renk paleti
export const lightColors = {
  background: '#f5f6fa', // Sayfa genel arka plan rengi
  surface: '#ffffff', // Kartlar, arama kutusu ve barlarin yuzey rengi
  surfaceAlt: '#f8f9fc', // Istatistik kutulari ve ikincil satir arka plani
  text: '#1e272e', // Ana baslik yazi rengi
  textBody: '#2f3640', // Makale icerik metni rengi
  textSecondary: '#485460', // Yardimci bilgi ve aciklama yazi rengi
  textMuted: '#808e9b', // Soluk ipucu (placeholder) ve ikon rengi
  primary: '#3c40c6', // Ana vurgu rengi (butonlar, aktif sekme ve etiketler)
  primarySoft: '#eef0ff', // Etiket ciplerinin yumusak arka plan rengi
  primaryBorder: '#d6daff', // Etiket ciplerinin kenarlik rengi
  border: '#dfe4ea', // Kart ve girdi kutusu kenarlik rengi
  divider: '#eceff4', // Ince yatay ayrac cizgisi rengi
  danger: '#eb3b5a', // Hata ve silme/cikarma vurgu rengi
  dangerSoft: '#ffeef1', // Hizli cikarma dugmesinin yumusak arka plani
};

// Karanlik (Dark) tema icin kullanilan renk paleti
export const darkColors = {
  background: '#12151c', // Koyu sayfa genel arka plan rengi
  surface: '#1c212c', // Koyu kart ve bar yuzey rengi
  surfaceAlt: '#242b38', // Koyu ikincil satir/kutu arka plani
  text: '#f1f3f8', // Acik ana baslik yazi rengi
  textBody: '#d5dbe6', // Okunakli makale govde metni rengi
  textSecondary: '#a6b0c3', // Yardimci metin rengi
  textMuted: '#7d889c', // Soluk metin ve ikon rengi
  primary: '#7c83ff', // Karanlik zeminde parlayan vurgu rengi
  primarySoft: '#252a4a', // Koyu mod etiket cipi arka plani
  primaryBorder: '#384070', // Koyu mod etiket cipi kenarligi
  border: '#2d3546', // Koyu mod kart kenarligi
  divider: '#2a3140', // Koyu mod ince ayrac cizgisi rengi
  danger: '#ff5e7a', // Koyu mod silme/cikarma vurgu rengi
  dangerSoft: '#3a2029', // Koyu mod silme dugmesi arka plani
};

// Varsayilan degerlerle Tema Context nesnesini olusturur
const ThemeContext = createContext({
  isDark: false,
  colors: lightColors,
  toggleTheme: () => {},
});

// Ek Kural 7: Karanlik / aydinlik tema durumunu tutar ve AsyncStorage ile kalici yapar
export function ThemeProvider({ children }) {
  // isDark: true ise karanlik tema, false ise aydinlik tema aktiftir
  const [isDark, setIsDark] = useState(false);
  // isLoaded: uygulama acilirken hafizadaki kayitli tema okunana kadar beklemeyi saglar
  const [isLoaded, setIsLoaded] = useState(false);

  // Uygulama ilk acildiginda bir kez calisir ve kaydedilmis tema tercihini okur
  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((savedTheme) => {
        // Eger kullanici daha once karanlik temayi secmisse isDark true yapilir
        if (savedTheme === 'dark') {
          setIsDark(true);
        }
      })
      .finally(() => {
        // Okuma islemi tamamlandiginda ekranin cizilmesine izin verilir
        setIsLoaded(true);
      });
  }, []);

  // Ust bardaki Switch anahtarina dokunuldugunda temayi degistirir ve hafizaya kaydeder
  const toggleTheme = async (nextValue) => {
    // Switch'ten boolean deger gelirse onu kullanir, gelmezse mevcut durumun tersini alir
    const targetDark = typeof nextValue === 'boolean' ? nextValue : !isDark;
    // Ekrani aninda yeni temaya gecirir
    setIsDark(targetDark);
    try {
      // Secimi 'dark' veya 'light' olarak kalici hafizaya yazar
      await AsyncStorage.setItem(
        THEME_STORAGE_KEY,
        targetDark ? 'dark' : 'light'
      );
    } catch (err) {
      // Hafiza yazma hatasi olsa bile uygulama calismaya devam eder
    }
  };

  // Kayitli tema okunana kadar yanlis tema parlamasi olmamasi icin bos doner
  if (!isLoaded) {
    return null;
  }

  // Aktif moda gore kullanilacak renk tablosunu secer
  const colors = isDark ? darkColors : lightColors;

  return (
    // Tum alt ekranlara isDark, colors ve toggleTheme degerlerini acar
    <ThemeContext.Provider value={{ isDark, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Ekranlarin tema verisine tek satirda ulasmasini saglayan ozel kanca (custom hook)
export function useTheme() {
  return useContext(ThemeContext);
}
