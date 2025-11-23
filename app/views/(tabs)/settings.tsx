import AntDesign from "@expo/vector-icons/AntDesign";
import * as Haptics from "expo-haptics";
import { Stack, router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  getCurrentUser,
  getUserData,
  logoutUser,
  onAuthStateChange,
} from "../../../services/authService";

interface UserData {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  createdAt?: string;
}

export default function Settings() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Escuchar cambios en la autenticación
    const unsubscribe = onAuthStateChange(async (user) => {
      if (user) {
        // Usuario autenticado, cargar sus datos
        await loadUserData(user.uid);
      } else {
        // No hay usuario autenticado, redirigir al login
        router.replace("/");
      }
    });

    // Cleanup
    return () => unsubscribe();
  }, []);

  const loadUserData = async (userId: string) => {
    try {
      setLoading(true);
      const data = await getUserData(userId);
      setUserData(data as UserData);
    } catch (error: any) {
      Alert.alert("Error", "No se pudieron cargar tus datos");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert("Cerrar Sesión", "¿Estás seguro que deseas cerrar sesión?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Cerrar Sesión",
        style: "destructive",
        onPress: async () => {
          try {
            await logoutUser();
            router.replace("/");
          } catch (error: any) {
            Alert.alert("Error", "No se pudo cerrar sesión");
          }
        },
      },
    ]);
  };

  const handleEditProfile = () => {
    Haptics.selectionAsync();
    Alert.alert(
      "Próximamente",
      "Funcionalidad de edición de perfil próximamente"
    );
  };

  const handleChangePassword = () => {
    Haptics.selectionAsync();
    Alert.alert(
      "Próximamente",
      "Funcionalidad de cambio de contraseña próximamente"
    );
  };

  const handleNotifications = () => {
    Haptics.selectionAsync();
    Alert.alert("Próximamente", "Configuración de notificaciones próximamente");
  };

  const handlePrivacy = () => {
    Haptics.selectionAsync();
    Alert.alert("Próximamente", "Configuración de privacidad próximamente");
  };

  const handleHelp = () => {
    Haptics.selectionAsync();
    Alert.alert("Próximamente", "Centro de ayuda próximamente");
  };

  const handleAbout = () => {
    Haptics.selectionAsync();
    Alert.alert(
      "Vecinos Peludos",
      "Versión 1.0.0\n\nAplicación para ayudar a encontrar mascotas perdidas y facilitar adopciones responsables.\n\n© 2024 Vecinos Peludos"
    );
  };

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <SafeAreaView style={styles.container}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#152084ff" />
            <Text style={styles.loadingText}>Cargando datos...</Text>
          </View>
        </SafeAreaView>
      </>
    );
  }

  if (!userData) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <SafeAreaView style={styles.container}>
          <View style={styles.errorContainer}>
            <AntDesign name="exclamation-circle" size={48} color="#e74c3c" />
            <Text style={styles.errorText}>
              No se pudieron cargar los datos del usuario
            </Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => {
                const user = getCurrentUser();
                if (user) {
                  loadUserData(user.uid);
                }
              }}
            >
              <Text style={styles.retryButtonText}>Reintentar</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Ajustes</Text>
            <Text style={styles.subtitle}>
              Configura tu cuenta y preferencias
            </Text>
          </View>

          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <AntDesign name="user" size={40} color="#fff" />
              </View>
            </View>
            <Text style={styles.profileName}>{userData.nombre}</Text>
            <Text style={styles.profileEmail}>{userData.email}</Text>
            <TouchableOpacity
              style={styles.editProfileButton}
              onPress={handleEditProfile}
            >
              <AntDesign name="edit" size={16} color="#152084ff" />
              <Text style={styles.editProfileText}>Editar Perfil</Text>
            </TouchableOpacity>
          </View>

          {/* Personal Information Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Información Personal</Text>

            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <AntDesign name="user" size={20} color="#152084ff" />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nombre completo</Text>
                  <Text style={styles.infoValue}>{userData.nombre}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <AntDesign name="mail" size={20} color="#152084ff" />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Correo electrónico</Text>
                  <Text style={styles.infoValue}>{userData.email}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <AntDesign name="phone" size={20} color="#152084ff" />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Teléfono</Text>
                  <Text style={styles.infoValue}>{userData.telefono}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <AntDesign name="environment" size={20} color="#152084ff" />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Dirección</Text>
                  <Text style={styles.infoValue}>{userData.direccion}</Text>
                </View>
              </View>

              {userData.createdAt && (
                <>
                  <View style={styles.divider} />
                  <View style={styles.infoRow}>
                    <View style={styles.infoIcon}>
                      <AntDesign name="calendar" size={20} color="#152084ff" />
                    </View>
                    <View style={styles.infoContent}>
                      <Text style={styles.infoLabel}>Miembro desde</Text>
                      <Text style={styles.infoValue}>
                        {new Date(userData.createdAt).toLocaleDateString(
                          "es-ES",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </Text>
                    </View>
                  </View>
                </>
              )}
            </View>
          </View>

          {/* Account Settings Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Configuración de Cuenta</Text>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleChangePassword}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <AntDesign name="lock" size={20} color="#152084ff" />
                </View>
                <Text style={styles.menuItemText}>Cambiar Contraseña</Text>
              </View>
              <AntDesign name="right" size={16} color="#7f8c8d" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleNotifications}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <AntDesign name="notification" size={20} color="#152084ff" />
                </View>
                <Text style={styles.menuItemText}>Notificaciones</Text>
              </View>
              <AntDesign name="right" size={16} color="#7f8c8d" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handlePrivacy}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <AntDesign name="eye" size={20} color="#152084ff" />
                </View>
                <Text style={styles.menuItemText}>Privacidad</Text>
              </View>
              <AntDesign name="right" size={16} color="#7f8c8d" />
            </TouchableOpacity>
          </View>

          {/* Support Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Soporte</Text>

            <TouchableOpacity style={styles.menuItem} onPress={handleHelp}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <AntDesign
                    name="question-circle"
                    size={20}
                    color="#152084ff"
                  />
                </View>
                <Text style={styles.menuItemText}>Centro de Ayuda</Text>
              </View>
              <AntDesign name="right" size={16} color="#7f8c8d" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleAbout}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <AntDesign name="info-circle" size={20} color="#152084ff" />
                </View>
                <Text style={styles.menuItemText}>Acerca de</Text>
              </View>
              <AntDesign name="right" size={16} color="#7f8c8d" />
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <AntDesign name="logout" size={20} color="#fff" />
            <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
          </TouchableOpacity>

          {/* App Version */}
          <Text style={styles.versionText}>Versión 1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#7f8c8d",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#e74c3c",
    textAlign: "center",
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: "#152084ff",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
    color: "#7f8c8d",
    textAlign: "center",
  },
  profileCard: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#152084ff",
    justifyContent: "center",
    alignItems: "center",
  },
  profileName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: "#7f8c8d",
    marginBottom: 16,
  },
  editProfileButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#f0f4ff",
    gap: 6,
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#152084ff",
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 12,
    paddingLeft: 4,
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 12,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#f0f4ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: "#7f8c8d",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    color: "#2c3e50",
    fontWeight: "500",
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 4,
  },
  menuItem: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#f0f4ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: "#2c3e50",
    fontWeight: "500",
  },
  logoutButton: {
    flexDirection: "row",
    backgroundColor: "#e74c3c",
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#95a5a6",
    marginTop: 20,
  },
});
