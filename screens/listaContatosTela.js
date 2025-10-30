import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Alert } from "react-native";
import { ListItem, Button } from "react-native-elements";
import axios from "axios";

export default function ListaContatosTela({ navigation }) {
  const [contatos, setContatos] = useState([]);

  const carregarContatos = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/contatos");
      setContatos(response.data);
    } catch (error) {
      console.error("Erro ao buscar contatos:", error);
      Alert.alert("Erro", "Não foi possível carregar os contatos.");
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", carregarContatos);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text> </Text>
     
      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
        
          <ListItem
            bottomDivider
            onPress={() => navigation.navigate("Alterar/Excluir Contato", { contato: item })}
          >
            <ListItem.Content>
              <ListItem.Title>{item.nome}</ListItem.Title>
              <ListItem.Subtitle>{item.email}</ListItem.Subtitle>
              <ListItem.Subtitle>{item.numero}</ListItem.Subtitle>
            </ListItem.Content>
          </ListItem>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#e0e0e0",
  },
  title: {
    fontSize: 24,
    marginVertical: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});
