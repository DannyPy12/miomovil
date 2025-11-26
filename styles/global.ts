import { StyleSheet } from "react-native";
import { colors } from "./theme";

export const global = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.bgDark,
  },

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.bgDark,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 15,
  },

  text: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 12,
    lineHeight: 22,
  },

  softText: {
    fontSize: 15,
    color: colors.softText,
    marginBottom: 10,
  },
});
