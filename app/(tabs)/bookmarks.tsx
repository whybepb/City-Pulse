import { View, Text, FlatList, Pressable, Image, StyleSheet } from 'react-native';
import { useState, useCallback } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { getBookmarks, removeBookmark } from '@/services/storageService';
import { NewsArticle } from '@/types/news';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView } from '@/components/ui/GlassView';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function BookmarksScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [bookmarks, setBookmarks] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const loadBookmarks = async () => {
    try {
      setLoading(true);
      const savedBookmarks = await getBookmarks();
      setBookmarks(savedBookmarks);
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveBookmark = async (url: string) => {
    await removeBookmark(url);
    setBookmarks(prev => prev.filter(item => item.url !== url));
  };

  const renderBookmark = ({ item }: { item: NewsArticle }) => (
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
            <Pressable onPress={() => handleRemoveBookmark(item.url)} style={styles.bookmarkButton}>
              <Ionicons
                name="heart"
                size={24}
                color="#FF453A"
              />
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

  return (
    <LinearGradient
      colors={colorScheme === 'dark' ? ['#0a0a12', '#1a1a2e'] : ['#f0f2f5', '#e1e5ea']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? 'light'].text }]}>Bookmarks</Text>
            <Text style={[styles.headerSubtitle, { color: Colors[colorScheme ?? 'light'].icon }]}>
              {bookmarks.length} saved article{bookmarks.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        {/* Bookmarks List */}
        {loading ? (
          <View style={styles.centerContent}>
            <Ionicons name="refresh" size={40} color={Colors[colorScheme ?? 'light'].primary} />
          </View>
        ) : bookmarks.length === 0 ? (
          <View style={styles.centerContent}>
            <Text style={{ fontSize: 60, marginBottom: 16 }}>📚</Text>
            <Text style={[styles.emptyTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
              No Bookmarks Yet
            </Text>
            <Text style={[styles.emptySubtitle, { color: Colors[colorScheme ?? 'light'].icon }]}>
              Start saving your favorite articles by tapping the heart icon
            </Text>
            <Pressable
              onPress={() => router.push('/explore')}
              style={[styles.browseButton, { backgroundColor: Colors[colorScheme ?? 'light'].primary }]}
            >
              <Text style={styles.browseButtonText}>
                Browse News →
              </Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={bookmarks}
            keyExtractor={(item, index) => `${item.url}-${index}`}
            renderItem={renderBookmark}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>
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
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  listContent: {
    padding: 24,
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
    padding: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    textAlign: 'center',
    marginBottom: 24,
    fontSize: 16,
    lineHeight: 24,
  },
  browseButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  browseButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
