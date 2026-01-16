import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { db } from '../firebase/Config';
import { ref, set } from "firebase/database";

export default function Screen1() {
  const [id, setId] = useState('');
  const [monto, setMonto] = useState('');
  const [cat, setCat] = useState('');
  const [desc, setDesc] = useState('');

  const guardar = () => {
    if(!id || !monto){ Alert.alert("Error", "Llene los campos"); return; }
    set(ref(db, 'razas/' + id), { id, monto, cat, desc });
    Alert.alert("Éxito", "El registro se agregó");
    setId(''); setMonto(''); setCat(''); setDesc('');
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Ingresar id" onChangeText={setId} value={id} style={styles.input}/>
      <TextInput placeholder="Ingresar monto" onChangeText={setMonto} value={monto} style={styles.input} keyboardType="numeric"/>
      <TextInput placeholder="Categoría" onChangeText={setCat} value={cat} style={styles.input}/>
      <TextInput placeholder="Descripción" onChangeText={setDesc} value={desc} style={styles.input}/>
      <Button title="Registrar" onPress={guardar} color="#4CAF50" />
    </View>
  );
}
const styles = StyleSheet.create({ 
  container: { padding: 30, flex: 1, justifyContent: 'center' },
  input: { borderBottomWidth: 1, marginBottom: 20, fontSize: 18 }
});