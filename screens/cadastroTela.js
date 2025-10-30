import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Input, Button, Avatar } from "react-native-elements";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function CadastroTela({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = async () => {
    if (!email || !senha ) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, senha);
      alert("Usuário cadastrado com sucesso!");
      navigation.navigate("Login");
    } catch (error) {
      alert("Erro ao cadastrar: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Cadastro de Usuário</Text>

      <Input
        placeholder="EMAIL"
        placeholderTextColor="#333"
        inputStyle={styles.inputText}
        value={email}
        onChangeText={setEmail}
        leftIcon={{ type: "font-awesome", name: "envelope", color: "#007AFF" }}
      />

      <Input
        placeholder="SENHA"
        placeholderTextColor="#333"
        inputStyle={styles.inputText}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        leftIcon={{ type: "font-awesome", name: "lock", color: "#007AFF" }}
      />

      <Button
        title="Salvar"
        onPress={handleCadastro}
        buttonStyle={styles.saveButton}
        containerStyle={{ width: "90%", marginTop: 10 }}
      />

      <Button
        title="Voltar ao Login"
        onPress={() => navigation.navigate("Login")}
        buttonStyle={styles.backButton}
        containerStyle={{ width: "90%", marginTop: 10 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0e0e0",
    paddingVertical: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  inputText: {
    color: "#000",
  },
  saveButton: {
    backgroundColor: "#007AFF",
    borderRadius: 8,
  },
  backButton: {
    backgroundColor: "#ff2424",
    borderRadius: 8,
  },
});
