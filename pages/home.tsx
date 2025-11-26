import React, { useEffect, useRef } from "react";
import { Text, Animated, View, StyleSheet } from "react-native";
import { global } from "../styles/global";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  const fade = useRef(new Animated.Value(0)).current;
  const move = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(move, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  return (
    <Animated.ScrollView
      style={[
        global.container,
        { opacity: fade, transform: [{ translateY: move }] }
      ]}
    >
      {/* TITULAR PRINCIPAL */}
      <Text style={styles.bigTitle}>Seguridad Profesional</Text>
      <Text style={styles.subTitle}>
        Instalación de cámaras, control de acceso y videoporteros
      </Text>

      {/* BLOQUE 1 */}
      <View style={styles.card}>
        <Ionicons name="shield-checkmark" size={40} color="#00b4d8" />
        <Text style={styles.cardTitle}>Expertos Certificados</Text>
        <Text style={styles.cardText}>
          En <Text style={{ fontWeight: "bold" }}>NG SECURITY PERFORMANCE</Text> contamos con equipo
          especializado con más de 8 años de experiencia instalando sistemas
          profesionales de videovigilancia.
        </Text>
      </View>

      {/* BLOQUE 2 */}
      <View style={styles.card}>
        <Ionicons name="videocam" size={40} color="#00b4d8" />
        <Text style={styles.cardTitle}>Tecnología Actualizada</Text>
        <Text style={styles.cardText}>
          Trabajamos con las marcas líderes del mercado:
          {" "}
          <Text style={{ fontWeight: "bold" }}>Hikvision, Hilook y Epcom</Text>.
        </Text>
      </View>

      {/* BLOQUE 3 */}
      <View style={styles.card}>
        <Ionicons name="construct" size={40} color="#00b4d8" />
        <Text style={styles.cardTitle}>Instalación Completa</Text>
        <Text style={styles.cardText}>
          Sistemas de 4, 8 y 16 canales con resolución desde 2 MP hasta 8 MP en 4K,
          con instalación profesional incluida.
        </Text>
      </View>

      {/* BLOQUE 4 */}
      <View style={styles.card}>
        <Ionicons name="phone-portrait" size={40} color="#00b4d8" />
        <Text style={styles.cardTitle}>Control Desde Tu Móvil</Text>
        <Text style={styles.cardText}>
          Contamos con videoporteros inteligentes con app, monitoreo remoto y
          comunicación en tiempo real.
        </Text>
      </View>

      {/* BLOQUE 5 */}
      <View style={[styles.card, { marginBottom: 40 }]}>
        <Ionicons name="person" size={40} color="#00b4d8" />
        <Text style={styles.cardTitle}>Técnico Responsable</Text>
        <Text style={styles.cardText}>
          Todos los servicios son realizados por
          {" "}
          <Text style={{ fontWeight: "bold" }}>Daniel Nogales</Text>, garantizando
          calidad, confianza y seguridad.
        </Text>
      </View>
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  bigTitle: {
    fontSize: 28,
    color: "#f4f4f4",
    fontWeight: "700",
    marginBottom: 5,
  },
  subTitle: {
    fontSize: 16,
    color: "#cfcfcf",
    marginBottom: 25,
  },

  card: {
    backgroundColor: "rgba(31,40,51,0.85)",
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(0,180,216,0.2)",
    shadowColor: "#00b4d8",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 18,
    color: "#00b4d8",
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 6,
  },
  cardText: {
    fontSize: 15,
    color: "#dcdcdc",
    lineHeight: 22,
  },
});
