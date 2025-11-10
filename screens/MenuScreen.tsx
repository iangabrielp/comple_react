import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Tarejta from '../components/Tarejta'

export default function MenuScreen() {

  const [data, setdata] = useState("")

  useEffect(() => {
   async function cargar(){
      const resp = await fetch('https://jritsqmet.github.io/web-api/menu2.json');
      const json = await resp.json();
      setdata(json.platillos);
    }
    cargar();

   
  
    
  }, []);
  


  return (
    <View style={styles.container}>
      <Text  style={styles.title}>MenuScreen</Text>
      <FlatList
        data={data}
        renderItem={({item}) => 
        <Tarejta informacion={item}/>}
        
      />
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',
    marginVertical: 8,
  },
  container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0,
      },
})