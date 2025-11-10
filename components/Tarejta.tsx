import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Tarejta(props: any) {
    return (

        <TouchableOpacity style={styles.button} >
            <Text>{props.informacion.nombre}</Text>
            <Text>USD:{props.informacion.precio.real}</Text>
            
            <Image
                style={styles.tinyLogo}
                source={{uri:props.informacion.imagen}}
            />
            
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    tinyLogo: {
        width: 200,
        height: 100,
        alignItems: 'center'
    },
    button: {
        alignItems: 'center',
        backgroundColor: '#c1ec6fff',
        padding: 10,
        margin: 5,
        borderRadius: 15
    },

    
})