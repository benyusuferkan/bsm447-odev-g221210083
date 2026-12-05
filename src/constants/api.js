// K32 - Blog Okuyucu (DummyJSON Posts API) sabitleri ve yardimci fonksiyonlari

export const API_BASE_URL = 'https://dummyjson.com/posts';
export const DEFAULT_TAG = 'mystery';

// Belirtilen etikete gore blog yazilarini getiren API adresini olusturur
export function getPostsByTagUrl(tag = DEFAULT_TAG) {
  return `${API_BASE_URL}/tag/${encodeURIComponent(tag)}`;
}

// Kelime sayisindan tahmini okuma suresini hesaplar (dakikada 200 kelime)
export function calculateReadingTime(text) {
  if (!text || typeof text !== 'string') {
    return 1;
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
