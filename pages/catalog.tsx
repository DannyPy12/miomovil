import React from "react";
import { ScrollView, View, Text } from "react-native";
import { kits } from "../data/kits";
import { KitCard } from "../components/KitCard";
import { global } from "../styles/global";

export default function Catalog() {
  return (
    <ScrollView style={global.container}>
      <Text style={global.title}>Catálogo de Kits</Text>

      <View style={{ gap: 20 }}>
        {kits.map(k => (
          <KitCard key={k.id} {...k} />
        ))}
      </View>
    </ScrollView>
  );
}
