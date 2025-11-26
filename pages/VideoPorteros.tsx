import React, { useEffect, useRef } from "react";
import { Text, Animated, TouchableOpacity, Linking } from "react-native";
import { global } from "../styles/global";

export default function Videoporteros() {
  const fade = useRef(new Animated.Value(0)).current;
  const move = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(move, { toValue: 0, duration: 600, useNativeDriver: true })
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        global.container,
        { opacity: fade, transform: [{ translateY: move }] }
      ]}
    >
      <Text style={global.title}>Videoporteros Inteligentes</Text>

      <Text style={global.text}>
        En NG SECURITY PERFORMANCE ofrecemos soluciones de videoporteros adaptadas a tus necesidades:
      </Text>

      <Text style={global.text}>🔹 Modelos básicos con monitor interno.</Text>
      <Text style={global.text}>🔹 Equipos inteligentes con conectividad Wi-Fi.</Text>
      <Text style={global.text}>🔹 Comunicación por voz.</Text>
      <Text style={global.text}>🔹 Integración con cámaras existentes.</Text>

      <TouchableOpacity onPress={() => Linking.openURL("https://wa.me/526531136818")}>
        <Text style={[global.text, { color: "#00a884", marginTop: 15 }]}>
          📞 Contactar por WhatsApp
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
