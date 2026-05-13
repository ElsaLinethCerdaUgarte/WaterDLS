import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface OrdenResumenProps {
  total: number;
  itemsCount: number;
  envasesEntregados: number;
  envasesRecibidos: number;
  onChangeEnvasesEntregados: (value: number) => void;
  onChangeEnvasesRecibidos: (value: number) => void;
  onConfirmar: () => void;
  isLoading: boolean;
}

export default function OrdenResumen({
  total,
  itemsCount,
  envasesEntregados,
  envasesRecibidos,
  onChangeEnvasesEntregados,
  onChangeEnvasesRecibidos,
  onConfirmar,
  isLoading,
}: OrdenResumenProps) {
  const disabled = itemsCount === 0 || isLoading;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>Control de Envases</Text>
      <View style={styles.envasesRow}>
        <View style={styles.envasesField}>
          <Text style={styles.envasesLabel}>Entregados</Text>
          <TextInput
            style={styles.envasesInput}
            keyboardType="numeric"
            value={envasesEntregados.toString()}
            onChangeText={(t) => onChangeEnvasesEntregados(Number(t) || 0)}
            placeholder="0"
            placeholderTextColor="#aaa"
          />
        </View>
        <MaterialIcons
          name="swap-horiz"
          size={28}
          color="#0288D1"
          style={styles.swapIcon}
        />
        <View style={styles.envasesField}>
          <Text style={styles.envasesLabel}>Recibidos</Text>
          <TextInput
            style={styles.envasesInput}
            keyboardType="numeric"
            value={envasesRecibidos.toString()}
            onChangeText={(t) => onChangeEnvasesRecibidos(Number(t) || 0)}
            placeholder="0"
            placeholderTextColor="#aaa"
          />
        </View>
      </View>

      <TouchableOpacity
        style={[styles.confirmBtn, disabled && styles.confirmBtnDisabled]}
        onPress={onConfirmar}
        disabled={disabled}
        activeOpacity={0.8}
      >
        <MaterialIcons
          name="check-circle"
          size={22}
          color={disabled ? "#aaa" : "#fff"}
        />
        <Text style={[styles.confirmText, disabled && styles.confirmTextDisabled]}>
          {isLoading ? "GUARDANDO..." : "CONFIRMAR ORDEN"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 4,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  envasesRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 16,
  },
  envasesField: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#B3E5FC",
    borderRadius: 10,
    padding: 10,
  },
  envasesLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "600",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  envasesInput: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#01579B",
    textAlign: "center",
    width: "100%",
  },
  swapIcon: {
    marginTop: 16,
  },
  confirmBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#0288D1",
    borderRadius: 12,
    height: 54,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  confirmBtnDisabled: {
    backgroundColor: "#E0E0E0",
    elevation: 0,
  },
  confirmText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  confirmTextDisabled: {
    color: "#aaa",
  },
});
