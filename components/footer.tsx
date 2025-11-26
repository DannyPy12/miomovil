import { View, Text, TouchableOpacity, StyleSheet, Linking } from "react-native";
import React from "react";

export default function Footer() {
  const openWhats = () => {
    Linking.openURL("https://wa.me/526531136818");
  };

  return (
    <View style={styles.footer}>
      <Text style={styles.text}>© 2025 NG SECURITY PERFORMANCE | SLRC, Sonora</Text>
      <Text style={styles.text}>👷 Técnico: <Text style={styles.bold}>Daniel Nogales</Text></Text>

      <TouchableOpacity onPress={openWhats}>
        <Text style={[styles.text, styles.whats]}>📞 653 113 6818 | WhatsApp</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 30,
    paddingVertical: 20,
    alignItems: "center",
    backgroundColor: "#001d3d",
    borderTopWidth: 1,
    borderColor: "rgba(0,180,216,0.25)",
  },
  text: {
    color: "#ccc",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 5,
  },
  bold: {
    fontWeight: "bold",
    color: "#fff",
  },
  whats: {
    color: "#00b4d8",
    fontWeight: "600",
  },
});
