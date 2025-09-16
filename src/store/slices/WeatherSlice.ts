import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { WeatherService } from "../../Services/WeatherService";



export interface WeatherState {
  temperature: number | null;
  minimum: number | null;
  maximum: number | null;
  humidity: number | null;
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;
}

const initialState: WeatherState = {
  temperature: null,
  minimum: null,
  maximum: null,
  humidity: null,
  loading: false,
  error: null,
  lastUpdated: null,
};

export const fetchWeatherByCoords = createAsyncThunk(
  'weather/fetchByCoords',
  async ({ lat, lon }: { lat: number; lon: number }) => {
    console.log('Fetching weather for coords:', lat, lon);
    const data = await WeatherService.getWeather({latitude: lat, longitude: lon});
    return data;
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCoords.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherByCoords.fulfilled, (state, action) => {
        state.loading = false;
        state.temperature = action.payload.temp;
        state.minimum = action.payload.temp_min;
        state.maximum = action.payload.temp_max;
        state.humidity = action.payload.humidity;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchWeatherByCoords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch weather';
      });
  },
});

export default weatherSlice.reducer;

