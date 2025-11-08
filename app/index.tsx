import * as Haptics from "expo-haptics";
import { Stack } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { router } from "expo-router";

export default function Index() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>
          Bienvenido a Vecinos Peludos, la app para encontrar a tu mascota o
          ayudar a alguien a encontrar la suya
        </Text>
        <Text style={styles.subtitle}>
          ¡Explora y conecta con otros amantes de los animales!
        </Text>
        <Text style={styles.subtitle}>
          {" "}
          Para continuar selecciona una de las 2 opciones
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            router.push("/views/login");
            Haptics.selectionAsync();
          }}
        >
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            router.push("/views/register");
            Haptics.selectionAsync();
          }}
        >
          <Text style={styles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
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
    borderRadius: 10,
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
