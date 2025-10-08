import { View,StyleSheet, TextInput, Text, Pressable, Modal} from "react-native";
import { Ionicons } from "@expo/vector-icons";


export function formularioProducto(formularioVisible: boolean,closeFormulario: any){
    return(
        <Modal animationType="slide" visible={formularioVisible} transparent={true} onRequestClose={closeFormulario}>
            <View style={styles.BackgroundFormulario}>
                <View style={styles.FormularioViewStyle}>
                    <Pressable onPress={closeFormulario} style={styles.modalCloseButton}>
                        <Ionicons name="close-outline" size={30}/>
                    </Pressable>
                    <Text style={styles.formularioTitleTextStyle} >Nuevo Producto</Text>
                    <TextInput placeholder="Titulo"  style={styles.inputFromulario}/>
                    <TextInput placeholder="Precio" style={styles.inputFromulario}/>
                    <TextInput placeholder="Imagen" style={styles.inputFromulario}/>
                    <TextInput/>
                    <Pressable>
                        <Text style={styles.CreateImageButton}>Crear</Text>
                    </Pressable>
                </View>
            </View>

        </Modal>
    )
};


const styles = StyleSheet.create({
    plusIcon:{
        verticalAlign:"middle",
    },
    nuevoProductoText:{
        verticalAlign:"middle",
        marginLeft:26,
        fontSize:18
    },
    FormularioViewStyle:{
        flex:1,
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 1)",
        maxHeight: 380,
        width: 400,
        borderRadius: 4
    },
    BackgroundFormulario:{
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        alignItems: "center",
        justifyContent: "center",
    },
    modalCloseButton:{
        alignSelf:"flex-start"
    },
    formularioTitleTextStyle:{
        fontSize:30,
        marginBottom:10
    },
    inputFromulario:{
        backgroundColor:"rgba(0, 0, 0, 0.1)",
        width:300,
        marginVertical:10,
        borderRadius:4
    },
    CreateImageButton:{
        padding: 10,
        width: 200,
        textAlign: "center",
        backgroundColor: "rgba(61, 107, 176, 1)",
        color: "white",
        borderRadius: 4,        
    }
});