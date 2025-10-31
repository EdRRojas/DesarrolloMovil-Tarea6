import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ActivityIndicator,
} from 'react-native';

const API_URL = 'https://api.agify.io/?name=';

export default function Edad() {
  const [data, setData] = useState(null);
  const [nombre, setNombre] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (name) => {
    if (!name.trim()) {
      setError('Por favor ingresa un nombre válido');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL + encodeURIComponent(name));
      
      if (!response.ok) throw new Error('Error en la respuesta de la API');
      
      const result = await response.json();
      
      if (!result.age) throw new Error('No se pudo determinar la edad para este nombre');
      
      setData(result);
    } catch (error) {
      setError(error.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePredict = () => {
    fetchData(nombre);
  };

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator size="large" color="#0000ff" />;
    }

    if (error) {
      return (
        <View>
          <Text>{error}</Text>
        </View>
      );
    }

    if (data?.age) {
      return (
        <View>
          <Text style={styles.text}>Edad estimada: {data.age} años</Text>
        </View>
      );
    }

    return (
      <View>
        <Text style={styles.text}>
          Ingresa un nombre para predecir la edad
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predecir la edad</Text>
      
      <TextInput style={styles.textInput}
        onChangeText={setNombre}
        value={nombre}
        placeholder="Ingresa un nombre"
        placeholderTextColor="#999"
        onSubmitEditing={handlePredict} 
      />

      <Pressable style={styles.button}
        onPress={handlePredict}
        disabled={loading}
      >
        <Text style={styles.textButton}>
          {loading ? 'Buscando...' : 'Predecir'}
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
  }
});