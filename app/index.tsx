import { StyleSheet, View } from "react-native";
import { Tarjeta } from "../components/Tarjeta";

export default function Index() {

  return (
    <View style={styles.ViewStyles}>
      <Tarjeta title="Tarjeta 1" />
      <Tarjeta title="Tarjeta 2" />
      <Tarjeta title="Tarjeta 3" />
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


