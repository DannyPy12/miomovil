import React from "react";
import { View, Text, TouchableOpacity, Linking } from "react-native";
import { global } from "../styles/global";

export default function Contact() {
  const openWhats = () => Linking.openURL("https://wa.me/526531136818");

  return (
    <View style={global.container}>
      <Text style={global.title}>Contáctanos</Text>

      <Text style={global.text}>📍 San Luis Río Colorado, Sonora</Text>

      <Text style={global.text}>
        👷 Técnico responsable:{" "}
        <Text style={{ fontWeight: "bold", color: "#fff" }}>Daniel Nogales</Text>
      </Text>

      <Text style={global.text}>
        📞 Teléfono:{" "}
        <Text style={{ fontWeight: "bold" }}>653 113 6818</Text>
      </Text>

      <TouchableOpacity onPress={openWhats}>
        <Text style={[global.text, { color: "#00a884" }]}>
          💬 Enviar mensaje por WhatsApp
        </Text>
      </TouchableOpacity>

      <Text style={[global.text, { marginTop: 15 }]}>
        Solicita tu cotización personalizada para sistemas de seguridad.
      </Text>
    </View>
  );
}
