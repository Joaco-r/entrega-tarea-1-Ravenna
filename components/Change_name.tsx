import React, { useState } from "react";
import { Modal, StyleSheet, View, Text, Pressable, TextInput, TouchableWithoutFeedback} from "react-native";

export function Change_name(){

    const [name, setName] = useState("Joaquin Ravenna");
    const [textInput, setTextInput] = useState("");
    const [isModalVisble, setModalVisible] = useState(false);
    
    const openModal = () =>{
        setModalVisible(true);
    }

    const closeModal = () =>{
        setModalVisible(false);
    }

    const saveNewName = () => {
        setName(textInput);
        setModalVisible(false);
    };

    const saveTextInput = (textInput : string) =>{
        setTextInput(textInput);
    }

    

    return(
        <View style={styles.ViewStyleBackground}>
            <View style={styles.mainView}>
                <Text style={styles.auxiliar}>{name}</Text>
                <Pressable onPress={openModal}>
                    <Text style={styles.button}>Cambiar nombre</Text>
                </Pressable>
            </View>
            <Modal animationType="slide" visible={isModalVisble} transparent={true}>
                
                <Pressable onPress={closeModal} style={styles.ModalBackground}>
                    <View style={styles.ViewStyle}>
                        <TextInput style={styles.textInput} onChangeText={saveTextInput} placeholder="Nombre"/>
                        <Pressable onPress={saveNewName}>
                            <Text style={styles.button}>Guardar</Text>
                        </Pressable>
                    </View>
                </Pressable>

            </Modal>
        </View>
    )

}


const styles = StyleSheet.create({
    mainView:{
        justifyContent: "space-between",
        height:60,

    },
    ViewStyleBackground:{
        justifyContent: "center",
        alignItems: 'center',
    },
    ViewStyle: {
        flex:1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 1)",
        maxHeight: 200,
        width: 300,
        borderRadius: 4

    },
    ModalBackground: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        alignItems: "center",
        justifyContent: "center",

    },
    textInput:{
        backgroundColor:"rgba(233, 232, 232, 0.94)",
        width: 200,
        borderRadius: 4,
        marginBottom: 15
    },
    button:{
        padding: 6,
        width: 200,
        textAlign: "center",
        backgroundColor: "rgba(61, 107, 176, 1)",
        color: "white",
        borderRadius: 4,
        marginTop: 25
        
    },
    auxiliar:{
        textAlign:"center",
        fontSize: 25,
        maxWidth:200

    }

});