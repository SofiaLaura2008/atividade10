// App.js
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from '@expo/vector-icons';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert } from "react-native";

import alterarExcluirContatoTela from "./screens/alterarExcluirContatoTela";
import cadastroContatoTela from "./screens/cadastroContatoTela";
import cadastroTela from "./screens/cadastroTela";
import listaContatosTela from "./screens/listaContatosTela";
import loginTela from "./screens/loginTela";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Cadastro" component={cadastroTela} options={{ headerShown: false }}/>
        <Stack.Screen name="Login" component={loginTela} options={{ headerShown: false }}/>
        <Stack.Screen name="Alterar/Excluir Contato" component={alterarExcluirContatoTela} options={{ headerShown: false }}/>
        <Stack.Screen name="Cadastro Contato" component={cadastroContatoTela} options={{ headerShown: false }}/>
        <Stack.Screen name="Lista Contato" component={listaContatosTela} options={({ navigation }) => ({
            headerTitle: "Lista de Contatos",
            headerTitleAlign: "center",
            headerRight: () => (
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#007AFF",
                  marginRight: 16,
                }}
                onPress={() => navigation.navigate("Cadastro Contato")}
              >
                +
              </Text>
            ),
          })}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}