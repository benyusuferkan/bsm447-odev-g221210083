// K32 - Blog Okuyucu (DummyJSON Posts API) sabitleri ve yardimci fonksiyonlari

export const API_BASE_URL = 'https://dummyjson.com/posts';
export const DEFAULT_TAG = 'mystery';

// Belirtilen etikete gore blog yazilarini getiren API adresini olusturur
export function getPostsByTagUrl(tag = DEFAULT_TAG) {
  return `${API_BASE_URL}/tag/${encodeURIComponent(tag)}`;
}

// Metindeki toplam kelime sayisini hesaplar
export function countWords(text) {
  if (!text || typeof text !== 'string') {
    return 0;
  }
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Kelime sayisindan tahmini okuma suresini hesaplar (dakikada 200 kelime)
export function calculateReadingTime(text) {
  const wordCount = countWords(text);
  return Math.max(1, Math.ceil(wordCount / 200));
}
