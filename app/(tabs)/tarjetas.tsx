import { Tarjeta } from "../../components/Tarjeta";
import { StyleSheet, View, Text } from "react-native";


export default function tarjetas() {

  return (
    <View style={styles.ViewStyles}>
        <Tarjeta title="Tarjeta 1"/>
        <Tarjeta title="Tarjeta 2"/>
        <Tarjeta title="Tarjeta 3"/>

    </View>
  );
}

const styles = StyleSheet.create({
  ViewStyles: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }

})


