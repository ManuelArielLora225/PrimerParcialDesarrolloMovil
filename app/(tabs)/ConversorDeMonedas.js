import { View } from 'react-native';
import ConversorDeMonedas from '../../components/ConversorMonedas';

export default function ContadorScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ConversorDeMonedas />
    </View>
  );
}
