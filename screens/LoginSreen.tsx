import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase/Config';

export default function LoginSreen({navigation}:any) {

const [email, setemail] = useState("")
const [contrasenia, setcontrasenia] = useState("")



function login(){
signInWithEmailAndPassword(auth, email, contrasenia)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    // ...

    navigation.navigate("Tabs")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    Alert.alert('Usuario no encontrado')
  });

}

  return (
    <View>
      <Text>LoginSreen</Text>

      <TextInput
          style={styles.input}
          onChangeText={(texto)=> setemail(texto)}
          placeholder="E-mail"
        />
        <TextInput
          style={styles.input}
          onChangeText={(texto) => setcontrasenia(texto)}
          placeholder="Contraseña"
        />
        <View style={styles.fixToText}>
        <Button
            title="Ingresar"
            onPress={() => login()}
          />
          </View>
    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  fixToText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
})