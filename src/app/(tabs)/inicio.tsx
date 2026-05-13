import React, { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { OrdenRepository } from "../../database/repositories/ordenRepository";

interface Orden {
  id: number;
  total: number;
  estado: string;
  fecha: string;
  envases_entregados: number;
  envases_recibidos: number;
  cliente_nombre: string | null;
}

const ESTADO_CONFIG: Record<string, { color: string; icon: any }> = {
  Pendiente:  { color: "#F38321", icon: "hourglass-empty" },
  Completada: { color: "#2E7D32", icon: "check-circle"    },
  Anulada:    { color: "#C62828", icon: "cancel"          },
};

function formatFecha(fechaStr: string) {
  const d = new Date(fechaStr);
  return d.toLocaleDateString("es-NI", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Inicio() {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrdenId, setSelectedOrdenId] = useState<number | null>(null);

  const loadOrdenes = async () => {
    const data = (await OrdenRepository.getAll()) as Orden[];
    setOrdenes(data);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadOrdenes();
    setRefreshing(false);
  };

  const openEstadoModal = (id: number) => {
    setSelectedOrdenId(id);
    setModalVisible(true);
  };

  const handleUpdateEstado = async (nuevoEstado: "Pendiente" | "Completada" | "Anulada") => {
    if (selectedOrdenId) {
      await OrdenRepository.updateEstado(selectedOrdenId, nuevoEstado);
      await loadOrdenes();
    }
    setModalVisible(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadOrdenes();
    }, [])
  );

  const renderOrden = ({ item }: { item: Orden }) => {
    const cfg = ESTADO_CONFIG[item.estado] ?? ESTADO_CONFIG["Pendiente"];
    return (
      <View style={styles.card}>
        {/* Cabecera */}
        <View style={styles.cardHeader}>
          <View style={styles.cardIdRow}>
            <Text style={styles.cardId}>#{item.id}</Text>
            <Text style={styles.cardFecha}>{formatFecha(item.fecha)}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.estadoBadge, { backgroundColor: cfg.color + "20", borderColor: cfg.color }]}
            onPress={() => openEstadoModal(item.id)}
            activeOpacity={0.7}
          >
            <MaterialIcons name={cfg.icon} size={14} color={cfg.color} />
            <Text style={[styles.estadoText, { color: cfg.color }]}>{item.estado}</Text>
            <MaterialIcons name="arrow-drop-down" size={16} color={cfg.color} />
          </TouchableOpacity>
        </View>

        {/* Cliente */}
        <View style={styles.cardRow}>
          <MaterialIcons name="person" size={16} color="#0288D1" />
          <Text style={styles.cardValue}>
            {item.cliente_nombre ?? "Sin cliente"}
          </Text>
        </View>

        {/* Envases */}
        <View style={styles.cardRow}>
          <MaterialIcons name="swap-horiz" size={16} color="#0288D1" />
          <Text style={styles.cardValue}>
            Entregados: <Text style={styles.bold}>{item.envases_entregados}</Text>
            {"  "}Recibidos: <Text style={styles.bold}>{item.envases_recibidos}</Text>
          </Text>
        </View>

        {/* Total */}
        <View style={styles.cardFooter}>
          <Text style={styles.totalLabel}>TOTAL</Text>
          <Text style={styles.totalValue}>C$ {item.total.toFixed(2)}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Encabezado */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Historial de Órdenes</Text>
          <Text style={styles.subtitle}>{ordenes.length} orden{ordenes.length !== 1 ? "es" : ""} registrada{ordenes.length !== 1 ? "s" : ""}</Text>
        </View>
        <MaterialIcons name="local-drink" size={32} color="#0288D1" />
      </View>

      <FlatList
        data={ordenes}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={["#0288D1"]} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="inbox" size={56} color="#B3E5FC" />
            <Text style={styles.emptyText}>No hay órdenes registradas</Text>
            <Text style={styles.emptyHint}>Ve a la pestaña Órdenes para crear una</Text>
          </View>
        }
        renderItem={renderOrden}
      />

      {/* Modal Cambio de Estado */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Cambiar Estado</Text>
            
            {["Pendiente", "Completada"].map((st) => (
              <TouchableOpacity 
                key={st} 
                style={styles.modalOption}
                onPress={() => handleUpdateEstado(st as any)}
              >
                <MaterialIcons 
                  name={ESTADO_CONFIG[st].icon} 
                  size={20} 
                  color={ESTADO_CONFIG[st].color} 
                />
                <Text style={[styles.modalOptionText, { color: ESTADO_CONFIG[st].color }]}>
                  {st}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity 
              style={styles.modalCancel}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E1F5FE",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#B3E5FC",
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#01579B",
  },
  subtitle: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
  listContent: {
    padding: 14,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#B3E5FC",
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  cardIdRow: {
    flex: 1,
  },
  cardId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#01579B",
  },
  cardFecha: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  estadoBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  estadoText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  cardValue: {
    fontSize: 14,
    color: "#333",
  },
  bold: {
    fontWeight: "bold",
    color: "#01579B",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#E1F5FE",
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#888",
    letterSpacing: 0.5,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#01579B",
  },
  emptyContainer: {
    alignItems: "center",
    paddingTop: 80,
    gap: 10,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#aaa",
  },
  emptyHint: {
    fontSize: 13,
    color: "#bbb",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: "100%",
    maxWidth: 320,
    padding: 20,
    alignItems: "stretch",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#01579B",
    marginBottom: 16,
    textAlign: "center",
  },
  modalOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: "#F5F5F5",
    gap: 12,
  },
  modalOptionText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  modalCancel: {
    marginTop: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  modalCancelText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "bold",
  },
});
