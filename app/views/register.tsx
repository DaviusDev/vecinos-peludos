import { Checkbox } from "expo-checkbox";
import * as Haptics from "expo-haptics";
import { router, Stack } from "expo-router";
import { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  ActivityIndicator,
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
import { registerUser } from "../../services/authService";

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

  const [isTermsChecked, setTermsChecked] = useState(false);
  const [isDataChecked, setDataChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  const password = watch("password");

  const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
    // Validar que ambos checkboxes estén marcados
    if (!isTermsChecked) {
      Alert.alert("Error", "Debes aceptar los términos y condiciones");
      return;
    }

    if (!isDataChecked) {
      Alert.alert(
        "Error",
        "Debes aceptar el manejo de tu información personal"
      );
      return;
    }

    setLoading(true);

    try {
      // Registrar usuario en Firebase
      await registerUser({
        nombre: data.nombre,
        email: data.email,
        telefono: data.telefono,
        direccion: data.direccion,
        password: data.password,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      Alert.alert(
        "¡Registro Exitoso!",
        "Tu cuenta ha sido creada correctamente",
        [
          {
            text: "Continuar",
            onPress: () => router.replace("/views/(tabs)"),
          },
        ]
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error en el registro", error.message);
    } finally {
      setLoading(false);
    }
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
                      editable={!loading}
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
                      editable={!loading}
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
                      editable={!loading}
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
                      editable={!loading}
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
                      editable={!loading}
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
                      editable={!loading}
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
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setTermsChecked(!isTermsChecked)}
                disabled={loading}
                activeOpacity={0.7}
              >
                <Checkbox
                  style={styles.checkbox}
                  value={isTermsChecked}
                  onValueChange={setTermsChecked}
                  color={isTermsChecked ? "#152084ff" : undefined}
                  disabled={loading}
                />
                <Text style={styles.paragraph}>
                  Acepto los términos y condiciones
                </Text>
              </TouchableOpacity>

              {/* Checkbox manejo de información */}
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setDataChecked(!isDataChecked)}
                disabled={loading}
                activeOpacity={0.7}
              >
                <Checkbox
                  style={styles.checkbox}
                  value={isDataChecked}
                  onValueChange={setDataChecked}
                  color={isDataChecked ? "#152084ff" : undefined}
                  disabled={loading}
                />
                <Text style={styles.paragraph}>
                  Acepto el manejo de mi información personal
                </Text>
              </TouchableOpacity>

              {/* Botón de registro */}
              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleSubmit(onSubmit)}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Crear cuenta</Text>
                )}
              </TouchableOpacity>

              {/* Link para iniciar sesión */}
              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>¿Ya tienes cuenta? </Text>
                <TouchableOpacity
                  onPress={() => {
                    Haptics.selectionAsync();
                    router.push("/views/login");
                  }}
                  disabled={loading}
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
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  checkbox: {
    marginRight: 8,
  },
  paragraph: {
    fontSize: 14,
    color: "#2c3e50",
    flex: 1,
  },
  button: {
    backgroundColor: "#152084ff",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 8,
  },
  buttonDisabled: {
    backgroundColor: "#95a5a6",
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
});
