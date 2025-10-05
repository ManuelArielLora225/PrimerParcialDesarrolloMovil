import { View } from 'react-native';
import Contador from '../../components/contadorDeClics';

export default function ContadorScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Contador />
    </View>
  );
}
