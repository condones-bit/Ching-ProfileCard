import React, { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import { styles } from "./styles";

const API_KEY = "75c7795b44fd6972f05a161382db7591";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    Keyboard.dismiss();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message || "City not found.");
        setWeather(null);
        return;
      }

      setWeather({
        name: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        wind: data.wind.speed,
        description: data.weather[0].description,
      });
    } catch (err) {
      setError("Failed to fetch weather data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1C2E" />

      <View style={styles.card}>
        <Text style={styles.headerTitle}>Weather Forecast</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter city..."
            placeholderTextColor="#8F9BB3"
            value={city}
            onChangeText={setCity}
            onSubmitEditing={fetchWeather}
          />
          <TouchableOpacity style={styles.searchButton} onPress={fetchWeather}>
            <Text style={styles.buttonText}>Search</Text>
          </TouchableOpacity>
        </View>

        {loading && <ActivityIndicator size="large" color="#4C6EF5" style={{ marginVertical: 20 }} />}

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {weather && (
          <View style={styles.weatherDetails}>
            <Text style={styles.locationText}>
              {weather.name}, {weather.country}
            </Text>
            <Text style={styles.tempText}>{weather.temp}°C</Text>
            <Text style={styles.descText}>{weather.description}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Feels Like</Text>
                <Text style={styles.statValue}>{weather.feelsLike}°C</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Humidity</Text>
                <Text style={styles.statValue}>{weather.humidity}%</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Wind</Text>
                <Text style={styles.statValue}>{weather.wind} m/s</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}