import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Image,
  ActivityIndicator,
} from 'react-native';

const API_URL = 'https://api.genderize.io/?name=';
const azul = require('../src/Images/aveAzul.jpg');
const rosa = require('../src/Images/flamencosRosas.jpg');

export default function genero() {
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
      
      if (!result.gender) throw new Error('Nombre no encontrado en la base de datos');
      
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
        <View >
          <Text >{error}</Text>
        </View>
      );
    }

    if (data?.gender) {
      return (
        <Image
          source={data.gender === 'male' ? azul : rosa}
          style={styles.image}
          resizeMode="contain"
        />
      );
    }

    return (
      <View>
        <Text>
          Ingresa un nombre para predecir el género
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predecir el genero</Text>
      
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
  view: {       
      paddingTop: 25
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center'
  }, 
  title:{
    textAlign: "center",
    fontFamily: "Times New Roman",
      fontSize: 25,
      paddingBottom: 10,
      paddingTop: 25,
  },
  text: {
      fontFamily: "Times New Roman",
      fontSize: 25,
      paddingBottom: 10
  },
  textButton: {
      fontFamily: "Times New Roman",
      fontSize: 25,
      textAlign:"center",
      paddingBottom: 10
  },
  textInput:{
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
  }
})