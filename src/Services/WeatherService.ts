
import Cache from "../Cache";
import apiClient from "./Client";

export interface WeatherRequest {
   latitude: number;
    longitude: number;
}

interface WeatherResponse {
  temp: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
}

export interface WeatherResponseMain {
  main: WeatherResponse;
}


export const WeatherService = {
    getWeather: async (data: WeatherRequest): Promise<WeatherResponse> => {
      try {
      const cachedData = await Cache.readData<WeatherResponse>("Weather");
      if (cachedData) {
        console.log(`Cache hit for weather data.`);
        return cachedData;
      }
    } catch (error) {
      console.error('Error reading from cache:', error);
    }
        console.log('Calling Weather API with:', data);
        const response = await apiClient.get<WeatherResponseMain>(`/weather?lat=${data.latitude}&lon=${data.longitude}&appid=8a350346ce6a218d4d51da1a11f8b3ad`);
        console.log('Weather API Response:', response.data.main.humidity);
        try {
            await Cache.saveData<WeatherResponse>("Weather", response.data.main);
            console.log(`Saved weather data to cache.`);
        } catch (error) {
            console.error('Error saving to cache:', error);
        }
        return response.data.main;
    }
};