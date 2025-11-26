import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function NavBar() {
  const nav = useNavigation();

  return (
    <View style={styles.nav}>
      <TouchableOpacity onPress={() => nav.navigate("Home")}>
        <Text style={styles.item}>Inicio</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => nav.navigate("Catalog")}>
        <Text style={styles.item}>Kits</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => nav.navigate("Videoporteros")}>
        <Text style={styles.item}>Videoporteros</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => nav.navigate("Contact")}>
        <Text style={styles.item}>Contacto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#1f2833",
    borderBottomWidth: 1,
    borderColor: "rgba(0,180,216,0.3)",
  },
  item: {
    color: "#00b4d8",
    fontWeight: "600",
    fontSize: 16,
  },
});
