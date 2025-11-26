import { StyleSheet } from "react-native";

export const kitStyles = StyleSheet.create({
  card: {
    backgroundColor: "#1f2833",
    borderRadius: 20,
    paddingBottom: 15,
    marginBottom: 25,
    overflow: "hidden",

    // SOMBRA ESTILO PRO
    shadowColor: "#00b4d8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },

  image: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    resizeMode: "cover",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#00b4d8",
    marginTop: 15,
    marginHorizontal: 15,
  },

  brand: {
    fontSize: 15,
    color: "#f4f4f4",
    marginTop: 4,
    marginHorizontal: 15,
  },

  feature: {
    fontSize: 14,
    color: "#cfcfcf",
    marginHorizontal: 22,
    marginTop: 4,
  },

  button: {
    backgroundColor: "#00b4d8",
    paddingVertical: 12,
    marginTop: 18,
    marginHorizontal: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 15,
  },
});
