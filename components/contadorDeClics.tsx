// Importamos lo necesario de React y React Native
import React, { useState } from 'react';
import { Button, Keyboard, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';

// Definimos el componente principal
export default function Contador() {
  // useState crea una "variable de estado" llamada contador, que empieza en 0
  const [contador, setContador] = useState(0);

  // Función para aumentar el contador
  const aumentar = () => {
    setContador(contador + 1);
  };

  // Función para reiniciar el contador
  const reiniciar = () => {
    setContador(0);
  };

  // Todo lo que se renderiza (muestra en pantalla)
  return (
    // Esto permite tocar fuera para cerrar el teclado si hubiera un TextInput
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        {/* Título del componente */}
        <Text style={styles.title}>Contador de clics</Text>

        {/* Muestra el número actual */}
        <Text style={styles.numero}>{contador}</Text>

        {/* Botones para controlar el contador */}
        <View style={styles.botones}>
          <Button title="Aumentar" onPress={aumentar} />
          <Button title="Reiniciar" color="#FF5555" onPress={reiniciar} />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

// Estilos con el mismo formato del template de Expo
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // Centra verticalmente
    alignItems: 'center', // Centra horizontalmente
    backgroundColor: '#fff', // Fondo blanco (modo claro)
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10,
  },
  numero: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#007AFF', // Azul estilo Expo
    marginBottom: 20,
  },
  botones: {
    flexDirection: 'row', // Pone los botones uno al lado del otro
    gap: 10, // Espacio entre ellos (solo funciona en RN 0.71+)
  },
});
