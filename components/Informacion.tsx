import React from 'react';
import { Text, TouchableOpacity, Alert, StyleSheet, View } from 'react-native';

export default function Informacion(props: any) {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => Alert.alert("Descripción", props.datos.desc || "Sin descripción")}
    >
      <Text style={styles.texto}>Monto: ${props.datos.monto}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: { padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 8, elevation: 3 },
  texto: { fontSize: 18, fontWeight: '500' }
});