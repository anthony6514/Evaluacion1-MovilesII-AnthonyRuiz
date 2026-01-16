import React from 'react';
import { View, Text, Button, StyleSheet, ImageBackground } from 'react-native';

export default function ScreenBienvenida({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ANTHONY RUIZ</Text>
      <Button title="Ingresar" onPress={() => navigation.navigate('Main')} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' },
  title: { fontSize: 35, fontWeight: 'bold', color: '#333', marginBottom: 20 }
});