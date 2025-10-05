import { useState } from 'react';
import { Button, FlatList, Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';

export default function RecordatorioTareas() {
  // Guardamos la tarea que estamos escribiendo
  const [tarea, setTarea] = useState('');

  // Guardamos la lista de tareas
  const [listaTareas, setListaTareas] = useState([]);

  // Función para agregar una tarea a la lista
  const agregarTarea = () => {
    if (tarea.trim() !== '') { // Verificamos que no esté vacía
      setListaTareas([...listaTareas, tarea]); // Agregamos la nueva tarea
      setTarea(''); // Limpiamos el input después de agregar
    }
  };

  return (
    // Permite cerrar el teclado al tocar fuera del TextInput
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Recordatorio de Tareas</Text>

        {/* Input para escribir la tarea */}
        <TextInput
          style={styles.input}
          placeholder="Escribe tu tarea"
          value={tarea}
          onChangeText={setTarea} // Actualizamos el estado al escribir
        />

        {/* Botón para agregar tarea */}
        <Button title="Agregar Tarea" onPress={agregarTarea} />

        {/* Lista de tareas */}
        <FlatList
          style={styles.lista}
          data={listaTareas} // Datos que vamos a mostrar
          keyExtractor={(item, index) => index.toString()} // Clave única para cada tarea
          renderItem={({ item, index }) => (
            <Text style={styles.tarea}>{index + 1}. {item}</Text>
          )}
        />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
    marginTop: 50,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  lista: {
    marginTop: 20,
  },
  tarea: {
    fontSize: 18,
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});
