import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';

export default function SplashScreen() {
  const { width, height } = useWindowDimensions();
  const logoSize = Math.min(width, height) * 0.35;

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/logo.png')}
        resizeMode="contain"
        style={{ width: logoSize, height: logoSize }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});