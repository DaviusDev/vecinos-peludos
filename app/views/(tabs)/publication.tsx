import * as Haptics from "expo-haptics";
import { Stack, router } from "expo-router";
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

type PublicationType = "perdida" | "encontrada" | null;

type PublicationInputs = {
  // Información básica
  nombre: string;
  especie: string;
  raza: string;
  edad: string;

  // Características físicas
  tamano: string;
  colores: string;
  peso: string;

  // Características distintivas
  cicatrices: string;
  collar: string;
  placa: string;
  comportamiento: string;
  fotos: string;

  // Detalles del extravío/encuentro
  fecha: string;
  hora: string;
  ubicacion: string;

  // Datos de contacto
  telefono1: string;
  telefono2: string;
  horarios: string;

  // Campos adicionales para mascota encontrada
  estadoSalud: string;
  lugarSeguro: string;
};

export default function CreatePublication() {
  const [publicationType, setPublicationType] = useState<PublicationType>(null);
  const [currentStep, setCurrentStep] = useState(0); // 0 = selección de tipo
  const totalSteps = 5;

  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    reset,
  } = useForm<PublicationInputs>();

  const selectPublicationType = (type: PublicationType) => {
    Haptics.selectionAsync();
    setPublicationType(type);
    setCurrentStep(1);
    reset(); // Limpia el formulario al cambiar de tipo
  };

  const onSubmit: SubmitHandler<PublicationInputs> = (data) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    console.log("Tipo de publicación:", publicationType);
    console.log("Datos de la publicación:", data);
    Alert.alert(
      "Alerta",
      `Próximamente se implementará la funcionalidad de envío de publicaciones.`
    );
    router.back();
  };

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];

    switch (currentStep) {
      case 1:
        fieldsToValidate = ["nombre", "especie", "raza", "edad"];
        break;
      case 2:
        fieldsToValidate = ["tamano", "colores", "peso"];
        break;
      case 3:
        fieldsToValidate = ["comportamiento"];
        break;
      case 4:
        if (publicationType === "encontrada") {
          fieldsToValidate = [
            "fecha",
            "hora",
            "ubicacion",
            "estadoSalud",
            "lugarSeguro",
          ];
        } else {
          fieldsToValidate = ["fecha", "hora", "ubicacion"];
        }
        break;
      case 5:
        fieldsToValidate = ["telefono1", "horarios"];
        break;
    }

    const isValid = await trigger(fieldsToValidate);

    if (isValid) {
      Haptics.selectionAsync();
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit(onSubmit)();
      }
    }
  };

  const previousStep = () => {
    Haptics.selectionAsync();
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else if (currentStep === 1) {
      // Volver a la selección de tipo
      setCurrentStep(0);
      setPublicationType(null);
    }
  };

  const renderProgressBar = () => {
    if (currentStep === 0) return null;

    return (
      <View style={styles.progressContainer}>
        <View style={styles.typeIndicator}>
          <Text style={styles.typeIndicatorText}>
            {publicationType === "perdida"
              ? "🔍 Mascota Perdida"
              : "🐾 Mascota Encontrada"}
          </Text>
        </View>
        {[...Array(totalSteps)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressDot,
              index + 1 <= currentStep && styles.progressDotActive,
            ]}
          />
        ))}
      </View>
    );
  };

  const renderTypeSelection = () => (
    <View style={styles.typeSelectionContainer}>
      <Text style={styles.title}>¿Qué tipo de publicación deseas crear?</Text>
      <Text style={styles.subtitle}>Selecciona una opción para continuar</Text>

      <TouchableOpacity
        style={[styles.typeButton, styles.typeButtonLost]}
        onPress={() => selectPublicationType("perdida")}
      >
        <Text style={styles.typeButtonIcon}>🔍</Text>
        <Text style={styles.typeButtonTitle}>Mascota Perdida</Text>
        <Text style={styles.typeButtonDescription}>
          Mi mascota se perdió y necesito ayuda para encontrarla
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.typeButton, styles.typeButtonFound]}
        onPress={() => selectPublicationType("encontrada")}
      >
        <Text style={styles.typeButtonIcon}>🐾</Text>
        <Text style={styles.typeButtonTitle}>Mascota Encontrada</Text>
        <Text style={styles.typeButtonDescription}>
          Encontré una mascota y quiero ayudar a reunirla con su familia
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep = () => {
    if (currentStep === 0) {
      return renderTypeSelection();
    }

    switch (currentStep) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Información Básica</Text>
            <Text style={styles.subtitle}>
              {publicationType === "perdida"
                ? "Cuéntanos sobre tu mascota perdida"
                : "Describe la mascota que encontraste"}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>
                {publicationType === "perdida"
                  ? "Nombre de la mascota *"
                  : "Nombre (si lo sabes)"}
              </Text>
              <Controller
                control={control}
                name="nombre"
                rules={{
                  required:
                    publicationType === "perdida"
                      ? "El nombre es requerido"
                      : false,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.nombre && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder={
                      publicationType === "perdida"
                        ? "Ej: Max"
                        : "Ej: Desconocido"
                    }
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.nombre && (
                <Text style={styles.errorText}>{errors.nombre.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Especie *</Text>
              <Controller
                control={control}
                name="especie"
                rules={{ required: "La especie es requerida" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.especie && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: Perro, Gato"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.especie && (
                <Text style={styles.errorText}>{errors.especie.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Raza *</Text>
              <Controller
                control={control}
                name="raza"
                rules={{ required: "La raza es requerida" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.raza && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: Labrador, Criollo"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.raza && (
                <Text style={styles.errorText}>{errors.raza.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Edad aproximada *</Text>
              <Controller
                control={control}
                name="edad"
                rules={{ required: "La edad es requerida" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.edad && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: 3 años, 6 meses"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.edad && (
                <Text style={styles.errorText}>{errors.edad.message}</Text>
              )}
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Características Físicas</Text>
            <Text style={styles.subtitle}>
              {publicationType === "perdida"
                ? "Describe la apariencia de tu mascota"
                : "Describe cómo luce la mascota"}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Tamaño *</Text>
              <Controller
                control={control}
                name="tamano"
                rules={{ required: "El tamaño es requerido" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.tamano && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: Pequeño, Mediano, Grande"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.tamano && (
                <Text style={styles.errorText}>{errors.tamano.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Colores predominantes *</Text>
              <Controller
                control={control}
                name="colores"
                rules={{ required: "Los colores son requeridos" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      errors.colores && styles.inputError,
                    ]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: Blanco con manchas cafés"
                    placeholderTextColor="#95a5a6"
                    multiline
                    numberOfLines={2}
                    textAlignVertical="top"
                  />
                )}
              />
              {errors.colores && (
                <Text style={styles.errorText}>{errors.colores.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Peso aproximado *</Text>
              <Controller
                control={control}
                name="peso"
                rules={{ required: "El peso es requerido" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.peso && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: 15 kg"
                    placeholderTextColor="#95a5a6"
                    keyboardType="numeric"
                  />
                )}
              />
              {errors.peso && (
                <Text style={styles.errorText}>{errors.peso.message}</Text>
              )}
            </View>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Características Distintivas</Text>
            <Text style={styles.subtitle}>
              Detalles que ayuden a identificar a la mascota
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Cicatrices o marcas</Text>
              <Controller
                control={control}
                name="cicatrices"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Describe cualquier cicatriz o marca"
                    placeholderTextColor="#95a5a6"
                    multiline
                    numberOfLines={2}
                    textAlignVertical="top"
                  />
                )}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Collar</Text>
              <Controller
                control={control}
                name="collar"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={styles.input}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Color y tipo de collar"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Placa de identificación</Text>
              <Controller
                control={control}
                name="placa"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={styles.input}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Información en la placa"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Comportamiento *</Text>
              <Controller
                control={control}
                name="comportamiento"
                rules={{ required: "El comportamiento es requerido" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      errors.comportamiento && styles.inputError,
                    ]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: Amigable, tímido, juguetón"
                    placeholderTextColor="#95a5a6"
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                  />
                )}
              />
              {errors.comportamiento && (
                <Text style={styles.errorText}>
                  {errors.comportamiento.message}
                </Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Fotos</Text>
              <Text style={styles.text}>
                Nota: Funcionalidad de carga de fotos próximamente
              </Text>
              <Controller
                control={control}
                name="fotos"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={styles.photoPlaceholder}>
                    <Text style={styles.photoPlaceholderText}>
                      📷 Agregar fotos (mínimo 3)
                    </Text>
                  </View>
                )}
              />
            </View>
          </View>
        );

      case 4:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>
              {publicationType === "perdida"
                ? "Detalles del Extravío"
                : "Detalles del Encuentro"}
            </Text>
            <Text style={styles.subtitle}>
              {publicationType === "perdida"
                ? "¿Cuándo y dónde se perdió tu mascota?"
                : "¿Cuándo y dónde encontraste a esta mascota?"}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Fecha exacta *</Text>
              <Controller
                control={control}
                name="fecha"
                rules={{ required: "La fecha es requerida" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.fecha && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="DD/MM/AAAA"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.fecha && (
                <Text style={styles.errorText}>{errors.fecha.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Hora aproximada *</Text>
              <Controller
                control={control}
                name="hora"
                rules={{ required: "La hora es requerida" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.hora && styles.inputError]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="HH:MM AM/PM"
                    placeholderTextColor="#95a5a6"
                  />
                )}
              />
              {errors.hora && (
                <Text style={styles.errorText}>{errors.hora.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>
                {publicationType === "perdida"
                  ? "Última ubicación vista *"
                  : "Ubicación donde la encontraste *"}
              </Text>
              <Text style={styles.text}>
                Nota: Mapa interactivo próximamente
              </Text>
              <Controller
                control={control}
                name="ubicacion"
                rules={{ required: "La ubicación es requerida" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      errors.ubicacion && styles.inputError,
                    ]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Describe la ubicación exacta"
                    placeholderTextColor="#95a5a6"
                    multiline
                    numberOfLines={3}
                    textAlignVertical="top"
                  />
                )}
              />
              {errors.ubicacion && (
                <Text style={styles.errorText}>{errors.ubicacion.message}</Text>
              )}
            </View>

            {publicationType === "encontrada" && (
              <>
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Estado de salud aparente *</Text>
                  <Controller
                    control={control}
                    name="estadoSalud"
                    rules={{ required: "El estado de salud es requerido" }}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <TextInput
                        style={[
                          styles.input,
                          styles.textArea,
                          errors.estadoSalud && styles.inputError,
                        ]}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        placeholder="Ej: Saludable, con heridas, desnutrida"
                        placeholderTextColor="#95a5a6"
                        multiline
                        numberOfLines={2}
                        textAlignVertical="top"
                      />
                    )}
                  />
                  {errors.estadoSalud && (
                    <Text style={styles.errorText}>
                      {errors.estadoSalud.message}
                    </Text>
                  )}
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>
                    ¿Dónde está resguardada la mascota? *
                  </Text>
                  <Controller
                    control={control}
                    name="lugarSeguro"
                    rules={{ required: "Este campo es requerido" }}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <TextInput
                        style={[
                          styles.input,
                          styles.textArea,
                          errors.lugarSeguro && styles.inputError,
                        ]}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                        placeholder="Ej: En mi casa, en veterinaria X, con la policía"
                        placeholderTextColor="#95a5a6"
                        multiline
                        numberOfLines={2}
                        textAlignVertical="top"
                      />
                    )}
                  />
                  {errors.lugarSeguro && (
                    <Text style={styles.errorText}>
                      {errors.lugarSeguro.message}
                    </Text>
                  )}
                </View>
              </>
            )}
          </View>
        );

      case 5:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Datos de Contacto</Text>
            <Text style={styles.subtitle}>
              {publicationType === "perdida"
                ? "¿Cómo pueden contactarte si encuentran a tu mascota?"
                : "¿Cómo puede contactarte el dueño de la mascota?"}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Teléfono principal *</Text>
              <Controller
                control={control}
                name="telefono1"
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
                      errors.telefono1 && styles.inputError,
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
              {errors.telefono1 && (
                <Text style={styles.errorText}>{errors.telefono1.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Teléfono alternativo</Text>
              <Controller
                control={control}
                name="telefono2"
                rules={{
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Debe tener 10 dígitos",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      styles.input,
                      errors.telefono2 && styles.inputError,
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
              {errors.telefono2 && (
                <Text style={styles.errorText}>{errors.telefono2.message}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Horarios de disponibilidad *</Text>
              <Controller
                control={control}
                name="horarios"
                rules={{ required: "Los horarios son requeridos" }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      errors.horarios && styles.inputError,
                    ]}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    placeholder="Ej: Lunes a viernes 8am - 6pm"
                    placeholderTextColor="#95a5a6"
                    multiline
                    numberOfLines={2}
                    textAlignVertical="top"
                  />
                )}
              />
              {errors.horarios && (
                <Text style={styles.errorText}>{errors.horarios.message}</Text>
              )}
            </View>
          </View>
        );

      default:
        return null;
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
            {renderProgressBar()}
            {renderStep()}

            {currentStep > 0 && (
              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={[styles.button, styles.secondary]}
                  onPress={previousStep}
                >
                  <Text style={styles.buttonText}>
                    {currentStep === 1 ? "Cambiar tipo" : "Anterior"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={nextStep}>
                  <Text style={styles.buttonText}>
                    {currentStep === totalSteps ? "Publicar" : "Siguiente"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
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
  typeSelectionContainer: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 40,
  },
  typeButton: {
    padding: 24,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: "center",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  typeButtonLost: {
    backgroundColor: "#fff5f5",
    borderColor: "#e74c3c",
  },
  typeButtonFound: {
    backgroundColor: "#f0f9ff",
    borderColor: "#3498db",
  },
  typeButtonIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  typeButtonTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  typeButtonDescription: {
    fontSize: 14,
    color: "#7f8c8d",
    textAlign: "center",
    lineHeight: 20,
  },
  progressContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  typeIndicator: {
    backgroundColor: "#152084ff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  typeIndicatorText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#ddd",
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: "#152084ff",
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "normal",
    marginBottom: 24,
    color: "#34495e",
    textAlign: "center",
  },
  text: {
    fontSize: 14,
    fontWeight: "normal",
    marginBottom: 8,
    color: "#7f8c8d",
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
  photoPlaceholder: {
    borderWidth: 2,
    borderColor: "#ddd",
    borderStyle: "dashed",
    borderRadius: 10,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8f9fa",
  },
  photoPlaceholderText: {
    color: "#7f8c8d",
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 12,
  },
  button: {
    backgroundColor: "#152084ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
    flex: 1,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondary: {
    backgroundColor: "#7f8c8d",
  },
});
