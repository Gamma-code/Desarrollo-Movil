import React from "react";
import { SafeAreaView, View, TextInput, Button, Text, FlatList, StyleSheet } from "react-native";

export default function App() {
  // Lista de ejemplo (solo visual, estática)
  const tareas = [
    { id: "1", titulo: "Tarea 1" },
    { id: "2", titulo: "Tarea 2" },
    { id: "3", titulo: "Tarea 3" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Input + Botón */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Escribe una tarea..."
        />
        <Button title="Añadir" onPress={() => {}} />
      </View>

      {/* Lista de tareas */}
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskText}>{item.titulo}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginRight: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  taskItem: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  taskText: {
    fontSize: 16,
  },
});
