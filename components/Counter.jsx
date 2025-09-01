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
            <Text>Contador: {contador}</Text>
            <Pressable onPress={incrementar} style={styles.incrementar}> 
            <Text>Incrementar</Text>
            </Pressable>
            <Pressable onPress={decrecer} style={styles.decrecer}> 
            <Text>Decrecer</Text>
            </Pressable>
        </View>
    )
}


const styles = StyleSheet.create({
    ViewStyle : {
        flexDirection: "row"
    },
    incrementar:{
        backgroundColor : "green"
    },
    decrecer:{
        backgroundColor : "red"
    }
})


