import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Platform, PermissionsAndroid } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import { StyleSheet } from "react-native";
import { NavigationProp } from "@react-navigation/native";
import Geolocation from "@react-native-community/geolocation";
import { fetchWeatherByCoords } from "../store/slices/WeatherSlice";
import ShimmerPlaceholder from "react-native-shimmer-placeholder";
import LinearGradient from "react-native-linear-gradient";


interface WeatherDashboardProps {
    navigation: NavigationProp<any>;
}

const WeatherDashboard = ({ navigation }: WeatherDashboardProps) => {
  const dispatch: AppDispatch = useDispatch<AppDispatch>();
  const { temperature, minimum, maximum, humidity, loading, error } = useSelector((state: RootState) => state.weather);
console.log('WeatherDashboard mounted');
useEffect(() => {
    console.log('Fetching location...');
const requestPermissionAndFetch = async () => {
    console.log('Requesting location permission...');
if (Platform.OS === 'android') {
const granted = await PermissionsAndroid.request(
PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
);
if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
console.warn('Location permission denied');
return;
}
}

Geolocation.getCurrentPosition(
(position) => {
const { latitude, longitude } = position.coords;
console.log('Location obtained:', latitude, longitude);
dispatch(fetchWeatherByCoords({ lat: latitude, lon: longitude }));
},
(error) => {
console.error('Error getting location', error);
},
{ enableHighAccuracy: false, timeout: 40000, maximumAge: 10000 }
);
}
console.log('Location permission granted or iOS platform');
requestPermissionAndFetch();
}, [dispatch]);

    return (
        <View style={styles.container}>
          {/* Header text */}
          <Text style={styles.header}>Weather</Text>

      <CardView description="Temperature" temperature={temperature} loading={loading} />
      <CardView description="Humidity" temperature={humidity} loading={loading} />
      <CardView description="Max. Temp" temperature={maximum} loading={loading} />
    </View>
  );
};

const CardView = ({ description, temperature, loading }: { description: string; temperature: number | null; loading: boolean }) => (
    <View style={styles.card}>
        <ShimmerPlaceholder
            visible={!loading}
            style={styles.shimmerDescription}
        >
            <Text style={styles.descriptionLabel}>{description}</Text>
        </ShimmerPlaceholder>
        <ShimmerPlaceholder
            visible={!loading}
            style={styles.shimmerDescription2}
        >
        <Text style={styles.tempLabel}>
            {temperature !== null && temperature !== undefined ? `${temperature}` : '--'}
        </Text>
        </ShimmerPlaceholder>
    </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  shimmerDescription: {
    borderRadius: 8,
    height: 24,
    width: '40%',
  },
   shimmerDescription2: {
    borderRadius: 8,
    height: 100,
    width: '40%',
  },
  card: {
    width: '90%',
    height: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  descriptionLabel: {
    fontSize: 16,
    color: '#333',
  },
  tempLabel: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007BFF',
  },
});


export default WeatherDashboard;
