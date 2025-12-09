import axios from 'axios';
import { NEWS_API_KEY, NEWS_API_BASE_URL, CITIES } from '@/constants/api';
import { NewsResponse } from '@/types/news';

const newsAPI = axios.create({
  baseURL: NEWS_API_BASE_URL,
  params: {
    apiKey: NEWS_API_KEY,
  },
});

export const getTopHeadlines = async (
  country: string = 'us',
  category?: string,
  page: number = 1
): Promise<NewsResponse> => {
  try {
    console.log('API Request:', { country, category, page, apiKey: NEWS_API_KEY.substring(0, 10) + '...' });
    const response = await newsAPI.get('/top-headlines', {
      params: {
        country,
        category,
        page,
        pageSize: 20,
      },
    });
    console.log('API Response status:', response.status);
    console.log('API Response data:', response.data);

    if (response.data.totalResults === 0 || !response.data.articles || response.data.articles.length === 0) {
      console.log('No headlines found, falling back to search...');
      const cityInfo = CITIES.find(c => c.country === country);
      if (cityInfo) {
        let query = cityInfo.name;
        if (category && category !== 'general') {
          query += ` ${category}`;
        }
        return await searchNews(query, page);
      }
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('API Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });
    } else {
      console.error('Error fetching top headlines:', error);
    }
    throw error;
  }
};

export const searchNews = async (
  query: string,
  page: number = 1,
  sortBy: 'relevancy' | 'popularity' | 'publishedAt' = 'publishedAt'
): Promise<NewsResponse> => {
  try {
    const response = await newsAPI.get('/everything', {
      params: {
        q: query,
        page,
        pageSize: 20,
        sortBy,
        language: 'en',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching news:', error);
    throw error;
  }
};

export const getNewsByCategory = async (
  country: string,
  category: string,
  page: number = 1
): Promise<NewsResponse> => {
  return getTopHeadlines(country, category, page);
};
