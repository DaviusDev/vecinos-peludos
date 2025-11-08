import { Checkbox } from "expo-checkbox";
import * as Haptics from "expo-haptics";
import { router, Stack } from "expo-router";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type RegisterInputs = {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  password: string;
  confirmPassword: string;
};

export default function Register() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterInputs>();
  const [isChecked, setChecked] = useState(false);

  const password = watch("password");

  const onSubmit: SubmitHandler<RegisterInputs> = (data) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    console.log("Datos del registro:", data);
    // Aquí irá la lógica de registro
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.title}>Crear cuenta</Text>
            <Text style={styles.subtitle}>
              Únete a la comunidad de Vecinos Peludos
            </Text>

            <View style={styles.form}>
              {/* Nombre completo */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Nombre completo</Text>
                <Controller
                  control={control}
                  name="nombre"
                  rules={{
                    required: "El nombre es requerido",
                    minLength: {
                      value: 3,
                      message: "El nombre debe tener al menos 3 caracteres",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[styles.input, errors.nombre && styles.inputError]}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Ej: Juan Pérez"
                      placeholderTextColor="#95a5a6"
                    />
                  )}
                />
                {errors.nombre && (
                  <Text style={styles.errorText}>{errors.nombre.message}</Text>
                )}
              </View>

              {/* Email */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Correo electrónico</Text>
                <Controller
                  control={control}
                  name="email"
                  rules={{
                    required: "El correo es requerido",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Correo electrónico inválido",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[styles.input, errors.email && styles.inputError]}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="correo@ejemplo.com"
                      placeholderTextColor="#95a5a6"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  )}
                />
                {errors.email && (
                  <Text style={styles.errorText}>{errors.email.message}</Text>
                )}
              </View>

              {/* Teléfono */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Teléfono</Text>
                <Controller
                  control={control}
                  name="telefono"
                  rules={{
                    required: "El teléfono es requerido",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Debe tener 10 dígitos",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.telefono && styles.inputError,
                      ]}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="3001234567"
                      placeholderTextColor="#95a5a6"
                      keyboardType="phone-pad"
                      maxLength={10}
                    />
                  )}
                />
                {errors.telefono && (
                  <Text style={styles.errorText}>
                    {errors.telefono.message}
                  </Text>
                )}
              </View>

              {/* Dirección */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Dirección</Text>
                <Controller
                  control={control}
                  name="direccion"
                  rules={{
                    required: "La dirección es requerida",
                    minLength: {
                      value: 10,
                      message: "La dirección debe ser más específica",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        styles.textArea,
                        errors.direccion && styles.inputError,
                      ]}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Ej: Calle 123 #45-67, Barrio Villa Alsacia"
                      placeholderTextColor="#95a5a6"
                      multiline
                      numberOfLines={3}
                      textAlignVertical="top"
                    />
                  )}
                />
                {errors.direccion && (
                  <Text style={styles.errorText}>
                    {errors.direccion.message}
                  </Text>
                )}
              </View>

              {/* Contraseña */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Contraseña</Text>
                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required: "La contraseña es requerida",
                    minLength: {
                      value: 6,
                      message: "Debe tener al menos 6 caracteres",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.password && styles.inputError,
                      ]}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Mínimo 6 caracteres"
                      placeholderTextColor="#95a5a6"
                      secureTextEntry
                    />
                  )}
                />
                {errors.password && (
                  <Text style={styles.errorText}>
                    {errors.password.message}
                  </Text>
                )}
              </View>

              {/* Confirmar contraseña */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Confirmar contraseña</Text>
                <Controller
                  control={control}
                  name="confirmPassword"
                  rules={{
                    required: "Debes confirmar tu contraseña",
                    validate: (value) =>
                      value === password || "Las contraseñas no coinciden",
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.confirmPassword && styles.inputError,
                      ]}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      placeholder="Repite tu contraseña"
                      placeholderTextColor="#95a5a6"
                      secureTextEntry
                    />
                  )}
                />
                {errors.confirmPassword && (
                  <Text style={styles.errorText}>
                    {errors.confirmPassword.message}
                  </Text>
                )}
              </View>
              {/* Checkbox Términos y condiciones */}
              <View>
                <Checkbox
                  style={styles.checkbox}
                  value={isChecked}
                  onValueChange={setChecked}
                />
                <Text style={styles.paragraph}>
                  Aceptas terminos y condiciones
                </Text>
              </View>
              {/* checkbox manejo de informacion */}
              <View>
                <Checkbox
                  style={styles.checkbox}
                  value={isChecked}
                  onValueChange={setChecked}
                />
                <Text style={styles.paragraph}>
                  Aceptas el manejo de tu información personal
                </Text>
              </View>

              {/* Botón de registro */}
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  handleSubmit(onSubmit)();
                  Alert.alert(
                    "Próximamente",
                    "Próximamente se implementará la funcionalidad de registro."
                  );
                }}
              >
                <Text style={styles.buttonText}>Crear cuenta</Text>
              </TouchableOpacity>

              {/* Link para iniciar sesión */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>¿Ya tienes cuenta? </Text>
                <TouchableOpacity
                  onPress={() => {
                    Haptics.selectionAsync();
                    router.push("/views/login");
                  }}
                >
                  <Text style={styles.loginLink}>Inicia sesión</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    color: "#7f8c8d",
    textAlign: "center",
  },
  form: {
    width: "100%",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#2c3e50",
  },
  textArea: {
    height: 80,
    paddingTop: 14,
  },
  inputError: {
    borderColor: "#e74c3c",
    borderWidth: 2,
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 14,
    marginTop: 4,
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
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontSize: 15,
    color: "#7f8c8d",
  },
  loginLink: {
    fontSize: 15,
    color: "#152084ff",
    fontWeight: "600",
  },
  paragraph: {
    fontSize: 15,
  },
  checkbox: {
    margin: 8,
  },
});
