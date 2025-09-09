import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";


export function Contador(){
    const [contador, setContador] = useState(0);


    const incrementar = () =>{
        setContador(prev => prev + 1);
    }
    const decrecer = () =>{
        setContador(prev => prev -1);
    }

    return (
        <View style={styles.ViewStyle}>
            <Text style={styles.TextStyle}>Contador: {contador}</Text>
            <Pressable onPress={incrementar} style={styles.incrementar}> 
            <Text style={styles.ButtonTextStyle}>Incrementar</Text>
            </Pressable>
            <Pressable onPress={decrecer} style={styles.decrecer}> 
            <Text style={styles.ButtonTextStyle}>Decrecer</Text>
            </Pressable>
        </View>
    )
}


const styles = StyleSheet.create({
    ViewStyle : {
        justifyContent: "center",
        paddingHorizontal: 20
    },
    incrementar:{
        backgroundColor : "green",
        width: 150,
        margin: 10,
        padding:10,
        borderRadius: 4
    },
    decrecer:{
        backgroundColor : "red",
        width: 150,
        margin: 10,
        padding:10,
        borderRadius: 4
    },
    TextStyle :{
        textAlign: "center",
        fontSize: 25,
        padding : 10

    },
    ButtonTextStyle:{
        color: "white",
        textAlign: "center",
    }
})


