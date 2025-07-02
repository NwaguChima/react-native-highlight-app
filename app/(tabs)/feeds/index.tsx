import { styles } from '@/styles/auth.styles';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function FeedsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit app</Text>

      <Link href={'/profile'}>Visit profile screen</Link>
    </View>
  );
}
