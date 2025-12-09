import AsyncStorage from '@react-native-async-storage/async-storage';
import { NewsArticle } from '@/types/news';

const SELECTED_CITY_KEY = '@city_pulse_selected_city';
const BOOKMARKS_KEY = '@city_pulse_bookmarks';

export const saveSelectedCity = async (cityId: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(SELECTED_CITY_KEY, cityId);
  } catch (error) {
    console.error('Error saving selected city:', error);
  }
};

export const getSelectedCity = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(SELECTED_CITY_KEY);
  } catch (error) {
    console.error('Error getting selected city:', error);
    return null;
  }
};

export const saveBookmark = async (article: NewsArticle): Promise<void> => {
  try {
    const bookmarks = await getBookmarks();
    const updatedBookmarks = [...bookmarks, { ...article, bookmarkedAt: new Date().toISOString() }];
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updatedBookmarks));
  } catch (error) {
    console.error('Error saving bookmark:', error);
  }
};

export const removeBookmark = async (articleUrl: string): Promise<void> => {
  try {
    const bookmarks = await getBookmarks();
    const updatedBookmarks = bookmarks.filter((item) => item.url !== articleUrl);
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updatedBookmarks));
  } catch (error) {
    console.error('Error removing bookmark:', error);
  }
};

export const getBookmarks = async (): Promise<NewsArticle[]> => {
  try {
    const bookmarksJson = await AsyncStorage.getItem(BOOKMARKS_KEY);
    return bookmarksJson ? JSON.parse(bookmarksJson) : [];
  } catch (error) {
    console.error('Error getting bookmarks:', error);
    return [];
  }
};

export const isBookmarked = async (articleUrl: string): Promise<boolean> => {
  try {
    const bookmarks = await getBookmarks();
    return bookmarks.some((item) => item.url === articleUrl);
  } catch (error) {
    console.error('Error checking bookmark:', error);
    return false;
  }
};
