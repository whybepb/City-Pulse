import { View, Text, FlatList, Pressable, Image, ActivityIndicator, RefreshControl, ScrollView, TextInput, StyleSheet, Modal, Share } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { getTopHeadlines, searchNews } from '@/services/newsService';
import { getWeather, WeatherData } from '@/services/weatherService';
import { getSelectedCity, saveBookmark, removeBookmark, isBookmarked } from '@/services/storageService';
import { NewsArticle } from '@/types/news';
import { CATEGORIES, CITIES } from '@/constants/api';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView } from '@/components/ui/GlassView';
import { WeatherWidget } from '@/components/WeatherWidget';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

export default function NewsFeedScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const { theme, setTheme } = useTheme();
  const [showSettings, setShowSettings] = useState(false);
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [selectedCityId, setSelectedCityId] = useState('us');
  const [bookmarkedUrls, setBookmarkedUrls] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadInitialData();
    }, [])
  );

  useEffect(() => {
    if (selectedCityId) {
      loadNews();
      loadWeather();
    }
  }, [selectedCategory, selectedCityId]);

  const loadInitialData = async () => {
    try {
      const city = await getSelectedCity();
      setSelectedCityId(city || 'us');
      await loadBookmarks();
      // Weather loading is handled by useEffect when selectedCityId changes
    } catch (error) {
      console.error('Error loading initial data:', error);
      setSelectedCityId('us');
    }
  };

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTopHeadlines(selectedCityId, selectedCategory);
      setArticles(response.articles || []);
    } catch (error) {
      console.error('Error loading news:', error);
      setError('Failed to load news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadWeather = async () => {
    const city = CITIES.find(c => c.id === selectedCityId);
    if (city) {
      const data = await getWeather(city.name);
      setWeather(data);
    }
  };

  const loadBookmarks = async () => {
    const bookmarks = await import('@/services/storageService').then(s => s.getBookmarks());
    setBookmarkedUrls((await bookmarks).map(b => b.url));
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([loadNews(), loadWeather()]);
    setRefreshing(false);
  };

  const toggleBookmark = async (article: NewsArticle) => {
    const isAlreadyBookmarked = await isBookmarked(article.url);
    if (isAlreadyBookmarked) {
      await removeBookmark(article.url);
      setBookmarkedUrls(prev => prev.filter(url => url !== article.url));
    } else {
      await saveBookmark(article);
      setBookmarkedUrls(prev => [...prev, article.url]);
    }
  };

  const handleShare = async (article: NewsArticle) => {
    try {
      await Share.share({
        message: `${article.title}\n\nRead more: ${article.url}`,
        title: article.title,
      });
    } catch (error) {
      console.error('Error sharing article:', error);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadNews();
      setIsSearching(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setIsSearching(true);
      const response = await searchNews(searchQuery);
      setArticles(response.articles);
    } catch (error) {
      console.error('Error searching news:', error);
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
    loadNews();
  };

  const renderArticle = ({ item }: { item: NewsArticle }) => (
    <Pressable
      onPress={() => router.push({ pathname: '/webview', params: { url: item.url, title: item.title } })}
      style={{ marginBottom: 16 }}>
      <GlassView
        intensity={20}
        style={[styles.articleCard, { borderColor: Colors[colorScheme ?? 'light'].border, borderWidth: 1 }]}
      >
        {item.urlToImage && (
          <Image
            source={{ uri: item.urlToImage }}
            style={styles.articleImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.articleContent}>
          <View style={styles.articleHeader}>
            <Text style={[styles.articleTitle, { color: Colors[colorScheme ?? 'light'].text }]} numberOfLines={3}>
              {item.title}
            </Text>
            <Pressable onPress={() => toggleBookmark(item)} style={styles.bookmarkButton}>
              <Ionicons
                name={bookmarkedUrls.includes(item.url) ? 'heart' : 'heart-outline'}
                size={24}
                color={bookmarkedUrls.includes(item.url) ? '#FF453A' : Colors[colorScheme ?? 'light'].icon}
              />
            </Pressable>
            <Pressable onPress={() => handleShare(item)} style={styles.shareButton}>
              <Ionicons name="share-outline" size={24} color={Colors[colorScheme ?? 'light'].icon} />
            </Pressable>
          </View>

          <View style={styles.articleFooter}>
            <Text style={[styles.sourceName, { color: Colors[colorScheme ?? 'light'].primary }]}>
              {item.source.name}
            </Text>
            <Text style={[styles.date, { color: Colors[colorScheme ?? 'light'].icon }]}>
              {new Date(item.publishedAt).toLocaleDateString()}
            </Text>
          </View>
        </View>
      </GlassView>
    </Pressable>
  );

  const selectedCity = CITIES.find(c => c.id === selectedCityId);

  return (
    <LinearGradient
      colors={colorScheme === 'dark' ? ['#0a0a12', '#1a1a2e'] : ['#f0f2f5', '#e1e5ea']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? 'light'].text }]}>News Feed</Text>
              <Text style={[styles.headerSubtitle, { color: Colors[colorScheme ?? 'light'].icon }]}>
                {selectedCity?.emoji} {selectedCity?.name}
              </Text>
            </View>
            <Pressable onPress={() => setShowSettings(true)} style={styles.settingsButton}>
              <GlassView intensity={30} style={styles.settingsIcon}>
                <Ionicons name="settings-sharp" size={24} color={Colors[colorScheme ?? 'light'].text} />
              </GlassView>
            </Pressable>
          </View>

          {/* Weather Widget */}
          {!isSearching && <WeatherWidget weather={weather} loading={loading && !weather} />}

          {/* Search Bar */}
          <GlassView intensity={30} style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors[colorScheme ?? 'light'].icon} style={{ marginRight: 8 }} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              placeholder="Search news..."
              placeholderTextColor={Colors[colorScheme ?? 'light'].icon}
              style={[styles.searchInput, { color: Colors[colorScheme ?? 'light'].text }]}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={isSearching ? clearSearch : handleSearch}>
                <Ionicons name={isSearching ? "close-circle" : "arrow-forward-circle"} size={24} color={Colors[colorScheme ?? 'light'].primary} />
              </Pressable>
            )}
          </GlassView>

          {/* Category Tabs */}
          {!isSearching && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll} contentContainerStyle={{ paddingRight: 24 }}>
              {CATEGORIES.map((category) => (
                <Pressable
                  key={category.id}
                  onPress={() => setSelectedCategory(category.id)}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category.id && { backgroundColor: Colors[colorScheme ?? 'light'].primary },
                    selectedCategory !== category.id && { backgroundColor: 'rgba(150,150,150,0.2)' }
                  ]}
                >
                  <Text style={[
                    styles.categoryText,
                    selectedCategory === category.id ? { color: '#fff' } : { color: Colors[colorScheme ?? 'light'].text }
                  ]}>
                    {category.icon} {category.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Content */}
        {error ? (
          <View style={styles.centerContent}>
            <Ionicons name="warning" size={48} color={Colors[colorScheme ?? 'light'].icon} />
            <Text style={[styles.errorText, { color: Colors[colorScheme ?? 'light'].text }]}>{error}</Text>
            <Pressable onPress={loadNews} style={[styles.retryButton, { backgroundColor: Colors[colorScheme ?? 'light'].primary }]}>
              <Text style={styles.retryText}>Retry</Text>
            </Pressable>
          </View>
        ) : loading ? (
          <View style={styles.centerContent}>
            <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].primary} />
          </View>
        ) : (
          <FlatList
            data={articles}
            keyExtractor={(item, index) => `${item.url}-${index}`}
            renderItem={renderArticle}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors[colorScheme ?? 'light'].primary} />
            }
            ListEmptyComponent={
              <View style={styles.centerContent}>
                <Text style={{ fontSize: 40, marginBottom: 10 }}>📰</Text>
                <Text style={{ color: Colors[colorScheme ?? 'light'].icon }}>No articles found</Text>
              </View>
            }
          />
        )}

      </SafeAreaView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showSettings}
        onRequestClose={() => setShowSettings(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6">
            <Text className="text-xl font-bold mb-4 text-center">Appearance</Text>
            {['light', 'dark', 'system'].map((t) => (
              <Pressable
                key={t}
                onPress={() => {
                  setTheme(t as any);
                  setShowSettings(false);
                }}
                className={`p-4 rounded-xl mb-2 ${theme === t ? 'bg-blue-100' : 'bg-gray-50'
                  }`}
              >
                <Text className={`text-center font-semibold ${theme === t ? 'text-blue-600' : 'text-gray-800'
                  }`}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </Pressable>
            ))}
            <Pressable
              onPress={() => setShowSettings(false)}
              className="mt-4 p-4"
            >
              <Text className="text-center text-gray-500">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  settingsButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  settingsIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 16,

  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  categoriesScroll: {
    flexGrow: 0,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryText: {
    fontWeight: '600',
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
    paddingBottom: 100,
  },
  articleCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  articleImage: {
    width: '100%',
    height: 200,
  },
  articleContent: {
    padding: 16,
  },
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  articleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
    lineHeight: 24,
  },
  bookmarkButton: {
    padding: 4,
  },
  shareButton: {
    padding: 4,
    marginLeft: 8,
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  sourceName: {
    fontSize: 14,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
    fontSize: 16,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  retryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
