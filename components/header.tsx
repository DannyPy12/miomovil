import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>NG SECURITY PERFORMANCE</Text>
      <Text style={styles.subtitle}>Monitoreo, Videovigilancia y Seguridad Profesional</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#001d3d",
    paddingVertical: 30,
    paddingHorizontal: 15,
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "rgba(0,180,216,0.3)",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: 1,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 6,
    color: "#00b4d8",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "300",
  },
});
