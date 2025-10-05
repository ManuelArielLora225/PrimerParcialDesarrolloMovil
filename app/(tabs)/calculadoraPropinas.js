import { View } from 'react-native';
import CalculadoraPropina from '../../components/CalculadoraPropina';

export default function ContadorScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <CalculadoraPropina />
    </View>
  );
}