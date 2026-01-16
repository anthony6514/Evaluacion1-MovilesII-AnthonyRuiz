import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, Image, StyleSheet } from 'react-native';

export default function Screen4() {
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(json => setPersonajes(json.results));
  }, []);

  return (
    <FlatList 
      data={personajes}
      keyExtractor={(item: any) => item.id.toString()}
      renderItem={({ item }: any) => (
        <View style={styles.row}>
          <Image source={{ uri: item.image }} style={styles.img} />
          <View>
            <Text style={{fontWeight:'bold'}}>{item.name}</Text>
            <Text>{item.species}</Text>
          </View>
        </View>
      )}
    />
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: 10, borderBottomWidth: 1, alignItems: 'center' },
  img: { width: 60, height: 60, borderRadius: 30, marginRight: 15 }
});