import axios from 'axios';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
    temp: number;
    condition: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    city: string;
}

// Fallback mock data in case API key is missing or fails
const getMockWeather = (city: string): WeatherData => ({
    temp: 24,
    condition: 'Partly Cloudy',
    icon: '02d',
    humidity: 65,
    windSpeed: 12,
    city: city || 'Unknown City',
});

export const getWeather = async (city: string): Promise<WeatherData> => {
    if (!API_KEY) {
        console.warn('Weather API Key missing, using mock data');
        return getMockWeather(city);
    }

    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: city,
                units: 'metric',
                appid: API_KEY,
            },
        });

        const data = response.data;
        return {
            temp: Math.round(data.main.temp),
            condition: data.weather[0].main,
            icon: data.weather[0].icon,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            city: data.name,
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        return getMockWeather(city);
    }
};
