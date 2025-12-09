# City Pulse - News App

A beautiful React Native news application built with Expo, NativeWind (Tailwind CSS), and NewsAPI.

## Features

### 🏙️ **5 Main Screens**

1. **City Selector Screen** (`/` - index.tsx)
   - Beautiful city selection interface with country flags
   - Persists selected city using AsyncStorage
   - Gradient background design

2. **News Feed Screen** (`/explore` - explore.tsx)
   - Real-time news from NewsAPI
   - Category filtering (General, Business, Technology, Entertainment, Sports, Science, Health)
   - Pull-to-refresh functionality
   - Bookmark articles with heart icon
   - Beautiful card-based UI with images

3. **News WebView Screen** (`/webview`)
   - Full article reader using WebView
   - Custom back navigation
   - Loading states

4. **Bookmarks Screen** (`/bookmarks`)
   - View all saved articles
   - Remove bookmarks functionality
   - Empty state with call-to-action
   - Persisted using AsyncStorage

5. **Emergency Alerts Screen** (`/alerts`)
   - Mock emergency alerts system
   - Filter by severity (Critical, High, Medium, Low)
   - Color-coded alerts
   - Category and location information

## Tech Stack

- **Framework**: Expo (React Native)
- **Styling**: NativeWind (Tailwind CSS)
- **Navigation**: Expo Router
- **API**: NewsAPI
- **Storage**: AsyncStorage
- **HTTP Client**: Axios
- **WebView**: react-native-webview

## Project Structure

```
city-pulse/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigation
│   │   ├── index.tsx             # City Selector
│   │   ├── explore.tsx           # News Feed
│   │   ├── bookmarks.tsx         # Bookmarks
│   │   └── alerts.tsx            # Emergency Alerts
│   ├── webview.tsx               # Article WebView
│   └── _layout.tsx               # Root layout
├── constants/
│   └── api.ts                    # API keys & constants
├── types/
│   └── news.ts                   # TypeScript types
├── services/
│   ├── newsService.ts            # NewsAPI integration
│   └── storageService.ts         # AsyncStorage helpers
└── global.css                    # Tailwind directives
```

## API Integration

### NewsAPI Endpoints Used

1. **Top Headlines** (`/v2/top-headlines`)
   - Parameters: country, category, page, pageSize
   - Used in: News Feed Screen

2. **Everything** (`/v2/everything`)
   - Parameters: q, page, pageSize, sortBy, language
   - Used in: Search functionality (ready for implementation)

### API Key

```typescript
export const NEWS_API_KEY = "5c582fc299b840f199f5a2f2409150b9";
```

## Data Models

### NewsArticle

```typescript
interface NewsArticle {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}
```

### City

```typescript
interface City {
  id: string;
  name: string;
  country: string;
  emoji: string;
}
```

### EmergencyAlert

```typescript
interface EmergencyAlert {
  id: string;
  title: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  timestamp: string;
  city: string;
  category: string;
}
```

## Supported Countries

🇺🇸 United States, 🇬🇧 United Kingdom, 🇨🇦 Canada, 🇦🇺 Australia, 🇮🇳 India, 🇩🇪 Germany, 🇫🇷 France, 🇯🇵 Japan, 🇧🇷 Brazil, 🇲🇽 Mexico

## News Categories

- 📰 General
- 💼 Business
- 💻 Technology
- 🎬 Entertainment
- ⚽ Sports
- 🔬 Science
- 🏥 Health

## Installation & Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npx expo start
   ```

3. **Run on your device**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app

## Key Features Implementation

### Local Storage

- Selected city preference
- Bookmarked articles
- Persists across app restarts

### UI/UX

- NativeWind/Tailwind CSS for styling
- Responsive design
- Beautiful gradients and shadows
- Loading states
- Empty states
- Pull-to-refresh
- Smooth navigation

### Future Enhancements

- Real emergency alerts API integration
- Search functionality
- Push notifications
- Share articles
- Dark mode toggle
- Offline support
- More news sources

## License

MIT

## Author

Built with ❤️ using Expo, NativeWind, and NewsAPI
