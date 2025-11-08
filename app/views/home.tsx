import { Stack } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function home() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>
          Bienvenido a Vecinos Peludos, la app para encontrar a tu mascota o
          ayudar a alguien a encontrar la suya
        </Text>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },

  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#2c3e50",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "normal",
    marginBottom: 12,
    color: "#34495e",
  },
  text: {
    fontSize: 14,
    fontWeight: "normal",
    marginBottom: 8,
    color: "#7f8c8d",
  },
  button: {
    backgroundColor: "#152084ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10, // 🔹 bordes redondeados
    alignItems: "center",
    marginVertical: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondary: {
    backgroundColor: "#0e4e52", // variante para otro botón
  },
});
