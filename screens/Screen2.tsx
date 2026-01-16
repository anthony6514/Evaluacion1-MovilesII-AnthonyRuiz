import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Alert } from 'react-native';
import { db } from '../firebase/Config';
import { ref, onValue, get, child } from "firebase/database";
import Informacion from '../components/Informacion';

export default function Screen2() {
  const [idSearch, setIdSearch] = useState('');
  const [lista, setLista] = useState<any[]>([]);

  useEffect(() => {
    const starCountRef = ref(db, 'razas/');
    onValue(starCountRef, (snapshot) => {
      const data = snapshot.val();
      const arrayData = data ? Object.values(data) : [];
      setLista(arrayData);
    });
  }, []);

  const buscarPorId = () => {
    const dbRef = ref(db);
    get(child(dbRef, `razas/${idSearch}`)).then((snapshot) => {
      if (snapshot.exists()) {
        Alert.alert("Registro Encontrado", `Monto: $${snapshot.val().monto}\nCat: ${snapshot.val().cat}`);
      } else {
        Alert.alert("Aviso", "No se encontró el ID");
      }
    });
  };

  return (
    <View style={{ padding: 20, flex: 1 }}>
      <TextInput placeholder="Ingresar id" onChangeText={setIdSearch} style={{borderWidth:1, padding:10, marginBottom:10}}/>
      <Button title="Leer" onPress={buscarPorId} />
      <View style={{ height: 20 }} />
      <FlatList 
        data={lista}
        renderItem={({ item }) => <Informacion datos={item} />}
      />
    </View>
  );
}