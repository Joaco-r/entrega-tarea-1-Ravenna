import { View,Text } from "react-native"

export const Greetings1 = (props: {name: string}) => {
   
    return <View>
        <Text>Hola {props.name}</Text>

    </View>
}