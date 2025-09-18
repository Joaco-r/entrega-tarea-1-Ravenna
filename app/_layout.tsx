import { Tabs } from "expo-router";
import {Ionicons} from "@expo/vector-icons"

export default function RootLayout() {
  return <Tabs>
    <Tabs.Screen
      name="index"
      options={{
        title:"Contador",
        tabBarIcon:({color,size}) =>(
          <Ionicons name="calculator" color={color} size={20}/>
        )
      }}
    />
    <Tabs.Screen
      name="perfil"
      options={{
        title:"Perfil",
        tabBarIcon:({color,size}) =>(
          <Ionicons name="person-outline" color={color} size={20}/>
        )
      }}
    />
    <Tabs.Screen
      name="galeria"
      options={{
        title:"Galeria",
        tabBarIcon:({color,size}) =>(
          <Ionicons name="bag-handle-outline" color={color} size={20}/>
        )
      }}
    />
    <Tabs.Screen
      name="tarjetas"
      options={{
        title:"Tarjetas",
        tabBarIcon:({color,size}) =>(
          <Ionicons name="albums-outline" color={color} size={20}/>
        )
      }}
    />
    </Tabs>
}
