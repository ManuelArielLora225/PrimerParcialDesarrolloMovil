import React, { useState } from 'react';
import { Button, Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';

export default function CalculadoraPropina() {
  const [montoCuenta, setMontoCuenta] = useState('');
  const [porcentajePropina, setPorcentajePropina] = useState('');
  const [propina, setPropina] = useState(0);

  const calcularPropina = () => {
    const monto = parseFloat(montoCuenta);
    const porcentaje = parseFloat(porcentajePropina);

    if (!isNaN(monto) && !isNaN(porcentaje)) {
      const resultado = (monto * porcentaje) / 100;
      setPropina(resultado);
    } else {
      setPropina(0);
    }
  };

  return (
    // Envolvemos toda la vista para detectar toque fuera
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Calculadora de Propina</Text>

        <TextInput
          style={styles.input}
          placeholder="Monto de la cuenta"
          keyboardType="numeric"
          value={montoCuenta}
          onChangeText={setMontoCuenta}
        />

        <TextInput
          style={styles.input}
          placeholder="Porcentaje de propina"
          keyboardType="numeric"
          value={porcentajePropina}
          onChangeText={setPorcentajePropina}
        />

        <Button title="Calcular Propina" onPress={calcularPropina} />

        <Text style={styles.resultado}>Propina: ${propina.toFixed(2)}</Text>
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
