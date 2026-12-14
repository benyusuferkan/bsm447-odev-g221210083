// K32 - Blog Okuyucu (DummyJSON Posts API) sabitleri ve metin yardimci fonksiyonlari

// Tum blog isteklerinin yapildigi ana DummyJSON API kok adresi
export const API_BASE_URL = 'https://dummyjson.com/posts';

// Varyant d kapsaminda acilista listelenecek varsayilan etiket parametresi
// (Farkli bir etiket istendiginde 'history', 'love', 'fiction', 'crime' gibi degistirilebilir)
export const DEFAULT_TAG = 'mystery';

// Secilen etikete gore API istek adresini (or. https://dummyjson.com/posts/tag/mystery) uretir
export function getPostsByTagUrl(tag = DEFAULT_TAG) {
  // encodeURIComponent, etiket icinde ozel karakter varsa URL yapisinin bozulmasini engeller
  return `${API_BASE_URL}/tag/${encodeURIComponent(tag)}`;
}

// Verilen yazi metnindeki toplam kelime sayisini bosluklara gore bolerek hesaplar
export function countWords(text) {
  // Metin bos veya gecersiz bir tipteyse 0 kelime dondurur
  if (!text || typeof text !== 'string') {
    return 0;
  }
  // Bas/sondaki bosluklari siler (trim), ardindan bir veya daha fazla bosluga gore (\s+) kelimeleri ayirir
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Kelime sayisindan tahmini okuma suresini dakika cinsinden hesaplar (dakikada 200 kelime kurali)
export function calculateReadingTime(text) {
  // Yazidaki toplam kelime sayisini alir
  const wordCount = countWords(text);
  // 200'e bolup yukari yuvarlar (Math.ceil); cok kisa yazilarda en az 1 dk gostermek icin Math.max kullanilir
  return Math.max(1, Math.ceil(wordCount / 200));
}
