import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ActivityIndicator,
  Linking,
} from 'react-native';

const API_URL = 'https://adamix.net/proxy.php?country=';

export default function Universidades() {
  const [data, setData] = useState(null);
  const [pais, setPais] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (country) => {
    if (!country.trim()) {
      setError('Por favor ingresa un país válido');
      return;
    }

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const url = API_URL + encodeURIComponent(country.toLowerCase());
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Error en la respuesta de la API: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (Array.isArray(result) && result.length > 0) {
        setData(result);
      } else {
        throw new Error('No se encontraron universidades para este país');
      }
      
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = () => {
    fetchData(pais);
  };

  const handleOpenWebsite = (url) => {
    Linking.openURL(url).catch(err => {
      console.error('Error al abrir el enlace:', err);
      setError('No se pudo abrir el enlace: ' + url);
    });
  };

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

    if (data && data.length > 0) {
      return (
        <View>
          <Text style={styles.text}>Universidades encontradas: {data.length}</Text>
          {data.map((universidad, index) => (
            <View key={index} style={styles.universityItem}>
              <Text style={styles.universityName}>
                {universidad.name}
              </Text>
              <Text style={styles.universityDomain}>
                Dominio: {universidad.domains?.[0]}
              </Text>
              <Text style={styles.universityCountry}>
                País: {universidad.country}
              </Text>
              {universidad.web_pages?.[0] && (
                <Pressable 
                  onPress={() => handleOpenWebsite(universidad.web_pages[0])}
                >
                  <Text style={styles.websiteLink}>
                    Visitar sitio web
                  </Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      );
    }

    return (
      <View>
        <Text style={styles.text}>
          Ingresa un país en inglés para buscar universidades
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Universidades</Text>
      
      <TextInput 
        style={styles.textInput}
        onChangeText={setPais}
        value={pais}
        placeholder="Ej: dominican republic"
        placeholderTextColor="#999"
        onSubmitEditing={handleSearch} 
      />

      <Pressable 
        style={styles.button}
        onPress={handleSearch}
        disabled={loading}
      >
        <Text style={styles.textButton}>
          {loading ? 'Buscando...' : 'Buscar Universidades'}
        </Text>
      </Pressable>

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
  textButton: {
    fontFamily: "Times New Roman",
    fontSize: 25,
    textAlign: "center",
    paddingBottom: 10
  },
  textInput: {
    fontFamily: "Times New Roman",
    fontSize: 25,
    borderWidth: 2,
    backgroundColor: "#ebebe0ff",
    textAlign: "center",
    marginBottom: 20
  },
  button: {
    backgroundColor: "#ff0000",
    paddingTop: 15,
    paddingBottom: 15,
    borderRadius: 10,
    marginBottom: 30,
    margin: 5,
  },
  text: {
    textAlign: "center",
    fontFamily: "Times New Roman",
    fontSize: 20,
    paddingBottom: 10,
    paddingTop: 30,
  },
  universityItem: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9'
  },
  universityName: {
    fontFamily: "Times New Roman",
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  universityDomain: {
    fontFamily: "Times New Roman",
    fontSize: 16,
    marginBottom: 5,
    color: '#555'
  },
  universityCountry: {
    fontFamily: "Times New Roman",
    fontSize: 14,
    marginBottom: 5,
    color: '#777',
    fontStyle: 'italic'
  },
  websiteLink: {
    fontFamily: "Times New Roman",
    fontSize: 16,
    color: 'blue',
    textDecorationLine: 'underline'
  }
});