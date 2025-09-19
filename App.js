import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";

export default function App() {
  const [cidade, setCidade] = useState("");
  const [dadosTempo, setDadosTempo] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const API_KEY = "a7829401dddd8cc219837e8e3240588a";
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";

  // Buscar dados do tempo
  const buscarTempo = async () => {
    if (!cidade.trim()) {
      setErro("Digite o nome de uma cidade");
      return;
    }

    setCarregando(true);
    setErro("");
    setDadosTempo(null);

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: cidade,
          appid: API_KEY,
          units: "metric", // Para temperatura em Celsius
          lang: "pt_br" // Para textos em português
        }
      });

      setDadosTempo(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setErro("Cidade não encontrada");
      } else if (error.response && error.response.status === 401) {
        setErro("Chave API inválida");
      } else {
        setErro("Erro ao buscar dados. Verifique sua conexão.");
      }
      console.error("ERROR:", error.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Previsão do Tempo</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome da cidade"
        value={cidade}
        onChangeText={setCidade}
      />

      <Button title="Buscar" onPress={buscarTempo} />

      {carregando && (
        <View style={styles.carregando}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Buscando dados...</Text>
        </View>
      )}

      {erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : dadosTempo ? (
        <View style={styles.resultado}>
          <Text style={styles.cidade}>{dadosTempo.name}</Text>
          <Text style={styles.temperatura}>
            {Math.round(dadosTempo.main.temp)}°C
          </Text>
          <Text>Umidade: {dadosTempo.main.humidity}%</Text>
          <Text>
            {dadosTempo.weather[0].description}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    marginTop: 40,
    alignItems: "center"
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    marginBottom: 20 
  },
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 10, 
    marginBottom: 15, 
    borderRadius: 5,
    width: "100%",
    maxWidth: 300
  },
  carregando: {
    marginTop: 20,
    alignItems: "center"
  },
  erro: {
    color: "red",
    marginTop: 20,
    fontSize: 16
  },
  resultado: {
    marginTop: 20,
    alignItems: "center",
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    backgroundColor: "#f9f9f9"
  },
  cidade: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },
  temperatura: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10
  }
});