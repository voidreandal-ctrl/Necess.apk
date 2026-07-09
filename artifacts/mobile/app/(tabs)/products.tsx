import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProductsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <Text style={[styles.title, { color: colors.onSurface }]}>Produits</Text>
      <Text style={[styles.sub, { color: colors.onSurfaceVariant }]}>
        Votre bibliothèque de produits
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { fontFamily: 'GeistSans-SemiBold', fontSize: 22 },
  sub:   { fontFamily: 'GeistSans-Regular',  fontSize: 14, textAlign: 'center', paddingHorizontal: 32 },
});
