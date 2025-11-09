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

type PublicationType = "perdida" | "encontrada";

type Publication = {
  id: string;
  tipo: PublicationType;
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  tamanoActual: string;
  colores: string;
  peso: string;
  cicatrices: string;
  collar: string;
  placa: string;
  comportamiento: string;
  fecha: string;
  hora: string;
  ubicacion: string;
  telefono1: string;
  telefono2: string;
  horarios: string;
  estadoSalud?: string;
  lugarSeguro?: string;
  fotos: string[];
  fechaPublicacion: string;
  nombreUsuario: string;
};

// Datos de ejemplo - esto vendría de la API
const generateMockData = (page: number): Publication[] => {
  const data: Publication[] = [];
  for (let i = 0; i < 10; i++) {
    const id = page * 10 + i;
    const tipo: PublicationType = id % 2 === 0 ? "perdida" : "encontrada";
    data.push({
      id: `publication-${id}`,
      tipo: tipo,
      nombre: tipo === "perdida" ? `Mascota ${id}` : `Desconocido ${id}`,
      especie: id % 3 === 0 ? "Perro" : id % 3 === 1 ? "Gato" : "Perro",
      raza: id % 2 === 0 ? "Criollo" : "Mestizo",
      edad: `${Math.floor(Math.random() * 10) + 1} años`,
      tamanoActual:
        id % 3 === 0 ? "Pequeño" : id % 3 === 1 ? "Mediano" : "Grande",
      colores: id % 2 === 0 ? "Café con blanco" : "Negro con manchas blancas",
      peso: `${Math.floor(Math.random() * 20) + 5} kg`,
      cicatrices: "Cicatriz en oreja izquierda",
      collar: id % 2 === 0 ? "Collar rojo" : "Sin collar",
      placa: id % 2 === 0 ? "Con placa" : "Sin placa",
      comportamiento: "Amigable y juguetón",
      fecha: `0${Math.floor(Math.random() * 9) + 1}/11/2024`,
      hora: "2:00 PM",
      ubicacion: `Calle ${id * 10}, Barrio villa alsacia, Bogotá`,
      telefono1: "3001234567",
      telefono2: "3109876543",
      horarios: "Lunes a viernes 8am - 6pm",
      estadoSalud: tipo === "encontrada" ? "Saludable" : undefined,
      lugarSeguro: tipo === "encontrada" ? "En mi casa" : undefined,
      fotos: ["https://via.placeholder.com/400x300"],
      fechaPublicacion: "Hace 2 días",
      nombreUsuario: `Usuario${id}`,
    });
  }
  return data;
};

export default function PublicationsFeed() {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState<"todas" | PublicationType>("todas");

  useEffect(() => {
    loadPublications();
  }, []);

  const loadPublications = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    // Simula llamada a API
    setTimeout(() => {
      const newData = generateMockData(page);
      setPublications([...publications, ...newData]);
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
    setPublications(newData);
    setPage(1);
    setRefreshing(false);
  };

  const filteredPublications = publications.filter((pub) => {
    if (filter === "todas") return true;
    return pub.tipo === filter;
  });

  const renderFilterButtons = () => (
    <View style={styles.filterContainer}>
      <TouchableOpacity
        style={[
          styles.filterButton,
          filter === "todas" && styles.filterButtonActive,
        ]}
        onPress={() => {
          Haptics.selectionAsync();
          setFilter("todas");
        }}
      >
        <Text
          style={[
            styles.filterButtonText,
            filter === "todas" && styles.filterButtonTextActive,
          ]}
        >
          Todas
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterButton,
          styles.filterButtonLost,
          filter === "perdida" && styles.filterButtonLostActive,
        ]}
        onPress={() => {
          Haptics.selectionAsync();
          setFilter("perdida");
        }}
      >
        <Text
          style={[
            styles.filterButtonText,
            filter === "perdida" && styles.filterButtonTextActive,
          ]}
        >
          🔍 Perdidas
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.filterButton,
          styles.filterButtonFound,
          filter === "encontrada" && styles.filterButtonFoundActive,
        ]}
        onPress={() => {
          Haptics.selectionAsync();
          setFilter("encontrada");
        }}
      >
        <Text
          style={[
            styles.filterButtonText,
            filter === "encontrada" && styles.filterButtonTextActive,
          ]}
        >
          🐾 Encontradas
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderPublicationCard = ({ item }: { item: Publication }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        Haptics.selectionAsync();
        alert(`proximamente!`);
        console.log("Ver detalles:", item.id);
      }}
    >
      {/* Badge de tipo */}
      <View
        style={[
          styles.typeBadge,
          item.tipo === "perdida"
            ? styles.typeBadgeLost
            : styles.typeBadgeFound,
        ]}
      >
        <Text style={styles.typeBadgeText}>
          {item.tipo === "perdida"
            ? "🔍 MASCOTA PERDIDA"
            : "🐾 MASCOTA ENCONTRADA"}
        </Text>
      </View>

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

        <Text style={styles.dateText}>
          📅 Publicado {item.fechaPublicacion} por {item.nombreUsuario}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Información Básica</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🐾 Raza:</Text>
          <Text style={styles.infoValue}>{item.raza}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📅 Edad:</Text>
          <Text style={styles.infoValue}>{item.edad}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📏 Tamaño:</Text>
          <Text style={styles.infoValue}>{item.tamanoActual}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>⚖️ Peso:</Text>
          <Text style={styles.infoValue}>{item.peso}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Características Físicas</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🎨 Colores:</Text>
          <Text style={styles.infoValue}>{item.colores}</Text>
        </View>

        {item.collar && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>🔗 Collar:</Text>
            <Text style={styles.infoValue}>{item.collar}</Text>
          </View>
        )}

        {item.placa && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>🏷️ Placa:</Text>
            <Text style={styles.infoValue}>{item.placa}</Text>
          </View>
        )}

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>
          {item.tipo === "perdida"
            ? "Detalles del Extravío"
            : "Detalles del Encuentro"}
        </Text>
        <View style={styles.eventInfo}>
          <View style={styles.eventItem}>
            <Text style={styles.eventLabel}>📅 Fecha:</Text>
            <Text style={styles.eventValue}>{item.fecha}</Text>
          </View>
          <View style={styles.eventItem}>
            <Text style={styles.eventLabel}>🕐 Hora:</Text>
            <Text style={styles.eventValue}>{item.hora}</Text>
          </View>
        </View>

        <View style={styles.locationContainer}>
          <Text style={styles.locationLabel}>📍 Ubicación:</Text>
          <Text style={styles.locationText}>{item.ubicacion}</Text>
        </View>

        {item.tipo === "encontrada" && (
          <>
            <View style={styles.divider} />
            <Text style={styles.cardSubtitle}>Estado Actual</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>💊 Salud:</Text>
              <Text style={styles.infoValue}>{item.estadoSalud}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>🏠 Resguardada en:</Text>
              <Text style={styles.infoValue}>{item.lugarSeguro}</Text>
            </View>
          </>
        )}

        <View style={styles.divider} />

        <Text style={styles.cardSubtitle}>Comportamiento</Text>
        <Text style={styles.behaviorText}>{item.comportamiento}</Text>

        <View style={styles.divider} />

        <View style={styles.contactInfo}>
          <Text style={styles.contactTitle}>📞 Información de Contacto</Text>
          <Text style={styles.contactText}>Tel: {item.telefono1}</Text>
          {item.telefono2 && (
            <Text style={styles.contactText}>Alt: {item.telefono2}</Text>
          )}
          <Text style={styles.contactText}>⏰ {item.horarios}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.detailsButton,
            item.tipo === "perdida"
              ? styles.detailsButtonLost
              : styles.detailsButtonFound,
          ]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            alert(`proximamente!`);
            console.log("Ver más detalles:", item.id);
          }}
        >
          <Text style={styles.detailsButtonText}>
            {item.tipo === "perdida"
              ? "¡La he visto! Contactar"
              : "¡Es mi mascota! Contactar"}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#152084ff" />
        <Text style={styles.loadingText}>Cargando más publicaciones...</Text>
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          No hay publicaciones disponibles en este momento
        </Text>
      </View>
    );
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Publicaciones</Text>
          <Text style={styles.subtitle}>
            Mascotas perdidas y encontradas 🐾
          </Text>
        </View>

        {renderFilterButtons()}

        <FlatList
          data={filteredPublications}
          renderItem={renderPublicationCard}
          keyExtractor={(item) => item.id}
          onEndReached={loadPublications}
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
    paddingBottom: 12,
    backgroundColor: "#fff",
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
  filterContainer: {
    flexDirection: "row",
    padding: 16,
    paddingTop: 12,
    gap: 8,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  filterButtonActive: {
    backgroundColor: "#152084ff",
  },
  filterButtonLost: {
    backgroundColor: "#fff5f5",
  },
  filterButtonLostActive: {
    backgroundColor: "#e74c3c",
    borderColor: "#c0392b",
  },
  filterButtonFound: {
    backgroundColor: "#f0f9ff",
  },
  filterButtonFoundActive: {
    backgroundColor: "#3498db",
    borderColor: "#2980b9",
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7f8c8d",
  },
  filterButtonTextActive: {
    color: "#fff",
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
  typeBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  typeBadgeLost: {
    backgroundColor: "#e74c3c",
  },
  typeBadgeFound: {
    backgroundColor: "#3498db",
  },
  typeBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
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
    marginBottom: 8,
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
  dateText: {
    fontSize: 13,
    color: "#7f8c8d",
    marginBottom: 12,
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
  infoRow: {
    flexDirection: "row",
    marginBottom: 8,
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: "#7f8c8d",
    fontWeight: "600",
    width: 120,
  },
  infoValue: {
    fontSize: 14,
    color: "#2c3e50",
    flex: 1,
  },
  eventInfo: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
  },
  eventItem: {
    flex: 1,
  },
  eventLabel: {
    fontSize: 13,
    color: "#7f8c8d",
    fontWeight: "600",
    marginBottom: 4,
  },
  eventValue: {
    fontSize: 14,
    color: "#2c3e50",
    fontWeight: "500",
  },
  locationContainer: {
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 10,
    marginTop: 4,
  },
  locationLabel: {
    fontSize: 13,
    color: "#7f8c8d",
    fontWeight: "600",
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
    color: "#2c3e50",
    lineHeight: 20,
  },
  behaviorText: {
    fontSize: 14,
    color: "#34495e",
    lineHeight: 20,
  },
  contactInfo: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    borderRadius: 10,
    gap: 6,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: "#34495e",
  },
  detailsButton: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },
  detailsButtonLost: {
    backgroundColor: "#e74c3c",
  },
  detailsButtonFound: {
    backgroundColor: "#3498db",
  },
  detailsButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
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
