import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { Input, Button } from "react-native-elements";
import axios from "axios";

export default function CadastroContatoTela({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [numero, setNumero] = useState("");

  const handleSalvar = async () => {
    if (!nome || !email || !numero) {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/contatos", {
        nome,
        email,
        numero,
      });

      Alert.alert("Sucesso", "Contato cadastrado com sucesso!");
      navigation.navigate("Lista Contato");
    } catch (error) {
      console.error("Erro ao cadastrar contato:", error);
      Alert.alert("Erro", "Não foi possível cadastrar o contato.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Contato</Text>

      <Input placeholder="Nome" value={nome} onChangeText={setNome} />
      <Input placeholder="E-mail" value={email} onChangeText={setEmail} />
      <Input placeholder="Número" value={numero} onChangeText={setNumero} />

      <Button title="Salvar" onPress={handleSalvar} />
      <Text></Text>
      <Button
        title="Voltar"
        onPress={() => navigation.navigate("Lista Contato")}
        buttonStyle={{ backgroundColor: "#ff2424" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  title: { fontSize: 24, marginBottom: 20, fontWeight: "bold" },
});
