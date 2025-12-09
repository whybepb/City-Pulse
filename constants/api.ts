export const NEWS_API_KEY = process.env.EXPO_PUBLIC_NEWS_API_KEY || '';
export const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

export const CITIES = [
  { id: 'us', name: 'United States', country: 'us', emoji: '🇺🇸' },
  { id: 'gb', name: 'United Kingdom', country: 'gb', emoji: '🇬🇧' },
  { id: 'ca', name: 'Canada', country: 'ca', emoji: '🇨🇦' },
  { id: 'au', name: 'Australia', country: 'au', emoji: '🇦🇺' },
  { id: 'in', name: 'India', country: 'in', emoji: '🇮🇳' },
  { id: 'de', name: 'Germany', country: 'de', emoji: '🇩🇪' },
  { id: 'fr', name: 'France', country: 'fr', emoji: '🇫🇷' },
  { id: 'jp', name: 'Japan', country: 'jp', emoji: '🇯🇵' },
  { id: 'br', name: 'Brazil', country: 'br', emoji: '🇧🇷' },
  { id: 'mx', name: 'Mexico', country: 'mx', emoji: '🇲🇽' },
];

export const CATEGORIES = [
  { id: 'general', name: 'General', icon: '📰' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'technology', name: 'Technology', icon: '💻' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'health', name: 'Health', icon: '🏥' },
];
