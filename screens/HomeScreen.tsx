import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function HomeScreen({navigation}: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>RESTAURANTE XYZ</Text>
      
      <Button
          title="CAMAREROS"
          color="#0d44faff"
          onPress={() => navigation.navigate("Login")}
        />
        <Button
          title="MENÚ"
          color="#06d617ff"
          onPress={() => navigation.navigate("Menu")}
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
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  fixToText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})