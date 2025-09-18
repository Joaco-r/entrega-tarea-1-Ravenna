import { Change_name } from "@/components/Change_name";
import { StyleSheet, View} from "react-native";

export default function Perfil() {

  return (
    <View style={styles.ViewStyles}>
      <Change_name />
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


