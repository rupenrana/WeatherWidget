import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_INVALIDATE_MS = 900000;

const Cache = {

async saveData<T>(key: string, value: T): Promise<void> {
    const payload = {
      data: value,
      timestamp: Date.now(),
    };
    const json = JSON.stringify(payload);
    console.log(`Saving data to cache with key: ${key}`);
    await AsyncStorage.setItem(key, json);
},

readData: async <T>(key: string): Promise<T | null> => {
    const json = await AsyncStorage.getItem(key);
    if (!json) return null;

    try {
      const payload = JSON.parse(json) as { data: T; timestamp: number };
      const now = Date.now();

      if (now - payload.timestamp > CACHE_INVALIDATE_MS) {
       console.log(`Cache expired for key: ${key}`);
        await AsyncStorage.removeItem(key);
        return null;
      }
      console.log(`Cache hit for key: ${key}`);
      return payload.data;
    } catch (error) {
      console.error('Error parsing cache:', error);
      return null;
    }
},

async clearAllRecords(): Promise<void> {
    try {
        await AsyncStorage.clear();
        console.log('All cache records cleared.');
    } catch (error) {
        console.error('Error clearing cache:', error);
    }
}
};

export default Cache;