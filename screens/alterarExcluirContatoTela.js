import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { Input, Button } from "react-native-elements";
import axios from "axios";

export default function EditarContatoTela({ route, navigation }) {
  const contato = route?.params?.contato || {};

  const [nome, setNome] = useState(contato.nome || "");
  const [email, setEmail] = useState(contato.email || "");
  const [numero, setNumero] = useState(contato.numero || "");

  const handleSalvar = async () => {
    if (!nome || !email || !numero) {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    try {
      await axios.put(`http://localhost:3000/api/contatos/${contato.id}`, {
        nome,
        email,
        numero,
      });
      Alert.alert("Sucesso", "Contato atualizado!");
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao atualizar contato:", error);
      Alert.alert("Erro", "Não foi possível atualizar o contato.");
    }
  };

  const handleExcluir = async () => {
    Alert.alert("Excluir Contato", "Tem certeza?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await axios.delete(`http://localhost:3000/api/contatos/${contato.id}`);
            Alert.alert("Sucesso", "Contato excluído!");
            navigation.goBack();
          } catch (error) {
            console.error("Erro ao excluir contato:", error);
            Alert.alert("Erro", "Não foi possível excluir o contato.");
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Contato</Text>

      <Input placeholder="Nome" value={nome} onChangeText={setNome} />
      <Input placeholder="Email" value={email} onChangeText={setEmail} />
      <Input placeholder="Número" value={numero} onChangeText={setNumero} />

      <Button title="Salvar Alterações" onPress={handleSalvar} />
      <Text></Text>
      <Button title="Excluir Contato" buttonStyle={{ backgroundColor: "#ff2424" }} onPress={handleExcluir} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  title: { fontSize: 24, marginBottom: 20, fontWeight: "bold", textAlign: "center" },
});
