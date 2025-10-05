import React, { useState } from 'react';
import { Button, Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';

export default function ConversorMonedas() {
  // Guardamos la cantidad en dólares
  const [dolares, setDolares] = useState('');

  // Guardamos la cantidad convertida a pesos dominicanos
  const [pesos, setPesos] = useState(0);

  // Tasa de conversión (1 USD = 63 DOP por ejemplo)
  const tasaConversion = 63;

  // Función para convertir dólares a pesos
  const convertirMoneda = () => {
    const cantidad = parseFloat(dolares);

    if (!isNaN(cantidad)) {
      const resultado = cantidad * tasaConversion;
      setPesos(resultado); // Guardamos el resultado en el estado
    } else {
      setPesos(0); // Si hay error, mostramos 0
    }
  };

  return (
    // Esto permite tocar fuera del TextInput para cerrar el teclado
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Conversor de Monedas</Text>

        {/* Input para escribir la cantidad en dólares */}
        <TextInput
          style={styles.input}
          placeholder="Cantidad en USD"
          keyboardType="numeric"
          value={dolares}
          onChangeText={setDolares} // Actualizamos el estado al escribir
        />

        {/* Botón para convertir */}
        <Button title="Convertir a DOP" onPress={convertirMoneda} />

        {/* Mostramos el resultado */}
        <Text style={styles.resultado}>Pesos Dominicanos: ${pesos.toFixed(2)}</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '80%',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  resultado: {
    fontSize: 20,
    marginTop: 20,
  },
});
