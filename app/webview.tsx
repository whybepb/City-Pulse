import { View, Text } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { WebView } from 'react-native-webview';
import { Pressable } from 'react-native';

export default function NewsWebView() {
  const { url, title } = useLocalSearchParams<{ url: string; title: string }>();
  const router = useRouter();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: title || 'Article',
          headerLeft: () => (
            <Pressable onPress={() => router.back()} className="mr-4">
              <Text className="text-blue-600 text-lg font-semibold">← Back</Text>
            </Pressable>
          ),
        }}
      />
      <View className="flex-1">
        {url ? (
          <WebView
            source={{ uri: url }}
            startInLoadingState
            renderLoading={() => (
              <View className="flex-1 items-center justify-center bg-gray-50">
                <Text className="text-gray-500">Loading article...</Text>
              </View>
            )}
            onError={() => (
              <View className="flex-1 items-center justify-center bg-gray-50">
                <Text className="text-2xl mb-2">❌</Text>
                <Text className="text-gray-500">Failed to load article</Text>
              </View>
            )}
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-gray-50">
            <Text className="text-2xl mb-2">⚠️</Text>
            <Text className="text-gray-500">No URL provided</Text>
          </View>
        )}
      </View>
    </>
  );
}
