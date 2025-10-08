import { View,StyleSheet, TextInput, Text, FlatList, Pressable, Modal} from "react-native";
import { useEffect, useState } from "react";
import { ArticuloType, crearProducto, getArticulos } from "@/components/api";
import {Articulo} from "../components/Articulo";
import { Ionicons } from "@expo/vector-icons";

type Item = { id: string, title: string, price:number, source:{uri: string}};



export default function Galeria(){

    const [filterParameter,setFilterParameter] = useState("");
    const [data, setData] = useState<Item[]>([]);
    const [formularioVisible, setFormularioVisible] = useState(false);
    const [newTitle, setNewTitle] = useState("");
    const [newPrice, setNewPrice] = useState(0);
    const [newSource, setNewSource] = useState("");

    const closeFormulario = () =>{
        setFormularioVisible(false)
    }
    const openFormulario = () =>{
        setFormularioVisible(true)
    }
    const changeSearchParameter = (textInput : String) =>{
        setFilterParameter(textInput.toLowerCase());
    }

    const serachOnList = (item: Item)=>{
        return((item.title.toLowerCase()).includes(filterParameter))
    };

    const saveNewTitle = (textInput : string) =>{
        setNewTitle(textInput);
    }
    
    const saveNewPrice = (textInput : string) =>{
        setNewPrice(Number(textInput));
    }

    const saveNewSource = (textInput : string) =>{
        setNewSource(textInput);
    }

    const crearNuevoProducto = async ()=>{
        crearProducto(newTitle,newPrice,newSource);

        setNewTitle("");
        setNewPrice(0);        
        setNewSource("");

        const articulos: ArticuloType[] = await getArticulos();
        const items: Item[] = articulos.map((p) =>({
            id: p.id,
            title: p.title,
            price:p.price,
            source:{uri: p.source}
        }));
        setData(items)
        closeFormulario()
    }
    

    useEffect( () => {
        (async () =>{
        try{
            const articulos: ArticuloType[] = await getArticulos();
            const items: Item[] = articulos.map((p) =>({
                id: p.id,
                title: p.title,
                price:p.price,
                source:{uri: p.source}
            }));
            setData(items)
        }catch(error : any){
            throw new Error(error.message)
        }

        })();
  

    },[]);



  
    return(
        <View>
            <View style={styles.searchBarStyle}>
                <TextInput placeholder="Buscar" onChangeText={changeSearchParameter} />
            </View>
            <Pressable style={styles.nuevoProductoButton} onPress={openFormulario}>
                <Ionicons name="add-outline" size={28}/>
                <Text style={styles.nuevoProductoText}>Nuevo Producto</Text>
            </Pressable>
            <FlatList data={data.filter(serachOnList)} style={styles.FlatListStyle}
                renderItem={({item}) => <Articulo title={item.title} price={item.price} imageSource={item.source} />}
                keyExtractor={item => item.id}
            />
            <Modal animationType="slide" visible={formularioVisible} transparent={true} onRequestClose={closeFormulario}>
                <View style={styles.BackgroundFormulario}>
                    <View style={styles.FormularioViewStyle}>
                        <Pressable onPress={closeFormulario} style={styles.modalCloseButton}>
                            <Ionicons name="close-outline" size={30}/>
                        </Pressable>
                        <Text style={styles.formularioTitleTextStyle} >Nuevo Producto</Text>
                        <TextInput placeholder="Titulo" onChangeText={saveNewTitle} style={styles.inputFromulario}/>
                        <TextInput placeholder="Precio" onChangeText={saveNewPrice} keyboardType="decimal-pad" style={styles.inputFromulario}/>
                        <TextInput placeholder="Imagen" onChangeText={saveNewSource} style={styles.inputFromulario}/>
                        <TextInput/>
                        <Pressable onPress={crearNuevoProducto}>
                            <Text style={styles.CreateImageButton}>Crear</Text>
                        </Pressable>
                    </View>
                </View>

            </Modal>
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
    nuevoProductoButton:{
        padding:10,
        alignSelf:"center",
        flexDirection:"row",
        width:220,
        backgroundColor:"rgba(0, 0, 0, 0.15)",
        marginVertical:10,
        borderRadius:4
    },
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


    
})