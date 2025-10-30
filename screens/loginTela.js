import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { Avatar, Input, Button } from "react-native-elements";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function LoginTela({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Atenção", "Preencha o e-mail e a senha.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), senha);
      navigation.navigate("Lista Contato");
    } catch (error) {
      Alert.alert("Erro ao fazer login", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Avatar
        size="large"
        rounded
        source={{
          uri: "https://robohash.org/b4faa298dd94fea676ea797a194cb6e4?set=set4",
        }}
      />

      <Input
        placeholder="EMAIL"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Input
        placeholder="SENHA"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Button title="Login" onPress={handleLogin} />
      <Text></Text>
      <Button
        title="Cadastre-se"
        onPress={() => navigation.navigate("Cadastro")}
        buttonStyle={{ backgroundColor: "#ff2424" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0e0e0",
  },
});
