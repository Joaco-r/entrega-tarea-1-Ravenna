import { useState } from 'react';
import {Ionicons} from "@expo/vector-icons"
import {View, Text, StyleSheet, Image, Pressable, Modal} from 'react-native';

export function Articulo(props: {title:string, imageSource:object, price:string}){

    const [isModalVisible, setModalVisible] = useState(false);
    const [modalImageStyle, setModalImageStyle] = useState([styles.modalImageStyle, {resizeMode: "cover"}])
    const [isFavourite , setFavourite] = useState(false);

    const getImageStyle = (modalImageStyle : any)=>{
        return(modalImageStyle)
    }

    const changeIsFavourite = () =>{
        setFavourite(!isFavourite);
    }

    const changeImageToCover = () =>{
        setModalImageStyle([styles.modalImageStyle, {resizeMode: "cover"}]);
    }
    const changeImageToStretch = () =>{
        setModalImageStyle([styles.modalImageStyle, {resizeMode: "stretch"}]);
    }
    const changeImageToContain = () =>{
        setModalImageStyle([styles.modalImageStyle, {resizeMode: "contain"}]);
    }

    const openModal = () =>{
        setModalVisible(true);
    }

    const closeModal = () =>{
        setModalVisible(false);
    }

    return(
        <View>
            <Pressable style={isFavourite? styles.favouritedViewStyle : styles.ViewStyle} onPress={openModal} onLongPress={changeIsFavourite}>
                <Text style={styles.titleTextStyle} adjustsFontSizeToFit={true} numberOfLines={2}>{props.title}</Text>
                <Text style={styles.priceTextStyle} adjustsFontSizeToFit={true} numberOfLines={2}>Precio: {props.price}</Text>
                <Image source={props.imageSource} style={styles.imageStyle}/>
            </Pressable>

            <Modal animationType="slide" visible={isModalVisible} transparent={true} onRequestClose={closeModal}>
                <View style={styles.modalBackgroundView}>
                    <View style={styles.modalViewStyle}>
                        <Pressable onPress={closeModal} style={styles.modalCloseButton}>
                            <Ionicons name="close-outline" size={30}/>
                        </Pressable>
                        <Text style={styles.modalTitleTextStyle} adjustsFontSizeToFit={true} numberOfLines={2}>{props.title}</Text>
                        <Text style={styles.modalPriceTextStyle} adjustsFontSizeToFit={true} numberOfLines={1}>Precio: {props.price}</Text>

                        <View style={styles.modalImageBackgroundStyle}>
                            <Image source={props.imageSource} style={getImageStyle(modalImageStyle)}  />
                            <Pressable onPress={changeImageToCover}>
                                <Text style={styles.modalImageButton}>Cover</Text>
                            </Pressable>
                            <Pressable onPress={changeImageToStretch}>
                                <Text style={styles.modalImageButton}>Stretch</Text>
                            </Pressable>
                            <Pressable onPress={changeImageToContain}>
                                <Text style={styles.modalImageButton}>Contain</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>



    )
}



const styles =StyleSheet.create({
    ViewStyle:{
        backgroundColor:"white",
        alignSelf: "center",
        borderRadius: 6,
        marginVertical:6,
        shadowColor:"rgba(1,1,1,1)",
        elevation: 10,
        shadowOffset:{width:0 ,height:5},
        flexDirection:"row",
        height:100,
        maxWidth:430

    },
    favouritedViewStyle:{
        backgroundColor:"rgba(255, 242, 0, 1)",
        alignSelf: "center",
        borderRadius: 6,
        marginVertical:6,
        shadowColor:"rgba(255, 0, 0, 1)",
        elevation: 20,
        shadowOffset:{width:0 ,height:15},
        flexDirection:"row",
        height:100,
        maxWidth:430
    },
    imageStyle:{
        marginBottom:20,
        alignSelf:"flex-end",
        resizeMode:"cover",
        width:60,
        height:60,
        borderRadius:6,
        marginRight:10
    },
    titleTextStyle:{
        textAlignVertical:"center",
        marginLeft:10,
        width:130,
        fontSize: 20
    
    },
    priceTextStyle:{
        width:120,
        marginRight:70,
        textAlignVertical:"center",
    },
    modalViewStyle:{
        flex:1,
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 1)",
        maxHeight: 600,
        width: 400,
        borderRadius: 4
    },
    modalBackgroundView:{
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        alignItems: "center",
        justifyContent: "center",
    },
    modalImageStyle:{
        resizeMode:"cover",
        width:200,
        height:200,
        borderRadius:6,
        marginRight:10
    },
    modalCloseButton:{
        alignSelf:"flex-start"
    },
    modalTitleTextStyle:{
        fontSize:35,
        marginBottom:10
    },
    modalPriceTextStyle:{
        fontSize: 15,
        marginBottom:30
    },
    modalImageButton:{
        padding: 6,
        width: 200,
        textAlign: "center",
        backgroundColor: "rgba(61, 107, 176, 1)",
        color: "white",
        borderRadius: 4,
        marginTop: 20
        
    },
    modalImageBackgroundStyle:{
        alignItems:"center"
    }
}) 

