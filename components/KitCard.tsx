import React, { useRef } from "react";
import { View, Text, Image, TouchableOpacity, Animated, Linking } from "react-native";
import { kitStyles } from "../styles/kitcard";

type KitProps = {
  title: string;
  brand: string;
  features: string[];
  img: string;
};

export const KitCard: React.FC<KitProps> = ({ title, brand, features, img }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 1.03,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const openWhats = () => {
    const msg = encodeURIComponent(`Hola! Quiero cotizar un ${title}`);
    Linking.openURL(`https://wa.me/526531136818?text=${msg}`);
  };

  return (
    <Animated.View style={[kitStyles.card, { transform: [{ scale }] }]}>
      <Image source={{ uri: img }} style={kitStyles.image} />

      <Text style={kitStyles.title}>{title}</Text>

      <Text style={kitStyles.brand}>Marca: {brand}</Text>

      {features.map((f, i) => (
        <Text key={i} style={kitStyles.feature}>• {f}</Text>
      ))}

      <TouchableOpacity
        style={kitStyles.button}
        onPress={openWhats}
        onPressIn={pressIn}
        onPressOut={pressOut}
      >
        <Text style={kitStyles.buttonText}>💬 Cotizar por WhatsApp</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
