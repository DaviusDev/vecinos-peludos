import * as Haptics from "expo-haptics";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Adoption = {
  id: string;
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  sexo: string;
  tamanoActual: string;
  tamanoProyectado: string;
  vacunas: string;
  desparasitacion: string;
  esterilizacion: string;
  observacionesMedicas: string;
  compatibilidadNinos: string;
  compatibilidadMascotas: string;
  nivelEnergia: string;
  necesidadesEspeciales: string;
  origen: string;
  historia: string;
  fechaIngreso: string;
  organizacion: string;
  contactoOrganizacion: string;
  requisitos: string;
  fotos: string[];
};

// Datos de ejemplo
const generateMockData = (page: number): Adoption[] => {
  const data: Adoption[] = [];
  for (let i = 0; i < 10; i++) {
    const id = page * 10 + i;
    data.push({
      id: `adoption-${id}`,
      nombre: `Mascota ${id}`,
      especie: id % 2 === 0 ? "Perro" : "Gato",
      raza: id % 2 === 0 ? "Criollo" : "Mestizo",
      edad: `${Math.floor(Math.random() * 10) + 1} años`,
      sexo: id % 2 === 0 ? "Macho" : "Hembra",
      tamanoActual: "Mediano",
      tamanoProyectado: "Mediano a Grande",
      vacunas: "Al día - Última: 15/10/2024",
      desparasitacion: "Al día",
      esterilizacion: id % 2 === 0 ? "Sí" : "Pendiente",
      observacionesMedicas: "Saludable",
      compatibilidadNinos: "Sí",
      compatibilidadMascotas: "Con supervisión",
      nivelEnergia: "Medio",
      necesidadesEspeciales: "Ninguna",
      origen: "Rescatado de la calle",
      historia: "Encontrado en el barrio, muy amigable y cariñoso.",
      fechaIngreso: "01/11/2025",
      organizacion: "Fundación Vecinos Peludos",
      contactoOrganizacion: "3001234567",
      requisitos: "Casa con patio, visita previa",
      fotos: ["https://via.placeholder.com/400x300"],
    });
  }
  return data;
};

export default function AdoptionsList() {
  const [adoptions, setAdoptions] = useState<Adoption[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadAdoptions();
  }, []);

  const loadAdoptions = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    // Simula llamada a API
    setTimeout(() => {
      const newData = generateMockData(page);
      setAdoptions([...adoptions, ...newData]);
      setPage(page + 1);
      setLoading(false);

      // Simula fin de datos después de 5 páginas
      if (page >= 4) {
        setHasMore(false);
      }
    }, 1000);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setPage(0);
    setHasMore(true);
    const newData = generateMockData(0);
    setAdoptions(newData);
    setPage(1);
    setRefreshing(false);
  };

  const renderAdoptionCard = ({ item }: { item: Adoption }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        Haptics.selectionAsync();
        alert(`proximamente!`);
        // Aquí se navega  a los detalles
        console.log("Ver detalles:", item.id);
      }}
    >
      <Image
        source={{ uri: item.fotos[0] }}
        style={styles.cardImage}
        resizeMode="cover"
      />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.nombre}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.especie}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🐾 Raza:</Text>
          <Text style={styles.infoValue}>{item.raza}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📅 Edad:</Text>
          <Text style={styles.infoValue}>{item.edad}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>⚧ Sexo:</Text>
          <Text style={styles.infoValue}>{item.sexo}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📏 Tamaño:</Text>
          <Text style={styles.infoValue}>{item.tamanoActual}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Estado de Salud</Text>
        <View style={styles.healthInfo}>
          <Text style={styles.healthItem}>
            ✅ Vacunas: {item.vacunas.split("-")[0].trim()}
          </Text>
          <Text style={styles.healthItem}>
            💊 Desparasitación: {item.desparasitacion}
          </Text>
          <Text style={styles.healthItem}>
            🏥 Esterilización: {item.esterilizacion}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Temperamento</Text>
        <View style={styles.temperamentInfo}>
          <View style={styles.temperamentItem}>
            <Text style={styles.temperamentLabel}>Con niños:</Text>
            <Text style={styles.temperamentValue}>
              {item.compatibilidadNinos}
            </Text>
          </View>
          <View style={styles.temperamentItem}>
            <Text style={styles.temperamentLabel}>Con mascotas:</Text>
            <Text style={styles.temperamentValue}>
              {item.compatibilidadMascotas}
            </Text>
          </View>
          <View style={styles.temperamentItem}>
            <Text style={styles.temperamentLabel}>Energía:</Text>
            <Text style={styles.temperamentValue}>{item.nivelEnergia}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Historia</Text>
        <Text style={styles.historyText}>{item.historia}</Text>
        <Text style={styles.originText}>Origen: {item.origen}</Text>

        <View style={styles.divider} />

        <View style={styles.organizationInfo}>
          <Text style={styles.organizationName}>📍 {item.organizacion}</Text>
          <Text style={styles.contactText}>📞 {item.contactoOrganizacion}</Text>
          <Text style={styles.dateText}>
            Disponible desde: {item.fechaIngreso}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Requisitos de Adopción</Text>
        <Text style={styles.requirementsText}>{item.requisitos}</Text>

        <TouchableOpacity
          style={styles.detailsButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            alert(`proximamente!`);
            // Aquí se navega  a los detalles
            console.log("Ver más detalles:", item.id);
          }}
        >
          <Text style={styles.detailsButtonText}>Ver detalles completos</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#152084ff" />
        <Text style={styles.loadingText}>Cargando más adopciones...</Text>
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No hay adopciones disponibles en este momento
        </Text>
      </View>
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Adopciones Disponibles</Text>
          <Text style={styles.subtitle}>
            Encuentra a tu nuevo mejor amigo 🐾
          </Text>
        </View>

        <FlatList
          data={adoptions}
          renderItem={renderAdoptionCard}
          keyExtractor={(item) => item.id}
          onEndReached={loadAdoptions}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={renderEmpty}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#152084ff"]}
              tintColor="#152084ff"
            />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    padding: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#34495e",
    textAlign: "center",
    marginTop: 8,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#e0e0e0",
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    flex: 1,
  },
  badge: {
    backgroundColor: "#152084ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 8,
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: "#7f8c8d",
    fontWeight: "600",
    width: 100,
  },
  infoValue: {
    fontSize: 14,
    color: "#2c3e50",
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 16,
  },
  cardSubtitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 12,
  },
  healthInfo: {
    gap: 6,
  },
  healthItem: {
    fontSize: 14,
    color: "#34495e",
    lineHeight: 20,
  },
  temperamentInfo: {
    gap: 8,
  },
  temperamentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  temperamentLabel: {
    fontSize: 14,
    color: "#7f8c8d",
    fontWeight: "600",
  },
  temperamentValue: {
    fontSize: 14,
    color: "#2c3e50",
  },
  historyText: {
    fontSize: 14,
    color: "#34495e",
    lineHeight: 20,
    marginBottom: 8,
  },
  originText: {
    fontSize: 13,
    color: "#7f8c8d",
    fontStyle: "italic",
  },
  organizationInfo: {
    gap: 6,
  },
  organizationName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  contactText: {
    fontSize: 14,
    color: "#34495e",
  },
  dateText: {
    fontSize: 13,
    color: "#7f8c8d",
  },
  requirementsText: {
    fontSize: 14,
    color: "#34495e",
    lineHeight: 20,
  },
  detailsButton: {
    backgroundColor: "#152084ff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },
  detailsButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    paddingVertical: 20,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#7f8c8d",
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#7f8c8d",
    textAlign: "center",
  },
});
