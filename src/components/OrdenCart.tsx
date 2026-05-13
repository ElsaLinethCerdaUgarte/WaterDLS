import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export interface ItemOrden {
  producto: {
    id: number;
    nombre: string;
    precio: number;
    stock: number;
  };
  cantidad: number;
}

interface OrdenCartProps {
  items: ItemOrden[];
  total: number;
  onUpdateQuantity: (productoId: number, cantidad: number) => void;
  onRemoveItem: (productoId: number) => void;
}

export default function OrdenCart({
  items,
  total,
  onUpdateQuantity,
  onRemoveItem,
}: OrdenCartProps) {
  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialIcons name="shopping-cart" size={40} color="#B3E5FC" />
        <Text style={styles.emptyText}>No hay productos en la orden</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Productos en la orden</Text>
      {items.map((item) => (
        <View key={item.producto.id.toString()} style={styles.item}>
          <View style={styles.itemHeader}>
            <Text style={styles.itemName} numberOfLines={1}>
              {item.producto.nombre}
            </Text>
            <TouchableOpacity
              onPress={() => onRemoveItem(item.producto.id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <MaterialIcons name="delete" size={20} color="#F38321" />
            </TouchableOpacity>
          </View>

          <View style={styles.itemFooter}>
            <Text style={styles.itemPrice}>
              C$ {item.producto.precio.toFixed(2)} c/u
            </Text>
            <View style={styles.qtyControls}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() =>
                  onUpdateQuantity(item.producto.id, item.cantidad - 1)
                }
              >
                <MaterialIcons name="remove" size={16} color="#0288D1" />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{item.cantidad}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() =>
                  onUpdateQuantity(item.producto.id, item.cantidad + 1)
                }
              >
                <MaterialIcons name="add" size={16} color="#0288D1" />
              </TouchableOpacity>
            </View>
            <Text style={styles.subtotal}>
              = C$ {(item.producto.precio * item.cantidad).toFixed(2)}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>TOTAL</Text>
        <Text style={styles.totalValue}>C$ {total.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 8,
  },
  emptyText: {
    color: "#aaa",
    fontSize: 14,
  },
  item: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#B3E5FC",
    padding: 12,
    marginBottom: 8,
    elevation: 1,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
    flex: 1,
    marginRight: 8,
  },
  itemFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemPrice: {
    fontSize: 13,
    color: "#666",
    flex: 1,
  },
  qtyControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#E1F5FE",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  qtyBtn: {
    padding: 2,
  },
  qtyText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#01579B",
    minWidth: 24,
    textAlign: "center",
  },
  subtotal: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0288D1",
    minWidth: 90,
    textAlign: "right",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#01579B",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 1,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
});
