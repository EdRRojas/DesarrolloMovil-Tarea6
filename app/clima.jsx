import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

const WEATHER_API_BASE = 'https://api.weather.gov/points/';
const FIXED_COORDINATES = '41.723745, -87.539957';

export default function clima() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const pointsResponse = await fetch(`${WEATHER_API_BASE}${FIXED_COORDINATES}`, {
        headers: {
          'User-Agent': 'ToolBoxApp 20220847@itla.edu.do',
          'Accept': 'application/geo+json'
        }
      });
      
      if (!pointsResponse.ok) {
        throw new Error(`Error en la respuesta de la API: ${pointsResponse.status}`);
      }
      
      const pointsData = await pointsResponse.json();
      
      const forecastUrl = pointsData.properties?.forecast;
      
      if (!forecastUrl) {
        throw new Error('No se pudo obtener la URL del pronóstico');
      }

      const forecastResponse = await fetch(forecastUrl, {
        headers: {
          'User-Agent': 'ToolBoxApp (tuemail@ejemplo.com)',
          'Accept': 'application/geo+json'
        }
      });
      
      if (!forecastResponse.ok) {
        throw new Error(`Error al obtener el pronóstico: ${forecastResponse.status}`);
      }
      
      const forecastData = await forecastResponse.json();
      
      const currentPeriod = forecastData.properties?.periods?.[0];
      
      if (!currentPeriod) {
        throw new Error('No se pudo obtener el pronóstico actual');
      }
      
      setData(currentPeriod);
      
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator size="large" color="#0000ff" />;
    }

    if (error) {
      return (
        <View>
          <Text style={styles.text}>{error}</Text>
        </View>
      );
    }

    if (data) {
      return (
        <View style={styles.weatherContainer}>
          <Text style={styles.weatherTitle}>Pronóstico para Hoy</Text>
          <Text style={styles.weatherText}>
            {data.name}
          </Text>
          <Text style={styles.weatherTemp}>
            Temperatura: {data.temperature}°{data.temperatureUnit}
          </Text>
          <Text style={styles.weatherDescription}>
            {data.shortForecast}
          </Text>
          <Text style={styles.weatherDetails}>
            Viento: {data.windDirection} a {data.windSpeed}
          </Text>
          <Text style={styles.weatherDetails}>
            Humedad: {data.relativeHumidity?.value || 'N/A'}%
          </Text>
          <Text style={styles.weatherDetails}>
            Probabilidad de lluvia: {data.probabilityOfPrecipitation?.value || '0'}%
          </Text>
          <Text style={styles.coordinates}>
            Coordenadas: {FIXED_COORDINATES}
          </Text>
          <Text style={[styles.weatherDetails, {paddingTop: 15}]}>
            Se utilizo la api "https://api.weather.gov/" por lo que tuve que utilizar coordenadas de USA, sorry :(
          </Text>
        </View>
      );
    }

    return (
      <View>
        <Text style={styles.text}>
          No se pudo cargar la información del clima
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pronóstico del Clima</Text>
      
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {       
    paddingTop: 25
  },
  title: {
    textAlign: "center",
    fontFamily: "Times New Roman",
    fontSize: 25,
    paddingBottom: 10,
    paddingTop: 25,
  },
  text: {
    textAlign: "center",
    fontFamily: "Times New Roman",
    fontSize: 20,
    paddingBottom: 10,
    paddingTop: 30,
  },
  weatherContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 20,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9'
  },
  weatherTitle: {
    fontFamily: "Times New Roman",
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center'
  },
  weatherText: {
    fontFamily: "Times New Roman",
    fontSize: 18,
    marginBottom: 8,
    textAlign: 'center'
  },
  weatherTemp: {
    fontFamily: "Times New Roman",
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center'
  },
  weatherDescription: {
    fontFamily: "Times New Roman",
    fontSize: 18,
    marginBottom: 8,
    textAlign: 'center',
    fontStyle: 'italic'
  },
  weatherDetails: {
    fontFamily: "Times New Roman",
    fontSize: 16,
    marginBottom: 5,
    textAlign: 'center',
    color: '#555'
  },
  coordinates: {
    fontFamily: "Times New Roman",
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
    color: '#777',
    fontStyle: 'italic'
  }
});