import { StyleSheet, Text, View, Pressable} from 'react-native';
import { useState } from "react";



export function Tarjeta(props :{title : string}){

    const [isSelected , setSelection] = useState(false);

    const changeColor = () =>{
        setSelection(!isSelected)
    };
    function getTextColor(isSelected : Boolean){
        return isSelected? (styles.TextStyle):(styles.TextStyleSelected)
    };
    function getViewColor(isSelected : Boolean){
        return isSelected? (styles.ViewStyle):(styles.ViewStyleSelected)
    }


    return(
        <View style={getViewColor(isSelected)}>
            <Pressable style={styles.PressableStyle}  onPress={changeColor}>
            <Text style={getTextColor(isSelected)}>{props.title}</Text>
            </Pressable>
        </View>
    )
}


const styles = StyleSheet.create({
    ViewStyle:{
        backgroundColor: "#808080",
        width:280,
        height:50,
        margin:10
    },
    ViewStyleSelected:{
        backgroundColor: "#253c46",
        width:280,
        height:50,
        margin:10

    },
    PressableStyle:{
        flex:1,
        padding:15,
        textAlign:"center"
    },
    TextStyle:{
        textAlign:"center",
        color:"black"
    },
    TextStyleSelected:{
        textAlign:"center",
        color:"white"
        
    }
})