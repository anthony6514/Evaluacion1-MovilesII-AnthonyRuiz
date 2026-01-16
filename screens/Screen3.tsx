import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { db } from '../firebase/Config';
import { ref, update, remove } from "firebase/database";

export default function Screen3() {
  const [id, setId] = useState('');
  const [monto, setMonto] = useState('');
  const [cat, setCat] = useState('');
  const [desc, setDesc] = useState('');

  const editar = () => {
    update(ref(db, 'razas/' + id), { monto, cat, desc });
    Alert.alert("Mensaje", "El registro se ha editado");
  };

  const eliminar = () => {
    Alert.alert("Confirmación", "Desea eliminar registros", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", onPress: () => {
          remove(ref(db, 'razas/' + id));
          Alert.alert("Eliminado", "Registro borrado con éxito");
        } 
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Ingresar id" onChangeText={setId} style={styles.input} />
      <TextInput placeholder="Monto" onChangeText={setMonto} style={styles.input} />
      <TextInput placeholder="Categoría" onChangeText={setCat} style={styles.input} />
      <TextInput placeholder="Descripción" onChangeText={setDesc} style={styles.input} />
      <Button title="Editar" onPress={editar} color="orange" />
      <View style={{height:10}}/>
      <Button title="Eliminar" onPress={eliminar} color="red" />
    </View>
  );
}
const styles = StyleSheet.create({ container: { padding: 20 }, input: { borderBottomWidth: 1, marginBottom: 15 } });