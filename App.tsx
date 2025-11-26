import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Componentes globales
import Header from "./components/header";
import Footer from "./components/footer";
import NavBar from "./components/NavBar";

// Páginas
import Home from "./pages/home";
import Catalog from "./pages/catalog";
import Contact from "./pages/contact";
import Videoporteros from "./pages/VideoPorteros";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* Header global */}
      <Header />

      {/* Barra de navegación */}
      <NavBar />

      {/* Rutas */}
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Catalog" component={Catalog} />
        <Stack.Screen name="Videoporteros" component={Videoporteros} />
        <Stack.Screen name="Contact" component={Contact} />
      </Stack.Navigator>

      {/* Footer global */}
      <Footer />
    </NavigationContainer>
  );
}
