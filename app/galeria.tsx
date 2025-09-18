import { View,StyleSheet, TextInput, FlatList} from "react-native";
import React, { useState } from "react";

import {Articulo} from "../components/Articulo";

type Item = { id: String, title: String, price:String, source:any};
const Data = require("../assets/articulos_Data");


export default function Galeria(){

    const [filterParameter,setFilterParameter] = useState("");

    const changeSearchParameter = (textInput : String) =>{
        setFilterParameter(textInput.toLowerCase());
    }

    const serachOnList = (item: Item)=>{
        return((item.title.toLowerCase()).includes(filterParameter))
    };

    return(
        <View>
            <View style={styles.searchBarStyle}>
                <TextInput placeholder="Buscar" onChangeText={changeSearchParameter} />
            </View>

            <FlatList data={Data.filter(serachOnList)} style={styles.FlatListStyle}
                renderItem={({item}) => <Articulo title={item.title} price={item.price} imageSource={item.source} />}
                keyExtractor={item => item.id}
            />
        </View>
    )
}


const styles = StyleSheet.create({
    searchBarStyle:{
        alignContent:"flex-start",
        backgroundColor:"rgba(0, 0, 0, 0.1)",
        padding:6
    },
    FlatListStyle:{
        paddingBottom:40
    },

    
})