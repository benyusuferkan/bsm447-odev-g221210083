import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_POSTS_KEY = '@gizem_blogu_saved_posts';

// Kaydedilen tum yazilari AsyncStorage'dan okur
export async function getSavedPosts() {
  try {
    const rawValue = await AsyncStorage.getItem(SAVED_POSTS_KEY);
    if (!rawValue) {
      return [];
    }
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

// Belirtilen id'ye sahip yazinin kayitli olup olmadigini kontrol eder
export async function isPostSaved(postId) {
  const savedPosts = await getSavedPosts();
  return savedPosts.some((item) => item.id === postId);
}

// Yaziyi kaydeder; zaten kayitliysa kaydedilenlerden cikarir
export async function toggleSavedPost(post) {
  const savedPosts = await getSavedPosts();
  const exists = savedPosts.some((item) => item.id === post.id);

  let updatedPosts;
  if (exists) {
    updatedPosts = savedPosts.filter((item) => item.id !== post.id);
  } else {
    updatedPosts = [post, ...savedPosts];
  }

  await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(updatedPosts));
  return {
    saved: !exists,
    posts: updatedPosts,
  };
}

// Belirtilen yaziyi kaydedilenler listesinden cikarir
export async function removeSavedPost(postId) {
  const savedPosts = await getSavedPosts();
  const updatedPosts = savedPosts.filter((item) => item.id !== postId);
  await AsyncStorage.setItem(SAVED_POSTS_KEY, JSON.stringify(updatedPosts));
  return updatedPosts;
}
