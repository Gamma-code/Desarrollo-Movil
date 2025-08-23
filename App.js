import React, {useState} from "react";
import { SafeAreaView, View, TextInput, Button, Text, FlatList, StyleSheet } from "react-native";

export default function App() {
  
  const [tareas, setTareas] = useState([]); 
  const [texto, setTexto] = useState("");   


  //Parte funcional de mi codigo para añadir mis tareas
  const añadirTarea = () => {
    if (texto.trim() === "") return; 
    setTareas([...tareas, { id: Date.now().toString(), titulo: texto }]);
    setTexto(""); // limpio mi input
  };


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput style={styles.textInput} placeholder="Escribe una tarea..." value={texto} onChangeText={setTexto}/>
        <Button title="Añadir" onPress={añadirTarea} />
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
    paddingTop: 35,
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
